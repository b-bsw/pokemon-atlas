import TableNature from '@/components/table/TableNature'
import PageBanner from '@/components/PageBanner'

const Page = () => {
    return (
        <main className="page-layout">
            <div className="page-panel max-w-5xl">
                <PageBanner path="/nature" />
                <TableNature />
            </div>
        </main>
    )
}

export default Page
