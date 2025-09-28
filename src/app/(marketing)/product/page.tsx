import Link from "next/link";

export default async function Product({ params }: { params: Promise<{ productId: string }> }) {
    const  productId  = 100;
    return (
       <>
            <main className="flex min-h-screen flex-col items-center justify-between p-24">
              
                
                <h1 className="text-4xl font-bold">Product Details List</h1>

                <Link href="/product/1">Product 1</Link>
                <Link href="/product/2">Product 2</Link>
                <Link href="/product/3" replace>Product 3</Link>
                <Link href={`/product/${productId}`}>Product {productId}</Link>
            </main>
       </>
    );
}