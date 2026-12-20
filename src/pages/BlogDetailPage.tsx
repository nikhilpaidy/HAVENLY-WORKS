import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock } from 'lucide-react';
import { BlogPostItem, getBlogBySlug, getMediaUrl } from '../services/api';

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPostItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    getBlogBySlug(slug)
      .then(setPost)
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20 space-y-6">
        <div className="h-10 w-2/3 rounded-xl bg-[#F3F9F6] dark:bg-[#0A1F16] animate-pulse" />
        <div className="h-[360px] rounded-[28px] bg-[#F3F9F6] dark:bg-[#0A1F16] animate-pulse" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-28 text-center space-y-4">
        <h1 className="font-display text-3xl font-semibold text-[#091E15] dark:text-white">
          Article not found
        </h1>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0A261B] text-white text-xs font-semibold hover:bg-[#008C4A] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Insights</span>
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 pb-20 hw-page-enter">
      <Link
        to="/blog"
        className="inline-flex items-center gap-2 text-xs font-semibold text-[#3E594D] dark:text-[#8FA89C] hover:text-[#008C4A] mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Insights</span>
      </Link>

      <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#091E15] dark:text-white">
        {post.title}
      </h1>

      <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-[#6B8579] dark:text-[#8FA89C]">
        <span className="font-semibold text-[#091E15] dark:text-white">{post.author?.name || 'HavenlyWork Editorial'}</span>
        <span className="inline-flex items-center gap-1">
          <Clock className="w-3.5 h-3.5 text-[#008C4A]" />
          {post.readTimeMinutes || 4} min read
        </span>
      </div>

      {post.coverImageUrl && (
        <div className="mt-8 rounded-[28px] overflow-hidden aspect-[16/9] bg-[#E8F4EE] dark:bg-[#0E2A1E]">
          <img src={getMediaUrl(post.coverImageUrl)} alt={post.title} className="w-full h-full object-cover" />
        </div>
      )}

      <div
        className="mt-10 prose prose-lg max-w-none text-[#3E594D] dark:text-[#D6F5E5] leading-relaxed"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  );
};
