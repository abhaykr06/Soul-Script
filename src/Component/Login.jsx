// import { useState } from "react"
// import React  from 'react'
// import {Link, useNavigate} from 'react-router-dom'
// import {login as authLogin} from '../Store/authSlice'
// import {Logo, Input, Button} from './index'
// import { useDispatch } from "react-redux"
// import {useForm} from 'react-hook-form'
// import authservice from "../Appwrite/Services/Auth"

// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// function Login() {
//     const navigate = useNavigate()
//     const dispatch = useDispatch()
//     const {register, handleSubmit} = useForm()
//     const [error, setError] = useState('')

//     const Login = async(data) => {
//         setError("")
//         try {
//             const session = await authservice.login(data);
//             if (session) {
//                 const userData = await authservice.getCurrentUser()
//                 if (userData) dispatch(authLogin(userData));
//                 navigate('/')
//             }
//         } catch (error) {
//             setError(error.message);
//         }
//     }


//     return (
//           <div
//     className='flex items-center justify-center w-full'
//     >
//         <div className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}>
//         <div className="mb-2 flex justify-center">
//                     <span className="inline-block w-full max-w-25">
//                         <Logo width="100%" />
//                     </span>
//         </div>
//         <h2 className="text-center text-2xl font-bold leading-tight">Sign in to your account</h2>
//         <p className="mt-2 text-center text-base text-black/60">
//                     Don&apos;t have any account?&nbsp;
//                     <Link
//                         to="/signup"
//                         className="font-medium text-primary transition-all duration-200 hover:underline"
//                     >
//                         Sign Up
//                     </Link>
//         </p>
//         {error && <p className="text-red-600 mt-8 text-center">{error}</p>}
//         <form onSubmit={handleSubmit(Login)} className='mt-8'>
//             <div className='space-y-5'>
//                 <Input
//                 label="Email: "
//                 placeholder="Enter your email"
//                 type="email"
//                 {...register("email", {
//                     required: true,
//                     validate: {
//                         matchPatern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
//                         "Email address must be a valid address",
//                     }
//                 })}
//                 />
//                 <Input
//                 label="Password: "
//                 type="password"
//                 placeholder="Enter your password"
//                 {...register("password", {
//                     required: true,
//                 })}
//                 />
//                 <Button
//                 type="submit"
//                 className="w-full"
//                 >Sign in</Button>
//             </div>
//         </form>
//         </div>
//     </div>
//     )
// }

// export default Login

import { useState } from "react"
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login as authLogin } from '../Store/authSlice'
import { Logo, Input, Button } from './index'
import { useDispatch } from "react-redux"
import { useForm } from 'react-hook-form'
import authservice from "../Appwrite/Services/Auth"

// 🔽 NEW UI imports (converted from TSX to JSX)
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

function Login() {

    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { register, handleSubmit } = useForm()
    const [error, setError] = useState('')

    const Login = async (data) => {
        setError("")
        try {
            const session = await authservice.login(data);
            if (session) {
                const userData = await authservice.getCurrentUser()
                if (userData) dispatch(authLogin(userData));
                navigate('/')
            }
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        // 🔽 CHANGED: Better centered layout
        <div className="flex items-center justify-center min-h-screen w-full bg-slate-900">

            {/* 🔽 CHANGED: Card based UI instead of plain div */}
            <Card className="w-full max-w-md shadow-xl">

                {/* 🔽 NEW: Card header section */}
                <CardHeader className="text-center">

                    <div className="flex justify-center mb-4">
                        <Logo width="80px" />
                    </div>

                    <CardTitle className="text-2xl font-bold">
                        Login to your account
                    </CardTitle>

                    <CardDescription>
                        Enter your email and password below to login
                    </CardDescription>

                </CardHeader>

                <CardContent>

                    {error && (
                        <p className="text-red-800 text-center mb-4">{error}</p>
                    )}

                    {/* 🔽 LOGIC REMAINS SAME */}
                    <form onSubmit={handleSubmit(Login)}>

                        <div className="space-y-4">

                            {/* 🔽 Existing Input component reused */}
                            <Input
                                label="Email"
                                className="font-bold"
                                placeholder="m@example.com"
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
                                className="font-bold"
                                type="password"
                                placeholder="Enter password"
                                {...register("password", {
                                    required: true,
                                })}
                            />

                            {/* 🔽 CHANGED: Button styling */}
                            <Button
                                type="submit"
                                className="w-full bg-blue-600 text-white py-2 rounded-md transition duration-300 ease-in-out hover:bg-blue-700 hover:shadow-lg font-bold"
                            >
                                Login
                            </Button>

                        </div>

                    </form>

                    {/* 🔽 CHANGED: Footer signup text */}
                    <p className="text-center text-sm mt-6 text-gray-600">
                        Don&apos;t have an account?{" "}
                        <Link
                            to="/signup"
                            className="font-medium text-blue-600 hover:underline"
                        >
                            Sign up
                        </Link>
                    </p>

                </CardContent>

            </Card>
        </div>
    )
}

export default Login
