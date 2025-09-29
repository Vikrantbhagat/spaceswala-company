import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function BlogDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const article = location.state?.article;

  // If no article data is passed, redirect back to blogs page
  if (!article) {
    return (
      <div className="p-16 text-center">
        <h2 className="text-2xl font-bold">Article not found</h2>
        <button
          onClick={() => navigate("/blogs")}
          className="mt-4 px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-black rounded"
        >
          Back to Blogs
        </button>
      </div>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-16">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)} // ← This will go back to the previous page
        className="mb-6 px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-black rounded"
      >
        ← Back to Blogs
      </button>

      {/* Blog Content */}
      <img
        src={article.img}
        alt={article.title}
        className="w-full h-64 object-cover rounded-lg mb-6"
      />
      <h1 className="text-3xl font-bold mb-2">{article.title}</h1>
      <p className="text-gray-600 mb-4">
        {article.author} | {article.date} | {article.readTime}
      </p>
      <p className="text-gray-800 text-lg">{article.description}</p>
    </main>
  );
}
