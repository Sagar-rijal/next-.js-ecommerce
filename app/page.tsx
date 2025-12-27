import { Product } from "@/types/product";

async function getProduct(): Promise<Product[]>{

  const res = await fetch("https://fakestoreapi.com/products");

  if(!res.ok){
    throw new Error
  }
}

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      hello 
    </div>
  );
}
