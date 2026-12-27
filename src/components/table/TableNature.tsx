'use client'

import { useTranslate } from '@/i18n/i18nContext'
import styles from './reference.module.css'

const stats = [
    'stat.attack',
    'stat.defense',
    'stat.spAtk',
    'stat.spDef',
    'stat.speed',
]
// Rows increase a stat, columns decrease it. The diagonal is neutral.
const natures = [
    ['Hardy', 'Lonely', 'Adamant', 'Naughty', 'Brave'],
    ['Bold', 'Docile', 'Impish', 'Lax', 'Relaxed'],
    ['Modest', 'Mild', 'Bashful', 'Rash', 'Quiet'],
    ['Calm', 'Gentle', 'Careful', 'Quirky', 'Sassy'],
    ['Timid', 'Hasty', 'Jolly', 'Naive', 'Serious'],
]
const alphabetical = natures
    .flatMap((row, up) => row.map((name, down) => ({ name, up, down })))
    .sort((a, b) => a.name.localeCompare(b.name))

export default function TableNature() {
    const { t, lang } = useTranslate()
    const neutral = lang === 'th' ? 'ไม่มีผลต่อค่าสถานะ' : 'No stat changes'
    return (
        <>
            <table className={styles.matrix} aria-label={t('nature')}>
                <thead>
                    <tr>
                        <th>{t('nature')}</th>
                        {stats.map((stat) => (
                            <th scope="col" key={stat}>
                                − {t(stat)}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {natures.map((row, i) => (
                        <tr key={stats[i]}>
                            <th scope="row">+ {t(stats[i])}</th>
                            {row.map((name, j) => (
                                <td
                                    key={name}
                                    className={
                                        i === j ? styles.neutral : undefined
                                    }
                                >
                                    {name}
                                    {i === j && (
                                        <span className="sr-only">
                                            {' '}
                                            {neutral}
                                        </span>
                                    )}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
            <p className={styles.key}>
                {lang === 'th'
                    ? 'แถวคือค่าที่เพิ่มขึ้น คอลัมน์คือค่าที่ลดลง ช่องสีม่วงอ่อนไม่เปลี่ยนค่าสถานะ'
                    : 'Rows show the increased stat and columns show the decreased stat. Highlighted natures are neutral.'}
            </p>
            <table className={styles.natures} aria-label={t('nature')}>
                <thead>
                    <tr>
                        <th scope="col">{t('nature')}</th>
                        <th scope="col">
                            {lang === 'th' ? 'เพิ่มขึ้น' : 'Increases'}
                        </th>
                        <th scope="col">
                            {lang === 'th' ? 'ลดลง' : 'Decreases'}
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {alphabetical.map(({ name, up, down }) => (
                        <tr key={name}>
                            <th scope="row">{name}</th>
                            {up === down ? (
                                <td className={styles.neutral} colSpan={2}>
                                    {neutral}
                                </td>
                            ) : (
                                <>
                                    <td>
                                        <span aria-hidden="true">
                                            {lang === 'th'
                                                ? 'เพิ่ม'
                                                : 'Increases'}{' '}
                                        </span>
                                        {t(stats[up])}
                                    </td>
                                    <td>
                                        <span aria-hidden="true">
                                            {lang === 'th'
                                                ? 'ลด'
                                                : 'Decreases'}{' '}
                                        </span>
                                        {t(stats[down])}
                                    </td>
                                </>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    )
}
