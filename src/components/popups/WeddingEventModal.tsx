import React from 'react';
import { useStore } from '../../context/StoreContext';

interface WeddingEventModalProps {
  onClose: () => void;
}

export const WeddingEventModal: React.FC<WeddingEventModalProps> = ({ onClose }) => {
  const { settings } = useStore();

  return (
    <div className="space-y-4">
      {/* Header Banner */}
      <div className="text-center space-y-1.5 px-8">
        <div className="w-12 h-12 rounded-2xl bg-white/90 border border-white flex items-center justify-center mx-auto mb-1.5 shadow-sm shrink-0">
          <img src="/icons/clay/icon-pricing-3d.webp" alt="Combo Tiệc" className="w-8 h-8 object-contain" />
        </div>
        <h3 className="font-extrabold text-lg sm:text-xl text-slate-900 tracking-tight">
          Combo Tiệc Giới Trẻ, Sinh Nhật &amp; Ăn Xế Văn Phòng
        </h3>
        <p className="text-xs text-slate-500 max-w-lg mx-auto">
          Chuẩn bị nóng hổi theo giờ hẹn, đóng gói chuyên dụng, tặng kèm nến sinh nhật và nước chấm độc quyền
        </p>
      </div>

      {/* 2 Main Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {/* Section 1: Tiệc Sinh Nhật & Tụ Tập Bạn Bè */}
        <div className="p-4 rounded-2xl bg-gradient-to-b from-orange-50/70 to-amber-50/40 border border-orange-200/80 shadow-xs space-y-3">
          <div className="flex items-center gap-2 pb-2 border-b border-orange-200/60">
            <img src="/icons/clay/icon-heart-clay-3d.webp" alt="" className="w-4 h-4 object-contain shrink-0" />
            <h4 className="font-extrabold text-xs sm:text-sm text-orange-950 uppercase tracking-wide">
              1. Combo Sinh Nhật &amp; Tụ Tập (3 - 6 người)
            </h4>
          </div>

          <div className="space-y-2.5 text-xs text-slate-700">
            <div className="p-2.5 rounded-xl bg-white/90 border border-orange-100 space-y-1 shadow-2xs">
              <div className="font-bold text-xs text-slate-900 flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5">
                  <img src="/icons/clay/icon-catalog-bummi-3d.webp" alt="" className="w-3.5 h-3.5 object-contain shrink-0" />
                  <span>Combo Bữa Tiệc Đồ Chiên &amp; Mỳ Trộn</span>
                </span>
                <span className="text-[11px] text-orange-700 font-extrabold">Từ 199k - 299k</span>
              </div>
              <p className="text-[10.5px] text-slate-500 leading-relaxed">
                Bao gồm nem chua rán phố cổ giòn rụm, khoai tây lắc phô mai, chân gà sả tắc rút xương và 3 suất mỳ trộn phô mai béo ngậy.
              </p>
            </div>

            <div className="p-2.5 rounded-xl bg-white/90 border border-orange-100 space-y-1 shadow-2xs">
              <div className="font-bold text-xs text-slate-900 flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5">
                  <img src="/icons/clay/icon-gift-3d.webp" alt="" className="w-3.5 h-3.5 object-contain shrink-0" />
                  <span>Khay Trà Đào &amp; Trà Sữa Nhóm</span>
                </span>
                <span className="text-[11px] text-orange-700 font-extrabold">Giảm 15% theo set</span>
              </div>
              <p className="text-[10.5px] text-slate-500 leading-relaxed">
                Đóng cốc ép màng chống tràn, túi đá riêng biệt, kèm đầy đủ ống hút trân châu lớn và nến mừng sinh nhật.
              </p>
            </div>

            <div className="p-2.5 rounded-xl bg-white/90 border border-orange-100 space-y-1 shadow-2xs">
              <div className="font-bold text-xs text-slate-900 flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5">
                  <img src="/icons/clay/icon-sparkles-3d.webp" alt="" className="w-3.5 h-3.5 object-contain shrink-0" />
                  <span>Combo Gọn Nhẹ Cho Buổi Tụ Tập</span>
                </span>
                <span className="text-[11px] text-orange-700 font-extrabold">Chuẩn bị riêng</span>
              </div>
              <p className="text-[10.5px] text-slate-500 leading-relaxed">
                Đóng hộp sạch sẽ, chia phần gọn gàng tiện mang đi tụ tập bạn bè, dã ngoại hoặc sinh nhật ấm cúng.
              </p>
            </div>
          </div>
        </div>

        {/* Section 2: Đại Tiệc Lẩu Mini & Liên Hoan Lớp */}
        <div className="p-4 rounded-2xl bg-gradient-to-b from-amber-50/70 to-rose-50/40 border border-amber-200/80 shadow-xs space-y-3">
          <div className="flex items-center gap-2 pb-2 border-b border-amber-200/60">
            <img src="/icons/2d-clean/icon-flame-2d.webp" alt="" className="w-4 h-4 object-contain" />
            <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 uppercase tracking-wide">
              2. Đại Tiệc Lẩu Mini (6 - 15 người)
            </h4>
          </div>

          <div className="space-y-2.5 text-xs text-slate-700">
            <div className="p-2.5 rounded-xl bg-white/90 border border-amber-100 space-y-1 shadow-2xs">
              <div className="font-bold text-xs text-slate-900 flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5">
                  <img src="/icons/2d-clean/icon-flame-2d.webp" alt="" className="w-3.5 h-3.5 object-contain shrink-0" />
                  <span>Set Lẩu Mini Takeaway Đa Vị</span>
                </span>
                <span className="text-[11px] text-orange-600 font-extrabold">Từ 399k - 799k</span>
              </div>
              <p className="text-[10.5px] text-slate-500 leading-relaxed">
                Nước lẩu Tomyum chua cay hoặc Lẩu Nấm hầm xương thơm ngọt, ba chỉ bò Mỹ cuộn nấm, viên tôm phô mai tan chảy và rau nấm tươi mát.
              </p>
            </div>

            <div className="p-2.5 rounded-xl bg-white/90 border border-amber-100 space-y-1 shadow-2xs">
              <div className="font-bold text-xs text-slate-900 flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5">
                  <img src="/icons/clay/icon-orders-3d.webp" alt="" className="w-3.5 h-3.5 object-contain shrink-0" />
                  <span>Đầy Đủ Dụng Cụ Tiện Lợi</span>
                </span>
                <span className="text-[11px] text-orange-600 font-extrabold">Tặng kèm trọn bộ</span>
              </div>
              <p className="text-[10.5px] text-slate-500 leading-relaxed">
                Tặng kèm bát, đũa, thìa giấy thân thiện môi trường, khăn ướt và sốt chấm độc quyền không cần chuẩn bị thêm gì.
              </p>
            </div>

            <div className="p-2.5 rounded-xl bg-white/90 border border-amber-100 space-y-1 shadow-2xs">
              <div className="font-bold text-xs text-slate-900 flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5">
                  <img src="/icons/clay/icon-zap-3d.webp" alt="" className="w-3.5 h-3.5 object-contain shrink-0" />
                  <span>Giao Đúng Giờ Hẹn Khung Giờ Ăn</span>
                </span>
                <span className="text-[11px] text-emerald-700 font-extrabold">Cam kết đúng giờ</span>
              </div>
              <p className="text-[10.5px] text-slate-500 leading-relaxed">
                Đặt trước 1 - 2 tiếng, shipper giao đúng chuẩn từng phút để bữa tiệc bắt đầu nóng hổi và vui vẻ nhất.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-2 flex flex-col sm:flex-row gap-2.5 justify-center">
        <a
          href={`tel:${settings.hotline}`}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md cursor-pointer"
        >
          <img src="/icons/2d-clean/icon-phone-2d.webp" alt="" className="w-4 h-4 object-contain brightness-0 invert" />
          <span>Tư Vấn Đặt Tiệc &amp; Giữ Bàn: {settings.hotline}</span>
        </a>
        <button
          type="button"
          onClick={onClose}
          className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs cursor-pointer"
        >
          Đóng Cửa Sổ
        </button>
      </div>
    </div>
  );
};
