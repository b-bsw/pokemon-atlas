'use client'
import { useEffect, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { useTranslate } from '@/i18n/i18nContext'
import TypeLabel from './TypeLabel'
import MoveDialog, { type MoveDetail } from './MoveDialog'
import styles from './moves.module.css'

type Move = { name: string; url: string; id?: number; level?: number }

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
                <small>
                    {move.level !== undefined
                        ? 'Lv. ' + move.level
                        : move.id
                          ? '#' + move.id
                          : ''}
                </small>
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

export default function MoveList({ moves }: { moves: Move[] }) {
    const { t } = useTranslate()
    const [selected, setSelected] = useState<MoveDetail | null>(null)
    return (
        <>
            <div className={styles.moves}>
                <div className={styles.legend} aria-hidden="true">
                    <span>
                        {moves[0]?.level !== undefined
                            ? 'Lv.'
                            : moves[0]?.id
                              ? '#'
                              : ''}
                    </span>
                    <span>{t('name')}</span>
                    <span>{t('type')}</span>
                    <span>{t('category')}</span>
                    <span>{t('power')}</span>
                    <span>{t('accuracy')}</span>
                </div>
                <ul className="guide-rows">
                    {moves.map((move) => (
                        <MoveRow
                            key={move.name}
                            move={move}
                            onSelect={setSelected}
                        />
                    ))}
                </ul>
            </div>
            <MoveDialog
                move={selected}
                isOpen={!!selected}
                onOpenChange={(open) => {
                    if (!open) setSelected(null)
                }}
            />
        </>
    )
}
