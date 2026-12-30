import React, { useState, useEffect } from 'react';

import { KHADZHI_ARCHIVE } from '../data/khadzhiArchive';
import BookReaderModal from './BookReaderModal';

export default function KhadzhiSection({
  t,
  lang,
  poems,
  poemLang,
  setPoemLang,
  onOpenAddModal,
  isAdmin,
  Icons
}) {
  const [subTab, setSubTab] = useState(() => {
    return localStorage.getItem('heritage_khadzhi_subtab') || 'bio';
  });

  useEffect(() => {
    localStorage.setItem('heritage_khadzhi_subtab', subTab);
  }, [subTab]);

  const [readingBook, setReadingBook] = useState(null);
  const [selectedInfoItem, setSelectedInfoItem] = useState(null);

  const subTabs = [
    { id: 'bio', label: lang === 'ru' ? 'Биография и воспоминания' : 'Биографи ӕмӕ мысинӕгтӕ' },
    { id: 'poems', label: lang === 'ru' ? 'Стихи и поэмы' : 'Ӕмдзӕвгӕтӕ ӕмӕ поэмӕтӕ' },
    { id: 'books', label: lang === 'ru' ? 'Книги и научные труды' : 'Чиныгтӕ ӕмӕ зонад' },
    { id: 'links', label: lang === 'ru' ? 'Публикации и архив' : 'Мыхуыр ӕмӕ архив' }
  ];

  return (
    <div className="space-y-8">
      <div className="museum-card rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#2B547E]">
          <span className="px-3 py-1 bg-[#EBF0F5] rounded-full flex items-center gap-1.5">
            <Icons.Calendar className="w-3.5 h-3.5" /> {t.khadzhiDates}
          </span>
          <span className="px-3 py-1 bg-[#FAF8F5] border border-[#E6DFD5] rounded-full text-[#5C544D]">
            {t.khadzhiDegree}
          </span>
          <span className="px-3 py-1 bg-[#FAF8F5] border border-[#E6DFD5] rounded-full text-[#5C544D]">
            {lang === 'ru' ? 'Автор Воинской присяги РЮО' : 'РХИ-йы Ӕфсӕддон арды автор'}
          </span>
        </div>

        {/* Вертикальный портрет в золотой оправе + Заголовок */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div
            style={{
              width: '125px',
              height: '150px',
              padding: '3px',
              borderRadius: '14px',
              overflow: 'hidden',
              background: 'linear-gradient(135deg, #D4A359 0%, #8C3B2B 100%)',
              boxShadow: '0 8px 20px rgba(44, 40, 37, 0.14)'
            }}
            className="shrink-0"
          >
            <img
              src="/images/portraits/khadzhi.jpg?v=3"
              onError={(e) => {
                if (!e.currentTarget.dataset.triedPng) {
                  e.currentTarget.dataset.triedPng = 'true';
                  e.currentTarget.src = '/images/portraits/khadzhi.png?v=3';
                }
              }}
              alt={t.khadzhiName}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: '11px',
                display: 'block'
              }}
            />
          </div>
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1C1A] leading-tight">
              {lang === 'ru' ? 'Алборты Хаджи-Умар (Хаджи-Мурат) Нестерович' : 'Ӕлборты Несторы фырт Хадзы-Умар'}
            </h1>
            <p className="text-sm text-[#7A7167] mt-1.5">
              {lang === 'ru' ? 'осет. Ӕлборты Хадзы-Умар' : 'Профессор, поэт, литературӕиртасӕг'}
            </p>
          </div>
        </div>


        <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E6DFD5]">
          {subTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSubTab(tab.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition ${subTab === tab.id
                ? 'bg-[#2B547E] text-white shadow-sm'
                : 'bg-[#FAF8F5] border border-[#E6DFD5] text-[#5C544D] hover:bg-[#EBF0F5]'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {subTab === 'bio' && (
        <div className="space-y-8">
          <div className="museum-card rounded-2xl p-6 sm:p-8 space-y-4 text-sm sm:text-base text-[#4A433D] leading-relaxed">
            <h2 className="font-serif text-2xl font-bold text-[#1F1C1A]">
              {lang === 'ru' ? 'Жизненный и творческий путь' : 'Царды ӕмӕ сфӕлдыстады фӕндаг'}
            </h2>
            <p>{t.khadzhiBio1}</p>
            <p>{t.khadzhiBio2}</p>
            <p>{t.khadzhiBio3}</p>
            <p>
              {lang === 'ru'
                ? 'Свой путь к знаниям будущий учёный начал в начальной школе родного села Сарабук, продолжил обучение в восьмилетней школе села Уанат, а затем окончил Цхинвальское педагогическое училище (1959) и филологический факультет ЮОГПИ (1964). Первое стихотворение опубликовал в журнале «Фидиуæг» в 1955 году — в семнадцатилетнем возрасте. В 1986 году после аспирантуры Тбилисского государственного университета защитил кандидатскую диссертацию, преподавал в СОГУ и ЮОГУ, заведовал отделом осетинской литературы ЮОНИИ им. З. Ванеева. Его поэтика, в частности философский цикл «Глазами сердца» («Зæрдæйы цæстытæй»), утвердила свободный стих (верлибр) в осетинской литературе.'
                : 'Йӕ ахуыры фӕндаг райдыдта йӕ райгуырӕн хъӕу Сарабучы райдиан скъолайы, уый фӕстӕ ахуыр кодта Уанаты астӕуккаг скъолайы, каст фӕцис Цхинвалы педагогон училище (1959) ӕмӕ Хуссар Ирыстоны паддзахадон педагогон институты филологон факультет (1964). Йӕ фыццаг ӕмдзӕвгӕ мыхуыры рацыд журнал «Фидиуӕджы» 1955 азы, 17-аздзыдӕй. 1986 азы Тбилисы паддзахадон университеты аспирантурӕйы фӕстӕ бахъахъхъӕдта кандидатон диссертаци, куыста ЦИПУ-йы ӕмӕ ХИПУ-йы, разамынд лӕвӕрдта Ванеты Захары номыл зонад-иртасӕн институты ирон литературӕйы хайадӕн.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {KHADZHI_ARCHIVE.quotes.map((q, idx) => (
              <div key={idx} className="museum-card rounded-2xl p-6 space-y-3 border-l-4 border-[#2B547E]">
                <p className="font-serif italic text-base sm:text-lg text-[#1F1C1A] leading-relaxed">
                  {lang === 'ru' ? q.textRu : q.textOs}
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#2B547E]">
                  — {q.author}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-[#1F1C1A]">
              {lang === 'ru' ? 'Страницы памяти и воспоминания современников' : 'Мысинӕгтӕ ӕмӕ историон цаутӕ'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {KHADZHI_ARCHIVE.memories.map((mem, idx) => (
                <div key={idx} className="museum-card rounded-2xl p-6 space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-bold text-[#1F1C1A]">{mem.title}</h3>
                    <p className="text-sm text-[#4A433D] leading-relaxed">{mem.text}</p>
                  </div>
                  <p className="text-xs text-[#7A7167] pt-3 border-t border-[#F0ECE6]">{mem.source}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {subTab === 'poems' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <h2 className="font-serif text-2xl font-bold text-[#1F1C1A]">{t.poemsTitle}</h2>
              {isAdmin && (
                <button
                  onClick={onOpenAddModal}
                  className="px-3.5 py-1.5 bg-[#2B547E] text-white text-xs font-medium rounded-full"
                >
                  {t.addBtn}
                </button>
              )}
            </div>
            <div className="inline-flex rounded-full bg-white p-1 border border-[#E6DFD5]">
              <button
                onClick={() => setPoemLang('ru')}
                className={`px-3.5 py-1 rounded-full text-xs sm:text-sm font-medium transition ${poemLang === 'ru' ? 'bg-[#2B547E] text-white' : 'text-[#5C544D]'
                  }`}
              >
                На русском
              </button>
              <button
                onClick={() => setPoemLang('os')}
                className={`px-3.5 py-1 rounded-full text-xs sm:text-sm font-medium transition ${poemLang === 'os' ? 'bg-[#2B547E] text-white' : 'text-[#5C544D]'
                  }`}
              >
                Иронау
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {poems.map((poem) => (
              <div key={poem.id} className="museum-card rounded-2xl p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#1F1C1A]">{poem.title}</h3>
                    <span className="text-xs text-[#7A7167]">{poem.type} {poem.year && `• ${poem.year}`}</span>
                  </div>
                  <Icons.Feather className="w-5 h-5 text-[#2B547E]" />
                </div>
                <pre className="font-serif text-base sm:text-lg text-[#2C2825] whitespace-pre-wrap leading-relaxed bg-[#FAF8F5] p-4 rounded-xl border border-[#F0ECE6]">
                  {poemLang === 'ru' ? poem.textRu : poem.textOs}
                </pre>
              </div>
            ))}
          </div>
        </div>
      )}

      {subTab === 'books' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="museum-card rounded-2xl p-6 space-y-4">
            <h3 className="font-serif text-xl font-bold text-[#2B547E]">
              {lang === 'ru' ? 'Поэтические сборники' : 'Поэтикон ӕмбырдгӕндтӕ'}
            </h3>
            <ul className="space-y-3 text-sm">
              {KHADZHI_ARCHIVE.books.poetry.map((b, i) => (
                <li key={i} className="pb-3 border-b border-[#F0ECE6] flex items-start justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-[#8C3B2B]">{b.year}</span>
                    <p className="font-semibold text-[#1F1C1A]">{b.titleOs}</p>
                    <p className="text-[#5C544D]">{b.titleRu}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    {b.pdfUrl && (
                      <button
                        onClick={() => setReadingBook(b)}
                        className="px-3 py-1.5 bg-[#2B547E] text-white text-xs font-medium rounded-full hover:opacity-90 transition"
                      >
                        {lang === 'ru' ? 'Читать 📖' : 'Кӕсын 📖'}
                      </button>
                    )}
                    {(b.contentRu || b.contentOs || b.content) && (
                      <button
                        onClick={() => setSelectedInfoItem(b)}
                        className="px-3 py-1.5 bg-[#FAF8F5] border border-[#E6DFD5] text-[#2B547E] text-xs font-medium rounded-full hover:bg-[#EBF0F5] transition"
                      >
                        {lang === 'ru' ? 'Подробнее' : 'Лӕмбынӕг'}
                      </button>
                    )}
                  </div>
                </li>
              ))}

            </ul>
          </div>

          <div className="museum-card rounded-2xl p-6 space-y-4">
            <h3 className="font-serif text-xl font-bold text-[#2B547E]">
              {lang === 'ru' ? 'Поэмы и известные циклы' : 'Поэмӕтӕ ӕмӕ зындгонд уацмыстӕ'}
            </h3>
            <ul className="space-y-3 text-sm">
              {KHADZHI_ARCHIVE.books.notablePoems.map((p, i) => (
                <li key={i} className="pb-3 border-b border-[#F0ECE6] flex items-start justify-between gap-2">
                  <div>
                    <span className="text-xs font-medium text-[#7A7167]">{p.type}</span>
                    <p className="font-semibold text-[#1F1C1A]">{p.titleOs}</p>
                    <p className="text-[#5C544D]">{p.titleRu}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    {p.pdfUrl && (
                      <button
                        onClick={() => setReadingBook(p)}
                        className="px-3 py-1.5 bg-[#2B547E] text-white text-xs font-medium rounded-full hover:opacity-90 transition"
                      >
                        {lang === 'ru' ? 'Читать 📖' : 'Кӕсын 📖'}
                      </button>
                    )}
                    {(p.contentRu || p.contentOs || p.content) && (
                      <button
                        onClick={() => setSelectedInfoItem(p)}
                        className="px-3 py-1.5 bg-[#FAF8F5] border border-[#E6DFD5] text-[#2B547E] text-xs font-medium rounded-full hover:bg-[#EBF0F5] transition"
                      >
                        {lang === 'ru' ? 'Подробнее' : 'Лӕмбынӕг'}
                      </button>
                    )}
                  </div>
                </li>
              ))}

            </ul>
          </div>

          <div className="museum-card rounded-2xl p-6 space-y-4">
            <h3 className="font-serif text-xl font-bold text-[#2B547E]">
              {lang === 'ru' ? 'Литературоведение и наука' : 'Литературӕиртасӕн куыстытӕ'}
            </h3>
            <ul className="space-y-3 text-sm">
              {KHADZHI_ARCHIVE.books.science.map((s, i) => (
                <li key={i} className="pb-3 border-b border-[#F0ECE6] flex items-start justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-[#2B547E]">{s.year}</span>
                    <p className="font-semibold text-[#1F1C1A]">{s.titleOs}</p>
                    <p className="text-[#5C544D]">{s.titleRu}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    {s.pdfUrl && (
                      <button
                        onClick={() => setReadingBook(s)}
                        className="px-3 py-1.5 bg-[#2B547E] text-white text-xs font-medium rounded-full hover:bg-[#1F3F60] transition flex items-center gap-1.5"
                      >
                        {lang === 'ru' ? 'Читать 📖' : 'Кӕсын 📖'}
                      </button>
                    )}
                    {(s.contentRu || s.contentOs || s.content) && (
                      <button
                        onClick={() => setSelectedInfoItem(s)}
                        className="px-3 py-1.5 bg-[#FAF8F5] border border-[#E6DFD5] text-[#2B547E] text-xs font-medium rounded-full hover:bg-[#EBF0F5] transition"
                      >
                        {lang === 'ru' ? 'Подробнее' : 'Лӕмбынӕг'}
                      </button>
                    )}
                  </div>
                </li>
              ))}

            </ul>
          </div>

        </div>
      )}

      {subTab === 'links' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {KHADZHI_ARCHIVE.externalLinks.map((link, idx) =>
            link.pdfUrl ? (
              <div
                key={idx}
                onClick={() => setReadingBook(link)}
                className="museum-card rounded-2xl p-6 flex flex-col justify-between space-y-4 hover:border-[#2B547E] cursor-pointer"
              >
                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#2B547E]">
                    {link.source}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[#1F1C1A]">
                    {link.title}
                  </h3>
                </div>
                <span className="text-sm font-semibold text-[#8C3B2B]">
                  {lang === 'ru' ? 'Читать книгу 📖' : 'Чиныг кӕсын 📖'}
                </span>
              </div>
            ) : (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="museum-card rounded-2xl p-6 flex flex-col justify-between space-y-4 hover:border-[#2B547E]"
              >
                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#2B547E]">
                    {link.source}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[#1F1C1A]">
                    {link.title}
                  </h3>
                </div>
                <span className="text-sm font-semibold text-[#8C3B2B]">
                  {lang === 'ru' ? 'Открыть источник в новой вкладке →' : 'Ног рудзынджы бакӕнын →'}
                </span>
              </a>
            )
          )}
        </div>
      )}


      {/* Окно просмотра аннотации книги или научного труда */}
      {selectedInfoItem && (
        <div
          onClick={() => setSelectedInfoItem(null)}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-4 shadow-2xl max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#2B547E]">
                  {selectedInfoItem.year || selectedInfoItem.type}
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#1F1C1A] mt-1">
                  {selectedInfoItem.titleOs}
                </h3>
                <p className="text-sm text-[#8C3B2B] font-medium">
                  {selectedInfoItem.titleRu}
                </p>
              </div>
              <button
                onClick={() => setSelectedInfoItem(null)}
                className="p-2 rounded-full bg-[#FAF8F5] text-[#5C544D] hover:bg-[#EFECE6]"
              >
                <Icons.X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm sm:text-base text-[#4A433D] leading-relaxed whitespace-pre-wrap pt-2 border-t border-[#E6DFD5]">
              {lang === 'ru'
                ? (selectedInfoItem.contentRu || selectedInfoItem.contentOs || selectedInfoItem.content)
                : (selectedInfoItem.contentOs || selectedInfoItem.contentRu || selectedInfoItem.content)}
            </p>
          </div>
        </div>
      )}


      <BookReaderModal
        book={readingBook}
        onClose={() => setReadingBook(null)}
        lang={lang}
        Icons={Icons}
      />
    </div>
  );
}
