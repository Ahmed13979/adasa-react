import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Info,
  PenTool,
  FolderOpen,
  Users,
  Newspaper,
  ChevronLeft,
  Sun,
  User,
  Mountain,
  SlidersHorizontal,
} from 'lucide-react';
import blogData from '../data/posts.json';
import FeaturedPostCard from '../components/FeaturedPostCard';
import PostCard from '../components/PostCard';
import NewsletterSection from '../components/NewsletterSection';

const categoryIcons = {
  'إضاءة': Sun,
  'بورتريه': User,
  'مناظر طبيعية': Mountain,
  'تقنيات': SlidersHorizontal,
  'معدات': Sun,
};

const stats = [
  { icon: Newspaper, value: '+50', label: 'مقالة' },
  { icon: Users, value: '+10ألف', label: 'قارئ' },
  { icon: FolderOpen, value: '4', label: 'تصنيفات' },
  { icon: PenTool, value: '6', label: 'كاتب' },
];

export default function HomePage() {
  const { posts, categories } = blogData;
  const featured = posts.filter((p) => p.featured);
  const latest = posts.filter((p) => !p.featured).slice(0, 3);

  return (
    <>
      <section className="relative bg-grid-pattern min-h-[85vh] flex flex-col justify-center py-16 sm:py-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-4 sm:left-14 lg:left-28 top-1/2 -translate-y-1/2 w-[320px] h-[320px] sm:w-[460px] sm:h-[460px] rounded-full bg-orange-500/20 blur-[115px]"
        />

        <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center relative z-10 w-full">
          <div className="inline-flex items-center gap-2 bg-[#1a130d]/90 border border-orange-500/30 text-white text-sm md:text-base font-semibold px-5 py-2 rounded-full mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span className="text-white">مرحباً بك في عدسة</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-[72px] font-extrabold text-white leading-[1.15] tracking-tight mb-6">
            اكتشف <span className="text-orange-500">فن</span>
            <br />
            التصوير الفوتوغرافي
          </h1>

          <p className="text-lg sm:text-xl lg:text-2xl text-neutral-400 max-w-3xl mx-auto mb-10 leading-relaxed">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2.5 bg-gradient-to-l from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-base lg:text-lg px-8 py-4 rounded-full shadow-xl shadow-orange-500/25 transition-all hover:scale-[1.02]"
            >
              <span>استكشف المقالات</span>
              <ArrowLeft className="w-5 h-5" />
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 bg-[#141414] hover:bg-neutral-800/80 text-white border border-neutral-800 font-bold text-base lg:text-lg px-8 py-4 rounded-full transition-colors"
            >
              <Info className="w-5 h-5 text-neutral-400" />
              <span>اعرف المزيد</span>
            </Link>
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-5 mt-14">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-[#141414]/95 backdrop-blur-sm border border-neutral-800/90 rounded-2xl p-6 text-center transition-transform duration-300 ease-out hover:scale-105 cursor-default"
              >
                <stat.icon className="w-7 h-7 text-orange-500 mx-auto mb-2.5" />
                <div className="text-3xl lg:text-4xl font-extrabold text-amber-500 leading-tight mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-neutral-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs sm:text-sm font-bold px-4 py-1.5 rounded-full mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
              <span>مميز</span>
            </div>
            <h2 className="text-3xl lg:text-5xl font-black text-white mb-2">مقالات مختارة</h2>
            <p className="text-neutral-400 text-base lg:text-lg">محتوى منتقى لبدء رحلة تعلمك</p>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 bg-gradient-to-l from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-sm lg:text-base font-bold px-6 py-3 rounded-xl self-start sm:self-auto transition-all"
          >
            <span>عرض الكل</span>
            <ChevronLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-8">
          {featured.map((post) => (
            <FeaturedPostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs sm:text-sm font-bold px-4 py-1.5 rounded-full mb-4">
            <span>التصنيفات</span>
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
          </div>
          <h2 className="text-3xl lg:text-5xl font-black text-white mb-3">استكشف حسب الموضوع</h2>
          <p className="text-neutral-400 text-base lg:text-lg">اعثر على محتوى مصمم حسب اهتماماتك</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => {
            const Icon = categoryIcons[cat.name];
            return (
              <Link
                key={cat.name}
                to={`/blog?category=${encodeURIComponent(cat.name)}`}
                className="group relative bg-[#141414] border border-neutral-800/90 hover:bg-gradient-to-br hover:from-orange-500 hover:via-orange-500 hover:to-amber-500 hover:border-orange-400 rounded-3xl p-7 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-2xl hover:shadow-orange-500/25 flex flex-col items-start justify-between min-h-[175px]"
              >
                <span
                  aria-hidden="true"
                  className="w-8 h-8 rounded-full bg-white/20 text-white flex items-center justify-center absolute left-6 top-1/2 -translate-y-1/2 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300"
                >
                  <ChevronLeft className="w-4 h-4" />
                </span>

                <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/25 group-hover:bg-white/20 group-hover:border-white/30 group-hover:text-white text-orange-500 flex items-center justify-center mb-5 transition-colors duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-white transition-colors duration-300 mb-1">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-neutral-500 group-hover:text-white/90 font-medium transition-colors duration-300">
                    {cat.count} مقالة
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs sm:text-sm font-bold px-4 py-1.5 rounded-full mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
              <span>الأحدث</span>
            </div>
            <h2 className="text-3xl lg:text-5xl font-black text-white mb-2">أحدث المقالات</h2>
            <p className="text-neutral-400 text-base lg:text-lg">محتوى جديد طازج من المطبعة</p>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-400 text-sm lg:text-base font-bold transition-colors self-start sm:self-auto"
          >
            <span>عرض جميع المقالات</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latest.map((post) => (
            <PostCard key={post.id} post={post} view="grid" />
          ))}
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
