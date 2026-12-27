import Image from 'next/image'
import iconElements from '@/components/icons'
import { useTranslate } from '@/i18n/i18nContext'

export default function TypeLabel({ name }: { name: string }) {
    const { t } = useTranslate()
    const type = name.toLowerCase()
    const icon = iconElements(type)
    return (
        <span className="type-label">
            {icon && (
                <span className={'type-' + type}>
                    <Image src={icon} alt="" width={16} height={16} />
                </span>
            )}
            {t(type)}
        </span>
    )
}
