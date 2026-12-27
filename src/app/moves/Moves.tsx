'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { ChevronRight } from 'lucide-react'
import { useTranslate } from '@/i18n/i18nContext'
import PageBanner from '@/components/PageBanner'
import GuideSearch from '@/components/GuideSearch'
import GuidePagination from '@/components/GuidePagination'
import TypeLabel from '@/components/TypeLabel'
import MoveDialog, { type MoveDetail } from '@/components/MoveDialog'
import styles from './moves.module.css'

type Move = { name: string; url: string; id: number }
const pageSize = 10

function MoveRow({
    move,
    onSelect,
}: {
    move: Move
    onSelect: (move: MoveDetail) => void
}) {
    const { t } = useTranslate()
    const [detail, setDetail] = useState<MoveDetail | null>(null)
    const [failed, setFailed] = useState(false)
    const [attempt, setAttempt] = useState(0)

    useEffect(() => {
        const controller = new AbortController()
        fetch(move.url, { signal: controller.signal })
            .then((response) => {
                if (!response.ok) throw new Error(response.statusText)
                return response.json()
            })
            .then(setDetail)
            .catch(() => {
                if (!controller.signal.aborted) setFailed(true)
            })
        return () => controller.abort()
    }, [move.url, attempt])

    return (
        <li>
            <button
                type="button"
                disabled={!detail && !failed}
                onClick={() => {
                    if (detail) onSelect(detail)
                    else {
                        setFailed(false)
                        setAttempt((a) => a + 1)
                    }
                }}
            >
                <small>#{move.id}</small>
                <strong>{move.name.replaceAll('-', ' ')}</strong>
                {detail ? (
                    <>
                        <TypeLabel name={detail.type.name} />
                        <span className="capitalize">
                            {t(detail.damage_class.name)}
                        </span>
                        <span>
                            <span className="md:sr-only">{t('power')} </span>
                            {detail.power ?? '–'}
                        </span>
                        <span>
                            <span className="md:sr-only">{t('accuracy')} </span>
                            {detail.accuracy == null
                                ? '–'
                                : detail.accuracy + '%'}
                        </span>
                    </>
                ) : (
                    <span className={styles.status}>
                        {failed ? t('retry') : t('loading')}
                    </span>
                )}
                <ChevronRight size={18} aria-hidden="true" />
            </button>
        </li>
    )
}

export default function Moves() {
    const { t } = useTranslate()
    const params = useSearchParams()
    const query = params.get('q') ?? ''
    const [moves, setMoves] = useState<Move[] | null>(null)
    const [selected, setSelected] = useState<MoveDetail | null>(null)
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
                    <div className={styles.moves}>
                        <div className={styles.legend} aria-hidden="true">
                            <span>#</span>
                            <span>{t('name')}</span>
                            <span>{t('type')}</span>
                            <span>{t('category')}</span>
                            <span>{t('power')}</span>
                            <span>{t('accuracy')}</span>
                        </div>
                        <ul className="guide-rows">
                            {visible.map((move) => (
                                <MoveRow
                                    key={move.name}
                                    move={move}
                                    onSelect={setSelected}
                                />
                            ))}
                        </ul>
                    </div>
                )}
                <GuidePagination
                    page={page}
                    total={pages}
                    onChange={(page) => updateList(query, page)}
                />
            </div>
            <MoveDialog
                move={selected}
                isOpen={!!selected}
                onOpenChange={(open) => {
                    if (!open) setSelected(null)
                }}
            />
        </main>
    )
}
