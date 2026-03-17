// import React, {useState} from 'react'
// import authService from '../Appwrite/Services/Auth.js'
// import {Link ,useNavigate} from 'react-router-dom'
// import {login} from '../Store/authSlice.js'
// import {Button, Input, Logo} from './index.js'
// import {useDispatch} from 'react-redux'
// import {useForm} from 'react-hook-form'

// function Signup() {
//     const navigate = useNavigate()
//     const [error, setError] = useState("")
//     const dispatch = useDispatch()
//     const {register, handleSubmit} = useForm()

//     const create = async(data) => {
//         setError("")
//         try {
//             const userData = await authService.createAccount(data)
//             if (userData) {
//                 const userData = await authService.getCurrentUser()
//                 if(userData) dispatch(login(userData));
//                 navigate("/")
//             }
//         } catch (error) {
//             setError(error.message)
//         }
//     }

//   return (
//     <div className="flex items-center justify-center">
//             <div className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}>
//             <div className="mb-2 flex justify-center">
//                     <span className="inline-block w-full max-w-25">
//                         <Logo width="100%" />
//                     </span>
//                 </div>
//                 <h2 className="text-center text-2xl font-bold leading-tight">Sign up to create account</h2>
//                 <p className="mt-2 text-center text-base text-black/60">
//                     Already have an account?&nbsp;
//                     <Link
//                         to="/login"
//                         className="font-medium text-primary transition-all duration-200 hover:underline"
//                     >
//                         Sign In
//                     </Link>
//                 </p>
//                 {error && <p className="text-red-600 mt-8 text-center">{error}</p>}

//                 <form onSubmit={handleSubmit(create)}>
//                     <div className='space-y-5'>
//                         <Input
//                         label="Full Name: "
//                         placeholder="Enter your full name"
//                         {...register("name", {
//                             required: true,
//                         })}
//                         />
//                         <Input
//                         label="Email: "
//                         placeholder="Enter your email"
//                         type="email"
//                         {...register("email", {
//                             required: true,
//                             validate: {
//                                 matchPatern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
//                                 "Email address must be a valid address",
//                             }
//                         })}
//                         />
//                         <Input
//                         label="Password: "
//                         type="password"
//                         placeholder="Enter your password"
//                         {...register("password", {
//                             required: true,})}
//                         />
//                         <Button type="submit" className="w-full">
//                             Create Account
//                         </Button>
//                     </div>
//                 </form>
//             </div>

//     </div>
//   )
// }

// export default Signup
import React, { useState } from 'react'
import authService from '../Appwrite/Services/Auth.js'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../Store/authSlice.js'
import { Input, Logo } from './index.js'
import { useDispatch } from 'react-redux'
import { useForm } from 'react-hook-form'

// 🔽 NEW: shadcn UI components
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

function Signup() {

    const navigate = useNavigate()
    const [error, setError] = useState("")
    const dispatch = useDispatch()
    const { register, handleSubmit } = useForm()

    const create = async (data) => {
        setError("")
        try {
            const userData = await authService.createAccount(data)
            if (userData) {
                const userData = await authService.getCurrentUser()
                if (userData) dispatch(login(userData));
                navigate("/")
            }
        } catch (error) {
            setError(error.message)
        }
    }

    return (

        // 🔽 CHANGED: centered full screen layout
        <div className="flex items-center justify-center min-h-screen bg-slate-900">

            {/* 🔽 NEW: Card UI instead of plain div */}
            <Card className="w-full max-w-md shadow-xl">

                {/* 🔽 NEW: Card Header */}
                <CardHeader className="text-center">

                    <div className="flex justify-center mb-3">
                        <Logo width="80px" />
                    </div>

                    <CardTitle>Create an account</CardTitle>

                    <CardDescription>
                        Enter your details below to create your account
                    </CardDescription>

                    <p className="text-sm text-gray-500 mt-2">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="font-medium text-blue-600 hover:underline"
                        >
                            Sign In
                        </Link>
                    </p>

                </CardHeader>

                <CardContent>

                    {/* 🔽 ERROR display remains same */}
                    {error && <p className="text-red-600 text-center mb-4">{error}</p>}

                    {/* 🔽 LOGIC REMAINS SAME */}
                    <form onSubmit={handleSubmit(create)}>

                        <div className="space-y-4">

                            <Input
                                label="Full Name"
                                placeholder="Enter your full name"
                                {...register("name", {
                                    required: true,
                                })}
                            />

                            <Input
                                label="Email"
                                placeholder="Enter your email"
                                type="email"
                                {...register("email", {
                                    required: true,
                                    validate: {
                                        matchPatern: (value) =>
                                            /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                                            "Email address must be valid",
                                    }
                                })}
                            />

                            <Input
                                label="Password"
                                type="password"
                                placeholder="Enter your password"
                                {...register("password", {
                                    required: true,
                                })}
                            />

                            {/* 🔽 CHANGED: shadcn Button */}
                            <Button
                                type="submit"
                                className="w-full bg-black text-white font-bold py-2 transition duration-300 ease-in-out hover:bg-grey-800"
                            >
                                Create Account
                            </Button>

                        </div>

                    </form>

                </CardContent>

            </Card>
        </div>
    )
}

export default Signup


