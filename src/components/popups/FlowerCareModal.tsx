import React, { useState } from 'react';

interface FlowerCareModalProps {
  onClose: () => void;
}

export const FlowerCareModal: React.FC<FlowerCareModalProps> = ({ onClose }) => {
  const [careTab, setCareTab] = useState<'noodles' | 'hotpot' | 'snacks'>('noodles');

  return (
    <div className="space-y-4">
      <div className="text-center space-y-1.5 px-8">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-50/90 via-white to-amber-50/80 dark:from-orange-950/80 dark:via-[#261f18] dark:to-amber-950/70 mx-auto flex items-center justify-center mb-1.5 border border-white dark:border-orange-400/25 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_4px_12px_rgba(234,88,12,0.12)] shrink-0">
          <img src="/icons/clay/icon-book-open-3d.webp" alt="Cẩm nang Bummi" className="w-8 h-8 object-contain" />
        </div>
        <h3 className="font-extrabold text-lg sm:text-xl text-slate-900 dark:text-white">
          Cẩm Nang Thưởng Thức Món Ngon Bummi
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          Bí quyết ăn ngon chuẩn vị từ Bếp Bummi Cầu Giấy
        </p>
      </div>

      {/* Tabs Switcher */}
      <div className="flex p-1 bg-slate-100/90 dark:bg-[#14110e]/90 rounded-2xl border border-white dark:border-white/15 max-w-md mx-auto">
        <button
          type="button"
          onClick={() => setCareTab('noodles')}
          className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            careTab === 'noodles' ? 'bg-white dark:bg-orange-600/90 text-orange-600 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white'
          }`}
        >
          Mỳ Cay &amp; Mỳ Trộn
        </button>
        <button
          type="button"
          onClick={() => setCareTab('hotpot')}
          className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            careTab === 'hotpot' ? 'bg-white dark:bg-orange-600/90 text-orange-600 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white'
          }`}
        >
          Lẩu Mini Mang Về
        </button>
        <button
          type="button"
          onClick={() => setCareTab('snacks')}
          className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            careTab === 'snacks' ? 'bg-white dark:bg-orange-600/90 text-orange-600 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white'
          }`}
        >
          Đồ Chiên &amp; Ăn Vặt
        </button>
      </div>

      {/* Tab 1: Mỳ Cay & Mỳ Trộn */}
      {careTab === 'noodles' && (
        <div className="space-y-2.5">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
            <div className="w-9 h-9 flex items-center justify-center shrink-0">
              <img src="/icons/2d-clean/icon-flame-2d.webp" alt="Cấp độ cay" className="w-7 h-7 object-contain" />
            </div>
            <div className="text-xs text-slate-700 space-y-0.5">
              <strong className="text-slate-900 block">1. Chọn cấp độ cay phù hợp:</strong>
              <p className="text-slate-500 leading-relaxed">
                Nên bắt đầu ở Cấp 1 hoặc 2 để cảm nhận trọn vị ngọt thanh của nước hầm xương. Dùng kèm một ly trà đào để làm dịu độ cay nhanh chóng.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
            <div className="w-9 h-9 flex items-center justify-center shrink-0">
              <img src="/icons/2d-clean/icon-clock-2d.webp" alt="Ăn nóng" className="w-7 h-7 object-contain" />
            </div>
            <div className="text-xs text-slate-700 space-y-0.5">
              <strong className="text-slate-900 block">2. Ăn nóng trong 15 - 20 phút:</strong>
              <p className="text-slate-500 leading-relaxed">
                Sợi mỳ Koreno giữ được độ dai dẻo chuẩn Hàn Quốc nhất khi nước còn bốc khói. Với mỳ trộn, hãy đảo đều sốt ngay khi mở nắp hộp.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
            <div className="w-9 h-9 flex items-center justify-center shrink-0">
              <img src="/icons/2d-clean/icon-sun-2d.webp" alt="Hâm nóng" className="w-7 h-7 object-contain" />
            </div>
            <div className="text-xs text-slate-700 space-y-0.5">
              <strong className="text-slate-900 block">3. Cách hâm nóng tại nhà:</strong>
              <p className="text-slate-500 leading-relaxed">
                Đun sôi riêng nước dùng rồi thả mỳ vào tắt bếp ngay, hoặc quay mỳ trộn trong lò vi sóng 45 giây ở công suất vừa.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Lẩu Mini Mang Về */}
      {careTab === 'hotpot' && (
        <div className="space-y-2.5">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
            <div className="w-9 h-9 flex items-center justify-center shrink-0">
              <img src="/icons/clay/icon-catalog-bummi-3d.webp" alt="Nước dùng lẩu" className="w-8 h-8 object-contain" />
            </div>
            <div className="text-xs text-slate-700 space-y-0.5">
              <strong className="text-slate-900 block">1. Đun sôi nước dùng tomyum / ninh xương:</strong>
              <p className="text-slate-500 leading-relaxed">
                Đổ túi nước dùng đóng kín của quán vào nồi đun sôi bùng. Nếu ăn nhạt có thể chế thêm 50 - 100ml nước lọc.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
            <div className="w-9 h-9 flex items-center justify-center shrink-0">
              <img src="/icons/2d-clean/icon-check-circle-2d.webp" alt="Thứ tự nhúng" className="w-7 h-7 object-contain" />
            </div>
            <div className="text-xs text-slate-700 space-y-0.5">
              <strong className="text-slate-900 block">2. Thứ tự nhúng topping chuẩn vị:</strong>
              <p className="text-slate-500 leading-relaxed">
                Cho nấm kim châm và các viên thả lẩu phô mai vào trước. Ba chỉ bò Mỹ chỉ cần nhúng tái 30 giây để giữ độ mềm ngọt.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Đồ Chiên & Ăn Vặt */}
      {careTab === 'snacks' && (
        <div className="space-y-2.5 text-xs text-slate-700">
          <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
            <strong className="text-slate-900 font-bold flex items-center gap-1.5">
              <img src="/icons/clay/icon-award-3d.webp" alt="" className="w-4 h-4 object-contain shrink-0" />
              <span>Giữ Giòn Nem Chua Rán &amp; Gà Chiên:</span>
            </strong>
            <p className="text-slate-500">
              Bật nồi chiên không dầu ở 160°C trong 3 - 4 phút, nem chua và gà sẽ giòn rụm và ráo dầu như vừa mới chiên.
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
            <strong className="text-slate-900 font-bold flex items-center gap-1.5">
              <img src="/icons/2d-clean/icon-check-circle-2d.webp" alt="" className="w-4 h-4 object-contain shrink-0" />
              <span>Bảo Quản Chân Gà Sả Tắc:</span>
            </strong>
            <p className="text-slate-500">
              Đậy kín hộp để trong ngăn mát tủ lạnh 3 - 5 ngày. Càng ngấm vị nước sốt quất sả ớt càng giòn ngon đậm đà.
            </p>
          </div>
        </div>
      )}

      <div className="flex justify-center pt-1">
        <button
          type="button"
          onClick={onClose}
          className="px-7 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-md transition-all cursor-pointer w-fit"
        >
          Đã Hiểu &amp; Đóng
        </button>
      </div>
    </div>
  );
};
