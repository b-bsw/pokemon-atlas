'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { useTranslate } from '@/i18n/i18nContext'
import PageBanner from '@/components/PageBanner'
import MoveList from '@/components/MoveList'
import GuideSearch from '@/components/GuideSearch'
import GuidePagination from '@/components/GuidePagination'

type Move = { name: string; url: string; id: number }
const pageSize = 10

export default function Moves() {
    const { t } = useTranslate()
    const params = useSearchParams()
    const query = params.get('q') ?? ''
    const [moves, setMoves] = useState<Move[] | null>(null)
    const [failed, setFailed] = useState(false)
    const [attempt, setAttempt] = useState(0)
    useEffect(() => {
        const controller = new AbortController()
        fetch('https://pokeapi.co/api/v2/move?limit=934&offset=0', {
            signal: controller.signal,
        })
            .then((response) => {
                if (!response.ok) throw new Error(response.statusText)
                return response.json()
            })
            .then(({ results }: { results: Move[] }) =>
                setMoves(
                    results.map((entry, index) => ({ ...entry, id: index + 1 }))
                )
            )
            .catch(() => {
                if (!controller.signal.aborted) setFailed(true)
            })
        return () => controller.abort()
    }, [attempt])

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
                    <button
                        className="action-link"
                        onClick={() => {
                            setFailed(false)
                            setAttempt((a) => a + 1)
                        }}
                    >
                        {t('retry')}
                    </button>
                ) : !moves ? (
                    <p role="status">{t('loading')}</p>
                ) : !visible.length ? (
                    <p role="status">{t('noMoves')}</p>
                ) : (
                    <MoveList moves={visible} />
                )}
                <GuidePagination
                    page={page}
                    total={pages}
                    onChange={(page) => updateList(query, page)}
                />
            </div>
        </main>
    )
}
