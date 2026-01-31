
import React, { useState } from 'react';
import { BlogPost } from '../types';

const Blog: React.FC<{ siteData: any }> = ({ siteData }) => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <div className="pb-20">
      <div className="bg-blue-900 py-24 text-white text-center">
        <h1 className="text-5xl font-heading font-bold mb-4">Blog & Industry News</h1>
        <p className="text-xl text-blue-100">Tips, trends, and expert advice on Florida pool and paver renovations</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-16">
        {selectedPost ? (
          <article className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden animate-fade-in">
            <img src={selectedPost.image} alt={selectedPost.title} className="w-full h-[400px] object-cover" />
            <div className="p-8 md:p-12">
              <button 
                onClick={() => setSelectedPost(null)}
                className="text-blue-600 font-bold uppercase text-xs tracking-widest mb-6 flex items-center hover:underline"
              >
                <i className="fas fa-arrow-left mr-2"></i> Back to Blog
              </button>
              <div className="flex items-center space-x-4 text-gray-400 text-xs font-bold uppercase mb-4">
                <span>By {selectedPost.author}</span>
                <span>•</span>
                <span>{selectedPost.date}</span>
              </div>
              <h2 className="text-4xl font-heading font-bold text-gray-900 mb-8 uppercase leading-tight">{selectedPost.title}</h2>
              <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed whitespace-pre-wrap">
                {selectedPost.content}
              </div>
            </div>
          </article>
        ) : (
          <>
            {siteData.blogPosts.length === 0 ? (
              <div className="text-center py-24">
                <i className="fas fa-feather text-6xl text-gray-200 mb-6"></i>
                <p className="text-gray-500 text-xl">Articles are coming soon. Stay tuned!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {siteData.blogPosts.map((post: BlogPost) => (
                  <div key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col h-full">
                    <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
                    <div className="p-6 flex-grow flex flex-col">
                      <div className="text-[10px] text-blue-600 font-bold uppercase tracking-widest mb-3">{post.date}</div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 uppercase font-heading">{post.title}</h3>
                      <p className="text-gray-600 text-sm mb-6 line-clamp-3">{post.excerpt}</p>
                      <button 
                        onClick={() => setSelectedPost(post)}
                        className="mt-auto text-blue-900 font-bold uppercase text-xs tracking-widest hover:underline"
                      >
                        Read Full Article &rarr;
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Blog;
