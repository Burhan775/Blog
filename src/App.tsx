/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Component, ErrorInfo, ReactNode, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AccountsContactSection } from './components/AccountsContactSection';
import { ArticleModal } from './components/ArticleModal';
import { BlogSection } from './components/BlogSection';
import { EditSiteModal, EditorTab } from './components/EditSiteModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import {
  HERO_PORTRAIT_URL,
  INITIAL_POSTS,
  INITIAL_PROFILE,
} from './data/initialData';
import { BlogPost, ProfileData } from './types/blog';

const STORAGE_PROFILE_KEY = 'monochrome_blog_profile_v1';
const STORAGE_POSTS_KEY = 'monochrome_blog_posts_v1';
const STORAGE_THEME_KEY = 'monochrome_blog_theme_v1';

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Uygulama hatası:', error, info);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center text-neutral-950 dark:bg-[#050505] dark:text-white">
          <h1 className="font-display text-2xl font-semibold">Bir şeyler ters gitti</h1>
          <p className="mt-2 max-w-md text-sm text-neutral-600 dark:text-neutral-400">
            Kayıtlı tarayıcı verileri sıfırlanarak sayfa yeniden başlatılabilir.
          </p>
          <button
            type="button"
            onClick={() => {
              try {
                window.localStorage.removeItem(STORAGE_PROFILE_KEY);
                window.localStorage.removeItem(STORAGE_POSTS_KEY);
              } catch {
                // Ignore storage errors
              }
              window.location.reload();
            }}
            className="mt-6 rounded-lg bg-neutral-950 px-5 py-2.5 text-xs font-medium text-white dark:bg-white dark:text-neutral-950"
          >
            Sayfayı Yenile
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function readStoredProfile(): ProfileData {
  try {
    const raw = window.localStorage.getItem(STORAGE_PROFILE_KEY);
    if (!raw) return INITIAL_PROFILE;
    const parsed = JSON.parse(raw) as Partial<ProfileData>;
    if (!parsed || typeof parsed !== 'object') return INITIAL_PROFILE;
    return {
      ...INITIAL_PROFILE,
      ...parsed,
      aboutParagraphs: Array.isArray(parsed.aboutParagraphs)
        ? parsed.aboutParagraphs
        : INITIAL_PROFILE.aboutParagraphs,
      details: Array.isArray(parsed.details)
        ? parsed.details
        : INITIAL_PROFILE.details,
      disciplines: Array.isArray(parsed.disciplines)
        ? parsed.disciplines
        : INITIAL_PROFILE.disciplines,
      accounts: Array.isArray(parsed.accounts)
        ? parsed.accounts
        : INITIAL_PROFILE.accounts,
    };
  } catch {
    return INITIAL_PROFILE;
  }
}

function readStoredPosts(): BlogPost[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_POSTS_KEY);
    if (!raw) return INITIAL_POSTS;
    const parsed = JSON.parse(raw) as BlogPost[];
    if (!Array.isArray(parsed)) return INITIAL_POSTS;

    const bundledMap = new Map(INITIAL_POSTS.map((p) => [p.id, p.image]));
    return parsed.map((post) => {
      if (
        post.image &&
        post.image.startsWith('/src/assets/images/') &&
        bundledMap.has(post.id)
      ) {
        return { ...post, image: bundledMap.get(post.id) };
      }
      return post;
    });
  } catch {
    return INITIAL_POSTS;
  }
}

function MainApp() {
  const [profile, setProfile] = useState<ProfileData>(readStoredProfile);
  const [posts, setPosts] = useState<BlogPost[]>(readStoredPosts);
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(STORAGE_THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorTab, setEditorTab] = useState<EditorTab>('profile');

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage write errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PROFILE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage write errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_POSTS_KEY, JSON.stringify(posts));
    } catch {
      // Ignore storage write errors
    }
  }, [posts]);

  const openEditor = (tab: EditorTab) => {
    setEditorTab(tab);
    setEditorOpen(true);
  };

  const handleAddPost = (newPost: BlogPost) => {
    setPosts((prev) => [newPost, ...prev]);
  };

  const handleDeletePost = (id: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleResetAll = () => {
    setProfile(INITIAL_PROFILE);
    setPosts(INITIAL_POSTS);
    try {
      window.localStorage.removeItem(STORAGE_PROFILE_KEY);
      window.localStorage.removeItem(STORAGE_POSTS_KEY);
    } catch {
      // Ignore storage errors
    }
    setEditorOpen(false);
  };

  return (
    <div className="min-h-screen bg-white text-neutral-950 transition-colors duration-200 dark:bg-[#050505] dark:text-neutral-50">
      <Header
        brandName={profile.name}
        onOpenEditor={() => openEditor('profile')}
      />

      <main>
        <HeroSection
          profile={profile}
          postCount={posts.length}
          portraitUrl={HERO_PORTRAIT_URL}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onOpenEditor={() => openEditor('profile')}
        />

        <AboutSection
          profile={profile}
          onEditAbout={() => openEditor('profile')}
        />

        <BlogSection
          posts={posts}
          onSelectPost={(post) => setSelectedPost(post)}
          onOpenNewPost={() => openEditor('new-post')}
        />

        <AccountsContactSection
          profile={profile}
          onEditAccounts={() => openEditor('accounts')}
        />
      </main>

      <Footer brandName={profile.name} location={profile.location} />

      <ArticleModal
        post={selectedPost}
        authorName={profile.name}
        onClose={() => setSelectedPost(null)}
        onDeletePost={handleDeletePost}
      />

      <EditSiteModal
        isOpen={editorOpen}
        initialTab={editorTab}
        profile={profile}
        onClose={() => setEditorOpen(false)}
        onSaveProfile={(updated) => setProfile(updated)}
        onAddPost={handleAddPost}
        onResetAll={handleResetAll}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MainApp />
    </ErrorBoundary>
  );
}
