import React, { useState } from 'react';
import { DYNASTY_MEMBERS } from '../data/dynastyData';

function MemberAvatar({ member, name }) {
  const [imgFailed, setImgFailed] = useState(false);

  // Красивые инициалы, если фото ещё не загружено в папку public/images/
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((word) => word[0])
    .join('.');

  return (
    <div className="portrait-ring">
      {!imgFailed ? (
        <img
          src={member.image}
          alt={name}
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '9999px',
            background: 'linear-gradient(135deg, #2B211C 0%, #8C3B2B 100%)',
            color: '#E8C078',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: '1.35rem',
            fontWeight: 'bold'
          }}
        >
          {initials}
        </div>
      )}
    </div>
  );
}

export default function DynastySection({ lang, onOpenArtistGallery, Icons }) {
  return (
    <div className="space-y-8">
      <div className="museum-card rounded-2xl p-6 sm:p-8 space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5EBE8] text-[#8C3B2B] text-xs font-semibold">
          ❖ {lang === 'ru' ? 'Преемственность поколений' : 'Фӕлтӕрты бастдзинад'}
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1C1A]">
          {lang === 'ru' ? 'Творческая династия: второе поколение' : 'Сфӕлдыстадон династи: дыккаг фӕлтӕр'}
        </h1>
        <p className="text-sm sm:text-base text-[#5C544D] max-w-3xl leading-relaxed">
          {lang === 'ru'
            ? 'Дети Галины Кимичовны Келехсаевой и Хаджи-Умара (Хаджи-Мурата) Нестеровича Алборты — талантливые художники, журналист и государственные деятели, достойно продолжающие дело своих родителей.'
            : 'Челæхсатæ Галинӕ ӕмӕ Ӕлборты Хаджи-Умары (Хаджи-Мураты) цот — курдиатджын нывгӕнджытӕ, журналист ӕмӕ паддзахадон архайджытӕ, сӕ ныййарджыты фарн чи хӕссы.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        {DYNASTY_MEMBERS.map((member) => {
          const fullName = lang === 'ru' ? member.nameRu : member.nameOs;
          return (
            <div
              key={member.id}
              className="museum-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <MemberAvatar member={member} name={fullName} />
                  <div>
                    <span className="text-xs font-semibold text-[#8C3B2B]">
                      {lang === 'ru' ? member.birthDateRu : member.birthDateOs}
                    </span>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1F1C1A] leading-snug mt-0.5">
                      {fullName}
                    </h2>
                  </div>
                </div>

                <div className="inline-block px-3 py-1.5 rounded-xl bg-[#FAF8F5] border border-[#E6DFD5] text-xs font-semibold text-[#2B547E]">
                  {lang === 'ru' ? member.roleRu : member.roleOs}
                </div>

                <p className="text-sm sm:text-base text-[#4A433D] leading-relaxed">
                  {lang === 'ru' ? member.bioRu : member.bioOs}
                </p>
              </div>

              {member.isArtist ? (
                <button
                  onClick={() => onOpenArtistGallery(member)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#8C3B2B] text-white text-sm font-semibold hover:opacity-95 transition flex items-center justify-center gap-2"
                >
                  <Icons.Palette className="w-4 h-4" />
                  <span>{lang === 'ru' ? 'Смотреть картины в галерее →' : 'Нывтӕм кӕсын галерейы →'}</span>
                </button>
              ) : (
                <div className="pt-3 border-t border-[#F0ECE6] flex items-center gap-2 text-xs font-semibold text-[#2B547E]">
                  <Icons.Feather className="w-4 h-4" />
                  <span>{lang === 'ru' ? 'Мастер слова и журналистики' : 'Дзырды ӕмӕ журналистикӕйы дӕсны'}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
