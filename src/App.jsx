
import { useEffect, useState } from 'react'
import './App.css'
import {Footer, Header} from './Component/index'
import {useDispatch} from 'react-redux'
import {authservice} from './Appwrite/Services/Auth'
import {login, logOut} from './Store/authSlice'
import {Outlet} from 'react-router-dom'

function App() {
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()


  useEffect(()=>{
    authservice.getCurrentUser()
    .then((userData)=>{
      if (userData) {
        dispatch(login(userData))
      }else{
        dispatch(logOut())
      }

    })
    .finally(()=> setLoading(false))
  },[])

  return !loading ? (
    <div className='min-h-screen flex flex-col bg-gray-800'>
      
        <Header/>
        <main className="grow py-10">
          <Outlet/>
        </main>
        <Footer/>
      
    </div>
  ) : null
}

export default App
