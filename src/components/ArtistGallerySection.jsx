import React, { useState } from 'react';

export default function ArtistGallerySection({
  artist,
  lang,
  t,
  paintings,
  onBackToDynasty,
  onSelectPainting,
  onOpenAddForArtist,
  Icons
}) {
  const [genreFilter, setGenreFilter] = useState('Все');

  if (!artist) return null;

  const categories = [
    { key: 'Все', label: t.filterAll },
    { key: 'Пейзаж', label: t.filterLandscape },
    { key: 'Натюрморт', label: t.filterStill },
    { key: 'Портрет', label: t.filterPortrait }
  ];

  // Показываем СТРОГО картины только этого конкретного художника
  const personalPaintings = paintings.filter((p) => {
    const isThisArtist = p.author === artist.artistFilterName;
    const matchGenre = genreFilter === 'Все' || p.category === genreFilter;
    return isThisArtist && matchGenre;
  });

  return (
    <div className="space-y-8">
      {/* Кнопка возврата к династии */}
      <div>
        <button
          onClick={onBackToDynasty}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E6DFD5] text-xs sm:text-sm font-semibold text-[#1F1C1A] hover:bg-[#EFECE6] transition"
        >
          ← {lang === 'ru' ? 'Назад к разделу «Династия»' : 'Фӕстӕмӕ «Династи»-мӕ'}
        </button>
      </div>

      {/* Персональная шапка выбранного художника */}
      <div className="museum-card rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#8C3B2B]">
          <span className="px-3 py-1 bg-[#F5EBE8] rounded-full flex items-center gap-1.5">
            <Icons.Palette className="w-3.5 h-3.5" />
            {lang === 'ru' ? artist.roleRu : artist.roleOs}
          </span>
          <span className="px-3 py-1 bg-[#FAF8F5] border border-[#E6DFD5] rounded-full text-[#5C544D]">
            {lang === 'ru' ? artist.birthDateRu : artist.birthDateOs}
          </span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1C1A]">
          {lang === 'ru' ? artist.nameRu : artist.nameOs}
        </h1>

        <p className="text-[#4A433D] leading-relaxed text-sm sm:text-base max-w-3xl">
          {lang === 'ru' ? artist.bioRu : artist.bioOs}
        </p>
      </div>

      {/* Заголовок личной выставки и кнопки */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <h2 className="font-serif text-2xl font-bold text-[#1F1C1A]">
            {lang === 'ru' ? 'Персональная галерея работ' : 'Сӕрмагонд куыстыты галерей'}
          </h2>
          <button
            onClick={onOpenAddForArtist}
            className="px-3.5 py-1.5 bg-[#8C3B2B] text-white text-xs font-medium rounded-full hover:opacity-90 transition"
          >
            {t.addBtn}
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setGenreFilter(cat.key)}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm transition ${
                genreFilter === cat.key
                  ? 'bg-[#8C3B2B] text-white'
                  : 'bg-white border border-[#E6DFD5] text-[#5C544D] hover:bg-[#EFECE6]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Сетка картин только этого художника */}
      {personalPaintings.length === 0 ? (
        <div className="museum-card rounded-2xl p-10 text-center space-y-3">
          <p className="font-serif text-xl font-bold text-[#1F1C1A]">
            {lang === 'ru' ? 'Персональная выставка готова к открытию' : 'Сӕрмагонд равдыст цӕттӕ у'}
          </p>
          <p className="text-sm text-[#5C544D] max-w-md mx-auto">
            {lang === 'ru'
              ? `Нажмите кнопку «+ Добавить», чтобы загрузить картины автора: ${artist.nameRu}.`
              : `Ныххӕцут «+ Бафтауын»-ыл, цӕмӕй бавӕрат нывтӕ: ${artist.nameOs}.`}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {personalPaintings.map((painting) => (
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
              <div className="p-4 space-y-1">
                <div className="flex justify-between items-start gap-2">
                  <h3 className="font-serif text-lg font-bold text-[#1F1C1A]">{painting.title}</h3>
                  <span className="text-xs text-[#7A7167] shrink-0">{painting.year}</span>
                </div>
                <p className="text-xs text-[#8C3B2B]">{painting.technique}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
