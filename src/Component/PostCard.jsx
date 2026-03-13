import React from 'react'
import appwriteService from '../Appwrite/Services/Config'
import {Link} from 'react-router-dom'
function PostCard({$id, title, featureImage}) {
    console.log("Preview URL:", appwriteService.getFileUrl(featureImage))
    console.log("Feature Image ID:", featureImage)
    return (
        <Link to={`/post/${$id}`}>
             <div className='bg-white text-black rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300'>
            <div className='w-full justify-center mb-4'>
                <img src={appwriteService.getFileUrl(featureImage)} alt={title}
                className='w-full h-52 object-cover' />
              
            </div>
             {/* Content */}
           <div className="p-4">
   
             <h2 className="text-lg font-bold hover:text-blue-600 transition">
               {title}
             </h2>
   
            </div>

           </div> 
        </Link>
    )
}

export default PostCard
