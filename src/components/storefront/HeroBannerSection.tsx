import React from 'react';
import { ChevronRight, Heart } from 'lucide-react';
import {
  FloralCornerTopLeft,
  FloralCornerTopRight,
  FloatingPetals
} from '../FloralHeroOrnaments';
import { ShopSettings, HeroBannerConfig } from '../../types';
import { useStore } from '../../context/StoreContext';

interface HeroBannerSectionProps {
  heroConfig: HeroBannerConfig;
  settings: ShopSettings;
  onExploreClick: () => void;
}

export const HeroBannerSection: React.FC<HeroBannerSectionProps> = ({
  heroConfig,
  settings,
  onExploreClick
}) => {
  const { featureFlags } = useStore();
  const isCatalogue = !featureFlags.canUseCart;
  const displaySubtitle = isCatalogue
    ? (heroConfig.subtitle || '').replace(/giao tận bàn trong 20-35 phút\.?/gi, 'thực đơn hấp dẫn phục vụ mỗi ngày tại Bummi.')
    : heroConfig.subtitle;
  const displayCtaText =
    isCatalogue && /đặt/i.test(heroConfig.ctaText || '')
      ? 'Khám Phá Thực Đơn 🥢'
      : heroConfig.ctaText;
  const displayCtaSecondary =
    isCatalogue && /đặt/i.test(heroConfig.ctaSecondaryText || '')
      ? 'Hotline Tư Vấn'
      : heroConfig.ctaSecondaryText;
  return (
    <section className="container pt-4 sm:pt-6">
      <div className="glass-panel px-4 pt-3.5 pb-6 sm:px-10 sm:pt-4 sm:pb-10 relative overflow-hidden bg-gradient-to-br from-white/95 via-sky-50/40 to-lime-50/30 backdrop-blur-2xl rounded-[32px] sm:rounded-[40px] border border-sky-100/80 shadow-[0_20px_50px_-15px_rgba(14,165,233,0.12),inset_0_1.5px_2px_rgba(255,255,255,1),inset_0_0_24px_rgba(163,230,53,0.06)] text-center transition-all duration-300">
        {/* 1. ARTISTIC CORNER GRAPHICS - 2 LINH VẬT ĐẦU TRANG */}
        <FloralCornerTopLeft className="absolute top-1 left-1 sm:top-2 sm:left-2 w-16 h-16 sm:w-24 sm:h-24 lg:w-32 lg:h-32 z-0 opacity-95 transition-transform duration-500 hover:scale-110 pointer-events-none" />
        <FloralCornerTopRight className="absolute top-1 right-1 sm:top-2 sm:right-2 w-16 h-16 sm:w-24 sm:h-24 lg:w-32 lg:h-32 z-0 opacity-95 transition-transform duration-500 hover:scale-110 pointer-events-none" />

        {/* 2. GENTLE FLOATING ACCENTS */}
        <FloatingPetals />

        {/* 3. HERO CONTENT CONTAINER */}
        <div className="relative z-10 max-w-4xl lg:max-w-5xl mx-auto space-y-2.5 sm:space-y-3.5 pt-0">
          {/* Welcome Title Centered near Top Edge + Large Horizontal Logo */}
          <div className="space-y-1 sm:space-y-1.5">
            <div className="text-xs sm:text-base md:text-lg font-bold text-slate-700 tracking-tight flex items-center justify-center gap-2.5">
              <span className="h-px w-6 sm:w-8 bg-gradient-to-r from-transparent to-amber-400/80 rounded-full" />
              <span>Chào Mừng Đến Với</span>
              <span className="h-px w-6 sm:w-8 bg-gradient-to-l from-transparent to-amber-400/80 rounded-full" />
            </div>

            <h1 className="sr-only">{settings.name || 'Bummi'}</h1>
            <div className="w-full px-10 min-[420px]:px-14 sm:px-24 lg:px-28 flex items-center justify-center py-0.5 sm:py-1">
              <img
                src={settings.logoHorizontalUrl || '/bummi-logo.webp'}
                alt={settings.name || 'Bummi'}
                className="h-24 min-[420px]:h-28 sm:h-36 md:h-40 lg:h-44 w-auto max-w-full object-contain drop-shadow-[0_6px_18px_rgba(234,88,12,0.18)] select-none"
              />
            </div>

            {/* Subtitle / Slogan */}
            <div className="flex items-center justify-center gap-2.5 sm:gap-3 text-slate-700 font-semibold text-xs sm:text-base md:text-lg tracking-wide pt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-400/85" />
              <span className="italic font-serif">Đậm Đà Chuẩn Vị • Ăn Vặt Cực Mê</span>
              <span className="w-1.5 h-1.5 rounded-full bg-orange-400/85" />
            </div>
          </div>

          {/* Subtitle Centered */}
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl mx-auto px-2 pt-0.5">
            {displaySubtitle}
          </p>

          {/* Quick Hero Actions Centered */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={onExploreClick}
              className="btn-primary text-xs py-3 px-6 rounded-2xl shadow-lg shadow-orange-700/20 flex items-center gap-2 transition-transform hover:scale-105 cursor-pointer"
            >
              <span>{displayCtaText}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <a
              href={`tel:${(settings.hotline || '0973.973.161').replace(/[^0-9]/g, '')}`}
              className="btn-secondary text-xs py-3 px-6 rounded-2xl border border-slate-300/80 hover:bg-white flex items-center gap-2 transition-transform hover:scale-105"
            >
              <img src="/icons/2d/icon-phone-2d.webp" alt="Hotline" className="w-4 h-4 object-contain shrink-0" />
              <span>{displayCtaSecondary}: {settings.hotline || '0973.973.161'}</span>
            </a>
          </div>

          {/* 3 Key Trust Markers Centered */}
          <div className="pt-3 border-t border-amber-100/80 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-[11px] sm:text-xs text-slate-600 font-medium">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-amber-100/80 via-white/80 to-orange-50/70 border border-white flex items-center justify-center shrink-0 shadow-2xs">
                <img src="/icons/2d/icon-quality-dish-2d.webp" alt="Món ngon chuẩn vị" className="w-4 h-4 object-contain" />
              </span>
              <span>{isCatalogue ? 'Chế biến tươi ngon chuẩn vị mỗi ngày' : 'Chế biến nóng hổi 100% khi có đơn'}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-orange-100/80 via-white/80 to-amber-50/70 border border-white flex items-center justify-center shrink-0 shadow-2xs">
                <img src="/icons/2d/icon-truck-bummi-2d.webp" alt="Giao hỏa tốc" className="w-4 h-4 object-contain" />
              </span>
              <span>{isCatalogue ? 'Thực đơn Lẩu, Mỳ Cay & Ăn Vặt đa dạng' : 'Giao hỏa tốc 20P - 35P giữ trọn độ nóng giòn'}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-rose-500 shrink-0" />
              <span>{isCatalogue ? 'Sốt bơ tỏi & kim chi công thức độc quyền' : 'Tặng kèm sốt bơ tỏi & kim chi giòn ngon'}</span>
            </div>
          </div>
        </div>

        {/* Subtle background ambient graphic decoration */}
        <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[550px] h-[320px] rounded-full bg-gradient-to-tr from-emerald-300/20 via-pink-200/15 to-transparent blur-3xl pointer-events-none" />
      </div>
    </section>
  );
};
