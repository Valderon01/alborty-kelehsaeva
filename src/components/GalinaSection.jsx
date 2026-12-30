import React, { useState, useEffect } from 'react';

export default function GalinaSection({
  t,
  lang,
  paintings,
  artFilter,
  setArtFilter,
  onSelectPainting,
  onOpenAddArt,
  isAdmin,
  Icons
}) {
  const [subTab, setSubTab] = useState(() => {
    return localStorage.getItem('heritage_galina_subtab') || 'bio';
  });

  useEffect(() => {
    localStorage.setItem('heritage_galina_subtab', subTab);
  }, [subTab]);

  const subTabs = [
    { id: 'bio', label: lang === 'ru' ? 'Биография и педагогика' : 'Биографи ӕмӕ педагогикӕ' },
    { id: 'gallery', label: lang === 'ru' ? 'Галерея работ' : 'Куыстыты галерей' },
    { id: 'exhibitions', label: lang === 'ru' ? 'Выставки и признание' : 'Равдыстытӕ ӕмӕ кады нысӕнттӕ' }
  ];

  const categories = [
    { key: 'Все', label: t.filterAll },
    { key: 'Пейзаж', label: t.filterLandscape },
    { key: 'Натюрморт', label: t.filterStill },
    { key: 'Портрет', label: t.filterPortrait }
  ];

  // Показываем ТОЛЬКО работы Галины Келехсаевой
  const galinaPaintings = paintings.filter((p) => {
    const author = p.author || 'Галина Келехсаева';
    const isGalina = author === 'Галина Келехсаева';
    const matchCategory = artFilter === 'Все' || p.category === artFilter;
    return isGalina && matchCategory;
  });

  return (
    <div className="space-y-8">
      {/* Именная шапка-визитка Галины Кимовны */}
      <div className="museum-card rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#8C3B2B]">
          <span className="px-3 py-1 bg-[#F5EBE8] rounded-full flex items-center gap-1.5">
            <Icons.Award className="w-3.5 h-3.5" /> {t.galinaRole}
          </span>
          <span className="px-3 py-1 bg-[#FAF8F5] border border-[#E6DFD5] rounded-full text-[#5C544D]">
            {lang === 'ru' ? '17 ноября 1937 г.' : '1937 азы 17 ноябрь'}
          </span>
          <span className="px-3 py-1 bg-[#FAF8F5] border border-[#E6DFD5] rounded-full text-[#5C544D]">
            {t.galinaUnion}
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
              src="/images/portraits/galina.jpg?v=3"
              onError={(e) => {
                if (!e.currentTarget.dataset.triedPng) {
                  e.currentTarget.dataset.triedPng = 'true';
                  e.currentTarget.src = '/images/portraits/galina.png?v=3';
                }
              }}
              alt={t.galinaName}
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
              {lang === 'ru' ? 'Келехсаева Галина Кимовна' : 'Челӕхсаты Кимайы чызг Галинӕ'}
            </h1>
            <p className="text-sm text-[#7A7167] mt-1.5">
              {lang === 'ru'
                ? 'Заслуженный художник РЮО, Заслуженный педагог РЮО, ветеран труда Республики Южная Осетия'
                : 'Республикӕ Хуссар Ирыстоны Сгуыхт нывгӕнӕг ӕмӕ Сгуыхт педагог, фӕллойы ветеран'}
            </p>
          </div>
        </div>

        {/* Подвкладки внутри раздела бабушки */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E6DFD5]">
          {subTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSubTab(tab.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition ${subTab === tab.id
                ? 'bg-[#8C3B2B] text-white shadow-sm'
                : 'bg-[#FAF8F5] border border-[#E6DFD5] text-[#5C544D] hover:bg-[#F5EBE8]'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ПОДВКЛАДКА 1: БИОГРАФИЯ И ПЕДАГОГИКА */}
      {subTab === 'bio' && (
        <div className="museum-card rounded-2xl p-6 sm:p-8 space-y-4 text-sm sm:text-base text-[#4A433D] leading-relaxed">
          <h2 className="font-serif text-2xl font-bold text-[#1F1C1A]">
            {lang === 'ru' ? 'Образование, творческий и педагогический путь' : 'Ахуырад, сфӕлдыстадон ӕмӕ педагогон фӕндаг'}
          </h2>
          <p>{t.galinaBio}</p>
          <p>
            {lang === 'ru'
              ? 'Галина Кимовна родилась в селе Мугут. Окончив с отличием живописный факультет Тбилисской государственной академии художеств имени Аполлона Кутателадзе в 1963 году, она вошла в историю искусства как первая осетинская женщина — профессиональный живописец с высшим академическим образованием.'
              : 'Челӕхсаты Галинӕ райгуырдис Мугуты хъӕуы. 1963 азы Аполлон Кутателадзейы номыл Тбилисы паддзахадон аивӕдты академийы нывгӕнӕн факультет сырх дипломимӕ каст фӕуыны фӕстӕ уый ссис уӕлдӕр академион ахуырад чи райста, уыцы фыццаг ирон сылгоймаг-нывгӕнӕг.'}
          </p>
          <p>
            {lang === 'ru'
              ? 'Более 46 лет она посвятила художественному образованию Южной Осетии, преподавая в Цхинвальском художественном училище имени М. С. Туганова и Цхинвальской детской художественной школе. Среди её воспитанников — признанные мастера осетинского изобразительного искусства: Магрез Келехсаев, Шалва Бедоев, Алла Асаева и многие другие.'
              : '46 азӕй фылдӕр уый снывонд кодта Хуссар Ирыстоны аивадон ахуырадӕн: куыста Тугъанты Махарбеджы номыл Цхинвалы аивадон училищейы ӕмӕ Цхинвалы сывӕллӕтты аивадон скъолайы. Йӕ ахуыргӕнинӕгты ’хсӕн сты ирон аивады зындгонд дӕснытӕ — Челӕхсаты Магрез, Бедойты Шалвӕ, Асаты Аллӕ ӕмӕ бирӕ ӕндӕртӕ.'}
          </p>
        </div>
      )}

      {/* ПОДВКЛАДКА 2: ГАЛЕРЕЯ РАБОТ БАБУШКИ */}
      {subTab === 'gallery' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <h2 className="font-serif text-2xl font-bold text-[#1F1C1A]">{t.galleryTitle}</h2>
              {isAdmin && (
                <button
                  onClick={onOpenAddArt}
                  className="px-3.5 py-1.5 bg-[#8C3B2B] text-white text-xs font-medium rounded-full hover:opacity-90 transition"
                >
                  {t.addBtn}
                </button>
              )}
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setArtFilter(cat.key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm transition ${artFilter === cat.key
                    ? 'bg-[#8C3B2B] text-white'
                    : 'bg-white border border-[#E6DFD5] text-[#5C544D] hover:bg-[#EFECE6]'
                    }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {galinaPaintings.length === 0 ? (
            <div className="museum-card rounded-2xl p-10 text-center space-y-3">
              <p className="font-serif text-xl font-bold text-[#1F1C1A]">
                {lang === 'ru' ? 'Галерея готова к наполнению' : 'Галерей цӕттӕ у'}
              </p>
              <p className="text-sm text-[#5C544D] max-w-md mx-auto">
                {lang === 'ru'
                  ? 'Здесь скоро появятся полотна Галины Кимовны Келехсаевой.'
                  : 'Ам тагъд фӕзындзысты Челӕхсаты Галинӕйы нывтӕ.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {galinaPaintings.map((painting) => (
                <div
                  key={painting.id}
                  onClick={() => onSelectPainting(painting)}
                  className="museum-card group cursor-pointer rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#EFECE6] flex items-center justify-center">
                    {painting.image && !painting.image.includes('unsplash.com') ? (
                      <img
                        src={painting.image}
                        alt={painting.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                    ) : (
                      <div className="p-6 text-center space-y-2 text-[#7A7167]">
                        <Icons.Palette className="w-8 h-8 mx-auto text-[#8C3B2B]" />
                        <span className="block text-xs font-medium">
                          {lang === 'ru' ? 'Фото полотна готовится к публикации' : 'Нывы къам цӕттӕ кӕны'}
                        </span>
                      </div>
                    )}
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
      )}

      {/* ПОДВКЛАДКА 3: ВЫСТАВКИ И ПРИЗНАНИЕ */}
      {subTab === 'exhibitions' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="museum-card rounded-2xl p-6 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#8C3B2B]">
              {lang === 'ru' ? 'Государственные награды и звания' : 'Паддзахадон хорзӕхтӕ ӕмӕ нӕмттӕ'}
            </span>
            <h3 className="font-serif text-xl font-bold text-[#1F1C1A]">
              {lang === 'ru'
                ? 'Заслуженный художник и Заслуженный педагог'
                : 'Сгуыхт нывгӕнӕг ӕмӕ Сгуыхт педагог'}
            </h3>
            <p className="text-sm text-[#4A433D] leading-relaxed">
              {lang === 'ru'
                ? 'За многолетний плодотворный труд в сфере изобразительного искусства и воспитание молодых художников в Цхинвальском художественном училище и Детской художественной школе Галина Кимовна удостоена почётных званий «Заслуженный художник» и «Заслуженный педагог».'
                : 'Изобразительнӕ аивады рӕзтмӕ ӕмӕ фӕсивӕды хъомыладмӕ стыр бавӕрӕны тыххӕй Челӕхсаты Галинӕйӕн лӕвӕрд ӕрцыдысты кадджын нӕмттӕ «Сгуыхт нывгӕнӕг» ӕмӕ «Сгуыхт педагог».'}
            </p>
          </div>

          <div className="museum-card rounded-2xl p-6 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#8C3B2B]">
              {lang === 'ru' ? 'Выставочная деятельность' : 'Равдыстытӕ'}
            </span>
            <h3 className="font-serif text-xl font-bold text-[#1F1C1A]">
              {lang === 'ru'
                ? 'Союз художников Южной Осетии'
                : 'Хуссар Ирыстоны нывгӕнджыты цӕдис'}
            </h3>
            <p className="text-sm text-[#4A433D] leading-relaxed">
              {lang === 'ru'
                ? 'Член Союза художников Республики Южная Осетия. Её полотна регулярно экспонируются в Выставочном зале Союза художников в Цхинвале, а также на республиканских и международных художественных выставках.'
                : 'Хуссар Ирыстоны нывгӕнджыты цӕдисы уӕнг. Йӕ нывтӕ арӕх равдыст цӕуынц Цхинвалы Нывгӕнджыты цӕдисы равдыстыты залы, стӕй республикон ӕмӕ ӕхсӕнадӕмон равдыстыты.'}
            </p>
          </div>
        </div>
      )}

    </div>
  );
}

