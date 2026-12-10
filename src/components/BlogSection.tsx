import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Plus, Search } from 'lucide-react';
import { BlogCategory, BlogPost } from '../types/blog';
import { MonochromeImage } from './MonochromeImage';

interface BlogSectionProps {
  posts: BlogPost[];
  onSelectPost: (post: BlogPost) => void;
  onOpenNewPost: () => void;
}

const CATEGORIES: BlogCategory[] = ['Tümü', 'Tasarım', 'Yazılım', 'Fotoğraf', 'Deneme'];

export const BlogSection: React.FC<BlogSectionProps> = ({
  posts,
  onSelectPost,
  onOpenNewPost,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('Tümü');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase('tr-TR');
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === 'Tümü' || post.category === selectedCategory;
      const matchesQuery =
        !query ||
        post.title.toLocaleLowerCase('tr-TR').includes(query) ||
        post.excerpt.toLocaleLowerCase('tr-TR').includes(query) ||
        post.category.toLocaleLowerCase('tr-TR').includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [posts, selectedCategory, searchQuery]);

  const leadPost = filteredPosts[0];
  const remainingPosts = filteredPosts.slice(1);

  return (
    <section
      id="yazilar"
      className="border-b border-neutral-200 py-16 md:py-24 dark:border-neutral-800"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Header row */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-6 dark:border-neutral-800">
          <div>
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              Seçili Makaleler · {posts.length} Kayıt
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
              Blog Yazıları
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenNewPost}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-neutral-950 px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:focus-visible:outline-white"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Yeni Yazı Ekle</span>
          </button>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div
            role="tablist"
            aria-label="Yazı kategorileri"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-neutral-100 p-1 dark:bg-neutral-900"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white ${
                    active
                      ? 'bg-white text-neutral-950 shadow-xs dark:bg-neutral-800 dark:text-white'
                      : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-neutral-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Yazılarda ara..."
              aria-label="Yazılarda ara"
              className="min-h-[42px] w-full rounded-lg border border-neutral-200 bg-white py-2 pr-4 pl-10 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none dark:border-neutral-800 dark:bg-neutral-950 dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-white"
            />
          </div>
        </div>

        {/* Articles Grid */}
        {filteredPosts.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-neutral-200 bg-neutral-50 px-6 py-14 text-center dark:border-neutral-800 dark:bg-neutral-950">
            <p className="font-display text-xl font-medium text-neutral-950 dark:text-white">
              Aramanızla eşleşen yazı bulunamadı
            </p>
            <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
              Farklı bir kategori seçebilir veya arama filtresini temizleyebilirsiniz.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Tümü');
                setSearchQuery('');
              }}
              className="mt-6 inline-flex min-h-[40px] items-center rounded-lg border border-neutral-300 px-4 py-2 text-xs font-medium text-neutral-900 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-100 dark:hover:bg-neutral-900"
            >
              Filtreyi Temizle
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-10">
            {/* Lead Featured Article */}
            {leadPost && (
              <article className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-colors duration-200 hover:border-neutral-400 dark:border-neutral-800 dark:bg-[#0B0B0B] dark:hover:border-neutral-600">
                <button
                  type="button"
                  onClick={() => onSelectPost(leadPost)}
                  className="grid w-full grid-cols-1 text-left lg:grid-cols-12 lg:items-stretch focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"
                >
                  {leadPost.image && (
                    <div className="lg:col-span-6">
                      <MonochromeImage
                        src={leadPost.image}
                        alt={leadPost.imageAlt || leadPost.title}
                        aspectClassName="aspect-[4/3] lg:h-full lg:aspect-auto"
                        fallbackTitle={leadPost.title}
                      />
                    </div>
                  )}

                  <div
                    className={`flex flex-col justify-between p-6 sm:p-8 lg:p-10 ${
                      leadPost.image ? 'lg:col-span-6' : 'lg:col-span-12'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                        <span className="font-medium text-neutral-900 dark:text-neutral-200">
                          {leadPost.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <time className="font-mono-tabular">{leadPost.date}</time>
                        <span aria-hidden="true">·</span>
                        <span>{leadPost.readTime}</span>
                      </div>

                      <h3 className="font-display mt-4 text-2xl leading-snug font-semibold text-neutral-950 [text-wrap:balance] sm:text-3xl dark:text-white">
                        {leadPost.title}
                      </h3>

                      <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-300">
                        {leadPost.excerpt}
                      </p>
                    </div>

                    <div className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-neutral-950 dark:text-white">
                      <span>Yazıyı Oku</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>
              </article>
            )}

            {/* Secondary Articles Grid */}
            {remainingPosts.length > 0 && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {remainingPosts.map((post) => (
                  <article
                    key={post.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-colors duration-200 hover:border-neutral-400 dark:border-neutral-800 dark:bg-[#0B0B0B] dark:hover:border-neutral-600"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectPost(post)}
                      className="flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"
                    >
                      {post.image && (
                        <MonochromeImage
                          src={post.image}
                          alt={post.imageAlt || post.title}
                          aspectClassName="aspect-[4/3] w-full"
                          fallbackTitle={post.title}
                        />
                      )}

                      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                            <span className="font-medium text-neutral-900 dark:text-neutral-200">
                              {post.category}
                            </span>
                            <span aria-hidden="true">·</span>
                            <time className="font-mono-tabular">{post.date}</time>
                            <span aria-hidden="true">·</span>
                            <span>{post.readTime}</span>
                          </div>

                          <h3 className="font-display mt-3 text-xl leading-snug font-semibold text-neutral-950 [text-wrap:balance] sm:text-2xl dark:text-white">
                            {post.title}
                          </h3>

                          <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                            {post.excerpt}
                          </p>
                        </div>

                        <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-neutral-950 dark:text-white">
                          <span>Devamını Oku</span>
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
