import React, {useState, useEffect} from 'react'
import { PostCard, Container } from '../Component'
import appwriteService from '../Appwrite/Services/Config'
function AllPosts() {
    const [posts, setPosts] = useState([])
    useEffect(()=>{
        appwriteService.getPosts([]).then((posts) => {
        if (posts) {
            setPosts(posts.rows)
        }
    })
    
    }, [])
    return (
        <div className='bg-gray-800 min-h-screen pt-40 pb-10'>
            <Container>
                <h2 className="text-2xl md:text-3xl font-semibold text-white mb-8">
                📚 All Stories
                </h2>
                
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>

                    {posts.map((post)=> (
                          <div  key={post.$id}  className='bg-gray-900 rounded-xl shadow-md hover:shadow-lg transition p-3'>
                            <PostCard {...post}/> 

                          </div>
                    ))}

                </div>
            </Container>

        </div>
    )
}

export default AllPosts
