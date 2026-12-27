'use client'

import Link from 'next/link'
import { useTranslate } from '@/i18n/i18nContext'

export default function NotFound() {
    const { lang } = useTranslate()
    return (
        <main className="not-found">
            <strong>404</strong>
            <h1>{lang === 'th' ? 'ไม่พบหน้านี้' : 'Page not found'}</h1>
            <Link href="/" className="action-link">
                {lang === 'th' ? 'กลับหน้าแรก' : 'Return home'}
            </Link>
        </main>
    )
}
