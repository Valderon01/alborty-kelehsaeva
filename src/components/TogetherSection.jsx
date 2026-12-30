import React from 'react';
import { FAMILY_TIMELINE } from '../data/familyChronicle';

export default function TogetherSection({
  t,
  lang,
  isAdmin,
  photos,
  familyArchiveList,
  onSelectPainting,
  onOpenAddPhoto
}) {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="max-w-2xl space-y-2">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1C1A]">
            {t.togetherTitle}
          </h1>
          <p className="text-[#5C544D] text-sm sm:text-base">
            {t.togetherDesc}
          </p>
        </div>
        {isAdmin && (
          <button
            onClick={onOpenAddPhoto}
            className="px-4 py-2 bg-[#2C2825] text-white text-sm font-medium rounded-full hover:opacity-90 transition"
          >
            {t.addBtn}
          </button>
        )}
      </div>

      {/* Посвящение родителям от детей */}
      <div className="museum-card rounded-2xl p-6 sm:p-10 text-center border border-[#C4944C]/40 relative overflow-hidden">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C4944C] to-transparent mx-auto" />

          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#8C3B2B]">
            {lang === 'ru'
              ? 'Нашим дорогим и любимым родителям'
              : 'Нӕ зынаргъ ӕмӕ уарзон ныййарджытӕн'}
          </h2>

          <p className="font-serif text-lg sm:text-xl text-[#1F1C1A] italic leading-relaxed">
            {lang === 'ru'
              ? 'С бесконечной благодарностью и безмерной любовью к вам. Мама, спасибо тебе за тепло, нежность и заботу — за всё, что ты для нас сделала и продолжаешь делать. Папа, спасибо за твою любовь, силу и поддержку — ты навсегда в наших сердцах.'
              : 'Ӕнӕкӕрон бузныг ӕмӕ ӕгӕрон уарзондзинадимӕ. Мамӕ, бузныг дын дӕ хъарм зӕрдӕйы тыххӕй, дӕ рӕвдыд ӕмӕ аудындзинады тыххӕй — цыдӕриддӕр нын сарӕзтай ӕмӕ абон дӕр кӕныс, уый тыххӕй. Папӕ, бузныг дын дӕ уарзондзинад, дӕ ныфс ӕмӕ ӕххуысы тыххӕй — ды ӕнустӕм баззайдзынӕ нӕ зӕрдӕты.'}
          </p>

          <p className="font-serif text-lg sm:text-xl font-semibold text-[#1F1C1A]">
            {lang === 'ru' ? 'Мы любим вас бесконечно.' : 'Уарзӕм уӕ ӕнӕкӕрон.'}
          </p>

          <div className="pt-1 text-xs sm:text-sm uppercase tracking-[0.16em] text-[#8C3B2B] font-semibold">
            {lang === 'ru'
              ? 'Ваши дети — Ахсартаг, Агунда и Ацырухс'
              : 'Уӕ сывӕллӕттӕ — Ӕхсартӕг, Агуындӕ ӕмӕ Ацырухс'}
          </div>

          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C4944C] to-transparent mx-auto" />
        </div>
      </div>

      {/* Хроника династии (Таймлайн) */}
      <div className="museum-card rounded-2xl p-6 sm:p-8 space-y-6">
        <h2 className="font-serif text-2xl font-bold text-[#1F1C1A]">
          {lang === 'ru'
            ? 'Хроника жизни и творческого пути (1937 — наши дни)'
            : 'Царды ӕмӕ сфӕлдыстады хроникӕ (1937 — абоны бонмӕ)'}
        </h2>
        <div className="space-y-5 border-l-2 border-[#C4944C] pl-5 ml-2">
          {FAMILY_TIMELINE.map((ev, idx) => (
            <div key={idx} className="space-y-1">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F5EBE8] text-[#8C3B2B] text-xs font-bold">
                {ev.year}
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1F1C1A]">
                {lang === 'ru' ? ev.titleRu : ev.titleOs}
              </h3>
              <p className="text-sm text-[#4A433D] leading-relaxed">
                {lang === 'ru' ? ev.descRu : ev.descOs}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Семейные карточки, добавленные вручную пользователем */}
      {photos.filter((p) => p.image && !p.image.includes('unsplash.com')).length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {photos
            .filter((p) => p.image && !p.image.includes('unsplash.com'))
            .map((photo) => (
              <div key={photo.id} className="museum-card rounded-2xl overflow-hidden">
                <div className="aspect-[16/11] bg-[#EFECE6] overflow-hidden">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 sm:p-6 space-y-2">
                  <div className="flex justify-between items-center">
                    <h3 className="font-serif text-xl font-bold text-[#1F1C1A]">{photo.title}</h3>
                    <span className="text-xs px-2.5 py-1 bg-[#FAF8F5] border border-[#E6DFD5] rounded-full text-[#7A7167]">
                      {photo.year}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-[#5C544D]">{photo.caption}</p>
                </div>
              </div>
            ))}
        </div>
      )}

      {/* Видеоархив семьи */}
      <div className="museum-card rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#8C3B2B]">
          <span>❖ {lang === 'ru' ? 'Живая память' : 'Удӕгас мысынад'}</span>
        </div>
        <h2 className="font-serif text-2xl font-bold text-[#1F1C1A]">
          {lang === 'ru' ? 'Семейная видеохроника' : 'Бинонты видеохроникӕ'}
        </h2>
        <div className="rounded-xl overflow-hidden bg-[#1F1C1A] max-w-3xl">
          <video
            controls
            playsInline
            preload="metadata"
            style={{ width: '100%', maxHeight: '480px', display: 'block' }}
            src="/images/family/family-video.mp4.mp4"
          />
        </div>
      </div>

      {/* Большой семейный фотоархив (автоматический подсчёт) */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl font-bold text-[#1F1C1A]">
            {lang === 'ru' ? 'Большой фотоархив семьи' : 'Бинонты стыр къамты архив'}
          </h2>
          <span className="text-xs px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#E6DFD5] text-[#7A7167]">
            {familyArchiveList.length} {lang === 'ru' ? 'снимков' : 'къамы'}
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '16px'
          }}
        >
          {familyArchiveList.map((item) => (
            <div
              key={item.image}
              onClick={() => onSelectPainting({ ...item, image: `${item.image}?v=3` })}
              style={{
                aspectRatio: '4 / 3',
                borderRadius: '14px',
                overflow: 'hidden',
                backgroundColor: '#EFECE6',
                cursor: 'pointer'
              }}
              className="museum-card group"
            >
              <img
                src={`${item.image}?v=3`}
                alt={item.title}
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                className="group-hover:scale-105 transition duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}