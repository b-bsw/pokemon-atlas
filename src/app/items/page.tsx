'use client'

import { useState, useEffect } from 'react'
import { ChevronRight, Package } from 'lucide-react'
import Image from 'next/image'
import { useTranslate } from '@/i18n/i18nContext'
import PageBanner from '@/components/PageBanner'
import GuideSearch from '@/components/GuideSearch'
import GuideDialog, {
    Description,
    PokemonNames,
} from '@/components/GuideDialog'
import index from './held-items.json'
import translations from '@/i18n/effects/items.th.json'

const thaiEffects: Record<string, string> = translations

type Entry = { name: string; url: string }
type Summary = { name: string; effect: string; sprite: string | null }
const indexed = new Map<string, Summary>(index.map((item) => [item.name, item]))
const api = 'https://pokeapi.co/api/v2/'

type ItemDetail = {
    name: string
    fling_power: number | null
    category: { name: string }
    attributes: { name: string }[]
    effect_entries: {
        effect: string
        short_effect: string
        language: { name: string }
    }[]
    flavor_text_entries: { text: string; language: { name: string } }[]
    sprites: { default: string | null }
    held_by_pokemon: { pokemon: { name: string; url: string } }[]
}

function effectOf(item: ItemDetail) {
    const entry = item.effect_entries.find((e) => e.language.name === 'en')
    return (
        entry?.short_effect ||
        entry?.effect ||
        item.flavor_text_entries
            .find((e) => e.language.name === 'en')
            ?.text.replace(/\s+/g, ' ') ||
        ''
    )
}

function Sprite({ sprite }: { sprite: string | null }) {
    return sprite ? (
        <Image
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${sprite}`}
            alt=""
            width={44}
            height={44}
            className="shrink-0 object-contain"
        />
    ) : (
        <Package
            size={36}
            className="shrink-0 text-[var(--action)]"
            aria-hidden="true"
        />
    )
}

async function read<T>(url: string, signal?: AbortSignal): Promise<T> {
    const response = await fetch(url, { signal })
    if (!response.ok) throw new Error(response.statusText)
    return response.json()
}

export default function Items() {
    const { t, lang } = useTranslate()
    const [query, setQuery] = useState('')
    const [entries, setEntries] = useState<Summary[]>(index)
    const [details, setDetails] = useState<Record<string, ItemDetail>>({})
    const [active, setActive] = useState<Summary | null>(null)
    const [failed, setFailed] = useState(false)
    const [attempt, setAttempt] = useState(0)
    const [detailFailed, setDetailFailed] = useState(false)
    const [detailAttempt, setDetailAttempt] = useState(0)
    const selected = active && details[active.name]

    // Verify membership in one request. Fetch new entries only if the live
    // category has grown since the last index refresh.
    useEffect(() => {
        const controller = new AbortController()
        const { signal } = controller
        async function checkCategory() {
            const { items } = await read<{ items: Entry[] }>(
                api + 'item-category/held-items',
                signal
            )
            const additions = items.filter((item) => !indexed.has(item.name))
            const summaries = new Map(indexed)
            let incomplete = false
            for (const entry of additions) {
                if (signal.aborted) return
                const detail = await read<ItemDetail>(entry.url, signal).catch(
                    () => null
                )
                if (!detail) incomplete = true
                summaries.set(entry.name, {
                    name: entry.name,
                    effect: detail ? effectOf(detail) : '',
                    sprite: detail?.sprites.default?.split('/').pop() ?? null,
                })
            }
            if (!signal.aborted) {
                setEntries(
                    items
                        .map((item) => summaries.get(item.name)!)
                        .sort((a, b) => a.name.localeCompare(b.name))
                )
                setFailed(incomplete)
            }
        }
        checkCategory().catch(() => {
            if (!signal.aborted) setFailed(true)
        })
        return () => controller.abort()
    }, [attempt])

    useEffect(() => {
        if (!active || selected) return
        const controller = new AbortController()
        read<ItemDetail>(api + 'item/' + active.name, controller.signal)
            .then((detail) =>
                setDetails((prev) => ({ ...prev, [active.name]: detail }))
            )
            .catch(() => {
                if (!controller.signal.aborted) setDetailFailed(true)
            })
        return () => controller.abort()
    }, [active, selected, detailAttempt])

    const term = query.trim().toLowerCase().replaceAll('-', ' ')
    const filtered = entries.filter(
        ({ name, effect }) =>
            name.replaceAll('-', ' ').includes(term) ||
            effect.toLowerCase().includes(term) ||
            thaiEffects[name]?.toLowerCase().includes(term)
    )

    return (
        <main className="page-layout">
            <div className="page-panel max-w-5xl">
                <PageBanner path="/items">
                    <GuideSearch
                        label={t('searchItem')}
                        value={query}
                        onChange={setQuery}
                    />
                </PageBanner>
                {failed && (
                    <div role="alert">
                        <p>{t('itemsIncomplete')}</p>
                        <button
                            className="action-link"
                            onClick={() => setAttempt((n) => n + 1)}
                        >
                            {t('retry')}
                        </button>
                    </div>
                )}
                {!filtered.length && !failed && (
                    <p role="status">{t('noItems')}</p>
                )}
                {filtered.length > 0 && (
                    <ul className="guide-rows">
                        {filtered.map((item) => {
                            const thai = lang === 'th' && thaiEffects[item.name]
                            const showSource =
                                lang === 'th' && !thai && item.effect
                            return (
                                <li key={item.name}>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setDetailFailed(false)
                                            setActive(item)
                                        }}
                                    >
                                        <Sprite sprite={item.sprite} />
                                        <span className="min-w-0 flex-1">
                                            <strong>
                                                {item.name.replaceAll('-', ' ')}
                                            </strong>
                                            <small
                                                className="line-clamp-2"
                                                lang={
                                                    !thai && item.effect
                                                        ? 'en'
                                                        : undefined
                                                }
                                            >
                                                {showSource && 'EN · '}
                                                {thai ||
                                                    item.effect ||
                                                    t('noDescription')}
                                            </small>
                                        </span>
                                        <ChevronRight
                                            size={18}
                                            aria-hidden="true"
                                        />
                                    </button>
                                </li>
                            )
                        })}
                    </ul>
                )}
            </div>
            {active && (
                <GuideDialog
                    isOpen
                    onOpenChange={(open) => {
                        if (!open) setActive(null)
                    }}
                    title={
                        <>
                            <Sprite sprite={active.sprite} />
                            {active.name.replaceAll('-', ' ')}
                        </>
                    }
                >
                    {detailFailed ? (
                        <div role="alert">
                            <button
                                className="action-link"
                                onClick={() => {
                                    setDetailFailed(false)
                                    setDetailAttempt((n) => n + 1)
                                }}
                            >
                                {t('retry')}
                            </button>
                        </div>
                    ) : !selected ? (
                        <p role="status">{t('loading')}</p>
                    ) : (
                        <>
                            <dl className="guide-facts">
                                <div>
                                    <dt>{t('category')}</dt>
                                    <dd>
                                        {selected.category.name === 'held-items'
                                            ? t('heldItems')
                                            : selected.category.name.replaceAll(
                                                  '-',
                                                  ' '
                                              )}
                                    </dd>
                                </div>
                                <div>
                                    <dt>{t('flingPower')}</dt>
                                    <dd>{selected.fling_power ?? '–'}</dd>
                                </div>
                            </dl>
                            {selected.attributes.length > 0 && (
                                <section>
                                    <h3>{t('attributes')}</h3>
                                    <ul className="guide-names">
                                        {selected.attributes.map((attr) => (
                                            <li key={attr.name}>
                                                {attr.name.replaceAll('-', ' ')}
                                            </li>
                                        ))}
                                    </ul>
                                </section>
                            )}
                            <Description
                                thai={thaiEffects[selected.name]}
                                effect={effectOf(selected)}
                                flavor={
                                    selected.flavor_text_entries.find(
                                        (e) => e.language.name === 'en'
                                    )?.text
                                }
                            />
                            <PokemonNames
                                label={t('heldByPokemon')}
                                names={selected.held_by_pokemon.map(
                                    (entry) => entry.pokemon.name
                                )}
                            />
                        </>
                    )}
                </GuideDialog>
            )}
        </main>
    )
}
