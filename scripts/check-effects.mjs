// Check the current catalogue against local summaries without fetching individual entries.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

async function json(file) {
    return JSON.parse(await readFile(new URL(file, import.meta.url), 'utf8'))
}
async function api(path) {
    const response = await fetch('https://pokeapi.co/api/v2/' + path, {
        signal: AbortSignal.timeout(20000),
    })
    if (!response.ok) throw new Error(`${response.status} ${path}`)
    return response.json()
}
async function catalogue(resource) {
    const page = await api(resource + '?limit=2000')
    assert.equal(page.next, null, 'Fetch all pages before comparing keys')
    return page.results.filter(
        ({ url }) =>
            resource !== 'ability' ||
            Number(url.split('/').filter(Boolean).pop()) < 10000
    )
}
const data = {
    moves: await catalogue('move'),
    abilities: await catalogue('ability'),
    items: (await api('item-category/held-items')).items,
}
for (const [key, entries] of Object.entries(data)) {
    const dictionary = await json('../src/i18n/effects/' + key + '.th.json')
    const missing = entries
        .map((e) => e.name)
        .filter((name) => !/[ก-๙]/.test(dictionary[name]))
    assert.deepEqual(
        missing,
        [],
        'Missing Thai summaries for ' + key + ': ' + missing.join(', ')
    )
    console.log(key, entries.length)
}
const localItems = await json('../src/app/items/held-items.json')
const names = (entries) => entries.map((e) => e.name).sort()
assert.deepEqual(
    names(localItems),
    names(data.items),
    'Refresh the held item index'
)
