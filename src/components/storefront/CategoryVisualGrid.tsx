import React from 'react';
import { FlowerCategory, FlowerProduct, CategoryId } from '../../types';

interface CategoryVisualGridProps {
  categories: FlowerCategory[];
  products: FlowerProduct[];
  onSelectCategory: (catId: CategoryId) => void;
}

export const CategoryVisualGrid: React.FC<CategoryVisualGridProps> = ({
  categories,
  products,
  onSelectCategory
}) => {
  return (
    <section className="container">
      <div className="glass-panel p-4 sm:p-6 md:p-8 bg-gradient-to-br from-amber-50/70 via-white/85 to-orange-50/60 rounded-[28px] sm:rounded-[34px] border border-orange-100/85 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <img src="/icons/clay/icon-catalog-bummi-3d.webp" alt="Danh mục thực đơn" className="w-7 h-7 sm:w-8 sm:h-8 object-contain shrink-0" />
            <span>Menu</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Mỳ cay 7 cấp độ, mỳ trộn sốt bơ phô mai, lẩu mini mang về &amp; đồ ăn vặt chiên giòn nóng hổi
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 mob-odd-center mob-cols-2-md-3">
        {categories.filter((c) => c.id !== 'all').map((cat) => {
          const count = products.filter((p) => p.categoryId === cat.id).length;
          return (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className="glass-card rounded-[24px] overflow-hidden bg-white/95 border border-orange-100/80 p-2 cursor-pointer group hover:scale-[1.03] hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-100 shadow-inner">
                <img
                  src={cat.imageUrl}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-2 right-2 bg-slate-900/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {count} món
                </div>
              </div>

              <div className="p-2 pt-2.5 text-center">
                <h3 className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-orange-600 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
                  {cat.tagline || cat.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      </div>
    </section>
  );
};
