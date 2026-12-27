import { useEffect, useRef, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useTranslate } from '@/i18n/i18nContext'

type Props = {
    page: number
    total: number
    onChange: (page: number) => void
    children: ReactNode
}

export default function GuidePagination({
    page,
    total,
    onChange,
    children,
}: Props) {
    const { lang } = useTranslate()
    const results = useRef<HTMLDivElement>(null)
    const requested = useRef<number | null>(null)
    const thai = lang === 'th'
    const label = thai
        ? `หน้า ${page} จาก ${total}`
        : `Page ${page} of ${total}`
    const pages = [...new Set([1, page - 1, page, page + 1, total])].filter(
        (n) => n > 0 && n <= total
    )

    function change(n: number) {
        if (page === n) return
        requested.current = n
        onChange(n)
    }
    // Only move focus after a pagination action, never when typing in search.
    useEffect(() => {
        if (requested.current !== page) return
        requested.current = null
        results.current?.focus({ preventScroll: true })
        results.current?.scrollIntoView({ block: 'start' })
    }, [page])

    if (total < 2) return children
    return (
        <>
            <div
                role="region"
                className="guide-results"
                ref={results}
                tabIndex={-1}
                aria-label={label}
            >
                {children}
            </div>
            <nav
                className="atlas-pagination"
                aria-label={thai ? 'เปลี่ยนหน้า' : 'Pagination'}
            >
                <ul>
                    <li>
                        <button
                            type="button"
                            disabled={page === 1}
                            aria-label={thai ? 'หน้าก่อนหน้า' : 'Previous page'}
                            onClick={() => change(page - 1)}
                        >
                            <ChevronLeft aria-hidden="true" size={18} />
                        </button>
                    </li>
                    {pages.map((n) => (
                        <li
                            key={n}
                            className={
                                n !== 1 && n !== page && n !== total
                                    ? 'neighbor'
                                    : undefined
                            }
                        >
                            <button
                                type="button"
                                aria-label={(thai ? 'หน้า ' : 'Page ') + n}
                                aria-current={page === n ? 'page' : undefined}
                                onClick={() => change(n)}
                            >
                                {n}
                            </button>
                        </li>
                    ))}
                    <li>
                        <button
                            type="button"
                            disabled={page === total}
                            aria-label={thai ? 'หน้าถัดไป' : 'Next page'}
                            onClick={() => change(page + 1)}
                        >
                            <ChevronRight aria-hidden="true" size={18} />
                        </button>
                    </li>
                </ul>
            </nav>
        </>
    )
}
