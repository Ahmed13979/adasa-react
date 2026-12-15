import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Youtube, Linkedin, Github, Check, ChevronLeft } from 'lucide-react';
import blogData from '../data/posts.json';
import XIcon from './XIcon';

export default function Footer() {
  const { siteInfo, categories } = blogData;
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const onSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    setEmail('');
    setTimeout(() => setSent(false), 3500);
  };

  const quickLinks = [
    { to: '/', label: 'الرئيسية' },
    { to: '/blog', label: 'المدونة' },
    { to: '/about', label: 'من نحن' },
  ];

  const socials = [
    { name: 'X', href: siteInfo.social.twitter, icon: XIcon },
    { name: 'GitHub', href: siteInfo.social.github, icon: Github },
    { name: 'LinkedIn', href: siteInfo.social.linkedin, icon: Linkedin },
    { name: 'YouTube', href: siteInfo.social.youtube, icon: Youtube },
  ];

  return (
    <footer className="bg-[#0a0a0a] border-t border-neutral-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-neutral-900">
          <div>
            <Link to="/" className="inline-flex items-center gap-3 mb-5 group">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 text-white font-black text-xl flex items-center justify-center shadow-lg shadow-orange-500/20 transition-transform duration-300 ease-out group-hover:scale-110 hover:scale-110">
                ع
              </span>
              <span className="text-xl font-extrabold text-white">{siteInfo.name}</span>
            </Link>

            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              {siteInfo.description}
            </p>

            <div className="flex items-center gap-2.5">
              {socials.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.name}
                  className="w-9 h-9 rounded-xl bg-[#141414] border border-neutral-800 text-neutral-400 hover:bg-gradient-to-br hover:from-orange-500 hover:to-orange-600 hover:border-orange-500 hover:text-white hover:scale-110 hover:shadow-lg hover:shadow-orange-500/25 flex items-center justify-center transition-all duration-300 ease-out"
                >
                  <item.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-base mb-5 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-orange-500 rounded-full" />
              <span>استكشف</span>
            </h3>
            <ul className="space-y-3 text-sm text-neutral-400">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group/item inline-flex items-center gap-1.5 text-neutral-400 hover:text-orange-500 transition-all duration-300 ease-out hover:-translate-x-1.5"
                  >
                    <ChevronLeft className="w-3.5 h-3.5 text-orange-500 opacity-0 -mr-4 group-hover/item:opacity-100 group-hover/item:mr-0 transition-all duration-300" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-base mb-5 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-orange-500 rounded-full" />
              <span>التصنيفات</span>
            </h3>
            <ul className="space-y-3 text-sm text-neutral-400">
              {categories.slice(0, 4).map((cat) => (
                <li key={cat.name}>
                  <Link
                    to={`/blog?category=${encodeURIComponent(cat.name)}`}
                    className="group/item inline-flex items-center gap-1.5 text-neutral-400 hover:text-orange-500 transition-all duration-300 ease-out hover:-translate-x-1.5"
                  >
                    <ChevronLeft className="w-3.5 h-3.5 text-orange-500 opacity-0 -mr-4 group-hover/item:opacity-100 group-hover/item:mr-0 transition-all duration-300" />
                    <span>{cat.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-base mb-5 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-orange-500 rounded-full" />
              <span>ابقى على اطلاع</span>
            </h3>
            <p className="text-neutral-400 text-sm leading-relaxed mb-4">
              اشترك للحصول على أحدث المقالات والتحديثات.
            </p>
            <form onSubmit={onSubscribe} className="space-y-2.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="أدخل بريدك الإلكتروني"
                className="w-full bg-[#141414] border border-neutral-800 focus:border-orange-500 rounded-2xl px-4 py-3 text-sm text-white placeholder-neutral-500 outline-none transition-colors"
              />
              <button
                type="submit"
                className="w-full bg-gradient-to-l from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-sm py-3 rounded-full shadow-lg shadow-orange-500/20 hover:shadow-orange-500/35 hover:scale-[1.03] active:scale-[0.99] transition-all duration-300 ease-out flex items-center justify-center gap-2"
              >
                {sent ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>تم الاشتراك</span>
                  </>
                ) : (
                  'اشترك'
                )}
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© 2026 {siteInfo.name}. صنع بكل ❤️ جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-neutral-300 transition-colors">
              سياسة الخصوصية
            </Link>
            <Link to="/terms" className="hover:text-neutral-300 transition-colors">
              شروط الخدمة
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
