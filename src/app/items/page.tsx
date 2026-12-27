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

type Entry = { name: string; url: string }

type ItemDetail = {
    name: string
    cost: number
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
    return entry?.short_effect || entry?.effect
}

function Sprite({ item }: { item: ItemDetail }) {
    const sprite = item.sprites.default
    return sprite ? (
        <Image
            src={sprite}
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
    const { t } = useTranslate()
    const [query, setQuery] = useState('')
    const [entries, setEntries] = useState<Entry[]>([])
    const [details, setDetails] = useState<Record<string, ItemDetail | null>>(
        {}
    )
    const [selected, setSelected] = useState<ItemDetail | null>(null)
    const [failed, setFailed] = useState(false)
    const [attempt, setAttempt] = useState(0)

    useEffect(() => {
        const controller = new AbortController()
        const { signal } = controller
        async function load() {
            const { items } = await read<{ items: Entry[] }>(
                'https://pokeapi.co/api/v2/item-category/held-items',
                signal
            )
            items.sort((a, b) => a.name.localeCompare(b.name))
            setEntries(items)
            // Keep effect search across the full list without firing every request at once.
            const batchSize = 8
            for (
                let i = 0;
                i < items.length && !signal.aborted;
                i += batchSize
            ) {
                const batch = await Promise.all(
                    items
                        .slice(i, i + batchSize)
                        .map(
                            async (entry) =>
                                [
                                    entry.name,
                                    await read<ItemDetail>(
                                        entry.url,
                                        signal
                                    ).catch(() => null),
                                ] as const
                        )
                )
                if (!signal.aborted)
                    setDetails((prev) => ({
                        ...prev,
                        ...Object.fromEntries(batch),
                    }))
            }
        }
        load().catch(() => {
            if (!signal.aborted) setFailed(true)
        })
        return () => controller.abort()
    }, [attempt])

    const term = query.trim().toLowerCase().replaceAll('-', ' ')
    const filtered = entries.filter(({ name }) => {
        const item = details[name]
        return (
            name.replaceAll('-', ' ').includes(term) ||
            (item && effectOf(item)?.toLowerCase().includes(term))
        )
    })
    const loading =
        !entries.length || Object.keys(details).length < entries.length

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
                ) : !filtered.length ? (
                    <p role="status">{t(loading ? 'loading' : 'noItems')}</p>
                ) : (
                    <ul className="guide-rows">
                        {filtered.map(({ name, url }) => {
                            const item = details[name]
                            return (
                                <li key={name}>
                                    <button
                                        type="button"
                                        disabled={item === undefined}
                                        onClick={async () => {
                                            if (item) {
                                                setSelected(item)
                                                return
                                            }
                                            const detail =
                                                await read<ItemDetail>(
                                                    url
                                                ).catch(() => null)
                                            if (detail) {
                                                setDetails((prev) => ({
                                                    ...prev,
                                                    [name]: detail,
                                                }))
                                                setSelected(detail)
                                            }
                                        }}
                                    >
                                        {item ? (
                                            <Sprite item={item} />
                                        ) : (
                                            <span className="size-11 shrink-0 rounded-xl bg-[var(--tint)]" />
                                        )}
                                        <span className="min-w-0 flex-1">
                                            <strong>
                                                {name.replaceAll('-', ' ')}
                                            </strong>
                                            <small
                                                className="line-clamp-2"
                                                lang={item ? 'en' : undefined}
                                            >
                                                {item
                                                    ? effectOf(item) ||
                                                      t('noDescription')
                                                    : t(
                                                          item === null
                                                              ? 'retry'
                                                              : 'loading'
                                                      )}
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
            {selected && (
                <GuideDialog
                    isOpen
                    onOpenChange={(open) => {
                        if (!open) setSelected(null)
                    }}
                    title={
                        <>
                            <Sprite item={selected} />
                            {selected.name.replaceAll('-', ' ')}
                        </>
                    }
                >
                    <dl className="guide-facts">
                        <div>
                            <dt>{t('category')}</dt>
                            <dd>
                                {selected.category.name.replaceAll('-', ' ')}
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
                </GuideDialog>
            )}
        </main>
    )
}
