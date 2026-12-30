import React, { useState } from 'react';
import { Icons } from './Icons';

export default function LightboxModal({
  selectedPainting,
  onClose,
  currentLightboxIndex,
  activeLightboxList,
  showPrevItem,
  showNextItem
}) {
  const [touchStartX, setTouchStartX] = useState(null);

  if (!selectedPainting) return null;

  return (
    <div
      onClick={onClose}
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
              onClick={onClose}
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
  );
}