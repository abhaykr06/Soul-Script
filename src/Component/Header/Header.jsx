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
        <header className='w-full bg-gray-900 border-b border-gray-700 text-white'>
          <Container>
            <nav className='flex items-center justify-between py-4'>
              <div className='mr-4'>
                <Link to='/'>
                <Logo width='70px'/>
                </Link>
              </div>
              <ul className='flex items-center gap-4'>
                {navItems.map((item) => (
                   item.active ? (
                    <li key={item.name}>
                      <button
                      onClick={()=> navigate(item.slug)}
                      className='px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition'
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
