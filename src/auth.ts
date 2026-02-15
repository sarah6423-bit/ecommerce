import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { email } from "zod";
import { loginFailed, loginSuccess } from "./app/types/authInterface";



export const authOp: NextAuthOptions = {
    pages:{
        signIn: '/login'
    },
    providers: [
        Credentials({
            name: 'credentials',
            credentials:{
                email: { },
            password: { }
            },
             authorize: async (credentials)=>{
                const response = await fetch(`${process.env.API}/auth/signin`,{
                    method: 'POST',
                    body: JSON.stringify({
                        email:credentials?.email,
                        password:credentials?.password
                    }), 
                    headers: {
                        'Content-type':'application/json'
                    }
                })
                const payLoad: loginFailed | loginSuccess =await response.json()
                console.log(payLoad)


            if('token' in payLoad){
                return {
                id:payLoad.user.email, 
                user: payLoad.user,
                token: payLoad.token
            }
            }
            else{
                throw new Error('error')
            }
        }
        }, 
    )

    ],
    callbacks: {
        jwt:({token, user})=>{
            if(user){
                token.user = user.user
                token.token = user.token
            }
            return token
        },
        session:({session, token})=>{
            session.user = token.user
            return session
        }
    }
}