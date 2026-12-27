'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { ChevronRight } from 'lucide-react'
import { useTranslate } from '@/i18n/i18nContext'
import GuideSearch from '@/components/GuideSearch'
import GuidePagination from '@/components/GuidePagination'
import PageBanner from '@/components/PageBanner'
import styles from './pokedex.module.css'

const sprites =
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon'
const pageSize = 10
type Entry = { name: string; url: string }

function Portrait({ url }: { url: string }) {
    // Alternate forms can have IDs above 10000, unrelated to list position.
    const id = url.split('/').filter(Boolean).pop()
    const [fallback, setFallback] = useState(false)
    const src = fallback
        ? `${sprites}/${id}.png`
        : `${sprites}/other/official-artwork/${id}.png`
    return (
        <Image
            src={src}
            width={52}
            height={52}
            alt=""
            onError={() => setFallback(true)}
        />
    )
}

export default function Pokemon() {
    const { t, lang } = useTranslate()
    const params = useSearchParams()
    const search = params.get('q') ?? ''
    const [entries, setEntries] = useState<
        (Entry & { number: string })[] | null
    >(null)
    const [failed, setFailed] = useState(false)
    const [attempt, setAttempt] = useState(0)

    useEffect(() => {
        const controller = new AbortController()
        fetch('https://pokeapi.co/api/v2/pokemon?limit=1328&offset=0', {
            signal: controller.signal,
        })
            .then((response) => {
                if (!response.ok) throw new Error(response.statusText)
                return response.json()
            })
            .then(({ results }: { results: Entry[] }) =>
                setEntries(
                    results.map((entry, i) => ({
                        ...entry,
                        number: String(i + 1).padStart(4, '0'),
                    }))
                )
            )
            .catch(() => {
                if (!controller.signal.aborted) setFailed(true)
            })
        return () => controller.abort()
    }, [attempt])

    function updateList(query: string, page: number) {
        const filters = new URLSearchParams()
        if (query) filters.set('q', query)
        if (page > 1) filters.set('page', String(page))
        window.history.replaceState(
            null,
            '',
            filters.size ? '/pokemon?' + filters : '/pokemon'
        )
    }

    const term = search
        .trim()
        .toLowerCase()
        .replace(/^#(?=\d+$)/, '')
        .replace(/-/g, ' ')
    const results = (entries ?? []).filter(
        (entry) =>
            entry.name.replace(/-/g, ' ').includes(term) ||
            entry.number.includes(term)
    )
    const pages = Math.ceil(results.length / pageSize)
    const page = Math.max(
        1,
        Math.min(pages, parseInt(params.get('page') ?? '1', 10) || 1)
    )
    const visible = results.slice((page - 1) * pageSize, page * pageSize)

    return (
        <main className="page-layout">
            <div className="page-panel max-w-5xl">
                <PageBanner path="/pokemon">
                    <GuideSearch
                        label={t('searchNameOrNumber')}
                        value={search}
                        onChange={(value) => updateList(value, 1)}
                    />
                </PageBanner>
                {failed ? (
                    <div role="alert">
                        <button
                            className="action-link"
                            onClick={() => {
                                setFailed(false)
                                setAttempt((a) => a + 1)
                            }}
                        >
                            {lang === 'th'
                                ? 'โหลดไม่สำเร็จ ลองอีกครั้ง'
                                : 'Loading failed. Try again'}
                        </button>
                    </div>
                ) : !entries ? (
                    <div aria-busy="true" className={styles.loading} />
                ) : visible.length === 0 ? (
                    <p role="status">{t('pokemonNotFound')}</p>
                ) : (
                    <ul className={styles.list}>
                        {visible.map((entry) => (
                            <li key={entry.name}>
                                <Link
                                    href={`/pokemon/${entry.name}`}
                                    prefetch={false}
                                >
                                    <Portrait url={entry.url} />
                                    <span>{entry.name.replace(/-/g, ' ')}</span>
                                    <small>#{entry.number}</small>
                                    <ChevronRight
                                        size={18}
                                        aria-hidden="true"
                                    />
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
                <GuidePagination
                    page={page}
                    total={pages}
                    onChange={(value) => updateList(search, value)}
                />
            </div>
        </main>
    )
}
