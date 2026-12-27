export function listQuery(search: string | null, page: number) {
    const filters = new URLSearchParams()
    if (search) filters.set('q', search)
    if (Number.isSafeInteger(page) && page > 1)
        filters.set('page', String(page))
    return filters.size ? '?' + filters : ''
}
