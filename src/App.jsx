import React, { useState, useEffect } from 'react';
import KhadzhiSection from './components/KhadzhiSection';
import DynastySection from './components/DynastySection';
import GallerySection from './components/GallerySection';
import GalinaSection from './components/GalinaSection';
import ArtistGallerySection from './components/ArtistGallerySection';
import { Icons } from './components/Icons';
import { TRANSLATIONS } from './data/translations';
import LightboxModal from './components/LightboxModal';
import AddItemModal from './components/AddItemModal';
import HomeSection from './components/HomeSection';
import TogetherSection from './components/TogetherSection';
import AboutSection from './components/AboutSection';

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
          <HomeSection
            t={t}
            lang={lang}
            handleNavClick={handleNavClick}
            setArtistFilter={setArtistFilter}
          />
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
            isAdmin={isAdmin}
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
          <TogetherSection
            t={t}
            lang={lang}
            isAdmin={isAdmin}
            photos={photos}
            familyArchiveList={familyArchiveList}
            onSelectPainting={setSelectedPainting}
            onOpenAddPhoto={() => { setAddType('photo'); setAddModalOpen(true); }}
          />
        )}
        {/* 5. ВКЛАДКА «О НАС» */}
        {activeTab === 'about' && (
          <AboutSection t={t} lang={lang} />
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
      {/* МОДАЛЬНЫЕ ОКНА */}
      <LightboxModal
        selectedPainting={selectedPainting}
        onClose={() => setSelectedPainting(null)}
        currentLightboxIndex={currentLightboxIndex}
        activeLightboxList={activeLightboxList}
        showPrevItem={showPrevItem}
        showNextItem={showNextItem}
      />

      <AddItemModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        t={t}
        addType={addType}
        setAddType={setAddType}
        formTitle={formTitle}
        setFormTitle={setFormTitle}
        formYear={formYear}
        setFormYear={setFormYear}
        formCategory={formCategory}
        setFormCategory={setFormCategory}
        formExtra={formExtra}
        setFormExtra={setFormExtra}
        formImage={formImage}
        handleImageUpload={handleImageUpload}
        formTextOs={formTextOs}
        setFormTextOs={setFormTextOs}
        formTextRu={formTextRu}
        setFormTextRu={setFormTextRu}
        handleAddSubmit={handleAddSubmit}
      />
    </div>
  );
}
