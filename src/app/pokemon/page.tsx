import { Suspense } from 'react'
import Pokemon from './Pokemon'

export default function Page() {
    return (
        <Suspense>
            <Pokemon />
        </Suspense>
    )
}
