import React from 'react';
import { DYNASTY_MEMBERS } from '../data/dynastyData';

export default function GallerySection({
  t,
  lang,
  paintings,
  artFilter,
  setArtFilter,
  artistFilter,
  setArtistFilter,
  onSelectPainting,
  onOpenAddArt,
  Icons
}) {
  const artists = [
    { key: 'Все', label: lang === 'ru' ? 'Все художники' : 'Иууылдӕр' },
    { key: 'Галина Келехсаева', label: lang === 'ru' ? 'Галина Келехсаева' : 'Челæхсатæ Ганинӕ' },
    { key: 'Алборты Ахсар (Æхсæртæг)', label: lang === 'ru' ? 'Алборты Ахсар (Æхсæртæг)' : 'Ӕлборты Ӕхсӕртӕг' },
    { key: 'Алборты Ацырухс', label: lang === 'ru' ? 'Алборты Ацырухс' : 'Ӕлборты Ацырухс' }
  ];

  const categories = [
    { key: 'Все', label: t.filterAll },
    { key: 'Пейзаж', label: t.filterLandscape },
    { key: 'Натюрморт', label: t.filterStill },
    { key: 'Портрет', label: t.filterPortrait }
  ];

  const filteredPaintings = paintings.filter((p) => {
    const matchCategory = artFilter === 'Все' || p.category === artFilter;
    const itemAuthor = p.author || 'Галина Келехсаева';
    const matchArtist = artistFilter === 'Все' || itemAuthor === artistFilter;
    return matchCategory && matchArtist;
  });

  // Ищем, выбран ли кто-то из второго поколения (Ахсар или Ацырухс)
  const dynastyArtist = DYNASTY_MEMBERS.find((m) => m.artistFilterName === artistFilter);

  return (
    <div className="space-y-8">
      {/* Динамическая шапка: меняется в зависимости от выбранного художника */}
      {artistFilter === 'Галина Келехсаева' && (
        <div className="museum-card rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#8C3B2B]">
            <span className="px-3 py-1 bg-[#F5EBE8] rounded-full flex items-center gap-1.5">
              <Icons.Award className="w-3.5 h-3.5" /> {t.galinaRole}
            </span>
            <span className="px-3 py-1 bg-[#FAF8F5] border border-[#E6DFD5] rounded-full text-[#5C544D]">
              {t.galinaUnion}
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1C1A]">
            {t.galinaName}
          </h1>
          <p className="text-[#4A433D] leading-relaxed text-sm sm:text-base max-w-3xl">
            {t.galinaBio}
          </p>
        </div>
      )}

      {dynastyArtist && (
        <div className="museum-card rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#8C3B2B]">
            <span className="px-3 py-1 bg-[#F5EBE8] rounded-full flex items-center gap-1.5">
              <Icons.Palette className="w-3.5 h-3.5" />
              {lang === 'ru' ? dynastyArtist.roleRu : dynastyArtist.roleOs}
            </span>
            <span className="px-3 py-1 bg-[#FAF8F5] border border-[#E6DFD5] rounded-full text-[#5C544D]">
              {lang === 'ru' ? dynastyArtist.birthDateRu : dynastyArtist.birthDateOs}
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1C1A]">
            {lang === 'ru' ? dynastyArtist.nameRu : dynastyArtist.nameOs}
          </h1>
          <p className="text-[#4A433D] leading-relaxed text-sm sm:text-base max-w-3xl">
            {lang === 'ru' ? dynastyArtist.bioRu : dynastyArtist.bioOs}
          </p>
        </div>
      )}

      {artistFilter === 'Все' && (
        <div className="museum-card rounded-2xl p-6 sm:p-8 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5EBE8] text-[#8C3B2B] text-xs font-semibold">
            <Icons.Palette className="w-3.5 h-3.5" />
            {lang === 'ru' ? 'Художественное собрание семьи' : 'Бинонты нывты ӕмбырдгонд'}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1C1A]">
            {lang === 'ru' ? 'Галерея династии Келехсаевых — Алборты' : 'Челæхсатæ — Ӕлборты династийы галерей'}
          </h1>
          <p className="text-[#4A433D] leading-relaxed text-sm sm:text-base max-w-3xl">
            {lang === 'ru'
              ? 'Полотна Заслуженного художника РЮО, Заслуженного педагога РЮО, ветерана труда Южной Осетии Галины Кимовны Келехсаевой, Заслуженного художника РЮО, Заслуженного педагога РЮО, ветерана труда Ахсара (Æхсæртæга) Алборты и художницы Ацырухс Алборты.'
              : 'Хуссар Ирыстоны Адӕмон нывгӕнӕг Челæхсатæ Ганинӕйы, РХИ-йы Сгуыхт нывгӕнӕг Ӕлборты Ӕхсӕртӕджы ӕмӕ нывгӕнӕг Ӕлборты Ацырухсы куыстытӕ.'}
          </p>
        </div>
      )}

      {/* Панель фильтров: по Художнику и по Жанру */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h2 className="font-serif text-2xl font-bold text-[#1F1C1A]">{t.galleryTitle}</h2>
            <button
              onClick={onOpenAddArt}
              className="px-3.5 py-1.5 bg-[#8C3B2B] text-white text-xs font-medium rounded-full hover:opacity-90 transition"
            >
              {t.addBtn}
            </button>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setArtFilter(cat.key)}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm transition ${
                  artFilter === cat.key
                    ? 'bg-[#2C2825] text-white'
                    : 'bg-white border border-[#E6DFD5] text-[#5C544D] hover:bg-[#EFECE6]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Выбор художника */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#7A7167] mr-1">
            Автор:
          </span>
          {artists.map((artist) => (
            <button
              key={artist.key}
              onClick={() => setArtistFilter(artist.key)}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition ${
                artistFilter === artist.key
                  ? 'bg-[#8C3B2B] text-white shadow-sm'
                  : 'bg-white border border-[#E6DFD5] text-[#4A433D] hover:bg-[#F5EBE8]'
              }`}
            >
              {artist.label}
            </button>
          ))}
        </div>
      </div>

      {/* Сетка картин */}
      {filteredPaintings.length === 0 ? (
        <div className="museum-card rounded-2xl p-10 text-center space-y-3">
          <p className="font-serif text-xl font-bold text-[#1F1C1A]">
            {lang === 'ru' ? 'В этом разделе пока нет загруженных картин' : 'Ацы хайады нырма нывтӕ нӕй'}
          </p>
          <p className="text-sm text-[#5C544D]">
            {lang === 'ru'
              ? 'Нажмите кнопку «+ Добавить», чтобы загрузить первую работу этого художника.'
              : 'Ныххӕцут «+ Бафтауын»-ыл, цӕмӕй ацы нывгӕнӕджы фыццаг куыст бавӕрат.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPaintings.map((painting) => (
            <div
              key={painting.id}
              onClick={() => onSelectPainting(painting)}
              className="museum-card group cursor-pointer rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#EFECE6]">
                <img
                  src={painting.image}
                  alt={painting.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-4 space-y-1.5">
                <div className="flex justify-between items-start gap-2">
                  <h3 className="font-serif text-lg font-bold text-[#1F1C1A]">{painting.title}</h3>
                  <span className="text-xs text-[#7A7167] shrink-0">{painting.year}</span>
                </div>
                <p className="text-xs font-semibold text-[#8C3B2B]">
                  {painting.author || 'Галина Келехсаева'}
                </p>
                <p className="text-xs text-[#7A7167]">{painting.technique}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
