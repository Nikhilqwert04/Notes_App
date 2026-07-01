import React, { useState, useEffect } from 'react';
import axios from "axios"

const Feed = () => {
    // Added a few more posts so you can see the grid layout nicely
    const [posts, setPosts] = useState([
        {
            _id: "1",
            image: "https://images.unsplash.com/photo-1782178393978-5b64b784bbac?q=80&w=687&auto=format&fit=crop",
            caption: "Buistify Senieorr"
        },
    ]);

    useEffect(() => {
        axios.get("http://localhost:3000/posts")
            .then((res) => {
                setPosts(res.data.post)
            })
    }, [])

    return (
        <section className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
                <h1 className="text-3xl font-extrabold text-slate-900 mb-8 text-center">Your Feed</h1>

                {posts.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                        {posts.map((post) => (
                            <div
                                key={post._id}
                                className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col"
                            >
                                {/* Post Image */}
                                <div className="w-full aspect-square bg-slate-100 overflow-hidden">
                                    <img
                                        src={post.image}
                                        alt={post.caption}
                                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                    />
                                </div>

                                {/* Post Caption */}
                                <div className="p-4 text-center mt-auto">
                                    <p className="text-sm font-medium text-slate-800 line-clamp-2">
                                        {post.caption}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl shadow-sm border border-slate-100">
                        <div className="bg-slate-50 p-4 rounded-full mb-4">
                            <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <h1 className="text-xl font-semibold text-slate-700">No Posts Yet</h1>
                        <p className="text-slate-500 mt-2 text-sm">When people post, you'll see them here.</p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Feed;
