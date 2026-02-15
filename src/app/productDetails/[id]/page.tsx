import { ProductItem } from '@/app/types/productInterface'
import React from 'react'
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
import { SkipBack } from 'lucide-react'
import { Span } from 'next/dist/trace'
import Slider from '@/app/_components/Slider/Slider'

type myProps = {
  params: {
    id: string
  }
}
export default async function ProductDetails(props: myProps) {
  let{id} =  await props.params

  let response = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
  let {data: singleProduct}: {data: ProductItem} = await response.json()
  console.log(singleProduct)
  return <>
  <div className='grid md:grid-cols-3 gap-5 items-center'>
    <div className='md:col-span-1'>
      <Slider images= {singleProduct.images}></Slider>
    </div>
    
    <div className='md:col-span-2'>
 <Card className="relative w-full p-10">
      <CardHeader>
        <CardAction>
          <Badge variant="secondary">{singleProduct.brand.name}</Badge>
        </CardAction>
        <CardTitle>{singleProduct.title.split(' ').splice(0,2).join('')}</CardTitle>
        <CardDescription>
          {singleProduct.description}
        </CardDescription>
        <CardDescription>
          {singleProduct.priceAfterDiscount} <span>after discount</span>
        </CardDescription>
        <CardDescription>
          {singleProduct.sold}<span>sold</span>
        </CardDescription>
        <CardDescription>
          <div className="flex justify-between">
            <span>{singleProduct.price} egp   </span>
            <span>{singleProduct.ratingsAverage} stars</span>
          </div>
        </CardDescription>
      </CardHeader>

      <CardFooter className="flex justify-between">
    
         <Button className="">Add to cart</Button>
       <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
       </svg>


      </CardFooter>
    </Card>
    </div>
  </div>
  </>
}
