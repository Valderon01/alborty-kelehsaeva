import React from 'react';
import { Icons } from './Icons';

export default function HomeSection({
  t,
  lang,
  handleNavClick,
  setArtistFilter
}) {
  return (
    <div className="space-y-12">
      {/* Торжественный панорамный баннер */}
      <section className="hero-banner px-6 py-12 sm:px-12 sm:py-16 text-center text-white">
        <div className="max-w-3xl mx-auto space-y-5">
          <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-gold font-semibold">
            {t.heroBadge}
          </p>

          <div className="gold-divider">
            <span className="text-gold text-sm">❖</span>
          </div>

          {/* Совместный архивный портрет в двойной музейной раме */}
          <div className="flex justify-center" style={{ margin: '0.75rem auto 1.35rem' }}>
            <div
              style={{
                width: '310px',
                height: '245px',
                padding: '5px',
                borderRadius: '20px',
                background: 'linear-gradient(135deg, #F0CE8D 0%, #C4944C 48%, #7C3224 100%)',
                boxShadow: '0 20px 45px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(232, 192, 120, 0.25)'
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  padding: '4px',
                  borderRadius: '15px',
                  backgroundColor: '#1E1714',
                  border: '1px solid rgba(232, 192, 120, 0.35)'
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '11px',
                    overflow: 'hidden',
                    position: 'relative',
                    backgroundColor: '#191513'
                  }}
                >
                  <img
                    src="/images/portraits/together.jpg?v=3"
                    onError={(e) => {
                      if (!e.currentTarget.dataset.triedPng) {
                        e.currentTarget.dataset.triedPng = 'true';
                        e.currentTarget.src = '/images/portraits/together.png?v=3';
                      }
                    }}
                    alt={lang === 'ru' ? 'Галина Келехсаева и Хаджи-Умар Алборты' : 'Челӕхсаты Галинӕ ӕмӕ Ӕлборты Хадзы-Умар'}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center 28%',
                      transform: 'scale(1.25)',
                      transformOrigin: 'center 32%',
                      filter: 'contrast(1.06) sepia(0.14)',
                      display: 'block'
                    }}
                  />
                  {/* Мягкая музейная виньетка по краям под стеклом */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '11px',
                      boxShadow: 'inset 0 0 26px 8px rgba(20, 15, 12, 0.72)',
                      pointerEvents: 'none'
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
            {t.heroTitle}
          </h1>

          <p className="text-base sm:text-lg text-stone-200 leading-relaxed max-w-2xl mx-auto">
            {t.heroDesc}
          </p>

          <blockquote className="pt-4 font-serif italic text-base sm:text-xl text-gold">
            {lang === 'ru'
              ? '«Пока бьётся сердце в груди — не оборвётся нить родного слова и красок родной земли»'
              : '«Цалынмӕ зӕрдӕ куса риуы — нӕ аскъуыйдзӕн мадӕлон ныхасы ӕмӕ райгуырӕн зӕххы ахорӕнты цагъд»'}
          </blockquote>
        </div>
      </section>

      {/* Карточки с портретными медальонами */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {/* Карточка Бабушки */}
        <div
          onClick={() => { setArtistFilter('Галина Келехсаева'); handleNavClick('galina'); }}
          className="museum-card group cursor-pointer rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="portrait-ring">
                <img
                  src="/images/portraits/galina.jpg?v=3"
                  onError={(e) => {
                    if (!e.currentTarget.dataset.triedPng) {
                      e.currentTarget.dataset.triedPng = 'true';
                      e.currentTarget.src = '/images/portraits/galina.png?v=3';
                    }
                  }}
                  alt={t.galinaName}
                />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5EBE8] text-[#8C3B2B] text-xs font-semibold mb-2">
                  <Icons.Palette className="w-3.5 h-3.5" />
                  {t.galinaTag}
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F1C1A]">
                  {t.galinaName}
                </h2>
                <p className="text-xs sm:text-sm text-[#8C3B2B] font-medium">
                  {lang === 'ru' ? '17 ноября 1937 г.' : '1937 азы 17 ноябрь'} • {t.galinaRole}
                </p>
              </div>
            </div>
            <p className="text-[#5C544D] text-sm sm:text-base leading-relaxed pt-2">
              {t.galinaCardDesc}
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#E6DFD5] text-sm font-semibold text-[#8C3B2B] flex items-center justify-between">
            <span>{t.galinaOpen}</span>
            <span>→</span>
          </div>
        </div>

        {/* Карточка Дедушки */}
        <div
          onClick={() => handleNavClick('khadzhi')}
          className="museum-card group cursor-pointer rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="portrait-ring">
                <img
                  src="/images/portraits/khadzhi.jpg?v=3"
                  onError={(e) => {
                    if (!e.currentTarget.dataset.triedPng) {
                      e.currentTarget.dataset.triedPng = 'true';
                      e.currentTarget.src = '/images/portraits/khadzhi.png?v=3';
                    }
                  }}
                  alt={t.khadzhiName}
                />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF0F5] text-[#2B547E] text-xs font-medium mb-1.5">
                  <Icons.Feather className="w-3.5 h-3.5" />
                  {t.khadzhiTag}
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F1C1A]">
                  {t.khadzhiName}
                </h2>
                <p className="text-xs sm:text-sm text-[#2B547E] font-medium">
                  1939 – 2011 • {t.khadzhiRole}
                </p>
              </div>
            </div>

            <p className="text-[#5C544D] text-sm sm:text-base leading-relaxed pt-2">
              {t.khadzhiCardDesc}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E6DFD5] text-sm font-semibold text-[#2B547E] flex items-center justify-between">
            <span>{t.khadzhiOpen}</span>
            <span>→</span>
          </div>
        </div>
      </div>

      {/* Баннер общей вкладки */}
      <div
        onClick={() => handleNavClick('together')}
        className="museum-card cursor-pointer rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div className="space-y-1">
          <span className="text-xs uppercase tracking-wider text-[#8C3B2B] font-semibold">
            ❖ {lang === 'ru' ? 'Семейная летопись' : 'Бинонты азфыст'}
          </span>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1F1C1A]">
            {t.togetherBannerTitle}
          </h3>
          <p className="text-sm sm:text-base text-[#5C544D]">
            {t.togetherBannerDesc}
          </p>
        </div>
        <span className="px-6 py-3 bg-[#8C3B2B] text-white text-sm font-medium rounded-full shrink-0 shadow-sm">
          {t.togetherBannerBtn}
        </span>
      </div>
    </div>
  );
}