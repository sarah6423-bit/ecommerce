import { authOp } from "@/auth";
import NextAuth from "next-auth";


const handler = NextAuth(authOp)
export {
    handler as GET , handler as POST
}