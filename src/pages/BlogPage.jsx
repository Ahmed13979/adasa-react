import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  LayoutGrid,
  List,
  X,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  BookOpen,
} from 'lucide-react';
import blogData from '../data/posts.json';
import PostCard from '../components/PostCard';

const perPage = 6;
const categories = ['جميع المقالات', 'إضاءة', 'بورتريه', 'مناظر طبيعية', 'تقنيات', 'معدات'];

const BlogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [view, setView] = useState('grid');
  const [page, setPage] = useState(1);

  const searchRef = useRef(null);
  const topRef = useRef(null);

  const rawCategory = searchParams.get('category');
  const category = !rawCategory || rawCategory === 'الكل' ? 'جميع المقالات' : rawCategory;
  const search = searchParams.get('search') || '';

  useEffect(() => {
    setPage(1);
    if (searchParams.get('focus') === 'search' && searchRef.current) {
      searchRef.current.focus();
    }
  }, [searchParams]);

  const query = search.trim().toLowerCase();
  const filteredPosts = blogData.posts.filter((post) => {
    const matchCategory = category === 'جميع المقالات' || post.category === category;
    if (!query) return matchCategory;

    const matchSearch =
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query) ||
      post.content.toLowerCase().includes(query) ||
      post.author.name.toLowerCase().includes(query) ||
      post.tags.some((tag) => tag.toLowerCase().includes(query));

    return matchCategory && matchSearch;
  });

  const totalPages = Math.ceil(filteredPosts.length / perPage);
  const currentPage = Math.min(Math.max(1, page), Math.max(1, totalPages));
  const start = (currentPage - 1) * perPage;
  const pagePosts = filteredPosts.slice(start, start + perPage);

  const setCategory = (name) => {
    const next = new URLSearchParams(searchParams);
    next.delete('focus');
    if (name === 'جميع المقالات') {
      next.delete('category');
    } else {
      next.set('category', name);
    }
    setSearchParams(next);
  };

  const setSearch = (val) => {
    const next = new URLSearchParams(searchParams);
    next.delete('focus');
    if (!val) {
      next.delete('search');
    } else {
      next.set('search', val);
    }
    setSearchParams(next);
  };

  const resetFilters = () => {
    setPage(1);
    setSearchParams({});
  };

  const goToPage = (num) => {
    setPage(num);
    if (topRef.current) {
      topRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <section className="bg-grid-pattern border-b border-neutral-900 pt-16 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 hero-glow pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#1a130d]/90 border border-orange-500/30 text-orange-400 text-sm font-bold px-5 py-2 rounded-full mb-6">
            <BookOpen className="w-4 h-4 text-orange-500" />
            <span>مدونتنا</span>
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4 tracking-tight">
            استكشف <span className="text-orange-500">مقالاتنا</span>
          </h1>
          <p className="text-neutral-400 text-base sm:text-lg lg:text-xl max-w-2xl mx-auto">
            اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
          </p>
        </div>
      </section>

      <section ref={topRef} className="max-w-7xl mx-auto px-6 lg:px-10 pt-8 pb-20 scroll-mt-24">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 pb-6 border-b border-neutral-900">
          <div className="relative w-full lg:w-80 xl:w-96 shrink-0">
            <input
              ref={searchRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ابحث في المقالات..."
              className="w-full bg-[#141414] border border-neutral-800/90 focus:border-orange-500 rounded-2xl pr-4 pl-11 py-3 text-sm text-white placeholder-neutral-500 outline-none transition-colors"
            />
            {search ? (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="مسح البحث"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              <Search className="w-4 h-4 text-neutral-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((name) => {
              const active = category === name;
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => setCategory(name)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all duration-200 ${
                    active
                      ? 'bg-gradient-to-l from-orange-500 to-orange-600 border-orange-500 text-white shadow-lg shadow-orange-500/25'
                      : 'bg-[#141414] border-neutral-800/90 text-neutral-300 hover:border-orange-500/40 hover:text-white'
                  }`}
                >
                  {name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 py-6">
          <div className="flex items-center gap-4 text-sm text-neutral-400">
            <p>
              عرض <strong className="text-white font-extrabold">{filteredPosts.length}</strong> مقالات
            </p>
            {(category !== 'جميع المقالات' || query !== '') && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-orange-500 hover:text-orange-400 font-bold text-xs transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>إعادة ضبط</span>
              </button>
            )}
          </div>

          <div className="inline-flex items-center bg-[#141414] border border-neutral-800/90 rounded-xl p-1 gap-1">
            <button
              type="button"
              onClick={() => setView('grid')}
              aria-label="عرض شبكي"
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
                view === 'grid'
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setView('list')}
              aria-label="عرض قائمة"
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
                view === 'list'
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {pagePosts.length === 0 ? (
          <div className="bg-[#141414] border border-neutral-800 rounded-3xl p-12 text-center my-8">
            <div className="w-16 h-16 rounded-2xl bg-orange-500/10 border border-orange-500/30 text-orange-500 flex items-center justify-center mx-auto mb-4">
              <Search className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-extrabold text-white mb-2">
              لم يتم العثور على مقالات مطابقة
            </h3>
            <p className="text-neutral-400 text-sm max-w-md mx-auto mb-6">
              جرب تغيير كلمات البحث أو اختيار تصنيف مختلف لعرض المقالات المتاحة.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-6 py-3 rounded-full transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>عرض جميع المقالات</span>
            </button>
          </div>
        ) : view === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pagePosts.map((post) => (
              <PostCard key={post.id} post={post} view="grid" />
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {pagePosts.map((post) => (
              <PostCard key={post.id} post={post} view="list" />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <nav className="mt-14 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#141414] border border-neutral-800 text-sm font-bold text-neutral-300 hover:border-orange-500/50 hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
              <span>السابق</span>
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => goToPage(num)}
                className={`w-10 h-10 rounded-xl text-sm font-extrabold transition-all ${
                  num === currentPage
                    ? 'bg-gradient-to-l from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/25'
                    : 'bg-[#141414] border border-neutral-800 text-neutral-400 hover:border-orange-500/50 hover:text-white'
                }`}
              >
                {num}
              </button>
            ))}

            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#141414] border border-neutral-800 text-sm font-bold text-neutral-300 hover:border-orange-500/50 hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors"
            >
              <span>التالي</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </nav>
        )}
      </section>
    </>
  );
};

export default BlogPage;
