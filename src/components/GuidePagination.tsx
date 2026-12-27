import { Pagination } from '@heroui/react'

type Props = { page: number; total: number; onChange: (page: number) => void }

export default function GuidePagination({ page, total, onChange }: Props) {
    if (total < 2) return null
    return (
        <Pagination
            className="mx-auto max-w-full"
            isCompact
            showControls
            siblings={0}
            page={page}
            total={total}
            onChange={onChange}
            classNames={{
                wrapper: 'atlas-pagination',
                item: 'atlas-pagination-item',
                cursor: 'atlas-pagination-current',
                prev: 'atlas-pagination-item',
                next: 'atlas-pagination-item',
            }}
        />
    )
}
