/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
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

function readStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [profile, setProfile] = useState<ProfileData>(() =>
    readStoredJson<ProfileData>(STORAGE_PROFILE_KEY, INITIAL_PROFILE)
  );
  const [posts, setPosts] = useState<BlogPost[]>(() =>
    readStoredJson<BlogPost[]>(STORAGE_POSTS_KEY, INITIAL_POSTS)
  );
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
