import { Search } from 'lucide-react'
import { Input } from '@heroui/react'

type Props = {
    label: string
    value: string
    onChange: (value: string) => void
}

export default function GuideSearch({ label, value, onChange }: Props) {
    return (
        <Input
            isClearable
            aria-label={label}
            placeholder={label}
            startContent={
                <Search
                    size={21}
                    aria-hidden="true"
                    className="shrink-0 text-[var(--muted)]"
                />
            }
            value={value}
            onValueChange={onChange}
            onClear={() => onChange('')}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck="false"
            classNames={{ innerWrapper: 'gap-3', inputWrapper: 'px-4' }}
        />
    )
}
