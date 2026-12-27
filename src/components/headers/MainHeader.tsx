'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useTranslate } from '@/i18n/i18nContext'
import useDarkMode from '@/hooks/useDarkMode'
import { items } from '@/utils/itemIconList'

export default function MainHeader() {
    const pathname = usePathname()
    const [menuOpen, setMenuOpen] = useState(false)
    const { t, lang, setLang } = useTranslate()
    const { theme, setTheme } = useDarkMode()

    const menuButton = useRef<HTMLButtonElement>(null)
    const header = useRef<HTMLElement>(null)
    const tool = items.find(({ path }) => pathname === path)
    const pokemon = pathname.match(/^\/pokemon\/([a-z0-9-]+)$/i)?.[1]
    const title = pokemon
        ? pokemon
              .replaceAll('-', ' ')
              .replace(/\b\w/g, (c) => c.toUpperCase()) +
          ' · ' +
          t('pokelist')
        : tool
          ? t(tool.nameTrans)
          : pathname === '/'
            ? t('home.title')
            : lang === 'th'
              ? 'ไม่พบหน้านี้'
              : 'Page not found'

    useEffect(() => {
        if (!menuOpen) return
        function dismiss(event: Event) {
            if (
                event.target instanceof Node &&
                !header.current?.contains(event.target)
            ) {
                setMenuOpen(false)
            }
        }
        document.addEventListener('focusin', dismiss)
        document.addEventListener('pointerdown', dismiss)
        return () => {
            document.removeEventListener('focusin', dismiss)
            document.removeEventListener('pointerdown', dismiss)
        }
    }, [menuOpen])

    const links = items.map(({ icon: Icon, nameTrans, path }) => {
        const active = pathname === path || pathname.startsWith(path + '/')
        return (
            <Link
                key={path}
                href={path}
                prefetch={false}
                className="nav-link"
                aria-current={active ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
            >
                <Icon size={17} aria-hidden="true" />
                {t(nameTrans)}
            </Link>
        )
    })
    const navigation = lang === 'th' ? 'เมนูหลัก' : 'Main navigation'

    return (
        <header
            ref={header}
            className="site-header"
            onKeyDown={(event) => {
                if (event.key === 'Escape' && menuOpen) {
                    setMenuOpen(false)
                    menuButton.current?.focus()
                }
            }}
        >
            <title>{title + ' | Poké Atlas'}</title>
            <div className="site-header-inner">
                <Link
                    href="/"
                    className="brand"
                    onClick={() => setMenuOpen(false)}
                    aria-label={
                        lang === 'th' ? 'หน้าแรก Poké Atlas' : 'Poké Atlas home'
                    }
                >
                    <span className="brand-mark" aria-hidden="true">
                        <span />
                    </span>
                    <strong>POKÉ ATLAS</strong>
                </Link>
                <nav className="desktop-nav" aria-label={navigation}>
                    {links}
                </nav>
                <div className="header-actions">
                    <div
                        className="language-switch"
                        role="group"
                        aria-label={t('language.switch')}
                    >
                        <button
                            type="button"
                            onClick={() => setLang('th')}
                            aria-pressed={lang === 'th'}
                        >
                            TH
                        </button>
                        <button
                            type="button"
                            onClick={() => setLang('en')}
                            aria-pressed={lang === 'en'}
                        >
                            EN
                        </button>
                    </div>
                    <button
                        type="button"
                        className="icon-action"
                        onClick={() =>
                            setTheme(theme === 'dark' ? 'light' : 'dark')
                        }
                        aria-label={
                            lang === 'th'
                                ? theme === 'dark'
                                    ? 'ใช้โหมดสว่าง'
                                    : 'ใช้โหมดมืด'
                                : theme === 'dark'
                                  ? 'Switch to light mode'
                                  : 'Switch to dark mode'
                        }
                    >
                        {theme === 'dark' ? (
                            <Sun size={18} />
                        ) : (
                            <Moon size={18} />
                        )}
                    </button>
                    <button
                        type="button"
                        ref={menuButton}
                        aria-controls={menuOpen ? 'mobile-menu' : undefined}
                        className="icon-action menu-toggle"
                        onClick={() => setMenuOpen((open) => !open)}
                        aria-label={
                            lang === 'th'
                                ? menuOpen
                                    ? 'ปิดเมนู'
                                    : 'เปิดเมนู'
                                : menuOpen
                                  ? 'Close menu'
                                  : 'Open menu'
                        }
                        aria-expanded={menuOpen}
                    >
                        {menuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>
            {menuOpen && (
                <nav
                    id="mobile-menu"
                    className="mobile-nav"
                    aria-label={navigation}
                >
                    {links}
                </nav>
            )}
        </header>
    )
}
