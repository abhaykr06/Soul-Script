import React from 'react'
import { PostForm } from '../Component'
import Container from '../Component/Container/Container'
import authservice  from '../Appwrite/Services/Auth'
function AddPost() {
    return (
        <div className="bg-gray-800 min-h-screen pt-40 pb-10">
            <Container>
                <PostForm/>
            </Container>
        </div>
    )
}

export default AddPost
