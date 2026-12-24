import React, { useState, useEffect } from 'react';
import { INITIAL_GUESTBOOK } from '../data/familyChronicle';

// URL веб-приложения из Google Apps Script
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwZ05KIXsdCreNNsSKeTERETVsvi7U0xJifVir5bXo4gDF_kVn2XE5y_FTNFolUBRYj/exec';

const isScriptConfigured = Boolean(GOOGLE_SCRIPT_URL);

export default function GuestbookSection({ lang, isAdmin, Icons }) {
  const [cloudEntries, setCloudEntries] = useState([]);
  const [loading, setLoading] = useState(isScriptConfigured);
  const [sending, setSending] = useState(false);

  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [text, setText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const fetchEntries = async () => {
    if (!isScriptConfigured) {
      const saved = localStorage.getItem('heritage_guestbook_custom_v1');
      if (saved) setCloudEntries(JSON.parse(saved));
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(GOOGLE_SCRIPT_URL);
      if (res.ok) {
        const data = await res.json();
        setCloudEntries(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error('Ошибка загрузки отзывов:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !text.trim() || sending) return;

    const now = new Date();
    const formattedDate = now.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    const cleanName = name.trim();
    const cleanCity = city.trim() || (lang === 'ru' ? 'Осетия' : 'Ирыстон');
    const cleanText = text.trim();

    if (!isScriptConfigured) {
      const localEntry = {
        id: Date.now(),
        name: cleanName,
        city: cleanCity,
        date: formattedDate,
        text: cleanText
      };
      const updated = [localEntry, ...cloudEntries];
      setCloudEntries(updated);
      localStorage.setItem('heritage_guestbook_custom_v1', JSON.stringify(updated));
      setName('');
      setCity('');
      setText('');
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
      return;
    }

    setSending(true);
    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          name: cleanName,
          city: cleanCity,
          date: formattedDate,
          text: cleanText
        })
      });

      const optimisticEntry = {
        id: Date.now(),
        name: cleanName,
        city: cleanCity,
        date: formattedDate,
        text: cleanText
      };
      setCloudEntries([optimisticEntry, ...cloudEntries]);
      setName('');
      setCity('');
      setText('');
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
      setTimeout(fetchEntries, 1500);
    } catch (err) {
      console.error('Ошибка отправки отзыва:', err);
    } finally {
      setSending(false);
    }
  };

  const handleDelete = async (entryId) => {
    if (!window.confirm('Удалить эту запись из гостевой книги?')) return;

    if (!isScriptConfigured) {
      const updated = cloudEntries.filter((item) => item.id !== entryId);
      setCloudEntries(updated);
      localStorage.setItem('heritage_guestbook_custom_v1', JSON.stringify(updated));
      return;
    }

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'delete', id: entryId })
      });
      setCloudEntries(cloudEntries.filter((item) => item.id !== entryId));
    } catch (err) {
      console.error('Ошибка удаления:', err);
    }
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
            disabled={sending}
            className="px-6 py-2.5 rounded-xl bg-[#8C3B2B] text-white text-sm font-semibold hover:opacity-95 transition"
          >
            {sending
              ? (lang === 'ru' ? 'Сохраняем...' : 'Ӕвӕрд цӕуы...')
              : (lang === 'ru' ? 'Оставить запись в книге' : 'Чиныджы ныффыссын')}
          </button>
          {submitted && (
            <span className="text-xs font-semibold text-[#2B547E]">
              ✓ {lang === 'ru' ? 'Спасибо! Ваша запись опубликована в книге.' : 'Бузныг! Уӕ фыст чиныджы фӕзынд.'}
            </span>
          )}
        </div>
      </form>

      {/* Список записей: сначала твоя закреплённая запись, ниже — все отзывы гостей */}
      <div className="space-y-4">
        {INITIAL_GUESTBOOK.map((pinned) => (
          <div
            key={pinned.id}
            style={{ borderLeft: '4px solid #8C3B2B' }}
            className="museum-card rounded-2xl p-5 sm:p-6 space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-serif text-lg font-bold text-[#1F1C1A]">{pinned.name}</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#F5EBE8] text-[#8C3B2B] font-medium">
                  {pinned.city}
                </span>
              </div>
              <span className="text-xs text-[#7A7167]">{pinned.date}</span>
            </div>
            <p className="text-sm sm:text-base text-[#4A433D] leading-relaxed">{pinned.text}</p>
          </div>
        ))}

        {loading && (
          <p className="text-xs text-[#7A7167] text-center py-2">
            {lang === 'ru' ? 'Загружаем записи гостей...' : 'Уазджыты фыстытӕ цӕттӕ кӕнынц...'}
          </p>
        )}

        {cloudEntries.map((item) => (
          <div
            key={item.id}
            style={{ borderLeft: '4px solid #C4944C' }}
            className="museum-card rounded-2xl p-5 sm:p-6 space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-serif text-lg font-bold text-[#1F1C1A]">{item.name}</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#FAF8F5] border border-[#E6DFD5] text-[#5C544D]">
                  {item.city}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-[#7A7167]">{item.date}</span>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="text-xs text-[#8C3B2B] hover:underline font-medium"
                  >
                    Удалить
                  </button>
                )}
              </div>
            </div>
            <p className="text-sm sm:text-base text-[#4A433D] leading-relaxed">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
