import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import posts, { formatDate } from "../utils/posts";

export default function Blog() {
    const fadeInUp = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0 },
    };

    return (
        <section id="blog" className="bg-[#0e0e0e] text-white min-h-screen py-20 px-6 md:px-16">
            {/* ===== Header ===== */}
            <motion.div
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
            >
                <h2 className="text-4xl md:text-5xl font-bold">
                    From My <span className="text-pink-500">Blog</span>
                </h2>
                <p className="text-gray-400 mt-3 text-sm md:text-base">
                    Notes on software, AI, and the projects I work on.
                </p>
            </motion.div>

            {/* ===== Posts List ===== */}
            <div className="space-y-8 max-w-4xl mx-auto">
                {posts.map((post) => (
                    <motion.div
                        key={post.slug}
                        variants={fadeInUp}
                        initial="hidden"
                        whileInView="visible"
                        transition={{ duration: 0.6 }}
                    >
                        <Link
                            to={`/blog/${post.slug}`}
                            className="group block bg-[#1a1a1a] p-8 rounded-lg border border-[#2a2a2a] shadow-lg hover:border-pink-500 transition duration-300"
                        >
                            <p className="uppercase text-sm tracking-widest text-pink-500 font-semibold">
                                {post.category}
                            </p>
                            <div className="flex justify-between items-start gap-4 mt-2">
                                <h3 className="text-2xl md:text-3xl font-bold text-white">
                                    {post.title}
                                </h3>
                                <FiArrowUpRight className="text-2xl shrink-0 mt-1 text-gray-400 group-hover:text-pink-500 transition duration-300" />
                            </div>
                            <p className="text-gray-400 leading-relaxed mt-3">{post.summary}</p>
                            <p className="text-gray-400 text-sm mt-4">
                                {formatDate(post.date)} · {post.minutes} min read
                            </p>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
