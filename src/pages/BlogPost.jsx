import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import Markdown from "react-markdown";
import posts, { formatDate } from "../utils/posts";

export default function BlogPost() {
    const { slug } = useParams();
    const post = posts.find((item) => item.slug === slug);

    useEffect(() => {
        const siteTitle = document.title;
        window.scrollTo(0, 0);
        if (post) document.title = `${post.title} | Timothy Christian Waniaye`;

        return () => {
            document.title = siteTitle;
        };
    }, [post]);

    return (
        <section className="bg-[#0e0e0e] text-white min-h-screen pt-28 pb-20 px-6 md:px-16">
            <div className="max-w-3xl mx-auto">
                <Link
                    to="/blog"
                    className="inline-flex items-center gap-2 text-gray-400 text-sm font-medium mb-8"
                >
                    <FiArrowLeft /> All posts
                </Link>

                {post ? (
                    <article>
                        {/* ===== Post Header ===== */}
                        <p className="uppercase text-sm tracking-widest text-pink-500 font-semibold">
                            {post.category}
                        </p>
                        <h1 className="text-3xl md:text-5xl font-bold leading-tight mt-2">
                            {post.title}
                        </h1>
                        <p className="text-gray-400 text-sm mt-4 pb-8 border-b border-gray-800">
                            {formatDate(post.date)} · {post.minutes} min read
                        </p>

                        {/* ===== Post Content ===== */}
                        <div className="blog-content">
                            <Markdown>{post.content}</Markdown>
                        </div>
                    </article>
                ) : (
                    <h1 className="text-3xl md:text-4xl font-bold">
                        This post could not be <span className="text-pink-500">found</span>
                    </h1>
                )}
            </div>
        </section>
    );
}
