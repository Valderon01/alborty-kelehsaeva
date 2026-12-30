import React from 'react';
import { Icons } from './Icons';

export default function AddItemModal({
  isOpen,
  onClose,
  t,
  addType,
  setAddType,
  formTitle,
  setFormTitle,
  formYear,
  setFormYear,
  formCategory,
  setFormCategory,
  formExtra,
  setFormExtra,
  formImage,
  handleImageUpload,
  formTextOs,
  setFormTextOs,
  formTextRu,
  setFormTextRu,
  handleAddSubmit
}) {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center border-b border-[#E6DFD5] pb-3">
          <h3 className="font-serif text-xl font-bold text-[#1F1C1A]">{t.modalAddTitle}</h3>
          <button onClick={onClose} className="p-1 text-[#7A7167]">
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
  );
}