import { Suspense } from 'react'
import Moves from './Moves'

export default function Page() {
    return (
        <Suspense>
            <Moves />
        </Suspense>
    )
}
