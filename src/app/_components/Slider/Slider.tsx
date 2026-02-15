'use client'
import React from 'react'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Image from 'next/image'
import Autoplay from 'embla-carousel-autoplay'

export default function Slider({images}:{images: string[]}) {
  return <>
  <Carousel 
  plugins={[
        Autoplay({
          delay: 2000,
        }),
      ]}
  opts={{
    loop: true,
  }}>
    
  <CarouselContent>
        {images.map((src)=>{return  <CarouselItem>
            <Image className='w-full' src={src} alt={src}
        width={300} height={400} />
        </CarouselItem>})}
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>
  </>
}
