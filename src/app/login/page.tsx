'use client'
import { Button } from '@/components/ui/button'
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { loginSchema } from '@/schema/loginSchema'
import { zodResolver } from '@hookform/resolvers/zod'
import { signIn } from 'next-auth/react'
import { useSearchParams } from 'next/navigation'
import React, { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { email } from 'zod'
import * as zod from 'zod'

export default function Login() {
  const [isLoading, setisLoading] = useState(false)
  const searchParams =  useSearchParams()
  const callbackUrl = searchParams.get('callback-url')
  const form = useForm({
    defaultValues:{
      email:'',
      password:''
    }, resolver: zodResolver(loginSchema), mode: 'onBlur'
  })
  async function submitForm(values:zod.infer<typeof loginSchema>){
    setisLoading(true)
    const response = await signIn('credentials',{
      email: values.email,
      password: values.password,
      callbackUrl: callbackUrl?? '/',
      redirect: false
    })
     if(response?.ok){
      toast.success('successfull login')
      window.location.href = response.url || '/'
    }else{
      toast.error('invalid email or password')
    } 
    setisLoading(false)
  }
  
  return <>
  
    <div className="bg-gray-300 rounded w-1/2 mx-auto p-5 mt-10 ">
    <h2 className='text-green-600 text-2xl font-bold'>Login</h2>
      <form onSubmit={form.handleSubmit(submitForm)}>

        <div className="mt-5">
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Email: </FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter your email"
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
        </div>

        <div className="mt-5">
          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Password: </FieldLabel>
                <Input
                type='password'
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter your password"
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
        </div>

        <Button disabled={isLoading} type='submit' className='w-full my-5'>Submit</Button>
      </form>
    </div>

  
  </>
}