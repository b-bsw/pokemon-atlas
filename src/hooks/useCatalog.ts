import { useEffect, useState } from 'react'

type Resource = 'pokemon' | 'move'
type Entry = { name: string; url: string }
type Page = { results: Entry[]; next: string | null }

async function loadCatalog(resource: Resource, signal: AbortSignal) {
    const entries = []
    let next: string | null =
        `https://pokeapi.co/api/v2/${resource}?limit=2000&offset=0`
    while (next) {
        const response = await fetch(next, { signal })
        if (!response.ok) throw new Error(response.statusText)
        const page: Page = await response.json()
        for (const entry of page.results) {
            // Forms and shadow moves use non-sequential IDs.
            const id = Number(entry.url.split('/').filter(Boolean).pop())
            entries.push({ ...entry, id })
        }
        next = page.next
    }
    return entries
}

export default function useCatalog(resource: Resource) {
    const [entries, setEntries] = useState<Awaited<
        ReturnType<typeof loadCatalog>
    > | null>(null)
    const [failed, setFailed] = useState(false)
    const [attempt, setAttempt] = useState(0)
    useEffect(() => {
        const controller = new AbortController()
        loadCatalog(resource, controller.signal)
            .then(setEntries)
            .catch(() => {
                if (!controller.signal.aborted) setFailed(true)
            })
        return () => controller.abort()
    }, [resource, attempt])

    function retry() {
        setFailed(false)
        setAttempt((n) => n + 1)
    }
    return { entries, failed, retry }
}
