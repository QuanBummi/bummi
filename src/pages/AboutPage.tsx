import React from 'react';
import { useStore } from '../context/StoreContext';
import {
  Sparkles,
  Heart,
  ShieldCheck,
  Truck,
  Award,
  CheckCircle2,
  MapPin,
  PhoneCall,
  Home,
  Flame,
  UtensilsCrossed
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { settings, setCurrentView, featureFlags } = useStore();
  const displayAddress = settings.address || '105 Doãn Kế Thiện, Phú Diễn, Hà Nội';

  return (
    <div className="container pt-2 sm:pt-3 pb-3 space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* 1. HERO BANNER */}
      <div className="rounded-[36px] p-6 sm:p-10 bg-gradient-to-br from-orange-50/95 via-amber-50/90 to-rose-50/80 dark:from-[#211b15]/95 dark:via-[#1c1813]/90 dark:to-[#171410]/95 border border-orange-200/80 dark:border-orange-400/20 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-64 h-64 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />

        {/* Breadcrumb */}
        <div className="relative z-10 flex items-center justify-start gap-2 text-xs font-semibold text-orange-800 dark:text-orange-300 mb-4 sm:mb-6">
          <button
            onClick={() => setCurrentView('store')}
            className="hover:underline flex items-center gap-1.5 text-slate-500 dark:text-slate-400 hover:text-orange-700 dark:hover:text-orange-300 transition-colors cursor-pointer"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Trang chủ</span>
          </button>
          <span className="text-slate-300 dark:text-slate-600">/</span>
          <span className="text-orange-900 dark:text-orange-200 font-bold">Về Bummi</span>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto space-y-3.5 text-center flex flex-col items-center">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight text-center">
            Thiên Đường Ăn Vặt & Món Hot Trend <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 dark:from-orange-400 dark:via-amber-400 dark:to-orange-300">
              Bummi
            </span>
          </h1>

          <p className="text-xs sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed text-center max-w-2xl mx-auto">
            Tại khu vực <strong className="text-slate-900 dark:text-white">{displayAddress}</strong>, {settings.name} mang đến bộ sưu tập các món ăn đường phố được yêu thích nhất: mỳ cay 7 cấp độ, mỳ trộn phô mai béo ngậy, lẩu mini nóng hổi và đồ chiên giòn rụm!
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => setCurrentView('catalog')}
              className="px-6 py-3 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs shadow-lg shadow-orange-600/25 transition-all cursor-pointer"
            >
              Xem Toàn Bộ Thực Đơn →
            </button>
            <button
              onClick={() => setCurrentView('contact')}
              className="px-6 py-3 rounded-2xl bg-white dark:bg-white/10 hover:bg-orange-50 dark:hover:bg-white/15 text-orange-900 dark:text-orange-200 font-extrabold text-xs border border-orange-300 dark:border-orange-400/30 shadow-sm transition-all cursor-pointer"
            >
              {featureFlags.canUseCart ? 'Liên Hệ & Chỉ Đường' : 'Liên Hệ Bummi'}
            </button>
          </div>
        </div>
      </div>

      {/* 2. CÂU CHUYỆN THƯƠNG HIỆU & SỨ MỆNH */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-6 sm:p-8 rounded-[32px] border border-orange-200/70 dark:border-orange-400/20 shadow-sm space-y-4 dark:bg-[#1b1713]/90">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-100/85 via-white to-amber-50/75 dark:from-orange-950/80 dark:via-[#282019] dark:to-amber-950/75 flex items-center justify-center border border-white/95 dark:border-orange-400/25 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_4px_12px_rgba(234,88,12,0.12)]">
            <img src="/icons/clay/icon-catalog-bummi-3d.webp" alt="Câu chuyện Bummi" className="w-8 h-8 object-contain" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Câu Chuyện Của Bummi</h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Khởi nguồn từ niềm đam mê các món ăn đường phố đậm đà và không khí vui tươi rôm rả của tuổi trẻ, Bummi được tạo ra để biến mỗi buổi tụ tập bạn bè, mỗi bữa xế chiều hay đêm muộn xem phim trở nên trọn vẹn và đã miệng hơn bao giờ hết.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Từng tô mỳ cay xì xụp sôi sục, từng đĩa mỳ trộn thơm lừng sốt trứng muối phô mai, hay set lẩu mini đầy ắp topping bò Mỹ, viên thả lẩu và nấm kim châm — tất cả đều được chế biến tỉ mỉ theo công thức đặc trưng của Bummi!
          </p>
        </div>

        <div className="glass-panel p-6 sm:p-8 rounded-[32px] border border-orange-200/70 dark:border-orange-400/20 shadow-sm space-y-4 dark:bg-[#1b1713]/90">
          <div className="w-12 h-12 rounded-2xl bg-rose-50/90 dark:bg-rose-950/70 flex items-center justify-center shadow-md border border-white/95 dark:border-rose-400/25">
            <img src="/icons/clay/icon-heart-clay-3d.webp" alt="Tâm huyết" className="w-8 h-8 object-contain" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Sứ Mệnh Ẩm Thực &amp; Cam Kết</h2>
          <div className="space-y-3 pt-1">
            <div className="flex items-start gap-3">
              <img src="/icons/2d-clean/icon-check-circle-2d.webp" alt="" className="w-4 h-4 object-contain shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100">Nguyên Liệu Tươi Sạch Hàng Ngày</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Thịt bò Mỹ, hải sản tươi, rau nấm và topping nhập mới mỗi ngày, nói không với hàng đông lạnh tồn đọng.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <img src="/icons/2d-clean/icon-check-circle-2d.webp" alt="" className="w-4 h-4 object-contain shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100">
                  {featureFlags.canUseCart ? 'Nấu Nóng Khi Khách Đặt' : 'Chế Biến Chuẩn Vị'}
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {featureFlags.canUseCart
                    ? 'Không nấu trước, bếp chỉ bật lửa khi nhận đơn để đảm bảo mỳ dai ngon, đồ chiên giòn rụm và lẩu sôi sục.'
                    : 'Đảm bảo sợi mỳ dai ngon, đồ chiên giòn rụm và nước dùng lẩu Tomyum & Kim chi đậm đà.'}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <img src="/icons/2d-clean/icon-check-circle-2d.webp" alt="" className="w-4 h-4 object-contain shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100">Đóng Gói Sạch Sẽ &amp; Tiện Lợi</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Hộp giấy giữ nhiệt sạch sẽ, nước dùng lẩu tách riêng biệt, kèm đầy đủ sốt chấm đặc biệt của Bummi.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. 4 CAM KẾT VÀNG TẠI BUMMI */}
      <div>
        <div className="text-center max-w-xl mx-auto mb-6 space-y-1">
          <span className="text-xs font-bold text-orange-700 dark:text-orange-400 uppercase tracking-widest">Tiêu Chuẩn Chất Lượng Bummi</span>
          <h3 className="text-xl sm:text-3xl font-black text-slate-900 dark:text-white">4 Cam Kết Vàng Với Bạn Trẻ</h3>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
          <div className="glass-card p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl border border-white/80 dark:border-white/15 shadow-sm text-center space-y-1.5 sm:space-y-2 dark:bg-[#231e19]/90">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-orange-100/85 via-white to-amber-50/75 dark:from-orange-950/80 dark:via-[#282019] dark:to-amber-950/75 mx-auto flex items-center justify-center border border-white/95 dark:border-orange-400/25 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_4px_12px_rgba(234,88,12,0.12)]">
              <img src="/icons/clay/icon-award-3d.webp" alt="Đậm đà chuẩn vị" className="w-7 h-7 sm:w-8 sm:h-8 object-contain" />
            </div>
            <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">Đậm Đà Chuẩn Vị</h4>
            <p className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-300 leading-relaxed">
              Nước dùng ninh xương hầm 8 tiếng, sốt trộn công thức độc quyền béo ngậy vừa miệng.
            </p>
          </div>

          <div className="glass-card p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl border border-white/80 dark:border-white/15 shadow-sm text-center space-y-1.5 sm:space-y-2 dark:bg-[#231e19]/90">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-amber-100/85 via-white to-orange-50/75 dark:from-amber-950/80 dark:via-[#262018] dark:to-orange-950/75 mx-auto flex items-center justify-center border border-white/95 dark:border-amber-400/25 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_4px_12px_rgba(245,158,11,0.12)]">
              <img src="/icons/clay/icon-delivery-moto-3d.webp" alt="Thực đơn đa dạng" className="w-7 h-7 sm:w-8 sm:h-8 object-contain" />
            </div>
            <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
              {featureFlags.canUseCart ? 'Giao Nhanh 20-35 Phút' : 'Thực Đơn Đa Dạng'}
            </h4>
            <p className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-300 leading-relaxed">
              {featureFlags.canUseCart
                ? 'Ship nóng hổi tận tay, đồ ăn đến nơi vẫn bốc khói nghi ngút và giòn tan.'
                : 'Đầy đủ Lẩu mini, Mỳ cay 7 cấp độ, Mỳ trộn phô mai và đồ ăn vặt hot trend.'}
            </p>
          </div>

          <div className="glass-card p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl border border-white/80 dark:border-white/15 shadow-sm text-center space-y-1.5 sm:space-y-2 dark:bg-[#231e19]/90">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-rose-100/85 via-white to-orange-50/75 dark:from-rose-950/80 dark:via-[#261a1c] dark:to-orange-950/75 mx-auto flex items-center justify-center border border-white/95 dark:border-rose-400/25 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_4px_12px_rgba(225,29,72,0.12)]">
              <img src="/icons/2d-clean/icon-flame-2d.webp" alt="Cấp độ cay linh hoạt" className="w-7 h-7 sm:w-8 sm:h-8 object-contain" />
            </div>
            <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">Cấp Độ Cay Linh Hoạt</h4>
            <p className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-300 leading-relaxed">
              Tùy chỉnh từ Cấp 0 (không cay) đến Cấp 7 (thách thức bùng nổ vị giác) theo sở thích.
            </p>
          </div>

          <div className="glass-card p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl border border-white/80 dark:border-white/15 shadow-sm text-center space-y-1.5 sm:space-y-2 dark:bg-[#231e19]/90">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-emerald-100/85 via-white to-teal-50/75 dark:from-emerald-950/80 dark:via-[#142d26] dark:to-teal-950/75 mx-auto flex items-center justify-center border border-white/95 dark:border-emerald-400/25 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_4px_12px_rgba(5,150,105,0.12)]">
              <img src="/icons/clay/icon-shield-3d.webp" alt="An toàn vệ sinh" className="w-7 h-7 sm:w-8 sm:h-8 object-contain" />
            </div>
            <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
              {featureFlags.canUseCart ? 'Đổi Món / Hoàn Tiền' : 'An Toàn Vệ Sinh'}
            </h4>
            <p className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-300 leading-relaxed">
              {featureFlags.canUseCart
                ? 'Nếu món giao thiếu topping, nguội lạnh hoặc nhầm cấp độ cay, quán đổi mới hoặc hoàn tiền ngay.'
                : 'Nguyên liệu tuyển chọn tươi sạch mỗi ngày, quy trình chế biến sạch sẽ an toàn.'}
            </p>
          </div>
        </div>
      </div>

      {/* 4. KHU VỰC & LIÊN HỆ BUMMI */}
      <div className="rounded-[32px] p-6 sm:p-8 bg-gradient-to-br from-orange-50/90 via-white/95 to-amber-50/90 dark:from-[#211a14]/95 dark:via-[#1c1713]/90 dark:to-[#161310]/95 border border-orange-200/90 dark:border-orange-400/20 shadow-xl backdrop-blur-xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-lg text-center lg:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100/90 dark:bg-orange-900/60 text-orange-900 dark:text-orange-200 text-xs font-bold border border-orange-300/80 dark:border-orange-400/30 shadow-2xs">
            <img src="/icons/2d-clean/icon-map-pin-2d.webp" alt="Địa chỉ" className="w-4 h-4 object-contain" />
            <span>Thông Tin &amp; Khu Vực Hà Nội</span>
          </div>
          <h3 className="text-xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
            {displayAddress}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {featureFlags.canUseCart ? (
              <>
                Thời gian nhận chuẩn bị món từ <strong className="text-orange-900 dark:text-orange-300">{settings.openingHours || '08:00 - 23:00'}</strong> hàng ngày (kể cả cuối tuần &amp; ngày lễ) tại khu vực Hà Nội. Bummi làm từng phần nóng hổi khi nhận yêu cầu!
              </>
            ) : (
              <>
                Thời gian hỗ trợ từ <strong className="text-orange-900 dark:text-orange-300">{settings.openingHours || '08:00 - 23:00'}</strong> hằng ngày tại khu vực Hà Nội. Bạn có thể lưu món yêu thích vào Bộ sưu tập hoặc liên hệ qua Hotline/Zalo!
              </>
            )}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full lg:w-auto">
          <a
            href={`tel:${settings.hotline}`}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 hover:from-orange-700 hover:to-amber-600 text-white font-extrabold text-xs shadow-md shadow-orange-600/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 border border-white/40 dark:border-orange-300/30 backdrop-blur-md cursor-pointer"
          >
            <img src="/icons/2d-clean/icon-phone-2d.webp" alt="Hotline" className="w-4 h-4 object-contain brightness-200" />
            <span>Gọi Hotline: {settings.hotline}</span>
          </a>
          <button
            onClick={() => setCurrentView('contact')}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-white/90 dark:bg-white/10 hover:bg-white dark:hover:bg-white/15 text-slate-900 dark:text-orange-200 hover:text-orange-800 font-bold text-xs border border-orange-200 dark:border-orange-400/25 shadow-xs hover:shadow-md transition-all cursor-pointer"
          >
            {featureFlags.canUseCart ? 'Xem Bản Đồ Chỉ Đường →' : 'Trang Liên Hệ →'}
          </button>
        </div>
      </div>
    </div>
  );
};
