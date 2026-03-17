import React from 'react'
import { useDispatch } from 'react-redux'
import {authservice} from '../../Appwrite/Services/Auth'
import {logOut} from '../../Store/authSlice'

function LogoutBtn() {
    const dispatch = useDispatch()
    const logoutHandler = () => {
        authservice.logOut().then(() => {
            dispatch(logOut())
    })
    }
    return (
        <button
        // className='inline-bock px-6 py-2 duration-200 hover:bg-blue-100 rounded-full'
        // className="inline-block px-6 py-2 bg-blue-600 text-white font-bold rounded-full 
        //    transition-transform duration-300 ease-in-out 
        //    hover:bg-blue-700 hover:scale-105 hover:shadow-lg 
        //    active:scale-95"
        // className="inline-block px-6 py-2 bg-red-600 text-white font-bold rounded-full 
        //    transition-transform duration-300 ease-in-out 
        //    hover:bg-red-700 hover:scale-105 hover:shadow-lg active:scale-95"
        className="px-4 py-1.5 border border-white/30 text-white rounded-full 
hover:bg-white hover:text-black transition duration-300 text-sm"
        onClick={logoutHandler}
        >Logout
        </button>
    )
}

export default LogoutBtn
