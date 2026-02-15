'use client'

import { ProductItem } from "@/app/types/productInterface"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from "next/image"
import { useSession } from "next-auth/react"

export function ProductCard({prod}:{prod:ProductItem}) {
  const { data: session } = useSession()
//  fix the error!!!!!!
 /*  async function addToCart() {
    if (!session?.user?.token) {
      alert("You must login first")
      return
    }

    let response = await fetch(
      "https://ecommerce.routemisr.com/api/v1/cart",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          token: session.user.token,
        },
        body: JSON.stringify({
          productId: prod._id,
        }),
      }
    )

    let data = await response.json()
    console.log(data)
  } */

  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0">
     <Link href={`/productDetails/${prod._id}`}>
        <Image
        src={prod.imageCover}
        alt={prod.title}
        width={200}
        height={300}
        className="w-full object-cover"
      />
      <CardHeader>
        <CardAction>
          <Badge variant="secondary">{prod.brand.name}</Badge>
        </CardAction>
        <CardTitle>{prod.title.split(' ').splice(0,2).join('')}</CardTitle>
        <CardDescription>
          <div className="flex justify-between">
            <span>{prod.price} egp   </span>
            <span>{prod.ratingsAverage} stars</span>
          </div>
        </CardDescription>
      </CardHeader>
     </Link>

      <CardFooter className="flex justify-between">
    
         <Button /* onClick={addToCart} */ className="">Add to cart</Button>
       <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
       </svg>


      </CardFooter>
    </Card>
  )
}
