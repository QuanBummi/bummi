import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { CategoryId } from '../types';

export const CatalogPage: React.FC = () => {
  const { products, categories, selectedCategory, setSelectedCategory, setCurrentView, settings, featureFlags } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [priceSort, setPriceSort] = useState<'default' | 'asc' | 'desc'>('default');
  const [priceRange, setPriceRange] = useState<'all' | 'under50' | '50to100' | 'over100'>('all');

  const currentCat = categories.find((c) => c.id === selectedCategory);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // 1. Category Filter
      const matchCategory = selectedCategory === 'all' || product.categoryId === selectedCategory;

      // 2. Search Filter
      const matchSearch =
        searchQuery.trim() === '' ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());

      // 3. Price Filter (Snack Pricing)
      let matchPrice = true;
      if (priceRange === 'under50') {
        matchPrice = product.price < 50000;
      } else if (priceRange === '50to100') {
        matchPrice = product.price >= 50000 && product.price <= 100000;
      } else if (priceRange === 'over100') {
        matchPrice = product.price > 100000;
      }

      return matchCategory && matchSearch && matchPrice;
    });
  }, [products, selectedCategory, searchQuery, priceRange]);

  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    if (priceSort === 'asc') {
      return list.sort((a, b) => a.price - b.price);
    }
    if (priceSort === 'desc') {
      return list.sort((a, b) => b.price - a.price);
    }
    return list;
  }, [filteredProducts, priceSort]);

  return (
    <div className="container px-2.5 sm:px-4 md:px-6 pt-2 sm:pt-3 pb-3 space-y-4 sm:space-y-6 animate-in fade-in duration-300">
      {/* Dynamic Breadcrumb & Title Hero */}
      <div className="rounded-2xl sm:rounded-[32px] p-4 sm:p-8 md:p-10 bg-gradient-to-br from-orange-50/95 via-white/95 to-amber-50/70 dark:from-[#211b15]/95 dark:via-[#1c1813]/90 dark:to-[#171410]/95 border border-orange-200/80 dark:border-orange-400/20 shadow-lg relative overflow-hidden transition-all duration-300">
        {currentCat && selectedCategory !== 'all' && (
          <>
            <img
              src={currentCat.bannerUrl || currentCat.imageUrl}
              alt={currentCat.name}
              className="absolute right-0 top-0 w-full sm:w-1/2 h-full object-cover opacity-20 filter blur-[0.4px] pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent sm:to-white/20 dark:from-[#1d1813] dark:via-[#1d1813]/90 dark:to-[#1d1813]/25 pointer-events-none" />
          </>
        )}

        <div className="absolute top-0 right-0 w-80 h-80 bg-orange-400/10 rounded-full blur-3xl pointer-events-none" />

        {/* 1. Breadcrumb */}
        <div className="relative z-10 flex items-center justify-start gap-2 text-xs font-semibold text-orange-800 dark:text-orange-300 mb-3 sm:mb-5">
          <button
            onClick={() => setCurrentView('store')}
            className="hover:underline flex items-center gap-1.5 text-slate-500 dark:text-slate-400 hover:text-orange-700 dark:hover:text-orange-300 transition-colors cursor-pointer"
          >
            <img src="/icons/icon-home-3d.png" alt="Trang chủ" className="w-4 h-4 object-contain" />
            <span>Trang chủ</span>
          </button>
          <span className="text-slate-300 dark:text-slate-600">/</span>
          {currentCat && selectedCategory !== 'all' ? (
            <>
              <button
                onClick={() => setSelectedCategory('all')}
                className="hover:underline text-slate-500 dark:text-slate-400 hover:text-orange-700 dark:hover:text-orange-300 transition-colors cursor-pointer"
              >
                Thực Đơn Món Ăn
              </button>
              <span className="text-slate-300 dark:text-slate-600">/</span>
              <span className="text-orange-900 dark:text-orange-200 font-bold">{currentCat.name}</span>
            </>
          ) : (
            <span className="text-orange-900 dark:text-orange-200 font-bold">Toàn Bộ Thực Đơn Bummi</span>
          )}
        </div>

        {/* 2. Tiêu đề và mô tả danh mục linh hoạt */}
        <div className="relative z-10 space-y-3 max-w-4xl mx-auto text-center flex flex-col items-center">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight text-center leading-snug sm:leading-tight max-w-2xl mx-auto">
            {currentCat && selectedCategory !== 'all'
              ? currentCat.name
              : featureFlags.canUseCart
              ? 'Thực Đơn Món Ngon Giới Trẻ • Ship Nóng Hổi'
              : 'Thực Đơn Món Ngon Giới Trẻ • Bummi'}
          </h1>
          <p className="text-xs sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl text-center mx-auto">
            {currentCat && selectedCategory !== 'all'
              ? `${currentCat.description}. ${currentCat.tagline || ''}`
              : featureFlags.canUseCart
              ? 'Tuyển chọn mỳ cay 7 cấp độ, mỳ trộn phô mai béo ngậy, lẩu mini mang về sôi sục và đồ ăn vặt chiên giòn rụm. Chế biến nóng hổi ngay khi nhận đơn!'
              : 'Tuyển chọn mỳ cay 7 cấp độ, mỳ trộn phô mai béo ngậy, lẩu mini Tomyum & Kim chi và đồ ăn vặt giòn ngon chuẩn vị Bummi.'}
          </p>

          {selectedCategory !== 'all' && (
            <div className="pt-1 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => setSelectedCategory('all')}
                className="text-xs text-orange-700 dark:text-orange-300 hover:text-orange-900 dark:hover:text-orange-200 font-bold underline cursor-pointer"
              >
                Xem tất cả danh mục
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="glass-panel p-4 rounded-3xl border border-orange-200/60 dark:border-orange-400/20 shadow-sm space-y-3 dark:bg-[#191613]/85">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-1 pb-2.5 px-0.5">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedCategory === 'all'
                ? 'bg-orange-600 text-white shadow-md shadow-orange-600/20'
                : 'bg-white/80 dark:bg-white/10 text-slate-700 dark:text-slate-200 hover:bg-orange-50 dark:hover:bg-orange-900/40 hover:text-orange-900 dark:hover:text-orange-200 border border-slate-200/60 dark:border-white/15'
            }`}
          >
            <img src="/icons/clay/icon-catalog-bummi-3d.webp" alt="" className="w-4 h-4 object-contain shrink-0" />
            <span>Tất Cả ({products.length})</span>
          </button>
          {categories
            .filter((cat) => cat.id !== 'all')
            .map((cat) => {
              const count = products.filter((p) => p.categoryId === cat.id).length;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-orange-600 text-white shadow-md shadow-orange-600/20'
                      : 'bg-white/80 dark:bg-white/10 text-slate-700 dark:text-slate-200 hover:bg-orange-50 dark:hover:bg-orange-900/40 hover:text-orange-900 dark:hover:text-orange-200 border border-slate-200/60 dark:border-white/15'
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-slate-200/60 dark:border-white/10">
          {/* Search box */}
          <div className="relative flex-1 max-w-md">
            <img src="/icons/2d-clean/icon-search-2d.webp" alt="" className="w-4 h-4 object-contain absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm mỳ cay, mỳ trộn, lẩu mini, chân gà, trà sữa..."
              className="w-full pl-10 pr-4 py-2 rounded-xl text-xs bg-white/90 dark:bg-[#221d18]/90 border border-slate-200 dark:border-white/15 focus:outline-none focus:ring-2 focus:ring-orange-500/30 text-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400"
            />
          </div>

          {/* Filters & Sorting */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Price Range Filter */}
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value as any)}
              className="py-2 px-3 rounded-xl text-xs bg-white/90 dark:bg-[#221d18]/90 border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 font-semibold focus:outline-none cursor-pointer"
            >
              <option value="all">Khoảng giá: Tất cả</option>
              <option value="under50">Dưới 50.000đ</option>
              <option value="50to100">50.000đ - 100.000đ</option>
              <option value="over100">Trên 100.000đ</option>
            </select>

            {/* Price Sort */}
            <select
              value={priceSort}
              onChange={(e) => setPriceSort(e.target.value as any)}
              className="py-2 px-3 rounded-xl text-xs bg-white/90 dark:bg-[#221d18]/90 border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 font-semibold focus:outline-none cursor-pointer"
            >
              <option value="default">Sắp xếp: Mặc định</option>
              <option value="asc">Giá: Thấp đến cao</option>
              <option value="desc">Giá: Cao đến thấp</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div>
        <div className="flex items-center justify-between pb-3">
          <p className="text-xs font-bold text-slate-600 dark:text-slate-300">
            Hiển thị <span className="text-orange-600 dark:text-orange-400 font-extrabold">{sortedProducts.length}</span> món ăn phù hợp
          </p>
          {(selectedCategory !== 'all' || searchQuery || priceRange !== 'all') && (
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setPriceRange('all');
                setPriceSort('default');
              }}
              className="text-xs text-rose-600 dark:text-rose-400 hover:underline font-semibold"
            >
              Xóa bộ lọc
            </button>
          )}
        </div>

        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-6 mob-odd-center mob-cols-2-md-3">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 glass-panel rounded-3xl border border-dashed border-slate-300 dark:border-white/20 dark:bg-[#191613]/85">
            <img src="/icons/clay/icon-catalog-bummi-3d.webp" alt="Thực đơn" className="w-14 h-14 mx-auto mb-3 object-contain drop-shadow-xs" />
            <h3 className="font-bold text-base text-slate-700 dark:text-slate-100">Không tìm thấy món ăn phù hợp</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
              Thử tìm kiếm với từ khóa khác hoặc liên hệ quán để được phục vụ theo yêu cầu riêng!
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setPriceRange('all');
              }}
              className="mt-4 px-5 py-2.5 rounded-xl bg-orange-600 text-white font-bold text-xs hover:bg-orange-700 shadow-md"
            >
              Xem tất cả món ăn
            </button>
          </div>
        )}
      </div>

      {/* Custom Snack Banner CTA */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-amber-50/75 via-white/90 to-orange-50/65 dark:from-[#211a14]/90 dark:via-[#1c1713]/95 dark:to-[#161310]/90 border border-orange-100/90 dark:border-orange-400/20 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            {featureFlags.canUseCart ? 'Đặt Combo Tiệc / Nhóm Bạn Thân?' : 'Thực Đơn Combo & Tiệc Nhóm Bummi'}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md leading-relaxed">
            {featureFlags.canUseCart
              ? 'Bếp Bummi nhận lên set món theo yêu cầu, giảm giá theo combo và ship nóng tận nơi cho các buổi liên hoan, sinh nhật hoặc xem bóng đá.'
              : 'Khám phá thực đơn phong phú tại Bummi hoặc liên hệ quán để được tư vấn set món phù hợp cho các buổi liên hoan, sinh nhật cùng bạn bè.'}
          </p>
        </div>
        {featureFlags.canUseCart ? (
          <a
            href={`https://zalo.me/${settings.hotline.replace(/[^0-9]/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-6 py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-extrabold text-xs shadow-md shadow-orange-500/20 transition-all flex items-center gap-2"
          >
            <img src="/icons/2d-clean/icon-phone-2d.webp" alt="" className="w-4 h-4 object-contain brightness-0 invert" />
            <span>Tư Vấn Zalo 24/7 ({settings.hotline})</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => {
              setCurrentView('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="shrink-0 px-6 py-3 rounded-2xl bg-white dark:bg-white/10 text-orange-900 dark:text-orange-200 font-extrabold text-xs shadow-lg border border-orange-200/70 dark:border-orange-400/25 hover:bg-orange-50 dark:hover:bg-white/15 transition-all flex items-center gap-2 cursor-pointer"
          >
            <img src="/icons/2d-clean/icon-phone-2d.webp" alt="" className="w-4 h-4 object-contain" />
            <span>Liên Hệ Bummi ({settings.hotline})</span>
          </button>
        )}
      </div>
    </div>
  );
};
