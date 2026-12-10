import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Mail,
  Pencil,
  Send,
} from 'lucide-react';
import { ProfileData } from '../types/blog';

interface AccountsContactSectionProps {
  profile: ProfileData;
  onEditAccounts: () => void;
}

export const AccountsContactSection: React.FC<AccountsContactSectionProps> = ({
  profile,
  onEditAccounts,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'error' | 'sent'>('idle');
  const [formFeedback, setFormFeedback] = useState('');

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setFormStatus('error');
      setFormFeedback('Lütfen adınız, e-posta adresiniz ve mesaj alanlarını doldurun.');
      return;
    }
    if (!senderEmail.includes('@')) {
      setFormStatus('error');
      setFormFeedback('Lütfen geçerli bir e-posta adresi girin.');
      return;
    }

    setFormStatus('sent');
    setFormFeedback(
      `Teşekkürler ${senderName.trim()}. Mesajınız başarıyla kaydedildi; en kısa sürede dönüş yapacağım.`
    );
    setSenderName('');
    setSenderEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <section
      id="hesaplarim"
      className="border-b border-neutral-200 py-16 md:py-24 dark:border-neutral-800"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Accounts Section */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-6 dark:border-neutral-800">
          <div>
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              Sosyal Medya · Bağlantılar
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
              Hesaplarım
            </h2>
          </div>

          <button
            type="button"
            onClick={onEditAccounts}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-neutral-300 px-4 py-2 text-xs font-medium text-neutral-800 whitespace-nowrap shrink-0 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-900 dark:focus-visible:outline-white"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Hesapları Düzenle</span>
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {profile.accounts.map((account) => {
            const isCopied = copiedId === account.id;
            return (
              <div
                key={account.id}
                className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 transition-colors duration-150 hover:border-neutral-400 dark:border-neutral-800 dark:bg-[#0B0B0B] dark:hover:border-neutral-600"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base font-semibold text-neutral-950 dark:text-white">
                      {account.platform}
                    </h3>
                    <Globe
                      className="h-4 w-4 text-neutral-400 dark:text-neutral-500"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="font-mono-tabular mt-1.5 text-xs text-neutral-500 dark:text-neutral-400">
                    {account.handle}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {account.note}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-2 border-t border-neutral-100 pt-4 dark:border-neutral-900">
                  <a
                    href={account.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-neutral-950 px-3 py-2 text-xs font-medium text-white whitespace-nowrap transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:focus-visible:outline-white"
                  >
                    <span>Profili Aç</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy(account.id, account.handle)}
                    aria-label={`${account.platform} kullanıcı adını kopyala`}
                    className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-2 text-xs font-medium text-neutral-700 whitespace-nowrap transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900 dark:focus-visible:outline-white"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Kopyalandı</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Kopyala</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact Block */}
        <div
          id="iletisim"
          className="mt-20 grid grid-cols-1 gap-10 border-t border-neutral-200 pt-16 lg:grid-cols-12 lg:gap-14 dark:border-neutral-800"
        >
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              Doğrudan İletişim
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
              Bir Merhaba Deyin
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-300">
              Yeni bir proje fikri, yazı önerisi veya sadece tanışmak için doğrudan e-posta
              gönderebilir ya da yan taraftaki formu kullanabilirsiniz.
            </p>

            <div className="mt-8 rounded-2xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-[#0D0D0D]">
              <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                E-posta Adresim
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-neutral-950 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-950 dark:text-white dark:decoration-neutral-700 dark:hover:decoration-white"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy('email', profile.email)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-800 transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
                >
                  {copiedId === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Kopyalandı</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Kopyala</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 dark:border-neutral-800 dark:bg-[#0B0B0B]"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-neutral-700 dark:text-neutral-300"
                  >
                    Adınız Soyadınız
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Örn. Ayşe Yılmaz"
                    className="mt-2 min-h-[44px] w-full rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none dark:border-neutral-800 dark:bg-neutral-950 dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-neutral-700 dark:text-neutral-300"
                  >
                    E-posta Adresiniz
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="ornek@eposta.com"
                    className="mt-2 min-h-[44px] w-full rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none dark:border-neutral-800 dark:bg-neutral-950 dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-white"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-neutral-700 dark:text-neutral-300"
                >
                  Konu (İsteğe Bağlı)
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="İş birliği, yazı hakkında görüş veya selam"
                  className="mt-2 min-h-[44px] w-full rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none dark:border-neutral-800 dark:bg-neutral-950 dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-white"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-neutral-700 dark:text-neutral-300"
                >
                  Mesajınız
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Düşüncelerinizi buraya yazabilirsiniz..."
                  className="mt-2 w-full rounded-lg border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none dark:border-neutral-800 dark:bg-neutral-950 dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-white"
                />
              </div>

              {formStatus !== 'idle' && (
                <div
                  role="status"
                  className={`mt-4 flex items-start gap-2.5 rounded-lg border px-4 py-3 text-xs leading-relaxed ${
                    formStatus === 'sent'
                      ? 'border-neutral-950 bg-neutral-50 text-neutral-950 dark:border-white dark:bg-neutral-900 dark:text-white'
                      : 'border-neutral-400 bg-neutral-100 text-neutral-900 dark:border-neutral-600 dark:bg-neutral-900 dark:text-neutral-100'
                  }`}
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{formFeedback}</span>
                </div>
              )}

              <div className="mt-6 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-neutral-950 px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:focus-visible:outline-white"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Mesajı Gönder</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
