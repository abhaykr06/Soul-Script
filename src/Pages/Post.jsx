import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../Appwrite/Services/Config";
import { Button, Container } from "../Component/index";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
    const [post, setPost] = useState(null);
    const { slug } = useParams();
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth.userData);

    const isAuthor = post && userData ? post.userId === userData.$id : false;

    useEffect(() => {
        if (slug) {
            appwriteService.getPost(slug).then((post) => {
                if (post) setPost(post);
                else navigate("/");
            });
        } else navigate("/");
    }, [slug, navigate]);


    const editPost = () => {
    navigate(`/edit-post/${post.$id}`)
}

    const deletePost = () => {
        appwriteService.deletePost(post.$id).then((status) => {
            if (status) {
                appwriteService.deleteFile(post.featureImage);
                navigate("/");
            }
        });
    };



    return post ? (
        <div className="pt-40 pb-10 bg-gray-900 min-h-screen"> 
            {/* 🔹 Added light background to make content stand out */}
            <Container>
                <div className="w-full flex  mb-10 relative rounded-2xl overflow-hidden shadow-xl bg-white">
                    
                    {/* 🔹 Wrapped image in card-style container with shadow for modern look */}
                    <img
                        src={appwriteService.getFileUrl(post.featureImage)}
                        alt={post.title}
                        // className="w-full max-h-[500px] object-contain mx-auto rounded-t-xl"
                         className="w-full h-[60vh] object-cover"
                    />
                    {/* 🔹 Increased max height, used object-cover to avoid stretching, rounded top corners */}
                    <div className="absolute inset-0 bg-black/50"></div>

                    {/* 🔹 TITLE ON IMAGE */}
                    <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
    
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
                            {post.title}
                        </h1>
    
                    </div>
                    {isAuthor && (
                        <div className="absolute right-6 top-6 flex space-x-3">
                            {/* 🔹 Grouped buttons with spacing */}
                            <Link to={`/edit-post/${post.$id}`}>
                                <Button
                                    //className="bg-green-600 text-white font-bold py-2 px-4 transition-transform duration-300 ease-in-out hover:bg-green-700 hover:scale-105 hover:shadow-lg rounded-lg"
                                    className="bg-white/20 backdrop-blur px-4 py-2 rounded-full text-white hover:bg-white hover:text-black transition"
                                    onClick={editPost}
                                >
                                    Edit
                                </Button>
                                {/* 🔹 Green button with bold text, hover pop effect */}
                            </Link>
                            <Button
                                className="bg-red-600 text-white font-bold py-2 px-4 transition-transform duration-300 ease-in-out hover:bg-red-700 hover:scale-105 hover:shadow-lg rounded-lg"
                                onClick={deletePost}
                            >
                                Delete
                            </Button>
                            {/* 🔹 Red button with same hover effect for consistency */}
                        </div>
                    )}
                </div>

                

                <div className="max-w-3xl mx-auto bg-gray-800 p-8 rounded-xl shadow-lg">
                    <div className="prose prose-invert text-white prose-lg leading-relaxed">
                    {parse(post.content)}
                    </div>
                </div>
                {/* 🔹 Used Tailwind Typography plugin classes (prose) for clean readable text */}
            </Container>
        </div>
    ) : null;

}