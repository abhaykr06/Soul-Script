import React from 'react'
import appwriteService from '../Appwrite/Services/Config'
import {Link} from 'react-router-dom'
function PostCard({$id, title, featureImage}) {
    console.log("Preview URL:", appwriteService.getFileUrl(featureImage))
    console.log("Feature Image ID:", featureImage)
    return (
        <Link to={`/post/${$id}`}>
             {/* <div className='bg-white text-black rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300'> */}
             {/* <div className='bg-white text-black rounded-xl overflow-hidden shadow-lg 
                      transform transition duration-300 hover:-translate-y-2 hover:scale-105 hover:shadow-2xl'> */}
             <div className='bg-gray-800 text-white rounded-xl overflow-hidden shadow-md
                            transition duration-300 hover:-translate-y-1 hover:shadow-xl'>
            <div className='w-full justify-center mb-4 overflow-hidden'>
                <img src={appwriteService.getFileUrl(featureImage)} alt={title}
                // className='w-full h-52 object-cover transition-transform duration-500 hover:scale-110' />
                className='w-full h-56 object-cover transition-transform duration-500 hover:scale-105' />
              
            </div>
             {/* Content */}
           <div className="p-4">
   
             <h2 className="text-xl font-semibold leading-snug transition-colors duration-300 hover:text-purple-400">
              
               {title}
             </h2>
             <p className="text-sm text-gray-400 mt-2">
                        Read article →
                    </p>
   
            </div>

           </div> 
        </Link>
    )
}

export default PostCard
