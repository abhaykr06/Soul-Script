import React, { useEffect, useState } from "react"
import appwriteService from "../Appwrite/Services/Config"
import { Container, PostCard } from "../Component"
import { useNavigate } from 'react-router-dom'

function Home() {

  const [posts, setPosts] = useState([])
  const navigate =useNavigate()

  useEffect(() => {

    appwriteService.getPosts().then((posts) => {
      if (posts) {
        setPosts(posts.rows)
      }
    })

  }, [])

  if (posts.length === 0) {

    return (

      <div className="bg-gray-900 min-h-screen flex items-center justify-center px-4">

        <Container>
          <div className="text-center max-w-xl mx-auto animate-fadeInUp"></div>

          <h1 className="text-4xl font-bold text-white mb-4 animate-pulse ">
          ✍️ No Stories Yet
        </h1>

          <p className="text-gray-400 mb-6 opacity-90">
            Start writing your first story and share your thoughts with the world
          </p>
          <div className="flex justify-center gap-4">

          <button
            onClick={() => navigate('/login')}
            className="px-6 py-2 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition transform hover:scale-105"
          >
            Login
          </button>

          <button
            onClick={() => navigate('/signup')}
            className="px-6 py-2 border border-white text-white rounded-full hover:bg-white hover:text-black transition transform hover:scale-105"
          >
            Signup
          </button>

          </div>

        </Container>

      </div>

    )

  }

  return (

//  Home <div className="w-full">

<div className="w-full ">  

      {/* HERO SECTION */}
      {/* CHANGE: Added artistic hero with background image */}
      <div
         className="w-full h-[70vh] bg-cover bg-center flex items-center justify-center text-center relative"
        
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470')"
        }}
      >
       {/* <div className="absolute inset-0 bg-black/15 bg-opacity-50 pointer-events-none"></div> */}
       <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70 pointer-events-none"></div>
        <div className="  bg-black/10 p-4
                animate-fadeIn shadow-2xl text-center">

          <h1 className="text-6xl font-montserrat font-bold mb-4 text-white drop-shadow-lg 
                 transition-transform duration-500 hover:scale-105">
            SoulScript
          </h1>

          <p className="text-gray-200 text-xl tracking-wide 
                transition-colors duration-500 hover:text-pink-200 animate-typing overflow-hidden whitespace-nowrap border-r-2 border-pink-300">
            Where Words Become Art
          </p>

        </div>

      </div>

      <Container className="mt-20">

        {/* FEATURED POSTS */}
        {/* CHANGE: First 2 posts shown as featured */}
        <div className="mt-16">

          <h2 className="text-3xl font-semibold text-white mb-8">
            Featured Writings
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {posts.slice(0,2).map((post) => (
              <PostCard key={post.$id} {...post} />
            ))}

          </div>

        </div>


        {/* LATEST POSTS */}
        {/* CHANGE: remaining posts */}
        <div className="mt-20">

          <h2 className="text-3xl font-semibold text-white mb-8">
            Latest Writings
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {posts.slice(2).map((post) => (
              <PostCard key={post.$id} {...post} />
            ))}

          </div>

        </div>


        {/* QUOTE SECTION */}
        {/* CHANGE: artistic quote block */}
        <div className="mt-24 mb-16 text-center bg-gray-800 p-10 rounded-xl">

          <p className="text-xl text-gray-200 italic">
            “Poetry is when an emotion has found its thought
            and the thought has found words.”
          </p>

          <p className="text-gray-400 mt-4">
            — Robert Frost
          </p>

        </div>

      </Container>

    </div>
  )
}

export default Home