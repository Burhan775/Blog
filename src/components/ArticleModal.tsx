import React, { useEffect, useState } from 'react';
import { Check, Share2, Trash2, X } from 'lucide-react';
import { BlogPost } from '../types/blog';
import { MonochromeImage } from './MonochromeImage';

interface ArticleModalProps {
  post: BlogPost | null;
  authorName: string;
  onClose: () => void;
  onDeletePost: (id: string) => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({
  post,
  authorName,
  onClose,
  onDeletePost,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!post) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [post, onClose]);

  if (!post) return null;

  const handleCopyExcerpt = async () => {
    try {
      await navigator.clipboard.writeText(`${post.title} — ${authorName}\n\n${post.excerpt}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-neutral-200 bg-white text-neutral-950 shadow-2xl dark:border-neutral-800 dark:bg-[#0A0A0A] dark:text-neutral-50"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-neutral-200 bg-white/95 px-6 py-4 backdrop-blur-sm sm:px-8 dark:border-neutral-800 dark:bg-[#0A0A0A]/95">
          <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
            <span className="font-medium text-neutral-950 dark:text-white">{post.category}</span>
            <span aria-hidden="true">·</span>
            <time className="font-mono-tabular">{post.date}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Yazıyı kapat"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 text-neutral-800 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:border-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-900 dark:focus-visible:outline-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Article Body */}
        <article className="px-6 py-8 sm:px-10 sm:py-10">
          <h2
            id="article-modal-title"
            className="font-display text-3xl leading-tight font-semibold tracking-tight text-neutral-950 [text-wrap:balance] sm:text-4xl dark:text-white"
          >
            {post.title}
          </h2>

          <p className="mt-4 text-sm text-neutral-500 dark:text-neutral-400">
            Yazan: <span className="font-medium text-neutral-900 dark:text-neutral-200">{authorName}</span>
          </p>

          {post.image && (
            <div className="mt-8 overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
              <MonochromeImage
                src={post.image}
                alt={post.imageAlt || post.title}
                aspectClassName="aspect-[16/9]"
                fallbackTitle={post.title}
              />
            </div>
          )}

          <div className="mt-8 max-w-[68ch] space-y-5 text-base leading-[1.75] text-neutral-800 dark:text-neutral-200">
            <p className="font-medium text-neutral-950 dark:text-white">{post.excerpt}</p>
            {post.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-6 dark:border-neutral-800">
            <button
              type="button"
              onClick={handleCopyExcerpt}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-neutral-300 px-4 py-2 text-xs font-medium text-neutral-800 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-900"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Özet Kopyalandı</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Yazı Özetini Kopyala</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                onDeletePost(post.id);
                onClose();
              }}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-neutral-200 px-4 py-2 text-xs font-medium text-neutral-600 transition-colors hover:border-neutral-950 hover:text-neutral-950 dark:border-neutral-800 dark:text-neutral-400 dark:hover:border-white dark:hover:text-white"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Yazıyı Arşivden Kaldır</span>
            </button>
          </div>
        </article>
      </div>
    </div>
  );
};
