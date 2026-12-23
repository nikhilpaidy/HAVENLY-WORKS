import React, { FormEvent, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, Clock, Eye, MessageSquare } from 'lucide-react';
import {
  BlogCommentItem,
  BlogPostItem,
  getBlogBySlug,
  getMediaUrl,
  submitBlogComment
} from '../services/api';

function formatPublishedDate(value?: string): string {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPostItem | null>(null);
  const [comments, setComments] = useState<BlogCommentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [commentForm, setCommentForm] = useState({ authorName: '', authorEmail: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setFeedback(null);
    getBlogBySlug(slug)
      .then((data) => {
        setPost(data);
        setComments(data?.comments || []);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  const handleCommentSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!post) return;
    setSubmitting(true);
    setFeedback(null);
    try {
      const created = await submitBlogComment(post._id, {
        authorName: commentForm.authorName.trim(),
        authorEmail: commentForm.authorEmail.trim(),
        message: commentForm.message.trim()
      });
      setComments((prev) => [created, ...prev]);
      setCommentForm({ authorName: '', authorEmail: '', message: '' });
      setFeedback({ kind: 'ok', text: 'Your comment has been posted.' });
    } catch (err: any) {
      setFeedback({ kind: 'err', text: err?.message || 'Could not post comment.' });
    } finally {
      setSubmitting(false);
    }
  };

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

  const categoryLabel = post.category || post.categories?.[0];
  const hasHtmlContent = /<[a-z][\s\S]*>/i.test(post.content || '');
  const sections = post.sections || [];
  const tags = post.tags || [];

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 pb-20 hw-page-enter">
      <Link
        to="/blog"
        className="inline-flex items-center gap-2 text-xs font-semibold text-[#3E594D] dark:text-[#8FA89C] hover:text-[#008C4A] mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Insights</span>
      </Link>

      {categoryLabel && (
        <div className="mb-3">
          <span className="inline-flex px-3.5 py-1 rounded-full text-[11px] font-semibold bg-[#E8F4EE] dark:bg-[#0E2A1E] text-[#008C4A] dark:text-[#34D399] border border-[#DCEAE3] dark:border-[#1B4030]">
            {categoryLabel}
          </span>
        </div>
      )}

      <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#091E15] dark:text-white">
        {post.title}
      </h1>

      {post.excerpt && (
        <p className="mt-4 text-base sm:text-lg text-[#3E594D] dark:text-[#A7C4B6] leading-relaxed">
          {post.excerpt}
        </p>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-[#6B8579] dark:text-[#8FA89C]">
        <span className="font-semibold text-[#091E15] dark:text-white">
          {post.author?.name || 'HavenlyWorks Editorial Team'}
          {post.author?.role ? ` · ${post.author.role}` : ''}
        </span>
        {post.publishedAt && (
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-[#008C4A]" />
            {formatPublishedDate(post.publishedAt)}
          </span>
        )}
        <span className="inline-flex items-center gap-1">
          <Clock className="w-3.5 h-3.5 text-[#008C4A]" />
          {post.readTimeMinutes || 4} min read
        </span>
        <span className="inline-flex items-center gap-1">
          <Eye className="w-3.5 h-3.5 text-[#008C4A]" />
          {Number(post.views || 0)} views
        </span>
      </div>

      {post.coverImageUrl && (
        <div className="mt-8 rounded-[28px] overflow-hidden aspect-[16/9] bg-[#E8F4EE] dark:bg-[#0E2A1E]">
          <img src={getMediaUrl(post.coverImageUrl)} alt={post.title} className="w-full h-full object-cover" />
        </div>
      )}

      {post.content && (
        hasHtmlContent ? (
          <div
            className="mt-10 prose prose-lg max-w-none text-[#3E594D] dark:text-[#D6F5E5] leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        ) : (
          <div className="mt-10 space-y-4 text-base sm:text-lg text-[#3E594D] dark:text-[#D6F5E5] leading-relaxed">
            {post.content.split(/\n+/).filter(Boolean).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        )
      )}

      {sections.length > 0 && (
        <div className="mt-10 space-y-10">
          {sections.map((section, idx) => (
            <section key={idx} className="space-y-4">
              {section.heading && (
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#091E15] dark:text-white tracking-[-0.02em]">
                  {section.heading}
                </h2>
              )}
              {section.body && (
                <div className="space-y-3 text-base text-[#3E594D] dark:text-[#D6F5E5] leading-relaxed">
                  {section.body.split(/\n+/).filter(Boolean).map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>
              )}
              {section.images && section.images.length > 0 && (
                <div className={`grid gap-4 pt-2 ${section.images.length > 1 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
                  {section.images.map((imgUrl, imgIdx) => (
                    <div key={imgIdx} className="rounded-[20px] overflow-hidden bg-[#E8F4EE] dark:bg-[#0E2A1E]">
                      <img src={getMediaUrl(imgUrl)} alt={section.heading || post.title} className="w-full h-full object-cover max-h-[420px]" />
                    </div>
                  ))}
                </div>
              )}
              {section.videoUrl && (
                <a
                  href={section.videoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#008C4A] hover:underline"
                >
                  <span>Watch embedded video</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              )}
            </section>
          ))}
        </div>
      )}

      {tags.length > 0 && (
        <div className="mt-10 pt-6 border-t border-[#DCEAE3] dark:border-[#1B4030] flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-xs font-medium bg-[#F3F9F6] dark:bg-[#0A1F16] text-[#3E594D] dark:text-[#A7C4B6] border border-[#DCEAE3] dark:border-[#1B4030]"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {(post.previous || post.next) && (
        <div className="mt-10 pt-6 border-t border-[#DCEAE3] dark:border-[#1B4030] grid grid-cols-1 sm:grid-cols-2 gap-4">
          {post.previous ? (
            <Link
              to={`/blog/${post.previous.slug}`}
              className="group p-5 rounded-[20px] bg-[#F3F9F6] dark:bg-[#0A1F16] border border-[#DCEAE3] dark:border-[#1B4030] hover:border-[#00A859] transition-colors"
            >
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#6B8579] dark:text-[#8FA89C]">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous Article</span>
              </div>
              <div className="mt-1.5 font-display text-sm font-semibold text-[#091E15] dark:text-white group-hover:text-[#008C4A] transition-colors line-clamp-2">
                {post.previous.title}
              </div>
            </Link>
          ) : (
            <div />
          )}
          {post.next && (
            <Link
              to={`/blog/${post.next.slug}`}
              className="group p-5 rounded-[20px] bg-[#F3F9F6] dark:bg-[#0A1F16] border border-[#DCEAE3] dark:border-[#1B4030] hover:border-[#00A859] transition-colors sm:text-right"
            >
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#6B8579] dark:text-[#8FA89C]">
                <span>Next Article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
              <div className="mt-1.5 font-display text-sm font-semibold text-[#091E15] dark:text-white group-hover:text-[#008C4A] transition-colors line-clamp-2">
                {post.next.title}
              </div>
            </Link>
          )}
        </div>
      )}

      <section className="mt-12 pt-8 border-t border-[#DCEAE3] dark:border-[#1B4030] space-y-6">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-[#008C4A]" />
          <h2 className="font-display text-2xl font-semibold text-[#091E15] dark:text-white">
            Comments ({comments.length})
          </h2>
        </div>

        <form
          onSubmit={handleCommentSubmit}
          className="rounded-[24px] p-6 bg-[#F3F9F6] dark:bg-[#0A1F16] border border-[#DCEAE3] dark:border-[#1B4030] space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              value={commentForm.authorName}
              onChange={(e) => setCommentForm((prev) => ({ ...prev, authorName: e.target.value }))}
              placeholder="Your name"
              className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#07160F] border border-[#DCEAE3] dark:border-[#1B4030] text-sm text-[#091E15] dark:text-white placeholder:text-[#6B8579] focus:outline-none focus:border-[#00A859]"
            />
            <input
              type="email"
              required
              value={commentForm.authorEmail}
              onChange={(e) => setCommentForm((prev) => ({ ...prev, authorEmail: e.target.value }))}
              placeholder="Your email"
              className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#07160F] border border-[#DCEAE3] dark:border-[#1B4030] text-sm text-[#091E15] dark:text-white placeholder:text-[#6B8579] focus:outline-none focus:border-[#00A859]"
            />
          </div>
          <textarea
            required
            rows={3}
            value={commentForm.message}
            onChange={(e) => setCommentForm((prev) => ({ ...prev, message: e.target.value }))}
            placeholder="Share your thoughts on this article..."
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#07160F] border border-[#DCEAE3] dark:border-[#1B4030] text-sm text-[#091E15] dark:text-white placeholder:text-[#6B8579] focus:outline-none focus:border-[#00A859]"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 rounded-full bg-[#0A261B] text-white text-xs font-semibold hover:bg-[#008C4A] transition-colors disabled:opacity-60"
            >
              {submitting ? 'Posting...' : 'Post Comment'}
            </button>
            {feedback && (
              <span className={`text-xs font-medium ${feedback.kind === 'ok' ? 'text-[#008C4A]' : 'text-[#3E594D]'}`}>
                {feedback.text}
              </span>
            )}
          </div>
        </form>

        {comments.length > 0 && (
          <div className="space-y-4">
            {comments.map((comment) => (
              <div
                key={comment._id}
                className="rounded-[20px] p-5 bg-[#F3F9F6] dark:bg-[#0A1F16] border border-[#DCEAE3] dark:border-[#1B4030] space-y-2"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#091E15] dark:text-white">{comment.authorName}</span>
                  <span className="text-[#6B8579] dark:text-[#8FA89C]">{formatPublishedDate(comment.createdAt)}</span>
                </div>
                <p className="text-sm text-[#3E594D] dark:text-[#D6F5E5] leading-relaxed">{comment.message}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </article>
  );
};
