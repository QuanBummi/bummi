import React from 'react';
import { useStore } from '../context/StoreContext';
import {
  PhoneCall,
  MapPin,
  Clock,
  ShieldCheck,
  QrCode,
  Droplets,
  FileText,
  MessageCircle,
  Heart
} from 'lucide-react';
import { PopupType } from './InfoPopups';

interface FooterProps {
  onOpenPopup?: (type: PopupType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPopup }) => {
  const {
    settings,
    setSelectedCategory,
    setCurrentView,
    featureFlags,
    openPrivateCollection
  } = useStore();

  const hotlineDisplay = settings.hotline || '0973.973.161';
  const cleanPhone = hotlineDisplay.replace(/[^0-9]/g, '') || '0973973161';
  const cleanZalo = (settings.zalo || hotlineDisplay).replace(/[^0-9]/g, '') || '0973973161';
  const addressDisplay = settings.address || '105 Doãn Kế Thiện, Phú Diễn, Hà Nội';
  const openingHoursDisplay = settings.openingHours || '08:00 - 23:00';
  const zaloHref = `https://zalo.me/${cleanZalo}`;
  const mapsHref = `https://maps.google.com/?q=${encodeURIComponent(addressDisplay)}`;

  return (
    <footer className="mt-4 pb-24 md:pb-10 text-slate-600 select-none">
      <div className="w-full max-w-7xl mx-auto px-2 sm:px-6">
        <div className="rounded-[22px] sm:rounded-[36px] glass-nav-luminous p-2.5 sm:p-6 md:p-8 space-y-3 sm:space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.06),inset_0_1.5px_1px_rgba(255,255,255,1)] border border-white/80">
          {/* 1. TOP 4 COMMITMENT FEATURE CARDS */}
          <div className="grid grid-cols-2 min-[440px]:grid-cols-4 gap-1.5 sm:gap-3.5 md:gap-4">
            {/* Card 1: Khu Vực / Ship Nóng */}
            <div
              onClick={() => onOpenPopup && onOpenPopup('locations')}
              className="flex items-center sm:items-start gap-1.5 min-[375px]:gap-2 sm:gap-3 p-1.5 min-[375px]:p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/75 hover:bg-white/95 backdrop-blur-md border border-white/90 shadow-2xs transition-all cursor-pointer hover:-translate-y-0.5 active:scale-98"
            >
              <div className="w-7 h-7 min-[375px]:w-8 min-[375px]:h-8 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-gradient-to-br from-orange-100/80 via-white/75 to-amber-50/70 flex items-center justify-center shrink-0 border border-white/95 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_4px_12px_rgba(234,88,12,0.12)]">
                <img src="/icons/2d/icon-truck-bummi-2d.webp" alt="Khu vực phục vụ" className="w-5 h-5 sm:w-7 sm:h-7 object-contain" />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-slate-800 text-[10px] min-[375px]:text-[11px] sm:text-sm leading-tight truncate">
                  {featureFlags.canUseCart ? 'Ship Nóng Hỏa Tốc' : 'Khu Vực Hà Nội'}
                </h4>
                <p className="text-[8.5px] min-[375px]:text-[9.5px] sm:text-xs text-slate-500 mt-0.5 truncate leading-relaxed">
                  {featureFlags.canUseCart ? '20 - 35P nội thành Hà Nội.' : addressDisplay}
                </p>
              </div>
            </div>

            {/* Card 2: Món Ngon Chuẩn Vị */}
            <div
              onClick={() => onOpenPopup && onOpenPopup('guarantee')}
              className="flex items-center sm:items-start gap-1.5 min-[375px]:gap-2 sm:gap-3 p-1.5 min-[375px]:p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/75 hover:bg-white/95 backdrop-blur-md border border-white/90 shadow-2xs transition-all cursor-pointer hover:-translate-y-0.5 active:scale-98"
            >
              <div className="w-7 h-7 min-[375px]:w-8 min-[375px]:h-8 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-gradient-to-br from-amber-100/80 via-white/75 to-orange-50/70 flex items-center justify-center shrink-0 border border-white/95 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_4px_12px_rgba(234,88,12,0.12)]">
                <img src="/icons/2d/icon-quality-dish-2d.webp" alt="Món ngon chuẩn vị" className="w-5 h-5 sm:w-7 sm:h-7 object-contain" />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-slate-800 text-[10px] min-[375px]:text-[11px] sm:text-sm leading-tight truncate">
                  Món Ngon Chuẩn Vị
                </h4>
                <p className="text-[8.5px] min-[375px]:text-[9.5px] sm:text-xs text-slate-500 mt-0.5 truncate leading-relaxed">
                  Nóng hổi, chuẩn ATTP 100%.
                </p>
              </div>
            </div>

            {/* Card 3: Đóng Hộp Giữ Nhiệt */}
            <div
              onClick={() => onOpenPopup && onOpenPopup('guarantee')}
              className="flex items-center sm:items-start gap-1.5 min-[375px]:gap-2 sm:gap-3 p-1.5 min-[375px]:p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/75 hover:bg-white/95 backdrop-blur-md border border-white/90 shadow-2xs transition-all cursor-pointer hover:-translate-y-0.5 active:scale-98"
            >
              <div className="w-7 h-7 min-[375px]:w-8 min-[375px]:h-8 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-gradient-to-br from-emerald-100/75 via-white/75 to-amber-50/70 flex items-center justify-center shrink-0 border border-white/95 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_4px_12px_rgba(245,158,11,0.12)]">
                <img src="/icons/2d/icon-shield-2d.webp" alt="Ship giữ nhiệt an toàn" className="w-5 h-5 sm:w-7 sm:h-7 object-contain" />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-slate-800 text-[10px] min-[375px]:text-[11px] sm:text-sm leading-tight truncate">
                  Ship Nóng 20-35P
                </h4>
                <p className="text-[8.5px] min-[375px]:text-[9.5px] sm:text-xs text-slate-500 mt-0.5 truncate leading-relaxed">
                  Hộp giữ nhiệt cẩn thận tận tay.
                </p>
              </div>
            </div>

            {/* Card 4: Voucher 20K | Bộ sưu tập riêng */}
            {featureFlags.canUseVouchers ? (
              <div
                onClick={() => onOpenPopup && onOpenPopup('voucher')}
                className="flex items-center sm:items-start gap-1.5 min-[375px]:gap-2 sm:gap-3 p-1.5 min-[375px]:p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/75 hover:bg-white/95 backdrop-blur-md border border-white/90 shadow-2xs transition-all cursor-pointer hover:-translate-y-0.5 active:scale-98"
              >
                <div className="w-7 h-7 min-[375px]:w-8 min-[375px]:h-8 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-gradient-to-br from-rose-100/80 via-white/75 to-amber-50/70 flex items-center justify-center shrink-0 border border-white/95 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_4px_12px_rgba(244,63,94,0.12)]">
                  <img src="/icons/2d/icon-gift-2d.webp" alt="Voucher 20K" className="w-5 h-5 sm:w-7 sm:h-7 object-contain" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-slate-800 text-[10px] min-[375px]:text-[11px] sm:text-sm leading-tight truncate">
                    Voucher 20K
                  </h4>
                  <p className="text-[8.5px] min-[375px]:text-[9.5px] sm:text-xs text-slate-500 mt-0.5 truncate leading-relaxed">
                    Mã ANVATNEW tặng bạn mới.
                  </p>
                </div>
              </div>
            ) : (
              <div
                onClick={() => {
                  if (featureFlags.canUseCollection) {
                    openPrivateCollection();
                  } else if (onOpenPopup) {
                    onOpenPopup('guarantee');
                  }
                }}
                className="flex items-center sm:items-start gap-1.5 min-[375px]:gap-2 sm:gap-3 p-1.5 min-[375px]:p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/75 hover:bg-white/95 backdrop-blur-md border border-white/90 shadow-2xs transition-all cursor-pointer hover:-translate-y-0.5 active:scale-98"
              >
                <div className="w-7 h-7 min-[375px]:w-8 min-[375px]:h-8 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-rose-50/90 text-rose-700 flex items-center justify-center shrink-0 border border-rose-200/80 shadow-2xs">
                  <img src="/icons/icon-heart-3d.png" alt="Bộ sưu tập" className="w-4 h-4 sm:w-6 sm:h-6 object-contain drop-shadow-xs" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-slate-800 text-[10px] min-[375px]:text-[11px] sm:text-sm leading-tight truncate">
                    Bộ Sưu Tập Riêng
                  </h4>
                  <p className="text-[8.5px] min-[375px]:text-[9.5px] sm:text-xs text-slate-500 mt-0.5 truncate leading-relaxed">
                    Lưu món yêu thích trên web.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* 2. MAIN UNIFIED FOOTER GRID */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 sm:gap-4 md:gap-5 text-xs sm:text-sm items-stretch">
            {/* KHUNG 1: Ô Vuông Logo Căn Giữa Tuyệt Đối (Bỏ tên lặp lại, phóng to Logo + 1 dòng ngành hàng căn giữa) */}
            <div
              className={`${
                featureFlags.canUseCart ? 'md:col-span-3' : 'md:col-span-4 lg:col-span-3'
              } rounded-2xl bg-white/65 hover:bg-white/80 backdrop-blur-md border border-white/85 p-3 sm:p-5 shadow-2xs transition-colors flex flex-col items-center justify-center text-center gap-2 sm:gap-2.5 md:aspect-square`}
            >
              <img
                src={settings.logoVerticalUrl || '/bummi-badge.webp'}
                alt={settings.name || 'Bummi'}
                className="w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 object-contain rounded-full mx-auto select-none drop-shadow-xs"
              />
              <p className="text-[11px] sm:text-xs font-semibold text-slate-600 text-center leading-snug max-w-[200px] mx-auto">
                Lẩu Mini • Mỳ Cay • Ăn Vặt Nóng
              </p>
            </div>

            {/* KHUNG 2: Chia 2 Cột Rõ Ràng (Thực Đơn Hot | Thông Tin & Liên Hệ Bấm Trỏ Tới Đích) */}
            <div
              className={`${
                featureFlags.canUseCart ? 'md:col-span-6' : 'md:col-span-8 lg:col-span-9'
              } rounded-2xl bg-white/65 hover:bg-white/80 backdrop-blur-md border border-white/85 p-3.5 sm:p-5 md:p-6 shadow-2xs transition-colors grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-start`}
            >
              {/* Cột 1: Thực Đơn Hot */}
              <div className="flex flex-col justify-between h-full space-y-2.5">
                <div>
                  <div className="font-bold text-xs sm:text-sm text-slate-900 flex items-center gap-1.5 mb-2 sm:mb-3">
                    <span className="w-2 h-2 rounded-full bg-orange-500 shrink-0" />
                    <span>Thực Đơn Hot</span>
                  </div>
                  <ul className="space-y-1.5 sm:space-y-2 text-[11px] sm:text-xs text-slate-600">
                    <li
                      onClick={() => {
                        setSelectedCategory('my-cay');
                        setCurrentView('store');
                      }}
                      className="hover:text-orange-700 cursor-pointer transition-colors flex items-center gap-1.5"
                    >
                      <span className="text-orange-600 shrink-0">❖</span>
                      <span>Mỳ Cay 7 Cấp Độ</span>
                    </li>
                    <li
                      onClick={() => {
                        setSelectedCategory('my-tron');
                        setCurrentView('store');
                      }}
                      className="hover:text-orange-700 cursor-pointer transition-colors flex items-center gap-1.5"
                    >
                      <span className="text-orange-600 shrink-0">❖</span>
                      <span>Mỳ Trộn Sốt Cay</span>
                    </li>
                    <li
                      onClick={() => {
                        setSelectedCategory('lau-mini');
                        setCurrentView('store');
                      }}
                      className="hover:text-orange-700 cursor-pointer transition-colors flex items-center gap-1.5"
                    >
                      <span className="text-orange-600 shrink-0">❖</span>
                      <span>Lẩu Mini Mang Về</span>
                    </li>
                    <li
                      onClick={() => {
                        setSelectedCategory('an-vat-chien');
                        setCurrentView('store');
                      }}
                      className="hover:text-orange-700 cursor-pointer transition-colors flex items-center gap-1.5"
                    >
                      <span className="text-orange-600 shrink-0">❖</span>
                      <span>Ăn Vặt Nóng &amp; Chiên</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-2 border-t border-slate-100/80 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenPopup && onOpenPopup('care')}
                    className="hover:text-orange-700 cursor-pointer transition-colors text-orange-700 font-semibold flex items-center gap-1 text-[11px] sm:text-xs"
                  >
                    <img src="/icons/2d/icon-book-open-2d.webp" alt="Cẩm nang" className="w-4 h-4 object-contain shrink-0" />
                    <span>Cẩm nang ẩm thực</span>
                  </button>
                  {featureFlags.canUseCollection && (
                    <button
                      type="button"
                      onClick={openPrivateCollection}
                      className="hover:text-rose-700 cursor-pointer transition-colors text-rose-600 font-semibold flex items-center gap-1 text-[11px] sm:text-xs"
                    >
                      <Heart className="w-3.5 h-3.5 shrink-0" />
                      <span>Bộ Sưu Tập</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Cột 2: Thông Tin & Liên Hệ */}
              <div className="flex flex-col justify-between h-full space-y-2.5 sm:border-l sm:border-slate-200/70 sm:pl-6">
                <div>
                  <div className="font-bold text-xs sm:text-sm text-slate-900 flex items-center gap-1.5 mb-2 sm:mb-3">
                    <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                    <span>Thông Tin &amp; Liên Hệ</span>
                  </div>
                  <div className="space-y-2 text-[11px] sm:text-xs text-slate-600">
                    <a
                      href={mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-2 hover:text-orange-700 transition-colors group"
                      title="Mở chỉ đường trên Google Maps"
                    >
                      <MapPin className="w-3.5 h-3.5 text-orange-600 shrink-0 mt-0.5" />
                      <span className="font-medium group-hover:underline leading-snug">{addressDisplay}</span>
                    </a>

                    <a
                      href={`tel:${cleanPhone}`}
                      className="flex items-center gap-2 hover:text-orange-700 transition-colors group"
                      title="Nhấn để gọi Hotline"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                      <span>
                        Hotline: <strong className="text-slate-900 font-mono group-hover:text-orange-700 group-hover:underline">{hotlineDisplay}</strong>
                      </span>
                    </a>

                    <a
                      href={zaloHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 hover:text-sky-700 transition-colors group"
                      title="Nhấn để nhắn Zalo"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                      <span>
                        Zalo: <strong className="text-sky-700 font-mono group-hover:underline">{hotlineDisplay}</strong>
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setCurrentView('contact')}
                      className="flex items-center gap-2 hover:text-orange-700 transition-colors text-left cursor-pointer"
                      title="Xem trang Liên Hệ"
                    >
                      <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>
                        Giờ mở cửa: <strong className="text-slate-800">{openingHoursDisplay}</strong>
                      </span>
                    </button>
                  </div>
                </div>

                {!featureFlags.canUseCart && (
                  <div className="pt-2 border-t border-slate-100/80 text-[11px] text-slate-500">
                    Xem thực đơn &amp; lưu vào Bộ sưu tập cá nhân
                  </div>
                )}
              </div>
            </div>

            {/* KHUNG 3 (Chỉ hiện thêm ở Chế độ Bán hàng): Quét VietQR */}
            {featureFlags.canUseCart && (
              <div className="md:col-span-3 rounded-2xl bg-white/65 hover:bg-white/80 backdrop-blur-md border border-white/85 p-3.5 sm:p-5 shadow-2xs space-y-2.5 transition-colors flex flex-col justify-between">
                <div>
                  <div className="font-bold text-xs sm:text-sm text-slate-900 flex items-center justify-between gap-1">
                    <span className="flex items-center gap-1.5 truncate">
                      <QrCode className="w-4 h-4 text-orange-600 shrink-0" />
                      <span className="truncate">Quét VietQR</span>
                    </span>
                    <span className="text-[10px] bg-orange-100 text-orange-800 font-bold px-2 py-0.5 rounded-full shrink-0">
                      Freeship 3km
                    </span>
                  </div>
                  <div className="space-y-1 text-[11px] sm:text-xs mt-2.5">
                    <div className="truncate">
                      Ngân hàng: <strong className="text-slate-800">{settings.bankName}</strong>
                    </div>
                    <div className="truncate">
                      STK:{' '}
                      <strong className="text-orange-700 font-mono text-xs sm:text-sm font-black">
                        {settings.bankAccount}
                      </strong>
                    </div>
                    <div className="truncate">
                      Chủ TK: <strong className="text-slate-800">{settings.bankHolder}</strong>
                    </div>
                  </div>
                </div>

                <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-100/80 flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-1">
                    <span>Cú pháp:</span>
                    <span className="font-mono bg-white px-2 py-0.5 rounded border border-slate-200 text-orange-800 font-bold truncate">
                      BUMMI [Mã]
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenPopup && onOpenPopup('policy')}
                    className="text-left text-[11px] text-orange-700 hover:text-orange-900 font-bold flex items-center gap-1 cursor-pointer hover:underline transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5 shrink-0" />
                    <span>Chính sách đặt món ↗</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 3. BOTTOM COPYRIGHT & SHORTENED POLICIES */}
          <div className="pt-2 sm:pt-4 border-t border-white/80 flex flex-col md:flex-row items-center justify-between text-[8.5px] min-[375px]:text-[9.5px] sm:text-xs text-slate-400 gap-1.5 sm:gap-2 text-center md:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2">
              <div className="truncate">
                © {new Date().getFullYear()} {settings.name}. All rights reserved.
              </div>
              <span className="hidden sm:inline">•</span>
              <div className="flex items-center flex-wrap gap-2 text-[8px] min-[375px]:text-[9px] sm:text-[11px] text-slate-500 font-medium shrink-0">
                <span>Bummi</span>
                <span>•</span>
                <span>Lẩu, Mỳ Cay, Ăn Vặt Bummi</span>
                {settings.businessOwnerInfo && (
                  <>
                    <span>•</span>
                    <span className="text-slate-600 font-semibold">{settings.businessOwnerInfo}</span>
                  </>
                )}
                {!featureFlags.isCatalogueMode && settings.bctVerifiedBadgeUrl && (
                  <a
                    href={settings.bctVerifiedBadgeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-sky-600 text-white text-[9px] font-bold shadow-xs hover:bg-sky-700 transition-colors"
                  >
                    <ShieldCheck className="w-3 h-3" />
                    <span>Đã Thông Báo BCT</span>
                  </a>
                )}
              </div>
            </div>

            <div className="flex items-center flex-wrap justify-center gap-2 sm:gap-3 text-[8px] min-[375px]:text-[9px] sm:text-[11px] text-slate-600 font-semibold shrink-0">
              <button
                type="button"
                onClick={() => onOpenPopup && onOpenPopup('policy')}
                className="hover:text-orange-700 hover:underline cursor-pointer transition-colors"
              >
                {featureFlags.canUseCart ? 'Bảo Mật & Đặt Món' : 'Chính Sách Bảo Mật'}
              </button>
              {featureFlags.canUseCart && (
                <>
                  <span className="text-slate-300">•</span>
                  <button
                    type="button"
                    onClick={() => onOpenPopup && onOpenPopup('shipping')}
                    className="hover:text-orange-700 hover:underline cursor-pointer transition-colors"
                  >
                    Chính Sách Giao Hàng
                  </button>
                </>
              )}
              <span className="text-slate-300">•</span>
              <button
                type="button"
                onClick={() => onOpenPopup && onOpenPopup('guarantee')}
                className="hover:text-orange-700 hover:underline cursor-pointer transition-colors"
              >
                Cam Kết Chất Lượng
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
