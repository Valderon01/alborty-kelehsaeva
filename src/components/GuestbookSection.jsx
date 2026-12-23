import React, { useState, useEffect } from 'react';
import { INITIAL_GUESTBOOK } from '../data/familyChronicle';

export default function GuestbookSection({ lang, Icons }) {
  const [entries, setEntries] = useState(() => {
    const saved = localStorage.getItem('heritage_guestbook_v1');
    return saved ? JSON.parse(saved) : INITIAL_GUESTBOOK;
  });

  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [text, setText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    localStorage.setItem('heritage_guestbook_v1', JSON.stringify(entries));
  }, [entries]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;

    const now = new Date();
    const formattedDate = now.toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'os-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    const newEntry = {
      id: Date.now(),
      name: name.trim(),
      city: city.trim() || (lang === 'ru' ? 'Осетия' : 'Ирыстон'),
      date: formattedDate,
      text: text.trim()
    };

    setEntries([newEntry, ...entries]);
    setName('');
    setCity('');
    setText('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="space-y-6 pt-4">
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF0F5] text-[#2B547E] text-xs font-semibold">
          <Icons.Feather className="w-3.5 h-3.5" />
          {lang === 'ru' ? 'Гостевая книга музея' : 'Музейы уазджыты чиныг'}
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F1C1A]">
          {lang === 'ru' ? 'Книга отзывов и тёплых воспоминаний' : 'Мысинӕгты ӕмӕ арфӕйы чиныг'}
        </h2>
        <p className="text-sm text-[#5C544D]">
          {lang === 'ru'
            ? 'Оставьте добрые слова, воспоминания о встречах с Галиной Кимичовной и Хаджи-Умаром Нестеровичем или пожелания нашей семье.'
            : 'Ныффыссут уӕ зӕрдӕмӕхъарм ныхӕстӕ ӕмӕ мысинӕгтӕ Келехсаты Галинӕ ӕмӕ Ӕлборты Хаджи-Умары тыххӕй.'}
        </p>
      </div>

      {/* Форма добавления отзыва */}
      <form onSubmit={handleSubmit} className="museum-card rounded-2xl p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-[#7A7167] mb-1">
              {lang === 'ru' ? 'Ваше имя и фамилия *' : 'Уӕ ном ӕмӕ мыггаг *'}
            </label>
            <input
              type="text"
              required
              placeholder={lang === 'ru' ? 'Например: Алан Джиоев' : 'Зӕгъӕм: Джиоты Алан'}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#7A7167] mb-1">
              {lang === 'ru' ? 'Город / село' : 'Горӕт / хъӕу'}
            </label>
            <input
              type="text"
              placeholder={lang === 'ru' ? 'Цхинвал, Владикавказ, Москва...' : 'Цхинвал, Дзӕуджыхъӕу...'}
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-[#7A7167] mb-1">
            {lang === 'ru' ? 'Ваше сообщение или воспоминание *' : 'Уӕ ныхас кӕнӕ мысинаг *'}
          </label>
          <textarea
            rows={3}
            required
            placeholder={
              lang === 'ru'
                ? 'Напишите несколько тёплых строк...'
                : 'Ныффыссут цалдӕр зӕрдӕмӕхъарм рӕнхъы...'
            }
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-[#8C3B2B] text-white text-sm font-semibold hover:opacity-95 transition"
          >
            {lang === 'ru' ? 'Оставить запись в книге' : 'Чиныджы ныффыссын'}
          </button>
          {submitted && (
            <span className="text-xs font-semibold text-[#2B547E]">
              ✓ {lang === 'ru' ? 'Спасибо! Ваша запись сохранена.' : 'Бузныг! Уӕ фыст бавӕрдӕуыд.'}
            </span>
          )}
        </div>
      </form>

      {/* Список записей */}
      <div className="space-y-4">
        {entries.map((item) => (
          <div
            key={item.id}
            style={{ borderLeft: '4px solid #C4944C' }}
            className="museum-card rounded-2xl p-5 sm:p-6 space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-serif text-lg font-bold text-[#1F1C1A]">{item.name}</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#FAF8F5] border border-[#E6DFD5] text-[#5C544D]">
                  {item.city}
                </span>
              </div>
              <span className="text-xs text-[#7A7167]">{item.date}</span>
            </div>
            <p className="text-sm sm:text-base text-[#4A433D] leading-relaxed">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
