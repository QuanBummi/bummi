import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  Sparkles,
  Flame,
  Soup,
  UtensilsCrossed,
  ShieldCheck,
  Home,
  CheckCircle2,
  Clock,
  Layers,
  Thermometer,
  Coffee,
  HeartHandshake
} from 'lucide-react';

type FoodTipCategory = 'all' | 'my-cay' | 'lau-mini' | 'an-vat' | 'tra-sua';

interface CareTipItem {
  iconSrc: string;
  title: string;
  desc: string;
  tag?: string;
}

export const CarePage: React.FC = () => {
  const { setCurrentView, featureFlags } = useStore();
  const [selectedType, setSelectedType] = useState<FoodTipCategory>('all');

  // 1. CẨM NANG MỲ CAY & MỲ TRỘN
  const MY_CAY_TIPS: CareTipItem[] = [
    {
      iconSrc: '/icons/2d-clean/icon-flame-2d.webp',
      tag: 'Bí Quyết',
      title: '1. Chọn cấp độ cay phù hợp & Bảo vệ dạ dày',
      desc: 'Nên bắt đầu từ Cấp 1 hoặc Cấp 2 nếu mới làm quen. Nhâm nhi một ngụm trà đào hoặc sữa chua trước khi ăn để tạo lớp màng bảo vệ niêm mạc dạ dày.'
    },
    {
      iconSrc: '/icons/clay/icon-catalog-bummi-3d.webp',
      tag: 'Ăn Ngay',
      title: '2. Thưởng thức trong 15 - 20 phút khi giao tới',
      desc: 'Sợi mỳ Koreno chuẩn Hàn Quốc giữ độ dai ngon nhất khi nước dùng còn sôi nóng. Mỳ trộn nên đảo đều sốt ngay khi mở hộp để phô mai và sốt bơ bám đều từng sợi.'
    },
    {
      iconSrc: '/icons/2d-clean/icon-sun-2d.webp',
      tag: 'Hâm Nóng',
      title: '3. Cách hâm nóng mỳ giữ trọn độ dai',
      desc: 'Nếu để nguội, cho nước dùng vào nồi nhỏ đun sôi bùng lên rồi trút mỳ vào tắt bếp ngay. Với mỳ trộn, quay lò vi sóng ở công suất trung bình trong 45 giây.'
    },
    {
      iconSrc: '/icons/2d-clean/icon-check-circle-2d.webp',
      tag: 'Topping',
      title: '4. Kết hợp kim chi giòn & phô mai kéo sợi',
      desc: 'Vị béo ngậy của phô mai mozzarella kết hợp cùng kim chi chua cay giòn sần sật giúp cân bằng vị giác, giảm cảm giác cay rát nơi đầu lưỡi.'
    }
  ];

  // 2. CẨM NANG LẨU MINI MANG VỀ
  const LAU_MINI_TIPS: CareTipItem[] = [
    {
      iconSrc: '/icons/2d-clean/icon-flame-2d.webp',
      tag: 'Chuẩn Bị',
      title: '1. Đun sôi nước dùng tomyum / hầm xương',
      desc: 'Đổ túi nước dùng đặc biệt của quán vào nồi đun sôi lăn tăn. Có thể thêm 100ml nước lọc nếu bạn thích vị thanh nhạt hơn.'
    },
    {
      iconSrc: '/icons/clay/icon-award-3d.webp',
      tag: 'Thứ Tự',
      title: '2. Thứ tự nhúng topping chuẩn quán',
      desc: 'Cho nấm kim châm, ngô ngọt và các viên thả lẩu vào trước để ngọt nước. Thịt bò ba chỉ Mỹ chỉ cần nhúng tái 30 - 45 giây là mềm tan ngọt thịt.'
    },
    {
      iconSrc: '/icons/clay/icon-shield-3d.webp',
      tag: 'Tiện Lợi',
      title: '3. Thưởng thức trọn vẹn tại nhà hoặc văn phòng',
      desc: 'Quán tặng kèm đầy đủ bát đũa dùng một lần, túi nước chấm muối tiêu chanh hoặc sốt bơ tỏi đặc trưng tiện lợi cho nhóm bạn.'
    },
    {
      iconSrc: '/icons/clay/icon-catalog-bummi-3d.webp',
      tag: 'Nước Chấm',
      title: '4. Pha chế nước chấm lẩu bùng vị',
      desc: 'Chấm thịt bò và hải sản cùng nước sốt ớt xanh hoặc muối ớt đỏ có sẵn trong combo để cảm nhận trọn vẹn vị chua cay ngọt hài hòa.'
    }
  ];

  // 3. CẨM NANG ĐỒ ĂN VẶT & ĐỒ CHIÊN
  const AN_VAT_TIPS: CareTipItem[] = [
    {
      iconSrc: '/icons/2d-clean/icon-sun-2d.webp',
      tag: 'Chiên Giòn',
      title: '1. Hâm nóng nem chua rán & khoai lắc bằng nồi chiên',
      desc: 'Cho nem chua rán hoặc gà chiên vào nồi chiên không dầu ở nhiệt độ 160°C trong 3 - 4 phút. Món ăn sẽ nóng giòn rụm như vừa mới vớt khỏi chảo dầu!'
    },
    {
      iconSrc: '/icons/clay/icon-shield-3d.webp',
      tag: 'Bảo Quản',
      title: '2. Giữ chân gà sả tắc giòn sần sật trong tủ mát',
      desc: 'Chân gà sả tắc rút xương đậy kín hộp có thể để ngăn mát tủ lạnh 3 - 5 ngày. Càng ngấm vị nước sốt sả quất càng thơm cay đậm đà.'
    },
    {
      iconSrc: '/icons/2d-clean/icon-check-circle-2d.webp',
      tag: 'Bánh Tráng',
      title: '3. Cách thưởng thức bánh tráng trộn / cuộn',
      desc: 'Nên ăn bánh tráng trộn trong vòng 1 - 2 tiếng sau khi nhận để bánh không bị ỉu mềm hoặc khô cứng. Rưới nước sốt me bơ tỏi ngay trước khi ăn.'
    },
    {
      iconSrc: '/icons/clay/icon-award-3d.webp',
      tag: 'Chấm Sốt',
      title: '4. Kết hợp cùng tương ớt rim & sốt phô mai trứng muối',
      desc: 'Chấm ngập nem chua rán vào sốt ớt cay ngọt để kích thích vị giác tối đa trong những buổi tối xem phim hay trò chuyện cùng bạn bè.'
    }
  ];

  // 4. BẢNG CẤP ĐỘ CAY
  const SPICE_LEVEL_EXPLANATIONS = [
    {
      level: 'Cấp 0 (Không Cay)',
      desc: 'Nước dùng thanh ngọt từ xương hầm và rau củ, phù hợp cho bạn không ăn được ớt hoặc trẻ nhỏ.'
    },
    {
      level: 'Cấp 1 - 2 (Cay Nhẹ & Vừa)',
      desc: 'Tê nhẹ đầu lưỡi, thơm nồng mùi ớt tươi và tiêu đen. Mức độ chuẩn vị được 70% thực khách lựa chọn.'
    },
    {
      level: 'Cấp 3 - 4 (Cay Nồng)',
      desc: 'Độ cay kích thích mồ hôi, vị cay thấm sâu vào thịt bò và hải sản, dành cho các tín đồ mê ăn cay thực thụ.'
    },
    {
      level: 'Cấp 5 - 7 (Thách Thức Bùng Nổ)',
      desc: 'Ớt cấp độ siêu cay Hàn Quốc bùng cháy mọi giác quan. Hãy chuẩn bị sẵn một ly trà sữa trân châu lớn!'
    }
  ];

  return (
    <div className="container py-6 space-y-8 animate-in fade-in duration-300">
      {/* 1. HERO BANNER */}
      <div className="rounded-[36px] p-6 sm:p-10 bg-gradient-to-br from-orange-50/95 via-amber-50/90 to-rose-50/70 dark:from-[#211b15]/95 dark:via-[#1c1813]/90 dark:to-[#171410]/95 border border-orange-200/80 dark:border-orange-400/20 shadow-xl relative overflow-hidden text-center flex flex-col items-center justify-center">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto space-y-3.5 text-center flex flex-col items-center">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-orange-800 dark:text-orange-300">
            <button
              onClick={() => setCurrentView('store')}
              className="hover:underline flex items-center gap-1 text-slate-500 dark:text-slate-400 hover:text-orange-700 dark:hover:text-orange-300 cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Trang chủ</span>
            </button>
            <span className="text-slate-300 dark:text-slate-600">/</span>
            <span className="text-orange-900 dark:text-orange-200 font-bold">Cẩm Nang Ẩm Thực</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight text-center">
            Cẩm Nang Thưởng Thức Món Ngon Giới Trẻ
          </h1>
          <p className="text-xs sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl text-center mx-auto">
            Tổng hợp kinh nghiệm thực tế từ Bếp Bummi: Bí quyết chọn cấp độ mỳ cay, cách hâm nóng đồ chiên giòn tan, hướng dẫn nhúng lẩu mini đậm đà và pha chế trà sữa chuẩn vị.
          </p>

          {/* Quick Category Filter Pills */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2 select-none">
            <button
              type="button"
              onClick={() => setSelectedType('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                selectedType === 'all'
                  ? 'bg-orange-600 text-white shadow-md shadow-orange-600/25 scale-105'
                  : 'bg-white/80 dark:bg-white/10 text-slate-600 dark:text-slate-200 hover:bg-white dark:hover:bg-white/15 border border-slate-200/80 dark:border-white/15 hover:text-orange-700 dark:hover:text-orange-300'
              }`}
            >
              🍜 Tất Cả ({MY_CAY_TIPS.length + LAU_MINI_TIPS.length + AN_VAT_TIPS.length} Mẹo Hay)
            </button>
            <button
              type="button"
              onClick={() => setSelectedType('my-cay')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                selectedType === 'my-cay'
                  ? 'bg-orange-600 text-white shadow-md shadow-orange-600/25 scale-105'
                  : 'bg-white/80 dark:bg-white/10 text-slate-600 dark:text-slate-200 hover:bg-white dark:hover:bg-white/15 border border-slate-200/80 dark:border-white/15 hover:text-orange-700 dark:hover:text-orange-300'
              }`}
            >
              🌶️ Mỳ Cay &amp; Mỳ Trộn
            </button>
            <button
              type="button"
              onClick={() => setSelectedType('lau-mini')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                selectedType === 'lau-mini'
                  ? 'bg-amber-600 text-white shadow-md shadow-amber-600/25 scale-105'
                  : 'bg-white/80 dark:bg-white/10 text-slate-600 dark:text-slate-200 hover:bg-white dark:hover:bg-white/15 border border-slate-200/80 dark:border-white/15 hover:text-amber-700 dark:hover:text-amber-300'
              }`}
            >
              🍲 Lẩu Mini Mang Về
            </button>
            <button
              type="button"
              onClick={() => setSelectedType('an-vat')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                selectedType === 'an-vat'
                  ? 'bg-rose-600 text-white shadow-md shadow-rose-600/25 scale-105'
                  : 'bg-white/80 dark:bg-white/10 text-slate-600 dark:text-slate-200 hover:bg-white dark:hover:bg-white/15 border border-slate-200/80 dark:border-white/15 hover:text-rose-600 dark:hover:text-rose-300'
              }`}
            >
              🍗 Đồ Chiên &amp; Ăn Vặt
            </button>
          </div>
        </div>
      </div>

      {/* PHẦN 1: MỲ CAY & MỲ TRỘN */}
      {(selectedType === 'all' || selectedType === 'my-cay') && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2 border-b border-orange-100 dark:border-orange-500/25">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-orange-800 dark:text-orange-400 uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-orange-600 dark:bg-orange-400" />
                Chuyên Mục 1
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-0.5">
                Mẹo Ăn Mỳ Cay &amp; Mỳ Trộn Đúng Điệu
              </h2>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Dành cho mỳ cay 7 cấp độ, mỳ trộn sốt trứng muối &amp; phô mai
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MY_CAY_TIPS.map((tip, idx) => (
              <div
                key={idx}
                className="glass-panel p-5 sm:p-6 rounded-3xl border border-orange-200/80 dark:border-orange-400/20 shadow-xs hover:shadow-md transition-all space-y-2.5 bg-gradient-to-br from-white/95 to-orange-50/40 dark:from-[#231d17]/95 dark:via-[#1e1a15]/90 dark:to-[#181512]/95"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-orange-100/85 via-white to-amber-50/75 dark:from-orange-950/80 dark:via-[#282019] dark:to-amber-950/75 border border-white/95 dark:border-orange-400/25 flex items-center justify-center shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_4px_12px_rgba(234,88,12,0.12)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_4px_12px_rgba(0,0,0,0.35)]">
                    <img src={tip.iconSrc} alt={tip.title} className="w-7 h-7 object-contain" />
                  </div>
                  {tip.tag && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-orange-100 dark:bg-orange-900/60 text-orange-800 dark:text-orange-300 border border-orange-200 dark:border-orange-400/30">
                      {tip.tag}
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{tip.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* PHẦN 2: LẨU MINI MANG VỀ */}
      {(selectedType === 'all' || selectedType === 'lau-mini') && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2 border-b border-amber-100 dark:border-amber-500/25">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-800 dark:text-amber-400 uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-amber-600 dark:bg-amber-400" />
                Chuyên Mục 2
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-0.5">
                Bí Quyết Nấu &amp; Hâm Nóng Lẩu Mini Takeaway
              </h2>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Dành cho set lẩu mini bò ba chỉ, lẩu hải sản tomyum
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LAU_MINI_TIPS.map((tip, idx) => (
              <div
                key={idx}
                className="glass-panel p-5 sm:p-6 rounded-3xl border border-amber-200/80 dark:border-amber-400/20 shadow-xs hover:shadow-md transition-all space-y-2.5 bg-gradient-to-br from-white/95 to-amber-50/40 dark:from-[#231f16]/95 dark:via-[#1e1a15]/90 dark:to-[#181512]/95"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-100/85 via-white to-orange-50/75 dark:from-amber-950/80 dark:via-[#262018] dark:to-orange-950/75 border border-white/95 dark:border-amber-400/25 flex items-center justify-center shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_4px_12px_rgba(245,158,11,0.12)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_4px_12px_rgba(0,0,0,0.35)]">
                    <img src={tip.iconSrc} alt={tip.title} className="w-7 h-7 object-contain" />
                  </div>
                  {tip.tag && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-400/30">
                      {tip.tag}
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{tip.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* PHẦN 3: ĐỒ ĂN VẶT & ĐỒ CHIÊN GIÒN */}
      {(selectedType === 'all' || selectedType === 'an-vat') && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2 border-b border-rose-100 dark:border-rose-500/25">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-rose-800 dark:text-rose-400 uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-rose-600 dark:bg-rose-400" />
                Chuyên Mục 3
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-0.5">
                Bảo Quản &amp; Thưởng Thức Đồ Ăn Vặt Nóng Giòn
              </h2>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Dành cho nem chua rán, chân gà sả tắc, bánh tráng &amp; khoai tây lắc
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {AN_VAT_TIPS.map((tip, idx) => (
              <div
                key={idx}
                className="glass-panel p-5 sm:p-6 rounded-3xl border border-rose-200/80 dark:border-rose-400/20 shadow-xs hover:shadow-md transition-all space-y-2.5 bg-gradient-to-br from-white/95 to-rose-50/40 dark:from-[#24191b]/95 dark:via-[#1e1819]/90 dark:to-[#181515]/95"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-rose-100/85 via-white to-orange-50/75 dark:from-rose-950/80 dark:via-[#261a1c] dark:to-orange-950/75 border border-white/95 dark:border-rose-400/25 flex items-center justify-center shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_4px_12px_rgba(225,29,72,0.12)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_4px_12px_rgba(0,0,0,0.35)]">
                    <img src={tip.iconSrc} alt={tip.title} className="w-7 h-7 object-contain" />
                  </div>
                  {tip.tag && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-400/30">
                      {tip.tag}
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{tip.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* PHẦN 4: THANG ĐO CẤP ĐỘ CAY */}
      <div className="glass-panel p-6 sm:p-8 rounded-[32px] border border-orange-200/70 dark:border-orange-400/20 shadow-sm space-y-5 dark:bg-[#191613]/85">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <img src="/icons/2d-clean/icon-flame-2d.webp" alt="" className="w-5 h-5 object-contain" />
            <span>Thang Đo Cấp Độ Cay Chuẩn Bummi</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Chọn đúng cấp độ cay sẽ giúp bạn tận hưởng trọn vẹn vị ngon của mỳ và topping mà không lo quá sức.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {SPICE_LEVEL_EXPLANATIONS.map((item, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-white/90 dark:bg-[#231e19]/90 border border-slate-200/80 dark:border-white/15 shadow-xs space-y-1">
              <h4 className="font-bold text-xs text-orange-900 dark:text-orange-300 flex items-center gap-1.5">
                <img src="/icons/2d-clean/icon-flame-2d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
                <span>{item.level}</span>
              </h4>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. FOOTER CTA */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-amber-50/75 via-white/90 to-orange-50/65 dark:from-[#211a14]/90 dark:via-[#1c1713]/95 dark:to-[#161310]/90 border border-orange-100/90 dark:border-orange-400/20 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            {featureFlags.canUseCart ? 'Thèm Món Ngon Nóng Hổi Ngay Bây Giờ?' : 'Khám Phá Thực Đơn Đa Dạng Tại Bummi?'}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            {featureFlags.canUseCart
              ? 'Bếp Bummi luôn sẵn sàng nhận đơn và ship hỏa tốc 20 - 35 phút!'
              : 'Xem chi tiết các món Lẩu Mini, Mỳ Cay 7 Cấp Độ & lưu món vào Bộ sưu tập!'}
          </p>
        </div>
        <button
          onClick={() => setCurrentView('catalog')}
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-extrabold text-xs shadow-md shadow-orange-500/20 transition-all shrink-0 cursor-pointer"
        >
          {featureFlags.canUseCart ? 'Đặt Món Ngay →' : 'Xem Thực Đơn Ngay →'}
        </button>
      </div>
    </div>
  );
};
