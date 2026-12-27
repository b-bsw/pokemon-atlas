'use client'

import typeChart from '@/libs/DataElement'
import TypeLabel from '@/components/TypeLabel'
import { useTranslate } from '@/i18n/i18nContext'
import styles from './reference.module.css'

const columns = [
    ['strongAgainst', 'strongAgainst'],
    ['weakAgainst', 'weak'],
    ['resists', 'resistant'],
    ['noEffectFrom', 'noEffectFrom'],
] as const

export default function TablePokemon() {
    const { t } = useTranslate()
    return (
        <table className={styles.chart} aria-label={t('tableem')}>
            <thead>
                <tr>
                    <th scope="col">{t('type')}</th>
                    {columns.map(([key, label]) => (
                        <th scope="col" key={key}>
                            {t(label)}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {typeChart.map((type) => (
                    <tr key={type.name}>
                        <th scope="row">
                            <TypeLabel name={type.name} />
                        </th>
                        {columns.map(([key, label]) => (
                            <td key={key}>
                                <span aria-hidden="true">{t(label)}</span>
                                <span>
                                    {type[key]
                                        .map((name) => t(name))
                                        .join(', ') || '–'}
                                </span>
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    )
}
