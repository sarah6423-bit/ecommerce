"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { toast } from "react-hot-toast"
import Image from "next/image"
import { useSession } from "next-auth/react"

type CartItem = {
  _id: string
  product: {
    title: string
    price: number
    imageCover: string
  }
  quantity: number
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const { data: session } = useSession()

  //too much errors try using google and check again
  async function fetchCart() {
    setLoading(true)
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API}/cart`,
        { headers: { Authorization: `Bearer ${session?.token}` } }
      )
      const data = await res.json()
      if (res.ok) setCartItems(data.data?.items || [])
    } catch (err) {
      toast.error("Failed to load cart")
    }
    setLoading(false)
  }

  async function removeItem(id: string) {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API}/cart/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${session?.token}` }
      })
      if (res.ok) {
        toast.success("Removed item")
        fetchCart()
      }
    } catch (err) {
      toast.error("Error removing item")
    }
  }

  useEffect(() => {
    if (session) fetchCart()
  }, [session])

  const total = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">Your Cart</h1>

      {loading && <p>Loading...</p>}
      {!loading && cartItems.length === 0 && (
        <p className="text-center text-gray-500">Your cart is empty.</p>
      )}

      {cartItems.map((item) => (
        <div
          key={item._id}
          className="flex items-center gap-4 border rounded-lg p-4"
        >
          <Image
            src={item.product.imageCover}
            alt={item.product.title}
            width={80}
            height={80}
            className="rounded-md"
          />
          <div className="flex-1">
            <h2 className="font-semibold text-lg">{item.product.title}</h2>
            <p className="text-sm text-gray-600">
              Price: <span className="font-medium">{item.product.price} EGP</span>
            </p>
            <p className="text-sm text-gray-600">
              Quantity: <span className="font-medium">{item.quantity}</span>
            </p>
            <p className="text-sm text-gray-600">
              Subtotal:{" "}
              <span className="font-medium">
                {item.product.price * item.quantity} EGP
              </span>
            </p>
          </div>
          <Button
            variant="destructive"
            onClick={() => removeItem(item._id)}
          >
            Remove
          </Button>
        </div>
      ))}

      {cartItems.length > 0 && (
        <>
          <Separator />
          <div className="flex justify-between items-center">
            <p className="text-xl font-semibold">Total:</p>
            <p className="text-xl font-semibold">{total} EGP</p>
          </div>

          <Button className="w-full">Proceed to Checkout</Button>
        </>
      )}
    </div>
  )
}
