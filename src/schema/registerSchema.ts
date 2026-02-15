import { zodResolver } from "@hookform/resolvers/zod"
import * as zod from "zod"

export const schema = zod.object({
  name:zod.string().nonempty('name is required').min(2, 'min char is 2').max(6,'max char is 6'),

  email:zod.string().nonempty('email is required').regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    'invalid email'
  ),

  password:zod.string().nonempty('password is required').regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d\s]).{8,}$/,
      'invalid password'
    ),

  rePassword:zod.string().nonempty('password is required'),

  phone: zod.string().nonempty('phone is required').regex(/^(?:\+2?01|01|00201)[0125]\d{8}$/,
    'invalid phone number'
  )

  

}).refine((data)=>data.password === data.rePassword, {
  path:['rePassword'], message:'invalid password'
  })