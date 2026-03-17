import React, {useCallback} from 'react'
import {useForm} from 'react-hook-form'
import {Button, Input, Select, RTE} from '../index'
import appwriteService from '../../Appwrite/Services/Config'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
function PostForm({post}) {
    const {register, handleSubmit, watch, control, setValue, getValues} = useForm({
        defaultValues : {
                title : post?.title || '',
                slug : post?.$id || '',
                content : post?.content || '',
                status : post?.status || 'active',
        }
    })
    const navigate = useNavigate()
    const userData = useSelector((state) => state.auth.userData)
console.log("Redux userData:", userData)
    const submit = async (data) =>{
        if (post) {
            const file = data.image[0] ? await appwriteService.uploadFile(data.image[0]) : null

            if (file) {
                appwriteService.deleteFile(post.featureImage)
            }

            const DbPost = await appwriteService.updatePost(post.$id, {
                ...data,
                featureImage: file ? file.$id : undefined,    
            })
            if (DbPost) {
                navigate(`/post/${DbPost.$id}`)
            }
            
        } else{
            const file = data.image[0] ? await appwriteService.uploadFile(data.image[0]) : null

            if (file) {
                const fileId = file.$id
                data.featureImage = fileId
                const DbPost = await appwriteService.createPost({
                    title: data.title,            // FIX
                    slug: data.slug,              // FIX
                    content: data.content,        // FIX
                    featureImage: data.featureImage, // FIX
                    status: data.status,
                    userId: userData.$id
                }) 
                if (DbPost){
                    navigate(`/post/${DbPost.$id}`)
                }
            }
        }
        console.log("Form Data:", data)
    }
const SlugTransform = useCallback((value) => {
    if (value && typeof value === "string") {
        return value
        .trim()
        .toLowerCase()
        .replace(/[^\w\s]/gi, "")
        .replace(/\s+/g, "-")
    }
    return ""
}, [])

    React.useEffect(() => {
    const subscription = watch((value, { name }) => {
        if (name === "title") {
            setValue("slug", SlugTransform(value.title), { shouldValidate: true })
        }
    })

    return () => subscription.unsubscribe()

}, [watch, setValue, SlugTransform])


       return (
  <form 
    onSubmit={handleSubmit(submit)} 
    // className="flex flex-wrap bg-white shadow-lg rounded-lg p-6"
    className="grid grid-cols-1 md:grid-cols-3 gap-8 bg-gray-900 p-6 rounded-xl"
  >
    {/* 🔹 Added card-style container with white background, shadow, and padding */}

    
    <div className="md:col-span-2">
      <Input
        label="Title :"
        placeholder="Title"
        className="mb-4 font-bold text-gray-800"
        {...register("title", { required: true })}
      />
      {/* 🔹 Bold label, darker text for readability */}

      <Input
        label="Slug :"
        placeholder="Slug"
        className="mb-4 font-bold text-gray-800"
        {...register("slug", { required: true })}
        onInput={(e) => {
          setValue("slug", SlugTransform(e.currentTarget.value), { shouldValidate: true });
        }}
      />

      <RTE 
        label="Content :" 
        name="content" 
        control={control} 
        defaultValue={getValues("content")} 
      />
      {/* 🔹 Rich text editor stays as is, but wrapped in clean layout */}
    </div>

   
    <div className="space-y-6">
      <Input
        label="Featured Image :"
        type="file"
        className="mb-4 font-bold text-gray-800"
        accept="image/png, image/jpg, image/jpeg, image/gif"
        {...register("image", { required: !post })}
      />

      {post && (
        <div className="w-full mb-4">
          <img
            src={appwriteService.getFileUrl(post.featuredImage)}
            alt={post.title}
            className="rounded-lg shadow-md object-contain max-h-[250px] w-full mx-auto"
          />
          {/* 🔹 Image now has shadow, rounded corners, max height, and object-contain to avoid stretching */}
        </div>
      )}

      <Select
        options={["active", "inactive"]}
        label="Status"
        className="mb-4 font-bold text-gray-800"
        {...register("status", { required: true })}
      />

      <Button 
        type="submit" 
        bgColor={post ? "bg-green-600" : "bg-blue-600"} 
        className="w-full text-white bg-black font-bold py-2 px-4 rounded-lg transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg"
      >
        {post ? "Update" : "Submit"}
      </Button>
      {/* 🔹 Button styled with bold text, hover pop effect, shadow, and color change depending on mode */}
    </div>
  </form>
);
}
export default PostForm












