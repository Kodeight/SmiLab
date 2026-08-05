import React, { useState, useEffect } from 'react';
import { BlogPost } from '../types';
import { Calendar, User, ArrowRight, Clock } from 'lucide-react';

export const BlogPage: React.FC = () => {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/blogs')
      .then(r => r.json())
      .then(data => setBlogs(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div id="blog-page" className="py-12 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block">
          SMILAB JOURNAL
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
          Dental Insights & Oral Health Guides
        </h1>
        <p className="text-slate-600 text-sm sm:text-base">
          Articles written by our board-certified dentists on oral hygiene, cosmetic trends, and preventative care.
        </p>
      </div>

      {loading ? (
        <div className="p-12 text-center text-xs text-slate-500 font-medium">
          Loading clinical articles...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map(post => (
            <article
              key={post.id}
              className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-xs hover:shadow-xl hover:border-blue-200 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="rounded-2xl overflow-hidden aspect-video border border-slate-100">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="flex items-center gap-3 text-[11px] text-slate-400 font-medium">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-bold">
                    {post.category}
                  </span>
                  <span>•</span>
                  <span>{post.readTimeMinutes} min read</span>
                </div>

                <h3 className="font-extrabold text-slate-900 text-lg hover:text-blue-600 transition-colors cursor-pointer">
                  {post.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">{post.excerpt}</p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <img
                    src={post.authorAvatar}
                    alt={post.authorName}
                    className="w-7 h-7 rounded-full object-cover border border-slate-200"
                    referrerPolicy="no-referrer"
                  />
                  <span className="font-bold text-slate-800">{post.authorName}</span>
                </div>
                <span>{post.publishedAt}</span>
              </div>
            </article>
          ))}
        </div>
      )}

    </div>
  );
};
