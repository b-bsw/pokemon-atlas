'use client'

import { useTranslate } from '@/i18n/i18nContext'
import type { ReactNode } from 'react'
import { items } from '@/utils/itemIconList'

const copy: Record<string, [string, string]> = {
    '/pokemon': [
        'ค้นหาข้อมูล ค่าสถานะ และสายวิวัฒนาการ',
        'Find Pokémon, stats, and evolutions',
    ],
    '/moves': [
        'ค้นหาท่าโจมตีและดูรายละเอียดที่จำเป็น',
        'Search moves and compare the details that matter',
    ],
    '/items': [
        'สำรวจไอเทมถือและผลการใช้งาน',
        'Explore held items and their effects',
    ],
    '/calculate': [
        'เลือกได้ 1 หรือ 2 ธาตุ แตะซ้ำเพื่อยกเลิก',
        'Choose one or two types. Tap again to deselect.',
    ],
    '/elements': [
        'ดูความสัมพันธ์ของทั้ง 18 ธาตุในที่เดียว',
        'Explore matchups across all 18 types',
    ],
    '/nature': [
        'ดู Nature ที่เพิ่มและลดค่าสถานะ',
        'Find the nature for the stats you need',
    ],
}

export default function PageBanner({
    path,
    children,
}: {
    path: string
    children?: ReactNode
}) {
    const { lang, t } = useTranslate()
    const item = items.find((entry) => entry.path === path)
    if (!item) return null
    return (
        <div className="page-banner">
            <div>
                <h1>{t(item.nameTrans)}</h1>
                <p>{copy[path][lang === 'th' ? 0 : 1]}</p>
            </div>
            {children}
        </div>
    )
}
