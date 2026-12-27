'use client'

import useCatalog from '@/hooks/useCatalog'
import { useSearchParams } from 'next/navigation'
import { useTranslate } from '@/i18n/i18nContext'
import PageBanner from '@/components/PageBanner'
import MoveList from '@/components/MoveList'
import GuideSearch from '@/components/GuideSearch'
import GuidePagination from '@/components/GuidePagination'

const pageSize = 10

export default function Moves() {
    const { t } = useTranslate()
    const params = useSearchParams()
    const query = params.get('q') ?? ''
    const { entries: moves, failed, retry } = useCatalog('move')

    const term = query.trim().toLowerCase().replaceAll('-', ' ')
    const results = (moves ?? []).filter((move) =>
        move.name.replaceAll('-', ' ').includes(term)
    )
    const pages = Math.ceil(results.length / pageSize)
    const page = Math.max(
        1,
        Math.min(pages, parseInt(params.get('page') ?? '1', 10) || 1)
    )
    const visible = results.slice((page - 1) * pageSize, page * pageSize)
    function updateList(search: string, page: number) {
        const filters = new URLSearchParams()
        if (search) filters.set('q', search)
        if (page > 1) filters.set('page', String(page))
        window.history.replaceState(
            null,
            '',
            filters.size ? '/moves?' + filters : '/moves'
        )
    }

    return (
        <main className="page-layout">
            <div className="page-panel max-w-5xl">
                <PageBanner path="/moves">
                    <GuideSearch
                        label={t('searchMove')}
                        value={query}
                        onChange={(value) => updateList(value, 1)}
                    />
                </PageBanner>
                {failed ? (
                    <div role="alert">
                        <button className="action-link" onClick={retry}>
                            {t('retry')}
                        </button>
                    </div>
                ) : !moves ? (
                    <p role="status">{t('loading')}</p>
                ) : !visible.length ? (
                    <p role="status">{t('noMoves')}</p>
                ) : (
                    <GuidePagination
                        page={page}
                        total={pages}
                        onChange={(page) => updateList(query, page)}
                    >
                        <MoveList moves={visible} />
                    </GuidePagination>
                )}
            </div>
        </main>
    )
}
