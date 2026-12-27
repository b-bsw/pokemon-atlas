'use client'

import type { FormEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowRight, Search } from 'lucide-react'
import { useTranslate } from '@/i18n/i18nContext'
import { items } from '@/utils/itemIconList'
import pikachu from './artwork/pikachu.svg'
import gengar from './artwork/gengar.svg'
import styles from './home.module.css'

const shortcuts = [
    { path: '/pokemon', label: 'home.pokedex', sprite: pikachu },
    { path: '/calculate', label: 'home.calculator', sprite: gengar },
]
const tools = items.filter(
    (item) => !shortcuts.some((shortcut) => shortcut.path === item.path)
)

export default function Home() {
    const { lang, t } = useTranslate()
    const router = useRouter()

    function searchPokemon(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        const query = String(new FormData(event.currentTarget).get('q') ?? '')
            .trim()
            .replace(/^#(?=\d+$)/, '')
        router.push(
            query ? `/pokemon?q=${encodeURIComponent(query)}` : '/pokemon'
        )
    }

    return (
        <main className={styles.home} lang={lang}>
            <div className={styles.content}>
                <div className={styles.heading}>
                    <h1>{t('home.title')}</h1>
                    <div>
                        <form
                            role="search"
                            action="/pokemon"
                            onSubmit={searchPokemon}
                        >
                            <Search
                                size={22}
                                strokeWidth={1.8}
                                aria-hidden="true"
                            />
                            <input
                                type="search"
                                name="q"
                                autoComplete="off"
                                autoCapitalize="none"
                                spellCheck={false}
                                placeholder={t('home.query')}
                                aria-label={t('home.query')}
                            />
                            <button type="submit" aria-label={t('home.search')}>
                                <ArrowRight size={23} aria-hidden="true" />
                            </button>
                        </form>
                        <div className={styles.examples}>
                            <span>{t('home.try')}</span>
                            <Link href="/pokemon?q=pikachu" prefetch={false}>
                                Pikachu
                            </Link>
                            <Link href="/pokemon?q=charizard" prefetch={false}>
                                Charizard
                            </Link>
                            <Link href="/pokemon?q=0025" prefetch={false}>
                                #025
                            </Link>
                        </div>
                    </div>
                </div>
                <nav aria-label={t('home.tools')}>
                    <div className={styles.shortcuts}>
                        {shortcuts.map(({ path, label, sprite }) => (
                            <Link key={path} href={path} prefetch={false}>
                                <Image src={sprite} alt="" loading="eager" />
                                <span>{t(label)}</span>
                                <ArrowRight size={26} aria-hidden="true" />
                            </Link>
                        ))}
                    </div>
                    <div className={styles.tools}>
                        {tools.map(({ path, icon: Icon, nameTrans }) => (
                            <Link key={path} href={path} prefetch={false}>
                                <Icon
                                    size={21}
                                    strokeWidth={1.8}
                                    aria-hidden="true"
                                />
                                <span>{t(`home.${nameTrans}`)}</span>
                            </Link>
                        ))}
                    </div>
                </nav>
            </div>
            <footer>
                <span>Poké Atlas © 2026</span>
                <span>{t('home.footer')}</span>
            </footer>
        </main>
    )
}
