import React , {useState, useEffect} from 'react'
import { Container, PostForm } from '../Component'
import appwriteService from '../Appwrite/Services/Config'
import { useNavigate, useParams } from 'react-router-dom'

function EditPost() {
    const [post, setPosts] = useState(null)
    const {slug} = useParams()
    const navigate = useNavigate()

    useEffect(()=> {
        if (slug) {
            appwriteService.getPost(slug).then((post)=> {
                if (post) {
                    setPosts(post)
                }else{
                    navigate('/')
                }
            })
        }
    }, [slug, navigate])
  return post ? (
    <div className=' bg-gray-800 min-h-screen pt-40 pb-10'>
        <Container>
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6">
              ✏️ Edit Your Story
            </h2>
            <PostForm post={post}/>
        </Container>
    </div>
  ) : null
}

export default EditPost