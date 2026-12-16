
"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { signIn } from "@/lib/auth/auth-client"
import Link from "next/link"
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignIn(){

  const [email,SetEmail] = useState("")
  const [password,SetPassword] = useState("")
  const [error,SetError] = useState("")
  const [loading,SetLoading] = useState(false);

  const router = useRouter();

  async function handelSubmit( e: React.FormEvent){

      e.preventDefault();
      SetError("")
      SetLoading(true);

      try{

          const result = await signIn.email({
            
             email,
             password

          });

          if(result.error){

              SetError(result.error.message ?? "failed to sign in")
          } else{
              router.push("/dashboard")

              
          }

          
      }catch(err){
          SetError("an unexpected error occurred");


      }finally{
          SetLoading(false)

      }
  }



    return(

      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4">

       

       <Card className="w-full max-w-md border-border bg-[#22252A] shadow-lg">

        <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-semibold text-white">
                 Sign in
            </CardTitle>

            <CardDescription className="text-muted-foreground">
            Enter your credentials to access your account
            </CardDescription>
        </CardHeader>

        <form onSubmit={handelSubmit} className="space-y-4">

            <CardContent className="space-y-4">
                {error && <p className="rounded-[8px] border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-red-300">{error}</p>}
                
                <div className="space-y-2">

                    <Label htmlFor="email">Email</Label>
                    <Input id="email" placeholder="you@example.com" type="email" value={email} onChange={(e)=>SetEmail(e.target.value)} required/>
                </div>
                <div className="space-y-2">

                    <Label htmlFor="password">Password</Label>
                    <Input id="password" placeholder="Enter your password" type="password"   value={password}
                onChange={(e) => SetPassword(e.target.value)} minLength={8 }required/>
                </div>

            </CardContent>

            <CardFooter className="flex flex-col space-y-4">
                <Button type="submit" className="w-full" disabled={loading}>{loading ? "Signing in..." : "Sign in"}</Button>
                <p className="text-center text-sm text-muted-foreground">Dont have an account? <Link href="/sign-up" className="font-medium text-[#4C8DF6] hover:underline">Sign up</Link></p>
            </CardFooter>
        </form>
       </Card>
    </div>
    )
}
