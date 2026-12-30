import React from 'react';
import { Icons } from './Icons';
import GuestbookSection from './GuestbookSection';

export default function AboutSection({ t, lang }) {
  return (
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
  );
}