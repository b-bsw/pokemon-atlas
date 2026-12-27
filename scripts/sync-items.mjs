// Rebuild the search index off the request path. Only write after every batch succeeds.
import { writeFile } from 'node:fs/promises'
import { format } from 'prettier'

async function read(url) {
    const response = await fetch(url, { signal: AbortSignal.timeout(20000) })
    if (!response.ok) throw new Error(`${response.status} ${url}`)
    return response.json()
}

const { items } = await read(
    'https://pokeapi.co/api/v2/item-category/held-items'
)
items.sort((a, b) => a.name.localeCompare(b.name))
const rows = []
for (let i = 0; i < items.length; i += 8) {
    const batch = await Promise.all(
        items.slice(i, i + 8).map(({ url }) => read(url))
    )
    for (const item of batch) {
        const entry = item.effect_entries.find((e) => e.language.name === 'en')
        const flavor = item.flavor_text_entries.find(
            (e) => e.language.name === 'en'
        )
        rows.push({
            name: item.name,
            effect:
                entry?.short_effect ||
                entry?.effect ||
                flavor?.text.replace(/\s+/g, ' ') ||
                '',
            sprite: item.sprites.default?.split('/').pop() ?? null,
        })
    }
}
if (
    !rows.length ||
    new Set(rows.map((item) => item.name)).size !== items.length
)
    throw new Error('Invalid held item index')
await writeFile(
    new URL('../src/app/items/held-items.json', import.meta.url),
    await format(JSON.stringify(rows), { parser: 'json', tabWidth: 4 })
)
console.log('Indexed', rows.length, 'held items')
