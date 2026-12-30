import React, { useState, useEffect } from 'react';
import KhadzhiSection from './components/KhadzhiSection';
import DynastySection from './components/DynastySection';
import GallerySection from './components/GallerySection';
import GalinaSection from './components/GalinaSection';
import ArtistGallerySection from './components/ArtistGallerySection';
import { FAMILY_TIMELINE } from './data/familyChronicle';
import GuestbookSection from './components/GuestbookSection';




const Icons = {
  Palette: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /><circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /><circle cx="8.5" cy="7.5" r=".5" fill="currentColor" /><circle cx="6.5" cy="12.5" r=".5" fill="currentColor" /><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
    </svg>
  ),
  BookOpen: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  ),
  Heart: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  ),
  Info: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />
    </svg>
  ),
  Menu: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  ),
  X: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 6 6 18" /><path d="m6 6 12 12" />
    </svg>
  ),
  Maximize2: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="15 3 21 3 21 9" /><polyline points="9 21 3 21 3 15" /><line x1="21" x2="14" y1="3" y2="10" /><line x1="3" x2="10" y1="21" y2="14" />
    </svg>
  ),
  Calendar: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" />
    </svg>
  ),
  Award: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="8" r="6" /><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  ),
  Feather: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" /><line x1="16" x2="2" y1="8" y2="22" /><line x1="17.5" x2="9" y1="15" y2="15" />
    </svg>
  ),
  Camera: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" /><circle cx="12" cy="13" r="3" />
    </svg>
  ),
  Plus: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  ),
  Globe: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  )
};

// --- СЛОВАРЬ ПЕРЕВОДА (РУССКИЙ / ИРОНАУ) ---
const TRANSLATIONS = {
  ru: {
    brandTitle: 'Келехсаева & Алборты',
    brandSub: 'Искусство и слово Южной Осетии',
    navHome: 'Главная',
    navGalina: 'Галина Келехсаева',
    navKhadzhi: 'Хаджи-Умар Алборты',
    navDynasty: 'Династия',
    navTogether: 'Вместе',
    navAbout: 'О нас',
    addBtn: '+ Добавить',
    heroBadge: 'Семейное наследие и культура',
    heroTitle: 'Краски родной земли и поэзия сердца',
    heroDesc: 'Архив жизни и творчества выдающихся деятелей культуры Южной Осетии — живописца Галины Келехсаевой и профессора, поэта Хаджи-Умара Алборты.',
    galinaTag: 'Живопись',
    galinaName: 'Галина (Ганина) Келехсаева',
    galinaRole: 'Заслуженный художник РЮО, Заслуженный педагог РЮО, ветеран труда',
    galinaCardDesc: 'Выпускница Тбилисской академии художеств им. А. Кутателадзе (с отличием), член Союза художников Южной Осетии, преподаватель Цхинвальского художественного училища и Детской художественной школы.',
    galinaOpen: 'Открыть галерею и биографию',
    galinaUnion: 'Член Союза художников Южной Осетии',
    galinaBio: 'Келехсаева Галина Кимовна родилась 17 ноября 1937 года в селе Мугут Джавского района (Хвце), Южная Осетия. Окончила восьмилетнюю школу в селе Хвце, затем Цхинвальское художественное училище (1953–1957) и с отличием Тбилисскую академию художеств имени Аполлона Кутателадзе (1963) — первое высшее художественное учебное заведение на Кавказе. Вернувшись в Цхинвал, преподавала в Цхинвальском художественном училище, а позднее — в Детской художественной школе. Удостоена почётных званий «Заслуженный художник» и «Заслуженный педагог».',
    galleryTitle: 'Галерея работ',
    filterAll: 'Все',
    filterLandscape: 'Пейзаж',
    filterStill: 'Натюрморт',
    filterPortrait: 'Портрет',
    khadzhiTag: 'Поэзия и наука',
    khadzhiName: 'Хаджи-Умар Алборты',
    khadzhiDates: '15 июля 1939 — 30 марта 2011',
    khadzhiRole: 'Профессор, поэт, литературный критик',
    khadzhiDegree: 'Профессор, кандидат филологических наук',
    khadzhiCardDesc: 'Профессор, поэт, литературный критик осетинского языка и литературы, редактор журнала «Фидиуæг», автор текста Воинской присяги Вооружённых сил Южной Осетии.',
    khadzhiOpen: 'Читать стихи и биографию',
    khadzhiBio1: 'Родился 15 июля 1939 года в крестьянской семье в селе Сарабук Юго-Осетинской автономной области. Окончил Цхинвальское педагогическое училище и филологический факультет Юго-Осетинского педагогического института (1964). Своё первое стихотворение опубликовал в журнале «Фидиуæг» ещё в 1955 году, а в 1964 году вышел его первый поэтический сборник «Фæдосин» («Глашатай»).',
    khadzhiBio2: 'Окончил аспирантуру в Тбилисском университете, защитив диссертацию «Осетинская литературная критика в 30-х годах». Работал в газете «Советон Ирыстон» («Хурзæрин»), был редактором литературного журнала «Фидиуæг», заведующим отделением осетинской литературы Юго-Осетинского НИИ им. З. Ванеева, профессором Юго-Осетинского и Северо-Осетинского университетов.',
    khadzhiBio3: 'Вклад в поэзию и историю: Хаджи-Умар Алборты утвердил верлибр в осетинской поэзии. Его визитной карточкой стали короткие философские и лирические зарисовки — «Глазами сердца». В конце 80-х годов активно участвовал в общественной жизни, поддерживал «Адамон Ныхас» и стал автором текста Воинской присяги Вооружённых сил Южной Осетии.',
    worksTitle: 'Основные труды',
    poemsTitle: 'Избранные стихи и поэмы',
    togetherBannerTitle: 'Вместе: семейный фотоархив',
    togetherBannerDesc: 'Совместные фотографии, воспоминания и снимки в кругу семьи.',
    togetherBannerBtn: 'Смотреть архив',
    togetherTitle: 'Вместе. Семейный альбом',
    togetherDesc: 'Теплые мгновения, совместные фотографии Галины и Хаджи-Умара, встречи с детьми, внуками и друзьями.',
    aboutBadge: 'Память и благодарность',
    aboutTitle: 'О проекте',
    aboutText1: 'Этот сайт создан как живой цифровой дом для сохранения и популяризации творческого наследия нашей семьи — Заслуженного художника РЮО, Заслуженного педагога РЮО, ветерана труда Южной Осетии, заслуженного педагога Галины Кимовны Келехсаевой и профессора, поэта, литературного критика Хаджи-Умара Нестеровича Алборты.',
    aboutText2: 'Здесь собраны полотна, в которых запечатлена красота родных гор, и строки, в которых бьётся сердце осетинского народа. Мы хотим, чтобы каждый желающий из любой точки мира мог прикоснуться к их искусству и узнать об их жизненном пути.',
    creatorLabel: 'Автор и создатель сайта',
    creatorName: 'Чибиров Людвиг Алексеевич',
    creatorSub: 'С любовью и бесконечной гордостью за бабушку, дедушку и всю нашу династию',
    footerCopy: 'Наследие Галины Келехсаевой и Хаджи-Умара Алборты',
    footerAuthor: 'Создание сайта: Чибиров Людвиг Алексеевич',
    modalAddTitle: 'Добавить материал в архив',
    modalTypeLabel: 'Куда добавить?',
    modalTypeArt: 'Картина (Галина Келехсаева / Династия)',
    modalTypePoem: 'Стихотворение Хаджи-Умара Алборты',
    modalTypePhoto: 'Семейное фото (Вместе)',
    modalSaveBtn: 'Сохранить на сайте'
  },
  os: {
    brandTitle: 'Челæхсатæ & Ӕлборты',
    brandSub: 'Хуссар Ирыстоны аивад ӕмӕ дзырд',
    navHome: 'Сӕйраг',
    navGalina: 'Челæхсатæ Ганинӕ',
    navKhadzhi: 'Ӕлборты Хадзы-Умар',
    navDynasty: 'Династи',
    navTogether: 'Иумӕ',
    navAbout: 'Мах тыххӕй',
    addBtn: '+ Бафтауын',
    heroBadge: 'Бинонты бынтӕ ӕмӕ культурӕ',
    heroTitle: 'Райгуырӕн зӕххы ахорӕнтӕ ӕмӕ зӕрдӕйы поэзи',
    heroDesc: 'Хуссар Ирыстоны культурӕйы зындгонд архайджытӕ — нывгӕнӕг Челæхсатæ Ганинӕ ӕмӕ профессор, поэт Ӕлборты Хадзы-Умары цард ӕмӕ сфӕлдыстады архив.',
    galinaTag: 'Нывкӕнынад',
    galinaName: 'Челӕхсатӕ Ганинӕ',
    galinaRole: 'РХИ-йы Сгуыхт нывгӕнӕг, РХИ-йы Сгуыхт ахуыргӕнӕг, фӕллойы ветеран',
    galinaCardDesc: 'Тбилисы аивӕдты академи сырх дипломимӕ каст чи фӕцис, Хуссар Ирыстоны нывгӕнджыты цӕдисы уӕнг, Цхинвалы аивадон училищейы ӕмӕ сывӕллӕтты аивадон скъолайы ахуыргӕнӕг.',
    galinaOpen: 'Нывты галерей ӕмӕ биографи бакӕнын',
    galinaUnion: 'Хуссар Ирыстоны нывгӕнджыты цӕдисы уӕнг',
    galinaBio: 'Челæхсатæ Кимайы чызг Ганинӕ райгуырдис 1937 азы 17 ноябры Дзауы районы Мугуты хъӕуы (Хъеуцъе). Каст фӕцис Хъеуцъейы астӕуккаг скъола, Цхинвалы аивадон училище (1953–1957) ӕмӕ сырх дипломимӕ — Аполлон Кутателадзейы номыл Тбилисы аивӕдты академи (1963). Цхинвалмӕ куы сыздӕхт, уӕд ахуыр кодта Цхинвалы аивадон училищейы, фӕстӕдӕр та — Сывӕллӕтты аивадон скъолайы. Хорзӕхджынгонд у «Сгуыхт нывгӕнӕджы» ӕмӕ «Сгуыхт педагоджы» нӕмттӕй.',
    galleryTitle: 'Куыстыты галерей',
    filterAll: 'Иууылдӕр',
    filterLandscape: 'Пейзаж',
    filterStill: 'Натюрморт',
    filterPortrait: 'Портрет',
    khadzhiTag: 'Поэзи ӕмӕ зонад',
    khadzhiName: 'Ӕлборты Хадзы-Умар',
    khadzhiDates: '1939 азы 15 июль — 2011 азы 30 мартъи',
    khadzhiRole: 'Профессор, поэт, литературӕиртасӕг',
    khadzhiDegree: 'Профессор, филологон зонӕдты кандидат',
    khadzhiCardDesc: 'Профессор, поэт, ирон ӕвзаг ӕмӕ литературӕйы критик, журнал «Фидиуӕг»-ы редактор, Хуссар Ирыстоны Ӕфсӕддон арды тексты автор.',
    khadzhiOpen: 'Ӕмдзӕвгӕтӕ ӕмӕ биографи кӕсын',
    khadzhiBio1: 'Райгуырдис 1939 азы 15 июлы зӕхкусӕг бинонты ӕхсӕн Хуссар Ирыстоны Сарабучы хъӕуы. Каст фӕцис Цхинвалы педагогон училище ӕмӕ Хуссар Ирыстоны паддзахадон педагогон институты филологон факультет (1964). Йӕ фыццаг ӕмдзӕвгӕ мыхуыры рацыдис журнал «Фидиуӕг»-ы 1955 азы, 1964 азы та рацыдис йӕ фыццаг чиныг «Фӕдосин».',
    khadzhiBio2: 'Каст фӕцис Тбилисы университеты аспирантурӕ, бахъахъхъӕдта диссертаци «Ирон литературон критикӕ 30-ӕм азты». Куыста газет «Советон Ирыстон»-ы («Хурзӕрин»), уыдис журнал «Фидиуӕг»-ы редактор, Ванеты Захары номыл Хуссар Ирыстоны зонад-иртасӕн институты ирон литературӕйы хайады сӕргълӕууӕг, профессор.',
    khadzhiBio3: 'Ирон поэзийы сфидар кодта верлибр. Йӕ сфӕлдыстады сӕрмагонд бынат ахсы цикл «Зӕрдӕйы цӕстытӕй». 80-ӕм азты кӕрон активонӕй архайдта ӕхсӕнадон царды, ныффыста Республикӕ Хуссар Ирыстоны Ӕфсӕддон арды текст.',
    worksTitle: 'Сӕйраг куыстытӕ',
    poemsTitle: 'Ӕвзӕрст ӕмдзӕвгӕтӕ ӕмӕ поэмӕтӕ',
    togetherBannerTitle: 'Иумӕ: бинонты къамты архив',
    togetherBannerDesc: 'Иумӕйаг къамтӕ, мысинӕгтӕ ӕмӕ бинонты цардӕй нывтӕ.',
    togetherBannerBtn: 'Архивмӕ кӕсын',
    togetherTitle: 'Иумӕ. Бинонты альбом ӕмӕ хроникӕ',
    togetherDesc: 'Зӕрдӕмӕхъарм уысмтӕ, Ганинӕ ӕмӕ Хаджи-Умары иумӕйаг къамтӕ, сӕ цот ӕмӕ хӕлӕрттимӕ фембӕлдтытӕ.',
    aboutBadge: 'Мысынад ӕмӕ арфӕ',
    aboutTitle: 'Проекты тыххӕй',
    aboutText1: 'Ацы сайт арӕзт ӕрцыдис нӕ бинонты сфӕлдыстадон бынтӕ бахъахъхъӕныны тыххӕй — Хуссар Ирыстоны Адӕмон нывгӕнӕг, сгуыхт педагог Челæхсатæ Ганинӕ ӕмӕ профессор, поэт Ӕлборты Несторы фырт Хадзы-Умары номыл.',
    aboutText2: 'Ам ӕмбырд сты райгуырӕн хӕхты рӕсугъддзинад чи ӕвдисы, уыцы нывтӕ ӕмӕ ирон адӕмы зӕрдӕйы уаг чи хӕссы, уыцы поэтикон рӕнхъытӕ.',
    creatorLabel: 'Сайты автор ӕмӕ аразӕг',
    creatorName: 'Цыбырты Алексеевы фырт Людвиг',
    creatorSub: 'Уарзондзинад ӕмӕ сӕрыстырдзинадимӕ нӕ нана, нӕ дада ӕмӕ нӕ династийӕ',
    footerCopy: 'Челæхсатæ Ганинӕ ӕмӕ Ӕлборты Хадзы-Умары бынтӕ',
    footerAuthor: 'Сайты аразӕг: Цыбырты Людвиг',
    modalAddTitle: 'Архивмӕ ӕрмӕг бафтауын',
    modalTypeLabel: 'Кӕдӕм бафтауӕм?',
    modalTypeArt: 'Ныв (Челæхсатæ Ганинӕ / Династи)',
    modalTypePoem: 'Ӕлборты Хадзы-Умары ӕмдзӕвгӕ',
    modalTypePhoto: 'Бинонты къам (Иумӕ)',
    modalSaveBtn: 'Сайтыл бавӕрын'
  }
};

const INITIAL_PAINTINGS = [
  {
    id: 1,
    title: 'Горы Южной Осетии',
    year: '2015',
    technique: 'Холст, масло',
    category: 'Пейзаж',
    image: 'https://unsplash.com',
    description: 'Экспонировалась в Выставочном зале Союза художников в Цхинвале.'
  },
  {
    id: 2,
    title: 'Осенний Цхинвал',
    year: '2018',
    technique: 'Холст, масло',
    category: 'Пейзаж',
    image: 'https://unsplash.com',
    description: 'Теплые краски родного края.'
  },
  {
    id: 3,
    title: 'Горные цветы',
    year: '2020',
    technique: 'Холст, масло',
    category: 'Натюрморт',
    image: 'https://unsplash.com',
    description: 'Полевой букет, написанный с натуры.'
  }
];

const INITIAL_POEMS = [
  {
    id: 1,
    title: 'Из цикла «Глазами сердца»',
    year: '1980-е',
    type: 'Верлибр',
    textRu: `Камень у дороги помнит шаги предков,\nВетер с вершин приносит голос времени.\nПока бьется сердце в груди —\nНе оборвется нить родного слова.`,
    textOs: `Фæндаггæрон дур хъуыды кæны фыдæлты къахдзæфтæ,\nХæхты дымгæ хæссы рæстæджы хъæлæс.\nЦалынмæ зæрдæ куса риуы —\nНæ аскъуыйдзæн мадæлон ныхасы цагъд.`
  },
  {
    id: 2,
    title: 'Фæдосин (Глашатай)',
    year: '1964',
    type: 'Лирика',
    textRu: `Я выхожу навстречу утру,\nНесу в ладонях искру света,\nЧтобы зажечь огонь в очаге\nМоего древнего и гордого народа.`,
    textOs: `Æз рацæуын райсомы размæ,\nМæ армытъæпæны хæссын рухсы стъæлф,\nЦæмæй арт ссудзон мæ рагон\nÆмæ сæрыстыр адæмы къонайы.`
  }
];

const INITIAL_PHOTOS = [
  {
    id: 1,
    title: 'Вместе по жизни',
    year: 'Архив семьи',
    caption: 'Галина Келехсаева и Хаджи-Умар Алборты. Союз двух талантов.',
    image: 'https://unsplash.com'
  },
  {
    id: 2,
    title: 'В кругу близких',
    year: 'Семейный альбом',
    caption: 'Теплые встречи с детьми и внуками.',
    image: 'https://unsplash.com'
  }
];

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('heritage_lang') || 'ru');
  const t = TRANSLATIONS[lang];

  const [activeTab, setActiveTab] = useState(() => {
    const hash = window.location.hash.replace('#', '');
    const validTabs = ['home', 'galina', 'khadzhi', 'dynasty', 'together', 'about'];
    if (validTabs.includes(hash)) return hash;
    const saved = localStorage.getItem('heritage_active_tab');
    return validTabs.includes(saved) ? saved : 'home';
  });

  useEffect(() => {
    localStorage.setItem('heritage_active_tab', activeTab);
    if (activeTab !== 'home') {
      window.history.replaceState(null, '', `#${activeTab}`);
    } else {
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, [activeTab]);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(() => {
    if (window.location.hash === '#admin') {
      localStorage.setItem('heritage_is_admin', 'true');
      return true;
    }
    return localStorage.getItem('heritage_is_admin') === 'true';
  });

  const [selectedPainting, setSelectedPainting] = useState(null);
  const [touchStartX, setTouchStartX] = useState(null);
  const [poemLang, setPoemLang] = useState(() => localStorage.getItem('heritage_lang') || 'ru');
  const [artFilter, setArtFilter] = useState('Все');
  const [artistFilter, setArtistFilter] = useState('Все');
  const [selectedDynastyArtist, setSelectedDynastyArtist] = useState(null);
  const [formAuthor, setFormAuthor] = useState('Галина Келехсаева');



  // Данные с сохранением в браузере
  const [paintings, setPaintings] = useState(() => {
    const saved = localStorage.getItem('family_paintings');
    return saved ? JSON.parse(saved) : INITIAL_PAINTINGS;
  });
  const [poems, setPoems] = useState(() => {
    const saved = localStorage.getItem('family_poems');
    return saved ? JSON.parse(saved) : INITIAL_POEMS;
  });
  const [photos, setPhotos] = useState(() => {
    const saved = localStorage.getItem('family_photos');
    return saved ? JSON.parse(saved) : INITIAL_PHOTOS;
  });
  // Свайпы и перелистывание фотоархива и картин
  // Автоматически находим все фото в public/images/family/ и сортируем по номеру
  const familyModules = import.meta.glob('/public/images/family/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}');
  const familyImagePaths = Object.keys(familyModules)
    .map((path) => path.replace('/public', ''))
    .sort((a, b) => {
      const numA = parseInt(a.match(/\d+/)?.[0] || '0', 10);
      const numB = parseInt(b.match(/\d+/)?.[0] || '0', 10);
      return numA - numB;
    });

  const familyArchiveList = familyImagePaths.map((imgPath, i) => {
    const num = i + 1;
    return {
      title: lang === 'ru' ? `Семейный архив • Снимок №${num}` : `Бинонты архив • Къам №${num}`,
      year: 'Архив',
      technique: lang === 'ru' ? 'Семейный альбом Келехсаевых — Алборты' : 'Челæхсатæ — Ӕлборты бинонтӕ',
      image: imgPath,
      description: ''
    };
  });


  const isFamilyPhoto = selectedPainting?.image?.includes('/images/family/');
  const activeLightboxList = isFamilyPhoto ? familyArchiveList : paintings;
  const currentLightboxIndex = selectedPainting
    ? activeLightboxList.findIndex((item) => item.image === selectedPainting.image)
    : -1;

  const showPrevItem = (e) => {
    if (e) e.stopPropagation();
    if (currentLightboxIndex === -1) return;
    const prevIndex = (currentLightboxIndex - 1 + activeLightboxList.length) % activeLightboxList.length;
    setSelectedPainting(activeLightboxList[prevIndex]);
  };

  const showNextItem = (e) => {
    if (e) e.stopPropagation();
    if (currentLightboxIndex === -1) return;
    const nextIndex = (currentLightboxIndex + 1) % activeLightboxList.length;
    setSelectedPainting(activeLightboxList[nextIndex]);
  };

  useEffect(() => {
    if (!selectedPainting) return;
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') showPrevItem();
      else if (e.key === 'ArrowRight') showNextItem();
      else if (e.key === 'Escape') setSelectedPainting(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPainting, currentLightboxIndex]);



  useEffect(() => { localStorage.setItem('family_paintings', JSON.stringify(paintings)); }, [paintings]);
  useEffect(() => { localStorage.setItem('family_poems', JSON.stringify(poems)); }, [poems]);
  useEffect(() => { localStorage.setItem('family_photos', JSON.stringify(photos)); }, [photos]);

  // Состояние окна "+ Добавить"
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [addType, setAddType] = useState('art'); // 'art' | 'poem' | 'photo'
  const [formTitle, setFormTitle] = useState('');
  const [formYear, setFormYear] = useState('');
  const [formExtra, setFormExtra] = useState('Холст, масло');
  const [formCategory, setFormCategory] = useState('Пейзаж');
  const [formTextRu, setFormTextRu] = useState('');
  const [formTextOs, setFormTextOs] = useState('');
  const [formImage, setFormImage] = useState('');

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (addType === 'art') {
      const newArt = {
        id: Date.now(),
        title: formTitle || 'Без названия',
        year: formYear || 'Архив',
        technique: formExtra || 'Холст, масло',
        category: formCategory,
        image: formImage || 'https://unsplash.com',
        description: formTextRu,
        author: formAuthor,
      };
      setPaintings([newArt, ...paintings]);
      setActiveTab('galina');
    } else if (addType === 'poem') {
      const newPoem = {
        id: Date.now(),
        title: formTitle || 'Без названия',
        year: formYear || '',
        type: formExtra || 'Стихотворение',
        textRu: formTextRu || formTextOs,
        textOs: formTextOs || formTextRu
      };
      setPoems([newPoem, ...poems]);
      setActiveTab('khadzhi');
    } else if (addType === 'photo') {
      const newPhoto = {
        id: Date.now(),
        title: formTitle || 'Семейный кадр',
        year: formYear || 'Архив',
        caption: formTextRu,
        image: formImage || 'https://unsplash.com'
      };
      setPhotos([newPhoto, ...photos]);
      setActiveTab('together');
    }

    // Очистка формы
    setFormTitle('');
    setFormYear('');
    setFormTextRu('');
    setFormTextOs('');
    setFormImage('');
    setAddModalOpen(false);
  };

  const navItems = [
    { id: 'home', label: t.navHome, icon: Icons.Heart },
    { id: 'galina', label: t.navGalina, icon: Icons.Palette },
    { id: 'khadzhi', label: t.navKhadzhi, icon: Icons.BookOpen },
    { id: 'dynasty', label: t.navDynasty || 'Династия', icon: Icons.Award },
    { id: 'together', label: t.navTogether, icon: Icons.Camera },
    { id: 'about', label: t.navAbout, icon: Icons.Info },
  ];


  const handleNavClick = (tabId) => {
    setActiveTab(tabId);
    window.location.hash = tabId;
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };


  const filteredPaintings = artFilter === 'Все'
    ? paintings
    : paintings.filter(p => p.category === artFilter);

  return (
    <div className="min-h-screen text-[#2C2825] font-sans flex flex-col">
      {/* ШАПКА САЙТА */}
      <header
        className="sticky top-0 z-40 border-b transition"
        style={{
          backgroundColor: 'rgba(247, 243, 236, 0.88)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(196, 148, 76, 0.35)',
          boxShadow: '0 4px 20px rgba(44, 40, 37, 0.06)'
        }}
      >
        {/* Тонкая золотисто-терракотовая нить по самому верху */}
        <div
          style={{
            height: '3px',
            background: 'linear-gradient(90deg, transparent 0%, #C4944C 25%, #8C3B2B 50%, #C4944C 75%, transparent 100%)',
            opacity: 0.85,
            position: 'relative',
            zIndex: 2
          }}
        />

        {/* Тонкий музейный орнамент по краям шапки (в стиле багетной рамы и книжной виньетки) */}
        <div
          aria-hidden="true"
          className="hidden lg:block"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            overflow: 'hidden',
            opacity: 0.28,
            zIndex: 0
          }}
        >
          <svg
            viewBox="0 0 1440 80"
            preserveAspectRatio="xMidYMid slice"
            style={{ width: '100%', height: '100%', display: 'block' }}
          >
            {/* Левый орнаментальный узор */}
            <g stroke="#B8863B" fill="none" strokeWidth="1">
              <line x1="24" y1="40" x2="145" y2="40" strokeDasharray="2 3" />
              <polygon points="155,40 163,32 171,40 163,48" fill="rgba(196,148,76,0.18)" />
              <polygon points="177,40 182,35 187,40 182,45" />
              <circle cx="163" cy="40" r="1.5" fill="#8C3B2B" stroke="none" />
              <path d="M24,20 L44,20 M24,60 L44,60" strokeOpacity="0.6" />
            </g>

            {/* Правый орнаментальный узор */}
            <g stroke="#B8863B" fill="none" strokeWidth="1">
              <line x1="1295" y1="40" x2="1416" y2="40" strokeDasharray="2 3" />
              <polygon points="1269,40 1277,32 1285,40 1277,48" fill="rgba(196,148,76,0.18)" />
              <polygon points="1253,40 1258,35 1263,40 1258,45" />
              <circle cx="1277" cy="40" r="1.5" fill="#8C3B2B" stroke="none" />
              <path d="M1396,20 L1416,20 M1396,60 L1416,60" strokeOpacity="0.6" />
            </g>
          </svg>
        </div>

        <div
          className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4"
          style={{ position: 'relative', zIndex: 1 }}
        >
          {/* Логотип и вензель */}
          <button
            onClick={() => handleNavClick('home')}
            className="whitespace-nowrap text-left group shrink-0 flex items-center gap-3"
          >
            <div
              className="hidden md:flex items-center justify-center shrink-0"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                border: '1px solid rgba(196, 148, 76, 0.75)',
                background: 'radial-gradient(circle, #FFFDF9 0%, #EFE6D5 100%)',
                color: '#8C3B2B',
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: '15px',
                fontWeight: 700,
                boxShadow: '0 2px 8px rgba(140, 59, 43, 0.12)'
              }}
            >
              К·А
            </div>
            <div>
              <span className="block font-serif text-lg sm:text-xl font-bold tracking-wide text-[#1F1C1A]">
                {t.brandTitle}
              </span>
              <span className="block text-xs text-[#7A7167]">
                {t.brandSub}
              </span>
            </div>
          </button>

          {/* Десктопное меню в единой музейной капсуле */}
          <nav
            className="hidden md:flex items-center gap-1.5 p-1 rounded-full"
            style={{
              backgroundColor: 'rgba(239, 230, 213, 0.78)',
              border: '1px solid rgba(196, 148, 76, 0.3)'
            }}
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`whitespace-nowrap px-3.5 py-2 rounded-full text-sm flex items-center gap-1.5 transition ${isActive
                    ? 'bg-[#8C3B2B] text-white font-medium shadow-sm'
                    : 'text-[#4A433D]'
                    }`}
                  style={
                    isActive
                      ? { boxShadow: '0 3px 10px rgba(140, 59, 43, 0.28)' }
                      : undefined
                  }
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Кнопки справа: Язык + Добавить (только для админа) + Бургер */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                const nextLang = lang === 'ru' ? 'os' : 'ru';
                localStorage.setItem('heritage_lang', nextLang);
                setLang(nextLang);
                setPoemLang(nextLang);
              }}
              className="whitespace-nowrap flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-[#1F1C1A] transition"
              style={{
                backgroundColor: '#FFFDF9',
                border: '1px solid rgba(196, 148, 76, 0.5)',
                boxShadow: '0 2px 6px rgba(44, 40, 37, 0.05)'
              }}
              title="Сменить язык / Ӕвзаг аивын"
            >
              <Icons.Globe className="w-4 h-4 text-[#8C3B2B]" />
              <span>{lang === 'ru' ? 'Иронау' : 'Русский'}</span>
            </button>

            {isAdmin && (
              <button
                onClick={() => setAddModalOpen(true)}
                className="whitespace-nowrap flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#2C2825] text-white text-xs sm:text-sm font-medium transition"
              >
                <Icons.Plus className="w-4 h-4" />
                <span>{t.addBtn.replace('+ ', '')}</span>
              </button>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-[#2C2825]"
              aria-label="Меню"
            >
              {mobileMenuOpen ? <Icons.X className="w-6 h-6" /> : <Icons.Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>


        {/* Выпадающее меню для телефона */}
        {mobileMenuOpen && (
          <div
            className="md:hidden bg-[#FAF8F5] border-b border-[#E6DFD5] px-4 pt-2 pb-4 space-y-1 shadow-lg"
            style={{ position: 'relative', zIndex: 2 }}
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition ${isActive
                    ? 'bg-[#8C3B2B] text-white'
                    : 'text-[#4A433D]'
                    }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </header>



      {/* ОСНОВНОЙ КОНТЕНТ */}
      <main className="flex-grow max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">

        {/* 1. ГЛАВНАЯ СТРАНИЦА */}
        {activeTab === 'home' && (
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
                              e.currentTarget.src = '/images/portraits/together.png';
                            }
                          }}
                          alt={lang === 'ru' ? 'Галина Келехсаева и Хаджи-Умар Алборты' : 'Челæхсатæ Ганинӕ ӕмӕ Ӕлборты Хадзы-Умар'}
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
                    : '«Цалынмæ зæрдæ куса риуы — нæ аскъуыйдзæн мадæлон ныхасы æмæ райгуырæн зæххы ахорæнты цагъд»'}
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
        )}
        {/* 2. ПЕРСОНАЛЬНАЯ СТРАНИЦА Галины Келехсаевой */}
        {activeTab === 'galina' && (
          <GalinaSection
            t={t}
            lang={lang}
            paintings={paintings}
            artFilter={artFilter}
            setArtFilter={setArtFilter}
            onSelectPainting={setSelectedPainting}
            onOpenAddArt={() => {
              setFormAuthor('Галина Келехсаева');
              setAddType('art');
              setAddModalOpen(true);
            }}
            Icons={Icons}
          />
        )}

        {/* 2.5 ПЕРСОНАЛЬНАЯ ГАЛЕРЕЯ ЧЛЕНА ДИНАСТИИ (АХСАР ИЛИ АЦЫРУХС) */}
        {activeTab === 'artist-gallery' && (
          <ArtistGallerySection
            artist={selectedDynastyArtist}
            lang={lang}
            t={t}
            paintings={paintings}
            onBackToDynasty={() => handleNavClick('dynasty')}
            onSelectPainting={setSelectedPainting}
            onOpenAddForArtist={() => {
              setFormAuthor(selectedDynastyArtist?.artistFilterName || 'Алборты Ахсар (Æхсæртæг)');
              setAddType('art');
              setAddModalOpen(true);
            }}
            Icons={Icons}
          />
        )}

        {/* 3. РАЗДЕЛ ДЕДУШКИ */}
        {activeTab === 'khadzhi' && (
          <KhadzhiSection
            t={t}
            lang={lang}
            poems={poems}
            poemLang={poemLang}
            setPoemLang={setPoemLang}
            onOpenAddModal={() => { setAddType('poem'); setAddModalOpen(true); }}
            Icons={Icons}
          />
        )}

        {/* 3.5 ВКЛАДКА «ДИНАСТИЯ» */}
        {activeTab === 'dynasty' && (
          <DynastySection
            lang={lang}
            Icons={Icons}
            onOpenArtistGallery={(artistObj) => {
              setSelectedDynastyArtist(artistObj);
              handleNavClick('artist-gallery');
            }}
          />
        )}

        {/* 4. ВКЛАДКА «ВМЕСТЕ» */}
        {activeTab === 'together' && (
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
                  onClick={() => { setAddType('photo'); setAddModalOpen(true); }}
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
                {familyArchiveList.map((item, i) => (
                  <div
                    key={item.image}
                    onClick={() => setSelectedPainting(item)}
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
        )}



        {/* 5. ВКЛАДКА «О НАС» */}
        {activeTab === 'about' && (
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="museum-card rounded-2xl p-6 sm:p-10 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#E6DFD5] text-xs font-medium text-[#8C3B2B]">
                <Icons.Heart className="w-3.5 h-3.5" /> {t.aboutBadge}
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1C1A]">
                {t.aboutTitle}
              </h1>

              <div className="space-y-4 text-[#4A433D] text-base leading-relaxed">
                <p>{t.aboutText1}</p>
                <p>{t.aboutText2}</p>
              </div>

              <div className="pt-6 border-t border-[#E6DFD5]">
                <p className="text-xs uppercase tracking-wider text-[#7A7167]">{t.creatorLabel}</p>
                <p className="font-serif text-xl font-bold text-[#1F1C1A] mt-0.5">
                  {t.creatorName}
                </p>
                <p className="text-sm text-[#5C544D] mt-1">{t.creatorSub}</p>
              </div>
            </div>

            <GuestbookSection lang={lang} Icons={Icons} />
          </div>
        )}


      </main>

      {/* ПОДВАЛ САЙТА */}
      <footer className="bg-[#EFECE6] border-t border-[#E0D8CC] py-8 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#5C544D]">
          <p className="font-serif font-medium text-[#1F1C1A]">
            © {new Date().getFullYear()} {t.footerCopy}
          </p>
          <p className="font-semibold text-[#1F1C1A]">
            {t.footerAuthor}
          </p>
        </div>
      </footer>
      {/* МОДАЛЬНОЕ ОКНО: ПРОСМОТР КАРТИНЫ */}
      {selectedPainting && (
        <div
          onClick={() => setSelectedPainting(null)}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          style={{ position: 'fixed', inset: 0, zIndex: 50 }}
        >
          {/* Общий контейнер: стрелка слева + белая карточка + стрелка справа */}
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '24px',
              maxWidth: '1040px',
              width: '100%'
            }}
          >
            {/* Кнопка "Назад" рядом с окном слева (только на ПК) */}
            {currentLightboxIndex !== -1 && (
              <button
                type="button"
                onClick={showPrevItem}
                aria-label="Предыдущее фото"
                className="hidden md:flex items-center justify-center shrink-0 transition-all duration-200 hover:scale-110 hover:bg-[#8C3B2B] hover:border-[#C5A059]"
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.14)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  color: '#FFFFFF',
                  cursor: 'pointer',
                  padding: 0
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '2px' }}>
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
            )}

            {/* Белое окно с фото */}
            <div
              onTouchStart={(e) => setTouchStartX(e.changedTouches[0].clientX)}
              onTouchEnd={(e) => {
                if (touchStartX === null) return;
                const diffX = touchStartX - e.changedTouches[0].clientX;
                if (diffX > 45) showNextItem();
                else if (diffX < -45) showPrevItem();
                setTouchStartX(null);
              }}
              className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl select-none"
              style={{ touchAction: 'pan-y', position: 'relative' }}
            >
              <div className="relative bg-[#1A1817] flex items-center justify-center max-h-[70vh]">
                <img
                  src={selectedPainting.image}
                  alt={selectedPainting.title}
                  draggable="false"
                  className="max-h-[70vh] w-auto object-contain"
                />

                {/* Кнопка закрытия */}
                <button
                  type="button"
                  onClick={() => setSelectedPainting(null)}
                  className="absolute top-4 right-4 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full transition"
                >
                  <Icons.X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 sm:p-6 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#1F1C1A]">{selectedPainting.title}</h3>
                  <p className="text-sm text-[#8C3B2B] mt-0.5">{selectedPainting.technique} • {selectedPainting.year}</p>
                  {selectedPainting.description && (
                    <p className="text-sm text-[#5C544D] mt-2">{selectedPainting.description}</p>
                  )}
                </div>
                {currentLightboxIndex !== -1 && (
                  <span className="text-xs text-[#7A7167] whitespace-nowrap pt-1">
                    {currentLightboxIndex + 1} / {activeLightboxList.length}
                  </span>
                )}
              </div>
            </div>

            {/* Кнопка "Вперёд" рядом с окном справа (только на ПК) */}
            {currentLightboxIndex !== -1 && (
              <button
                type="button"
                onClick={showNextItem}
                aria-label="Следующее фото"
                className="hidden md:flex items-center justify-center shrink-0 transition-all duration-200 hover:scale-110 hover:bg-[#8C3B2B] hover:border-[#C5A059]"
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.14)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  color: '#FFFFFF',
                  cursor: 'pointer',
                  padding: 0
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '2px' }}>
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            )}
          </div>
        </div>
      )}







      {/* МОДАЛЬНОЕ ОКНО: ДОБАВИТЬ КАРТИНУ / СТИХ / ФОТО */}
      {addModalOpen && (
        <div
          onClick={() => setAddModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center border-b border-[#E6DFD5] pb-3">
              <h3 className="font-serif text-xl font-bold text-[#1F1C1A]">{t.modalAddTitle}</h3>
              <button onClick={() => setAddModalOpen(false)} className="p-1 text-[#7A7167]">
                <Icons.X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-[#7A7167] mb-1">
                  {t.modalTypeLabel}
                </label>
                <select value={addType} onChange={(e) => setAddType(e.target.value)}>
                  <option value="art">{t.modalTypeArt}</option>
                  <option value="poem">{t.modalTypePoem}</option>
                  <option value="photo">{t.modalTypePhoto}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-[#7A7167] mb-1">
                  Название
                </label>
                <input
                  type="text"
                  required
                  placeholder={addType === 'poem' ? 'Например: Глазами сердца' : 'Например: Утро в горах'}
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase text-[#7A7167] mb-1">
                    Год или период
                  </label>
                  <input
                    type="text"
                    placeholder="Например: 2019"
                    value={formYear}
                    onChange={(e) => setFormYear(e.target.value)}
                  />
                </div>

                {addType === 'art' && (
                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#7A7167] mb-1">
                      Жанр
                    </label>
                    <select value={formCategory} onChange={(e) => setFormCategory(e.target.value)}>
                      <option value="Пейзаж">Пейзаж</option>
                      <option value="Натюрморт">Натюрморт</option>
                      <option value="Портрет">Портрет</option>
                    </select>
                  </div>
                )}

                {addType === 'poem' && (
                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#7A7167] mb-1">
                      Жанр / Сборник
                    </label>
                    <input
                      type="text"
                      placeholder="Верлибр / Лирика"
                      value={formExtra}
                      onChange={(e) => setFormExtra(e.target.value)}
                    />
                  </div>
                )}
              </div>

              {(addType === 'art' || addType === 'photo') && (
                <div>
                  <label className="block text-xs font-semibold uppercase text-[#7A7167] mb-1">
                    Выбрать фотографию с устройства
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                  />
                  {formImage && (
                    <img src={formImage} alt="Предпросмотр" className="mt-2 h-32 w-auto rounded-lg object-cover border" />
                  )}
                </div>
              )}

              {addType === 'poem' ? (
                <>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#7A7167] mb-1">
                      Текст на осетинском (Иронау)
                    </label>
                    <textarea
                      rows="4"
                      placeholder="Вставьте строки на осетинском..."
                      value={formTextOs}
                      onChange={(e) => setFormTextOs(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#7A7167] mb-1">
                      Текст / перевод на русском
                    </label>
                    <textarea
                      rows="4"
                      placeholder="Вставьте строки на русском..."
                      value={formTextRu}
                      onChange={(e) => setFormTextRu(e.target.value)}
                    />
                  </div>
                </>
              ) : (
                <div>
                  <label className="block text-xs font-semibold uppercase text-[#7A7167] mb-1">
                    Описание / История
                  </label>
                  <textarea
                    rows="3"
                    placeholder="Напишите несколько слов о работе или фотографии..."
                    value={formTextRu}
                    onChange={(e) => setFormTextRu(e.target.value)}
                  />
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-[#8C3B2B] text-white font-semibold rounded-xl hover:opacity-95 transition"
              >
                {t.modalSaveBtn}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
