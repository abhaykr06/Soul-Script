// import React, {useEffect, useState}from 'react'
// import appwriteService from '../Appwrite/Services/Config'
// import { Container, PostCard } from '../Component'

// function Home() {
//     const [posts , setPosts] = useState([])
//     useEffect(()=> {
//         appwriteService.getPosts().then((posts)=> {
//             if (posts) {
//                 setPosts(posts.rows)
//             }
//     })
//     },[])
//     if (posts.length === 0) {
//         return (
//             <div className="w-full py-8 mt-4 text-center">
//                 <Container>
//                     <div className="flex flex-wrap">
//                         <div className="p-2 w-full">
//                             <h1 className="text-2xl font-bold hover:text-gray-500">
//                                 Login to read posts
//                             </h1>
//                         </div>
//                     </div>
//                 </Container>
//             </div>
//         )
        
//     }
//     return (
//         <div className='w-full py-8'>
//             <Container>
//                 <div className='flex flex-wrap'>
//                     {posts.map((post) => (
//                         <div key={post.$id} className='p-2 w-1/4'>
//                             <PostCard {...post} />
//                         </div>
//                     ))}
//                 </div>
//             </Container>
//         </div>
//     )
// }

// export default Home


import React, { useEffect, useState } from "react"
import appwriteService from "../Appwrite/Services/Config"
import { Container, PostCard } from "../Component"

function Home() {

  const [posts, setPosts] = useState([])

  useEffect(() => {

    appwriteService.getPosts().then((posts) => {
      if (posts) {
        setPosts(posts.rows)
      }
    })

  }, [])

  if (posts.length === 0) {

    return (

      <div className="w-full py-16 text-center">

        <Container>

          <h1 className="text-3xl font-bold text-white">
            No Posts Yet
          </h1>

          <p className="text-gray-400 mt-2">
            Login and create your first blog post
          </p>

        </Container>

      </div>

    )

  }

  return (

    <div className="w-full py-10">

      <Container>

        {/* Hero Section */}
        <div className="text-center mb-12">

          <h1 className="text-4xl font-bold text-white mb-4">
            Welcome to DevBlog
          </h1>

          <p className="text-gray-400">
            Discover and share amazing articles
          </p>

        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {posts.map((post) => (

            <PostCard key={post.$id} {...post} />

          ))}

        </div>

      </Container>

    </div>

  )
}

export default Home