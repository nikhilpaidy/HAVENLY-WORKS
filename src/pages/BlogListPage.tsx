import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import {
  BlogCategoryItem,
  BlogPostItem,
  getBlogCategories,
  getMediaUrl,
  getPublishedBlogs
} from '../services/api';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

export const BlogListPage: React.FC = () => {
  const [blogs, setBlogs] = useState<BlogPostItem[]>([]);
  const [categories, setCategories] = useState<BlogCategoryItem[]>([]);
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    getBlogCategories().then(setCategories);
  }, []);

  useEffect(() => {
    setLoading(true);
    getPublishedBlogs({
      category: activeCategory !== 'ALL' ? activeCategory : undefined,
      search: search.trim() || undefined
    })
      .then(setBlogs)
      .finally(() => setLoading(false));
  }, [activeCategory, search]);

  return (
    <div className="pb-16">
      <PageHero
        titleTop="Insights &"
        titleBottom="Stories"
        eyebrow="HavenlyWork Journal"
        imageUrl="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"
        imageAlt="Modern editorial workspace"
        subtitle="Research, architecture stories, and practical guides on hybrid work, workspace design, and modern coworking operations."
      />

      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="relative max-w-md w-full">
          <Search className="w-4 h-4 text-[#6B8579] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles..."
            className="w-full pl-11 pr-4 py-2.5 rounded-full bg-[#F3F9F6] dark:bg-[#0A1F16] border border-[#DCEAE3] dark:border-[#1B4030] text-sm text-[#091E15] dark:text-white placeholder:text-[#6B8579] focus:outline-none focus:border-[#00A859]"
          />
        </div>

        {categories.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory('ALL')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors border ${
                activeCategory === 'ALL'
                  ? 'bg-[#0A261B] text-white border-[#0A261B] dark:bg-[#00A859] dark:border-[#00A859]'
                  : 'bg-[#F3F9F6] dark:bg-[#0A1F16] text-[#3E594D] dark:text-[#A7C4B6] border-[#DCEAE3] dark:border-[#1B4030] hover:border-[#00A859]'
              }`}
            >
              All Topics
            </button>
            {categories.map((cat) => (
              <button
                key={cat._id}
                type="button"
                onClick={() => setActiveCategory(cat.name)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors border ${
                  activeCategory === cat.name
                    ? 'bg-[#0A261B] text-white border-[#0A261B] dark:bg-[#00A859] dark:border-[#00A859]'
                    : 'bg-[#F3F9F6] dark:bg-[#0A1F16] text-[#3E594D] dark:text-[#A7C4B6] border-[#DCEAE3] dark:border-[#1B4030] hover:border-[#00A859]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="rounded-[24px] h-[340px] bg-[#F3F9F6] dark:bg-[#0A1F16] animate-pulse" />
            ))}
          </div>
        ) : blogs.length === 0 ? (
          <div className="rounded-[28px] bg-[#F3F9F6] dark:bg-[#0A1F16] border border-[#DCEAE3] dark:border-[#1B4030] py-20 text-center px-6">
            <h3 className="font-display text-xl font-semibold text-[#091E15] dark:text-white">
              No published articles yet
            </h3>
            <p className="text-sm text-[#6B8579] mt-2">
              Articles published from the Super Admin Editorial CMS will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {blogs.map((post, idx) => (
              <Reveal key={post._id} delay={(idx % 3) * 70}>
                <Link
                  to={`/blog/${post.slug}`}
                  className="group block rounded-[24px] overflow-hidden bg-[#F3F9F6] dark:bg-[#0A1F16] border border-[#DCEAE3] dark:border-[#1B4030] h-full hw-card"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#E8F4EE] dark:bg-[#0E2A1E] hw-img-zoom">
                    {post.coverImageUrl && (
                      <img src={getMediaUrl(post.coverImageUrl)} alt={post.title} className="w-full h-full object-cover" />
                    )}
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                      <span className="text-[#008C4A] dark:text-[#34D399]">
                        {post.category || post.categories?.[0] || 'Workspace Insights'}
                      </span>
                      <span className="text-[#6B8579] dark:text-[#8FA89C]">
                        {post.readTimeMinutes || 4} min read
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#091E15] dark:text-white group-hover:text-[#008C4A] transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-xs text-[#6B8579] dark:text-[#8FA89C] line-clamp-2 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="pt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A261B] dark:text-[#6EE7B7]">
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
