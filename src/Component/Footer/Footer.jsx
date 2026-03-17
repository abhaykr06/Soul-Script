import React from 'react'
import {Link} from 'react-router-dom'
import Logo from '../Logo'
import { FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";

function Footer() {
    return (
        //<section className="relative overflow-hidden py-10 bg-gray-400 border border-t-2 border-t-black">
        <section className="relative overflow-hidden py-12 bg-gray-900 border-t border-gray-700">
            <div className="relative z-10 mx-auto max-w-7xl px-6">
                <div className="-m-6 flex flex-wrap">
                    <div className="w-full p-6 md:w-1/2 lg:w-5/12">
                        <div className="flex h-full flex-col justify-between">
                            <div className="mb-4 inline-flex items-center">
                                <Logo width="100px" />
                            </div>
                            {/* ✅ ADD: small tagline */}
                            <p className="text-gray-400 text-sm mb-4">
                                A space where words become art.
                            </p>
                            <div>
                                <p className="text-sm text-gray-500">
                                    &copy; Copyright 2025. All Rights Reserved by Abhaykumar.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="w-full p-6 md:w-1/2 lg:w-2/12">
                        <div className="h-full">
                            <h3 className="mb-6 text-xs font-semibold uppercase text-gray-400">
                                Company
                            </h3>
                            <ul>
                                <li className="mb-3">
                                    <Link
                                        className=" text-gray-300 hover:text-white text-sm"
                                        to="/"
                                    >
                                        Features
                                    </Link>
                                </li>
                                <li className="mb-3">
                                    <Link
                                        className=" text-gray-300 hover:text-white text-sm"
                                        to="/"
                                    >
                                        Pricing
                                    </Link>
                                </li>
                                <li className="mb-3">
                                    <Link
                                        className=" text-gray-300 hover:text-white text-sm"
                                        to="/"
                                    >
                                        Affiliate Program
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        className=" text-gray-300 hover:text-white text-sm"
                                        to="/"
                                    >
                                        Press Kit
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="w-full p-6 md:w-1/2 lg:w-2/12">
                        <div className="h-full">
                            <h3 className="mb-6 text-xs font-semibold uppercase text-gray-400">
                                Support
                            </h3>
                            <ul>
                                <li className="mb-3">
                                    <Link
                                        className=" text-gray-300 hover:text-white text-sm"
                                        to="/"
                                    >
                                        Account
                                    </Link>
                                </li>
                                <li className="mb-3">
                                    <Link
                                        className=" text-gray-300 hover:text-white text-sm"
                                        to="/"
                                    >
                                        Help
                                    </Link>
                                </li>
                                <li className="mb-3">
                                    <Link
                                        className=" text-gray-300 hover:text-white text-sm"
                                        to="/"
                                    >
                                        Contact Us
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        className=" text-gray-300 hover:text-white text-sm"
                                        to="/"
                                    >
                                        Customer Support
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="w-full p-6 md:w-1/2 lg:w-3/12">
                        <div className="h-full">
                            <h3 className="mb-6 text-xs font-semibold uppercase text-gray-400">
                                Legals
                            </h3>
                            <ul>
                                <li className="mb-3">
                                    <Link
                                        className=" text-gray-300 hover:text-white text-sm"
                                        to="/"
                                    >
                                        Terms &amp; Conditions
                                    </Link>
                                </li>
                                <li className="mb-3">
                                    <Link
                                        className=" text-gray-300 hover:text-white text-sm"
                                        to="/"
                                    >
                                        Privacy Policy
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        className=" text-gray-300 hover:text-white text-sm"
                                        to="/"
                                    >
                                        Licensing
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="mt-10 flex justify-center gap-8 text-xl">

    <a href="#" className="text-white hover:text-yellow-400 transition duration-300">
        <FaInstagram />
    </a>

    <a href="#" className="text-white hover:text-yellow-400 transition duration-300">
        <FaTwitter />
    </a>

    <a href="#" className="text-white hover:text-yellow-400 transition duration-300">
        <FaLinkedin />
    </a>

</div>
            </div>
        </section>
    )
}

export default Footer

