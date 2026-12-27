'use client'

import { useState } from 'react'
import { RotateCcw, Shield, Swords } from 'lucide-react'
import PageBanner from '@/components/PageBanner'
import TypeLabel from '@/components/TypeLabel'
import { useTranslate } from '@/i18n/i18nContext'
import typeChart from '@/libs/DataElement'
import styles from './calculate.module.css'

function matchups(names: string[]) {
    const chosen = typeChart.filter((type) => names.includes(type.name))
    const strong = new Set(chosen.flatMap((type) => type.strongAgainst))
    const defense = new Map<number, string[]>()
    for (const { name } of typeChart) {
        let damage = 1
        for (const type of chosen) {
            if (type.noEffectFrom.includes(name)) damage = 0
            else if (type.weakAgainst.includes(name)) damage *= 2
            else if (type.resists.includes(name)) damage /= 2
        }
        if (damage !== 1)
            defense.set(damage, [...(defense.get(damage) ?? []), name])
    }
    return { strong: [...strong], defense }
}

function Group({
    names,
    multiplier,
}: {
    names?: string[]
    multiplier: number
}) {
    if (!names?.length) return null
    return (
        <div className={styles.group}>
            <strong>×{multiplier}</strong>
            <div>
                {names.map((name) => (
                    <TypeLabel key={name} name={name} />
                ))}
            </div>
        </div>
    )
}

export default function CalculateType() {
    const { t, lang } = useTranslate()
    const [selected, setSelected] = useState<string[]>([])
    const { strong, defense } = matchups(selected)
    function toggle(name: string) {
        setSelected((current) =>
            current.includes(name)
                ? current.filter((item) => item !== name)
                : [...current, name]
        )
    }

    return (
        <main className="page-layout">
            <div className="page-panel max-w-5xl">
                <PageBanner path="/calculate">
                    <div className={styles.actions}>
                        <button
                            disabled={!selected.length}
                            onClick={() => setSelected([])}
                        >
                            <RotateCcw size={16} aria-hidden="true" />
                            {t('reset')}
                        </button>
                    </div>
                </PageBanner>
                <div
                    role="group"
                    aria-label={t('type')}
                    className={styles.picker}
                >
                    {typeChart.map(({ name }) => {
                        const active = selected.includes(name)
                        return (
                            <button
                                key={name}
                                type="button"
                                aria-pressed={active}
                                disabled={!active && selected.length === 2}
                                onClick={() => toggle(name)}
                            >
                                <TypeLabel name={name} />
                            </button>
                        )
                    })}
                </div>
                <div aria-live="polite" aria-atomic="true">
                    {selected.length > 0 && (
                        <div className={styles.results}>
                            <section>
                                <h2>
                                    <Shield size={21} aria-hidden="true" />
                                    {t('defending')}
                                </h2>
                                {[[4, 2], [0.5, 0.25], [0]].map(
                                    (multipliers, index) => (
                                        <div
                                            key={index}
                                            className={styles.block}
                                        >
                                            <h3>
                                                {t(
                                                    [
                                                        'weak',
                                                        'resistant',
                                                        'noEffectFrom',
                                                    ][index]
                                                )}
                                            </h3>
                                            {multipliers.some((m) =>
                                                defense.has(m)
                                            )
                                                ? multipliers.map((m) => (
                                                      <Group
                                                          key={m}
                                                          multiplier={m}
                                                          names={defense.get(m)}
                                                      />
                                                  ))
                                                : '–'}
                                        </div>
                                    )
                                )}
                            </section>
                            <section>
                                <h2>
                                    <Swords size={21} aria-hidden="true" />
                                    {t('attacking')}
                                </h2>
                                <div className={styles.block}>
                                    <h3>{t('strongAgainst')}</h3>
                                    {strong.length ? (
                                        <Group multiplier={2} names={strong} />
                                    ) : (
                                        '–'
                                    )}
                                    {selected.length === 2 && (
                                        <p>
                                            {lang === 'th'
                                                ? 'ท่าโจมตีอย่างน้อยหนึ่งในสองธาตุที่เลือกชนะทางธาตุเหล่านี้'
                                                : 'A move of at least one selected type is super effective against these types.'}
                                        </p>
                                    )}
                                </div>
                            </section>
                        </div>
                    )}
                </div>
            </div>
        </main>
    )
}
