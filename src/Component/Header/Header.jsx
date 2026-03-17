import React from 'react'
import {Container, Logo, LogoutBtn} from '../index'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'



function Header() {
    const authStatus = useSelector((state) => state.auth.status)
    const navigate = useNavigate()

    const navItems = [
        {
          name: 'Home',
          slug: "/",
          active: true
        }, 
        {
          name: "Login",
          slug: "/login",
          active: !authStatus,
        },    
        {    
          name: "Signup",
          slug: "/signup",
          active: !authStatus,
        },    
        {    
          name: "All Posts",
          slug: "/allposts",
          active: authStatus,
        },    
        {    
          name: "Add Post",
          slug: "/addpost",
          active: authStatus,
        },    
    ]


    return (
        // <header className=' absolute w-full bg-gray-900 border-b border-gray-700 text-gray-300'>
        <header className=' absolute top-0 left-0 w-full z-50 bg-transparent text-white'>
          <Container>
            <nav className='flex items-center justify-between py-5'>
              <div className='mr-6'>
                <Link to='/'>
                <Logo width='70px'/>
                </Link>
              </div>
              <ul className='flex items-center gap-8'>
                {navItems.map((item) => (
                   item.active ? (
                    <li key={item.name}>
                      <button
                      onClick={()=> navigate(item.slug)}
                      // className='px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition'
                      // className='px-4 py-2 rounded-lg bg-blue-600 text-white font-bold 
                      //            transition-transform duration-300 ease-in-out 
                      //            hover:bg-blue-700 hover:scale-105 hover:shadow-lg 
                      //            active:scale-95'
                      // className='text-sm font-medium transition-colors duration-200 hover:text-white'
                      className="text-white/80 hover:text-white transition duration-300 text-sm font-medium"
                      >{item.name}</button>

                    </li>
                   ) : null
                ))}
                
                {/* here this means if authstatus is true then only it will  display the content inside this () */} 
                {authStatus && (
                  <li>
                    <LogoutBtn/>
                  </li>
                )}
              </ul>
            </nav>
          </Container>
        </header>
    )
}

export default Header