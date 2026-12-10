import React, { useEffect, useState } from 'react';
import { Plus, RotateCcw, Trash2, X } from 'lucide-react';
import { BlogCategory, BlogPost, ProfileData } from '../types/blog';

export type EditorTab = 'profile' | 'accounts' | 'new-post';

interface EditSiteModalProps {
  isOpen: boolean;
  initialTab: EditorTab;
  profile: ProfileData;
  onClose: () => void;
  onSaveProfile: (updated: ProfileData) => void;
  onAddPost: (newPost: BlogPost) => void;
  onResetAll: () => void;
}

const POST_CATEGORIES: Array<Exclude<BlogCategory, 'Tümü'>> = [
  'Tasarım',
  'Yazılım',
  'Fotoğraf',
  'Deneme',
];

export const EditSiteModal: React.FC<EditSiteModalProps> = ({
  isOpen,
  initialTab,
  profile,
  onClose,
  onSaveProfile,
  onAddPost,
  onResetAll,
}) => {
  const [activeTab, setActiveTab] = useState<EditorTab>(initialTab);
  const [draft, setDraft] = useState<ProfileData>(profile);

  // New post fields
  const [postTitle, setPostTitle] = useState('');
  const [postCategory, setPostCategory] =
    useState<Exclude<BlogCategory, 'Tümü'>>('Deneme');
  const [postReadTime, setPostReadTime] = useState('4 dk okuma');
  const [postExcerpt, setPostExcerpt] = useState('');
  const [postBody, setPostBody] = useState('');
  const [postError, setPostError] = useState('');

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, isOpen]);

  useEffect(() => {
    setDraft(profile);
  }, [profile, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSaveProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(draft);
    onClose();
  };

  const handlePublishPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postTitle.trim() || !postExcerpt.trim() || !postBody.trim()) {
      setPostError('Lütfen yazı başlığı, kısa özet ve içerik alanlarını doldurun.');
      return;
    }

    const formattedDate = new Intl.DateTimeFormat('tr-TR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }).format(new Date());

    const paragraphs = postBody
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    const newPost: BlogPost = {
      id: `post-${Date.now()}`,
      title: postTitle.trim(),
      excerpt: postExcerpt.trim(),
      content: paragraphs.length > 0 ? paragraphs : [postBody.trim()],
      category: postCategory,
      date: formattedDate,
      readTime: postReadTime.trim() || '4 dk okuma',
    };

    onAddPost(newPost);
    setPostTitle('');
    setPostExcerpt('');
    setPostBody('');
    setPostError('');
    onClose();
  };

  const updateDetail = (id: string, field: 'label' | 'value', val: string) => {
    setDraft((prev) => ({
      ...prev,
      details: prev.details.map((d) => (d.id === id ? { ...d, [field]: val } : d)),
    }));
  };

  const addDetailRow = () => {
    setDraft((prev) => ({
      ...prev,
      details: [
        ...prev.details,
        { id: `d-${Date.now()}`, label: 'Yeni Bilgi', value: 'Değer girin' },
      ],
    }));
  };

  const removeDetailRow = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      details: prev.details.filter((d) => d.id !== id),
    }));
  };

  const updateAccount = (
    id: string,
    field: 'platform' | 'handle' | 'url' | 'note',
    val: string
  ) => {
    setDraft((prev) => ({
      ...prev,
      accounts: prev.accounts.map((acc) =>
        acc.id === id ? { ...acc, [field]: val } : acc
      ),
    }));
  };

  const addAccountRow = () => {
    setDraft((prev) => ({
      ...prev,
      accounts: [
        ...prev.accounts,
        {
          id: `acc-${Date.now()}`,
          platform: 'Yeni Platform',
          handle: '@kullanici',
          url: 'https://',
          note: 'Platform açıklaması.',
        },
      ],
    }));
  };

  const removeAccountRow = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      accounts: prev.accounts.filter((acc) => acc.id !== id),
    }));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white text-neutral-950 shadow-2xl dark:border-neutral-800 dark:bg-[#0A0A0A] dark:text-neutral-50"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-neutral-200 px-6 py-4 dark:border-neutral-800">
          <h2 id="editor-modal-title" className="font-display text-xl font-semibold">
            Siteyi Kişiselleştir
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Düzenleyiciyi kapat"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 text-neutral-800 transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-900"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 bg-neutral-50 px-6 py-3 dark:border-neutral-800 dark:bg-neutral-950">
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-neutral-200/70 p-1 dark:bg-neutral-900">
            <button
              type="button"
              onClick={() => setActiveTab('profile')}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                activeTab === 'profile'
                  ? 'bg-white text-neutral-950 shadow-xs dark:bg-neutral-800 dark:text-white'
                  : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white'
              }`}
            >
              Hakkımda & Profil
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('accounts')}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                activeTab === 'accounts'
                  ? 'bg-white text-neutral-950 shadow-xs dark:bg-neutral-800 dark:text-white'
                  : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white'
              }`}
            >
              Hesaplarım
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('new-post')}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                activeTab === 'new-post'
                  ? 'bg-white text-neutral-950 shadow-xs dark:bg-neutral-800 dark:text-white'
                  : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white'
              }`}
            >
              Yeni Yazı Ekle
            </button>
          </div>

          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-600 transition-colors hover:text-neutral-950 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Varsayılana Sıfırla</span>
          </button>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'profile' && (
            <form id="profile-form" onSubmit={handleSaveProfileSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                    Adınız / Marka Adı
                  </label>
                  <input
                    type="text"
                    value={draft.name}
                    onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm dark:border-neutral-800 dark:bg-neutral-950"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                    Unvan / Rol
                  </label>
                  <input
                    type="text"
                    value={draft.role}
                    onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm dark:border-neutral-800 dark:bg-neutral-950"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                    Şehir
                  </label>
                  <input
                    type="text"
                    value={draft.location}
                    onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm dark:border-neutral-800 dark:bg-neutral-950"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                    İletişim E-postası
                  </label>
                  <input
                    type="email"
                    value={draft.email}
                    onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm dark:border-neutral-800 dark:bg-neutral-950"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                  Ana Başlık (Hero)
                </label>
                <input
                  type="text"
                  value={draft.headline}
                  onChange={(e) => setDraft({ ...draft, headline: e.target.value })}
                  className="mt-1.5 min-h-[42px] w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm dark:border-neutral-800 dark:bg-neutral-950"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                  Kısa Tanıtım Metni
                </label>
                <textarea
                  rows={2}
                  value={draft.shortBio}
                  onChange={(e) => setDraft({ ...draft, shortBio: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm dark:border-neutral-800 dark:bg-neutral-950"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                  Hakkımda Metni (Paragrafları boş satırla ayırın)
                </label>
                <textarea
                  rows={4}
                  value={draft.aboutParagraphs.join('\n\n')}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      aboutParagraphs: e.target.value
                        .split(/\n\s*\n/)
                        .map((p) => p.trim())
                        .filter(Boolean),
                    })
                  }
                  className="mt-1.5 w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm dark:border-neutral-800 dark:bg-neutral-950"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-neutral-700 dark:text-neutral-300">
                    Kısa Bilgiler Tablosu
                  </span>
                  <button
                    type="button"
                    onClick={addDetailRow}
                    className="inline-flex items-center gap-1 text-xs font-medium text-neutral-950 underline underline-offset-4 dark:text-white"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Satır Ekle</span>
                  </button>
                </div>

                <div className="mt-3 space-y-2.5">
                  {draft.details.map((detail) => (
                    <div key={detail.id} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={detail.label}
                        onChange={(e) => updateDetail(detail.id, 'label', e.target.value)}
                        placeholder="Başlık"
                        className="min-h-[40px] w-1/3 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs dark:border-neutral-800 dark:bg-neutral-950"
                      />
                      <input
                        type="text"
                        value={detail.value}
                        onChange={(e) => updateDetail(detail.id, 'value', e.target.value)}
                        placeholder="Bilgi"
                        className="min-h-[40px] flex-1 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs dark:border-neutral-800 dark:bg-neutral-950"
                      />
                      <button
                        type="button"
                        onClick={() => removeDetailRow(detail.id)}
                        aria-label="Satırı sil"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 text-neutral-500 hover:text-neutral-950 dark:border-neutral-800 dark:hover:text-white"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </form>
          )}

          {activeTab === 'accounts' && (
            <form id="accounts-form" onSubmit={handleSaveProfileSubmit} className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  Sosyal medya ve platform hesaplarınızı güncelleyin veya yeni ekleyin.
                </p>
                <button
                  type="button"
                  onClick={addAccountRow}
                  className="inline-flex items-center gap-1 text-xs font-medium text-neutral-950 underline underline-offset-4 dark:text-white"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Hesap Ekle</span>
                </button>
              </div>

              <div className="space-y-4">
                {draft.accounts.map((acc) => (
                  <div
                    key={acc.id}
                    className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800"
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <input
                        type="text"
                        value={acc.platform}
                        onChange={(e) =>
                          updateAccount(acc.id, 'platform', e.target.value)
                        }
                        placeholder="Platform (Örn. GitHub)"
                        className="min-h-[40px] rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs dark:border-neutral-800 dark:bg-neutral-950"
                      />
                      <input
                        type="text"
                        value={acc.handle}
                        onChange={(e) =>
                          updateAccount(acc.id, 'handle', e.target.value)
                        }
                        placeholder="Kullanıcı adı (@...)"
                        className="min-h-[40px] rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs dark:border-neutral-800 dark:bg-neutral-950"
                      />
                      <input
                        type="url"
                        value={acc.url}
                        onChange={(e) => updateAccount(acc.id, 'url', e.target.value)}
                        placeholder="https://..."
                        className="min-h-[40px] rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs dark:border-neutral-800 dark:bg-neutral-950"
                      />
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <input
                        type="text"
                        value={acc.note}
                        onChange={(e) => updateAccount(acc.id, 'note', e.target.value)}
                        placeholder="Kısa açıklama"
                        className="min-h-[40px] flex-1 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs dark:border-neutral-800 dark:bg-neutral-950"
                      />
                      <button
                        type="button"
                        onClick={() => removeAccountRow(acc.id)}
                        aria-label="Hesabı kaldır"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 text-neutral-500 hover:text-neutral-950 dark:border-neutral-800 dark:hover:text-white"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </form>
          )}

          {activeTab === 'new-post' && (
            <form id="new-post-form" onSubmit={handlePublishPost} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                  Yazı Başlığı
                </label>
                <input
                  type="text"
                  value={postTitle}
                  onChange={(e) => setPostTitle(e.target.value)}
                  placeholder="Örn. Minimalizm ve Günlük Alışkanlıklar"
                  className="mt-1.5 min-h-[42px] w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm dark:border-neutral-800 dark:bg-neutral-950"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                    Kategori
                  </label>
                  <select
                    value={postCategory}
                    onChange={(e) =>
                      setPostCategory(e.target.value as Exclude<BlogCategory, 'Tümü'>)
                    }
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm dark:border-neutral-800 dark:bg-neutral-950"
                  >
                    {POST_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                    Tahmini Okuma Süresi
                  </label>
                  <input
                    type="text"
                    value={postReadTime}
                    onChange={(e) => setPostReadTime(e.target.value)}
                    placeholder="Örn. 4 dk okuma"
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm dark:border-neutral-800 dark:bg-neutral-950"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                  Kısa Özet
                </label>
                <textarea
                  rows={2}
                  value={postExcerpt}
                  onChange={(e) => setPostExcerpt(e.target.value)}
                  placeholder="Kart üzerinde görünecek 1-2 cümlelik özet..."
                  className="mt-1.5 w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm dark:border-neutral-800 dark:bg-neutral-950"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                  Yazı İçeriği (Paragrafları boş satırla ayırın)
                </label>
                <textarea
                  rows={6}
                  value={postBody}
                  onChange={(e) => setPostBody(e.target.value)}
                  placeholder="Yazınızın tam metnini buraya yazın..."
                  className="mt-1.5 w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm dark:border-neutral-800 dark:bg-neutral-950"
                />
              </div>

              {postError && (
                <p className="text-xs font-medium text-neutral-900 dark:text-neutral-200">
                  {postError}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end gap-3 border-t border-neutral-200 px-6 py-4 dark:border-neutral-800">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-lg border border-neutral-300 px-4 py-2 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-900"
          >
            İptal
          </button>

          {activeTab === 'new-post' ? (
            <button
              type="submit"
              form="new-post-form"
              className="min-h-[40px] rounded-lg bg-neutral-950 px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
            >
              Yazıyı Yayınla
            </button>
          ) : (
            <button
              type="submit"
              form={activeTab === 'profile' ? 'profile-form' : 'accounts-form'}
              className="min-h-[40px] rounded-lg bg-neutral-950 px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
            >
              Değişiklikleri Kaydet
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
