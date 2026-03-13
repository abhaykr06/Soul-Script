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
        <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
            <div className="w-2/3 px-2">
                <Input
                    label="Title :"
                    placeholder="Title"
                    className="mb-4"
                    {...register("title", { required: true })}
                />
                <Input
                    label="Slug :"
                    placeholder="Slug"
                    className="mb-4"
                    {...register("slug", { required: true })}
                    onInput={(e) => {
                        setValue("slug", SlugTransform(e.currentTarget.value), { shouldValidate: true });
                    }}
                />
                <RTE label="Content :" name="content" control={control} defaultValue={getValues("content")} />
            </div>
            <div className="w-1/3 px-2">
                <Input
                    label="Featured Image :"
                    type="file"
                    className="mb-4"
                    accept="image/png, image/jpg, image/jpeg, image/gif"
                    {...register("image", { required: !post })}
                />
                {post && (
                    <div className="w-full mb-4">
                        <img
                            src={appwriteService.getFilePreview(post.featuredImage)}
                            alt={post.title}
                            className="rounded-lg"
                        />
                    </div>
                )}
                <Select
                    options={["active", "inactive"]}
                    label="Status"
                    className="mb-4"
                    {...register("status", { required: true })}
                />
                <Button type="submit" bgColor={post ? "bg-green-500" : undefined} className="w-full">
                    {post ? "Update" : "Submit"}
                </Button>
            </div>
        </form>
    )
}

export default PostForm










