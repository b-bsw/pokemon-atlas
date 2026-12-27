'use client'

import axios from 'axios'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { ArrowLeft, ChevronRight } from 'lucide-react'
import GuideDialog, { Description } from '@/components/GuideDialog'
import MoveList from '@/components/MoveList'
import TypeLabel from '@/components/TypeLabel'
import { useTranslate } from '@/i18n/i18nContext'
import { listQuery } from '../listQuery'
import translations from '@/i18n/effects/abilities.th.json'
import styles from './detail.module.css'

const thaiAbilities: Record<string, string> = translations

type AbilityDetail = {
    name: string
    effect_entries: {
        effect: string
        short_effect: string
        language: { name: string }
    }[]
    flavor_text_entries: {
        flavor_text: string
        language: { name: string }
        version_group: { name: string }
    }[]
    generation: { name: string }
    pokemon: { is_hidden: boolean; pokemon: { name: string } }[]
}

type VersionGroupDetail = {
    level_learned_at: number
    move_learn_method: {
        name: string
        url: string
    }
    version_group: {
        name: string
        url: string
    }
}

type PokemonMove = {
    move: {
        name: string
        url: string
    }
    version_group_details: VersionGroupDetail[]
}

type PokemonData = {
    abilities: {
        ability: {
            name: string
            url: string
        }
        is_hidden: boolean
        slot: number
    }[]
    id: number
    name: string
    moves: PokemonMove[]
    species: {
        name: string
        url: string
    }
    sprites: {
        front_default: string
        other: {
            'official-artwork': {
                front_default: string
            }
            dream_world: {
                front_default: string
            }
        }
    }
    stats: {
        base_stat: number
        effort: number
        stat: {
            name: string
            url: string
        }
    }[]
    types: {
        slot: number
        type: {
            name: string
            url: string
        }
    }[]
}

type EvolutionMember = {
    name: string
    image: string
    types: string[]
    id: number
    minLevel?: number | null
    trigger?: string
    item?: string
    heldItem?: string
    knownMove?: string
    knownMoveType?: string
    location?: string
    minHappiness?: number | null
    minBeauty?: number | null
    minAffection?: number | null
    needsOverworldRain?: boolean
    partySpecies?: string
    partyType?: string
    relativePhysicalStats?: number | null
    timeOfDay?: string
    tradeSpecies?: string
    turnUpsideDown?: boolean
}

const statNames: Record<string, string> = {
    hp: 'HP',
    attack: 'ATK',
    defense: 'DEF',
    'special-attack': 'SP.ATK',
    'special-defense': 'SP.DEF',
    speed: 'SPD',
}

function Evolutions({
    pokemon,
    filters,
}: {
    pokemon: PokemonData
    filters: string
}) {
    const { t } = useTranslate()
    const [evolutionChain, setEvolutionChain] = useState<EvolutionMember[]>([])
    const [isLoadingEvolutions, setIsLoadingEvolutions] = useState(true)
    const [failed, setFailed] = useState(false)
    const [attempt, setAttempt] = useState(0)
    useEffect(() => {
        const controller = new AbortController()
        const config = { signal: controller.signal }
        async function load() {
            setIsLoadingEvolutions(true)
            try {
                const speciesRes = await axios.get(pokemon.species.url, config)
                const chainUrl = speciesRes.data.evolution_chain.url
                const chainRes = await axios.get(chainUrl, config)

                const chain: EvolutionMember[] = []

                const processChain = async (evoData: any) => {
                    try {
                        const pokeRes =
                            evoData.species.name === pokemon.name
                                ? { data: pokemon }
                                : await axios.get(
                                      `https://pokeapi.co/api/v2/pokemon/${evoData.species.name}`,
                                      config
                                  )
                        const details = evoData.evolution_details[0]

                        chain.push({
                            name: evoData.species.name,
                            id: pokeRes.data.id,
                            image:
                                pokeRes.data.sprites.other?.['official-artwork']
                                    ?.front_default ||
                                pokeRes.data.sprites.front_default,
                            types: pokeRes.data.types.map(
                                (t: any) => t.type.name
                            ),
                            minLevel: details?.min_level,
                            trigger: details?.trigger?.name,
                            item: details?.item?.name,
                            heldItem: details?.held_item?.name,
                            knownMove: details?.known_move?.name,
                            knownMoveType: details?.known_move_type?.name,
                            location: details?.location?.name,
                            minHappiness: details?.min_happiness,
                            minBeauty: details?.min_beauty,
                            minAffection: details?.min_affection,
                            needsOverworldRain: details?.needs_overworld_rain,
                            partySpecies: details?.party_species?.name,
                            partyType: details?.party_type?.name,
                            relativePhysicalStats:
                                details?.relative_physical_stats,
                            timeOfDay: details?.time_of_day,
                            tradeSpecies: details?.trade_species?.name,
                            turnUpsideDown: details?.turn_upside_down,
                        })

                        if (
                            evoData.evolves_to &&
                            evoData.evolves_to.length > 0
                        ) {
                            // We process all branches
                            for (const nextEvo of evoData.evolves_to) {
                                await processChain(nextEvo)
                            }
                        }
                    } catch (err) {
                        if (!controller.signal.aborted)
                            console.error(
                                `Error fetching pokemon data for ${evoData.species.name}:`,
                                err
                            )
                    }
                }

                await processChain(chainRes.data.chain)
                if (!controller.signal.aborted) setEvolutionChain(chain)
            } catch (err) {
                if (!controller.signal.aborted) setFailed(true)
            } finally {
                if (!controller.signal.aborted) setIsLoadingEvolutions(false)
            }
        }

        load()
        return () => controller.abort()
    }, [pokemon, attempt])
    const formatEvolutionDetail = (member: EvolutionMember) => {
        const details = []
        if (member.trigger === 'level-up') {
            if (member.minLevel) details.push(`Lv. ${member.minLevel}`)
            if (member.minHappiness)
                details.push(
                    `${t('happiness') || 'Happiness'} ${member.minHappiness}`
                )
            if (member.minAffection)
                details.push(
                    `${t('affection') || 'Affection'} ${member.minAffection}`
                )
            if (member.minBeauty)
                details.push(`${t('beauty') || 'Beauty'} ${member.minBeauty}`)
            if (member.heldItem)
                details.push(
                    `${t('hold') || 'Hold'} ${member.heldItem.replace(/-/g, ' ')}`
                )
            if (member.knownMove)
                details.push(
                    `${t('know') || 'Know'} ${member.knownMove.replace(/-/g, ' ')}`
                )
            if (member.knownMoveType)
                details.push(
                    `${t('know') || 'Know'} ${member.knownMoveType} ${t('type') || 'type'}`
                )
            if (member.location)
                details.push(
                    `${t('at') || 'At'} ${member.location.replace(/-/g, ' ')}`
                )
            if (member.timeOfDay) details.push(`${member.timeOfDay}`)
            if (member.needsOverworldRain) details.push(t('rain') || 'Rain')
            if (member.turnUpsideDown)
                details.push(t('upsideDown') || 'Upside down')
            if (
                member.relativePhysicalStats !== null &&
                member.relativePhysicalStats !== undefined
            ) {
                if (member.relativePhysicalStats === 1)
                    details.push('Atk > Def')
                else if (member.relativePhysicalStats === -1)
                    details.push('Atk < Def')
                else if (member.relativePhysicalStats === 0)
                    details.push('Atk = Def')
            }
        } else if (member.trigger === 'use-item') {
            if (member.item) details.push(member.item.replace(/-/g, ' '))
        } else if (member.trigger === 'trade') {
            details.push(t('trade') || 'Trade')
            if (member.tradeSpecies)
                details.push(`${t('with') || 'with'} ${member.tradeSpecies}`)
            if (member.heldItem)
                details.push(
                    `${t('holding') || 'holding'} ${member.heldItem.replace(/-/g, ' ')}`
                )
        } else if (member.trigger === 'shed') {
            details.push(t('shed') || 'Shed')
        }

        return details.length > 0
            ? details.join(' + ')
            : member.trigger?.replace(/-/g, ' ')
    }

    if (failed)
        return (
            <button
                className="action-link"
                onClick={() => {
                    setFailed(false)
                    setAttempt((a) => a + 1)
                }}
            >
                {t('retry')}
            </button>
        )
    if (isLoadingEvolutions) return <p role="status">{t('loading')}</p>
    if (evolutionChain.length < 2) return null
    return (
        <section>
            <h2>{t('evolutionChain')}</h2>
            <ul className={styles.chain}>
                {evolutionChain.map((member) => (
                    <li key={member.id}>
                        <Link
                            href={'/pokemon/' + member.name + filters}
                            prefetch={false}
                            aria-current={
                                member.id === pokemon.id ? 'page' : undefined
                            }
                        >
                            {member.image && (
                                <Image
                                    src={member.image}
                                    alt=""
                                    width={76}
                                    height={76}
                                />
                            )}
                            <div>
                                <strong>
                                    {member.name.replaceAll('-', ' ')}
                                </strong>
                                <div className={styles.types}>
                                    {member.types.map((name) => (
                                        <TypeLabel name={name} key={name} />
                                    ))}
                                </div>
                                <small>{formatEvolutionDetail(member)}</small>
                            </div>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    )
}
function Abilities({ abilities }: { abilities: PokemonData['abilities'] }) {
    const { t } = useTranslate()
    const [selected, setSelected] = useState<AbilityDetail | null>(null)
    const [loading, setLoading] = useState('')
    const [failed, setFailed] = useState('')
    async function show(url: string) {
        if (loading) return
        setLoading(url)
        setFailed('')
        try {
            const response = await axios.get<AbilityDetail>(url)
            setSelected(response.data)
        } catch {
            setFailed(url)
        } finally {
            setLoading('')
        }
    }
    const effect = selected?.effect_entries.find(
        (e) => e.language.name === 'en'
    )
    const flavor = selected?.flavor_text_entries.find(
        (e) => e.language.name === 'en'
    )
    return (
        <section>
            <h2>{t('abilities')}</h2>
            <div className={styles.abilities}>
                {abilities.map(({ ability, is_hidden }) => (
                    <button
                        key={ability.name}
                        aria-disabled={!!loading}
                        aria-busy={loading === ability.url}
                        onClick={() => show(ability.url)}
                    >
                        <span>
                            {ability.name.replaceAll('-', ' ')}
                            {is_hidden && <small>{t('hiddenAbility')}</small>}
                            {failed === ability.url && (
                                <small>{t('retry')}</small>
                            )}
                        </span>
                        {loading === ability.url ? (
                            t('loading')
                        ) : (
                            <ChevronRight size={18} aria-hidden="true" />
                        )}
                    </button>
                ))}
            </div>
            {selected && (
                <GuideDialog
                    title={selected.name.replaceAll('-', ' ')}
                    isOpen
                    onOpenChange={(open) => {
                        if (!open) setSelected(null)
                    }}
                >
                    <p>
                        {t('generation')}{' '}
                        {selected.generation.name
                            .replace('generation-', '')
                            .toUpperCase()}
                    </p>
                    <Description
                        thai={thaiAbilities[selected.name]}
                        effect={effect?.short_effect || effect?.effect}
                        flavor={flavor?.flavor_text}
                    />
                    <section>
                        <h3>
                            {t('pokemonWithAbility')} ({selected.pokemon.length}
                            )
                        </h3>
                        <ul className="guide-names">
                            {selected.pokemon.map(({ pokemon, is_hidden }) => (
                                <li key={pokemon.name}>
                                    {pokemon.name.replaceAll('-', ' ')}
                                    {is_hidden &&
                                        ' (' + t('hiddenAbility') + ')'}
                                </li>
                            ))}
                        </ul>
                    </section>
                </GuideDialog>
            )}
        </section>
    )
}

const methods = ['levelUp', 'tmhm', 'other'] as const
function LearnedMoves({ moves }: { moves: PokemonMove[] }) {
    const { t, lang } = useTranslate()
    const [method, setMethod] = useState<(typeof methods)[number]>('levelUp')
    const [limit, setLimit] = useState(10)
    const groups = {
        levelUp: [] as { name: string; url: string; level: number }[],
        tmhm: [] as PokemonMove['move'][],
        other: [] as PokemonMove['move'][],
    }
    for (const { move, version_group_details: details } of moves) {
        const level = details.find(
            (d) => d.move_learn_method.name === 'level-up'
        )
        if (level)
            groups.levelUp.push({ ...move, level: level.level_learned_at })
        else if (details.some((d) => d.move_learn_method.name === 'machine'))
            groups.tmhm.push(move)
        else groups.other.push(move)
    }
    groups.levelUp.sort((a, b) => a.level - b.level)
    for (const group of [groups.tmhm, groups.other])
        group.sort((a, b) => a.name.localeCompare(b.name))
    const rows = groups[method]
    return (
        <section>
            <h2>{t('moves')}</h2>
            <div
                className={styles.methods}
                role="group"
                aria-label={t('moves')}
            >
                {methods.map((key) => (
                    <button
                        key={key}
                        aria-pressed={method === key}
                        onClick={() => {
                            setMethod(key)
                            setLimit(10)
                        }}
                    >
                        {t(key)} ({groups[key].length})
                    </button>
                ))}
            </div>
            {rows.length ? (
                <MoveList moves={rows.slice(0, limit)} />
            ) : (
                <p>{t('noMoves')}</p>
            )}
            {rows.length > limit && (
                <button
                    className={styles.more}
                    onClick={() => setLimit((count) => count + 10)}
                >
                    {lang === 'th' ? 'ดูท่าเพิ่มเติม' : 'Show more moves'}
                </button>
            )}
        </section>
    )
}

export default function PokemonDetail({ pokeName }: { pokeName: string }) {
    const { t } = useTranslate()
    const params = useSearchParams()
    const filters = listQuery(params.get('q'), Number(params.get('page')))
    const listHref = '/pokemon' + filters
    const [pokemon, setPokemon] = useState<PokemonData | null>(null)
    const [error, setError] = useState<'missing' | 'network' | null>(null)
    const [attempt, setAttempt] = useState(0)
    useEffect(() => {
        const controller = new AbortController()
        axios
            .get<PokemonData>(
                'https://pokeapi.co/api/v2/pokemon/' +
                    encodeURIComponent(pokeName.toLowerCase()),
                { signal: controller.signal }
            )
            .then(({ data }) => setPokemon(data))
            .catch((reason) => {
                if (!controller.signal.aborted)
                    setError(
                        axios.isAxiosError(reason) &&
                            reason.response?.status === 404
                            ? 'missing'
                            : 'network'
                    )
            })
        return () => controller.abort()
    }, [pokeName, attempt])

    if (error)
        return (
            <main className="not-found">
                {error === 'missing' ? (
                    <h1>{t('pokemonNotFound')}</h1>
                ) : (
                    <div role="alert">
                        <button
                            className="action-link"
                            onClick={() => {
                                setError(null)
                                setAttempt((n) => n + 1)
                            }}
                        >
                            {t('retry')}
                        </button>
                    </div>
                )}
                <Link href={listHref} className="action-link">
                    {t('pokelist')}
                </Link>
            </main>
        )
    if (!pokemon)
        return (
            <main className="page-layout" aria-busy="true">
                {t('loading')}
            </main>
        )
    const image =
        pokemon.sprites.other?.['official-artwork']?.front_default ||
        pokemon.sprites.other?.dream_world?.front_default ||
        pokemon.sprites.front_default
    return (
        <main className="page-layout">
            <div className={'page-panel max-w-5xl ' + styles.detail}>
                <Link href={listHref} className={styles.back}>
                    <ArrowLeft size={18} aria-hidden="true" />
                    {t('pokelist')}
                </Link>
                <div className={styles.summary}>
                    <section className={styles.identity}>
                        <div>
                            <span>#{String(pokemon.id).padStart(4, '0')}</span>
                            <h1>{pokemon.name.replaceAll('-', ' ')}</h1>
                            <div className={styles.types}>
                                {pokemon.types.map(({ type }) => (
                                    <TypeLabel
                                        key={type.name}
                                        name={type.name}
                                    />
                                ))}
                            </div>
                        </div>
                        {image && (
                            <Image
                                src={image}
                                alt={pokemon.name}
                                width={192}
                                height={192}
                                loading="eager"
                            />
                        )}
                    </section>
                    <section className={styles.stats}>
                        <h2>{t('baseStats')}</h2>
                        {pokemon.stats.map(({ base_stat, stat }) => (
                            <div key={stat.name}>
                                <span>{statNames[stat.name] || stat.name}</span>
                                <strong>{base_stat}</strong>
                                <div aria-hidden="true">
                                    <span
                                        style={{
                                            width:
                                                (base_stat / 255) * 100 + '%',
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                        <p>
                            {t('total')}{' '}
                            <strong>
                                {pokemon.stats.reduce(
                                    (sum, stat) => sum + stat.base_stat,
                                    0
                                )}
                            </strong>
                        </p>
                    </section>
                </div>
                <Abilities abilities={pokemon.abilities} />
                <Evolutions pokemon={pokemon} filters={filters} />
                <LearnedMoves moves={pokemon.moves} />
            </div>
        </main>
    )
}
