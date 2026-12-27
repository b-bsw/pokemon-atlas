'use client'

import { useState } from 'react'
import useCatalog from '@/hooks/useCatalog'
import Image from 'next/image'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { ChevronRight } from 'lucide-react'
import { useTranslate } from '@/i18n/i18nContext'
import GuideSearch from '@/components/GuideSearch'
import GuidePagination from '@/components/GuidePagination'
import PageBanner from '@/components/PageBanner'
import { listQuery } from './listQuery'
import styles from './pokedex.module.css'

const sprites =
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon'
const pageSize = 10

function Portrait({ id }: { id: number }) {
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
    const { t } = useTranslate()
    const params = useSearchParams()
    const search = params.get('q') ?? ''
    const { entries, failed, retry } = useCatalog('pokemon')

    function updateList(query: string, page: number) {
        window.history.replaceState(
            null,
            '',
            '/pokemon' + listQuery(query, page)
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
            String(entry.id).padStart(4, '0').includes(term)
    )
    const pages = Math.ceil(results.length / pageSize)
    const page = Math.max(
        1,
        Math.min(pages, parseInt(params.get('page') ?? '1', 10) || 1)
    )
    const visible = results.slice((page - 1) * pageSize, page * pageSize)
    const filters = listQuery(search, page)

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
                        <button className="action-link" onClick={retry}>
                            {t('retry')}
                        </button>
                    </div>
                ) : !entries ? (
                    <div aria-busy="true" className={styles.loading} />
                ) : visible.length === 0 ? (
                    <p role="status">{t('pokemonNotFound')}</p>
                ) : (
                    <GuidePagination
                        page={page}
                        total={pages}
                        onChange={(value) => updateList(search, value)}
                    >
                        <ul className={styles.list}>
                            {visible.map((entry) => (
                                <li key={entry.name}>
                                    <Link
                                        href={`/pokemon/${entry.name}${filters}`}
                                        prefetch={false}
                                    >
                                        <Portrait id={entry.id} />
                                        <span>
                                            {entry.name.replace(/-/g, ' ')}
                                        </span>
                                        <small>
                                            #{String(entry.id).padStart(4, '0')}
                                        </small>
                                        <ChevronRight
                                            size={18}
                                            aria-hidden="true"
                                        />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </GuidePagination>
                )}
            </div>
        </main>
    )
}
