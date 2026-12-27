import GuideDialog, { Description, PokemonNames } from './GuideDialog'
import TypeLabel from './TypeLabel'
import { useTranslate } from '@/i18n/i18nContext'
import translations from '@/i18n/effects/moves.th.json'

const thaiEffects: Record<string, string> = translations
const targets: Record<string, string> = {
    'specific-move': 'ท่าที่กำหนด',
    'selected-pokemon-me-first': 'โปเกมอนที่เลือก',
    ally: 'เพื่อนร่วมทีม',
    'users-field': 'สนามฝ่ายเรา',
    'user-or-ally': 'ผู้ใช้หรือเพื่อน',
    'opponents-field': 'สนามฝ่ายตรงข้าม',
    user: 'ผู้ใช้',
    'random-opponent': 'สุ่มฝ่ายตรงข้าม',
    'all-other-pokemon': 'ทุกตัวยกเว้นผู้ใช้',
    'selected-pokemon': 'โปเกมอนที่เลือก',
    'all-opponents': 'ฝ่ายตรงข้ามทุกตัว',
    'entire-field': 'ทั้งสนาม',
    'user-and-allies': 'ผู้ใช้และเพื่อน',
    'all-pokemon': 'โปเกมอนทุกตัว',
    'all-allies': 'เพื่อนทุกตัว',
    'fainting-pokemon': 'โปเกมอนที่หมดสติ',
}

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
    const { t, lang } = useTranslate()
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
        [
            t('target'),
            (lang === 'th' && targets[move.target.name]) ||
                move.target.name.replaceAll('-', ' '),
        ],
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
                thai={thaiEffects[move.name]}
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
