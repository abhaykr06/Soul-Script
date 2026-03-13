import React from 'react'
import { PostForm } from '../Component'
import Container from '../Component/Container/Container'
import authservice  from '../Appwrite/Services/Auth'
function AddPost() {
    return (
        <div>
            <Container>
                <PostForm/>
            </Container>
        </div>
    )
}

export default AddPost
