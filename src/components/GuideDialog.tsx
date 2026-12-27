'use client'

import {
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Button,
} from '@heroui/react'
import type { ReactNode } from 'react'
import { useTranslate } from '@/i18n/i18nContext'

type Props = {
    isOpen: boolean
    onOpenChange: (open: boolean) => void
    title: ReactNode
    children: ReactNode
}

export default function GuideDialog({
    isOpen,
    onOpenChange,
    title,
    children,
}: Props) {
    const { t } = useTranslate()
    return (
        <Modal
            disableAnimation
            isOpen={isOpen}
            onOpenChange={onOpenChange}
            scrollBehavior="inside"
            size="lg"
            classNames={{
                base: 'guide-dialog',
                closeButton: 'guide-close',
                header: 'guide-title',
                body: 'guide-body',
                footer: 'guide-footer',
            }}
        >
            <ModalContent>
                {(close) => (
                    <>
                        <ModalHeader>{title}</ModalHeader>
                        <ModalBody
                            tabIndex={0}
                            role="region"
                            aria-label={t('description')}
                        >
                            {children}
                        </ModalBody>
                        <ModalFooter>
                            <Button onPress={close} className="action-link">
                                {t('close')}
                            </Button>
                        </ModalFooter>
                    </>
                )}
            </ModalContent>
        </Modal>
    )
}

export function Description({
    effect,
    flavor,
}: {
    effect?: string
    flavor?: string
}) {
    const { t } = useTranslate()
    return (
        <>
            <section>
                <h3>{t('effect')}</h3>
                <p lang={effect ? 'en' : undefined}>
                    {effect || t('noDescription')}
                </p>
            </section>
            {flavor && (
                <section>
                    <h3>{t('description')}</h3>
                    <p lang="en">{flavor}</p>
                </section>
            )}
        </>
    )
}

export function PokemonNames({
    label,
    names,
}: {
    label: string
    names: string[]
}) {
    if (!names.length) return null
    return (
        <section>
            <h3>
                {label} ({names.length})
            </h3>
            <ul className="guide-names">
                {names.map((name) => (
                    <li key={name}>{name.replaceAll('-', ' ')}</li>
                ))}
            </ul>
        </section>
    )
}
