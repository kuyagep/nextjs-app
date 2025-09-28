export default async function Docs(params: {
    params: Promise<{
        slug: string[]
    }>
}) {
    const  slug  = (await params.params).slug;
    if (slug?.length === 2) {
      return  <h1>Viewing feature {slug[0]} and concept {slug[1]}</h1>
    } else if (slug?.length === 1) {
       return <h1>Viewing feature {slug[0]} </h1>
    }
    return (
        <main className="flex min-h-screen flex-col items-center justify-between p-24">
            <h1 className="text-4xl font-bold"> Docs Page</h1>
        </main>
    );
}