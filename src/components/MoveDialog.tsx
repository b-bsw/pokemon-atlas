import GuideDialog, { Description, PokemonNames } from './GuideDialog'
import TypeLabel from './TypeLabel'
import { useTranslate } from '@/i18n/i18nContext'

export type MoveDetail = {
    name: string
    type: { name: string }
    damage_class: { name: string }
    power: number | null
    accuracy: number | null
    pp: number
    priority: number
    effect_entries: {
        effect: string
        short_effect: string
        language: { name: string }
    }[]
    flavor_text_entries: { flavor_text: string; language: { name: string } }[]
    learned_by_pokemon: { name: string }[]
    generation: { name: string }
    target: { name: string }
}

type Props = {
    move: MoveDetail | null
    isOpen: boolean
    onOpenChange: (open: boolean) => void
}

export default function MoveDialog({ move, isOpen, onOpenChange }: Props) {
    const { t } = useTranslate()
    if (!move) return null
    const entry = move.effect_entries.find((e) => e.language.name === 'en')
    const flavor = move.flavor_text_entries.find(
        (e) => e.language.name === 'en'
    )
    const fields = [
        [t('type'), <TypeLabel key="type" name={move.type.name} />],
        [t('category'), t(move.damage_class.name)],
        [t('power'), move.power ?? '–'],
        [t('accuracy'), move.accuracy == null ? '–' : move.accuracy + '%'],
        ['PP', move.pp],
        [
            t('priority'),
            move.priority >= 0 ? '+' + move.priority : move.priority,
        ],
        [
            t('generation'),
            move.generation.name.replace('generation-', '').toUpperCase(),
        ],
        [t('target'), move.target.name.replaceAll('-', ' ')],
    ] as const

    return (
        <GuideDialog
            isOpen={isOpen}
            onOpenChange={onOpenChange}
            title={move.name.replaceAll('-', ' ')}
        >
            <dl className="guide-facts">
                {fields.map(([label, value]) => (
                    <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                    </div>
                ))}
            </dl>
            <Description
                effect={entry?.short_effect || entry?.effect}
                flavor={flavor?.flavor_text}
            />
            <PokemonNames
                label={t('learnedByPokemon')}
                names={move.learned_by_pokemon.map((p) => p.name)}
            />
        </GuideDialog>
    )
}
