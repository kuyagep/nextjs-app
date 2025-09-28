import { notFound, redirect } from "next/navigation";

// function getRandomInt(count: number){
//   return Math.floor(Math.random() * count);
// }

export default async function ProductReviews(params: {
  params: 
    Promise<{ productId: string,
      reviewId: string }>
    
  
}) {
  // const random = getRandomInt(2);
  // if (random === 1){
  //   throw new Error("Error loading review")
  // }
  const { productId, reviewId } = await params.params;
  if (parseInt(reviewId) > 1000) {
    // notFound();
    redirect("/product")
  }
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1 className="text-4xl font-bold">Product {productId} Reviews {reviewId}</h1>
    </main>
  );
}   