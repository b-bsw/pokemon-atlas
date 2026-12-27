import PokemonDetail from './pokemonDetail'

export default async function Page({
    params,
}: {
    params: Promise<{ name: string }>
}) {
    const { name } = await params
    return <PokemonDetail key={name} pokeName={name} />
}
