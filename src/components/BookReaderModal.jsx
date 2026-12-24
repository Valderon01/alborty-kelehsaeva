import React, { useState, useEffect, useRef } from 'react';

function loadPdfJs() {
  return new Promise((resolve, reject) => {
    if (window.pdfjsLib) return resolve(window.pdfjsLib);
    const host = ['https://cdnjs', 'cloudflare', 'com'].join('.');
    const base = `${host}/ajax/libs/pdf.js/3.11.174`;
    const script = document.createElement('script');
    script.src = `${base}/pdf.min.js`;
    script.onload = () => {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = `${base}/pdf.worker.min.js`;
      resolve(window.pdfjsLib);
    };
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function PdfPageCanvas({ pdfDoc, pageNum, containerHeight, containerWidth, shouldRender, onVisible }) {
  const canvasRef = useRef(null);
  const wrapperRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 280, height: 400 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onVisible(pageNum);
      },
      { threshold: 0.45 }
    );
    if (wrapperRef.current) observer.observe(wrapperRef.current);
    return () => observer.disconnect();
  }, [pageNum, onVisible]);

  useEffect(() => {
    let cancelled = false;
    let renderTask = null;

    async function renderPage() {
      if (!pdfDoc || !containerHeight) return;
      const page = await pdfDoc.getPage(pageNum);
      if (cancelled) return;

      const unscaledViewport = page.getViewport({ scale: 1 });
      const targetHeight = Math.max(360, containerHeight - 28);
      let scale = targetHeight / unscaledViewport.height;

      if (containerWidth && unscaledViewport.width * scale > containerWidth - 16) {
        scale = (containerWidth - 16) / unscaledViewport.width;
      }

      const viewport = page.getViewport({ scale });
      const w = Math.floor(viewport.width);
      const h = Math.floor(viewport.height);
      setDimensions({ width: w, height: h });

      const canvas = canvasRef.current;
      if (!canvas) return;

      if (!shouldRender) {
        canvas.width = 0;
        canvas.height = 0;
        return;
      }

      const isMobile = window.innerWidth < 768;
      const outputScale = isMobile
        ? Math.min(window.devicePixelRatio || 1, 1.5)
        : Math.min(window.devicePixelRatio || 1, 2);

      const ctx = canvas.getContext('2d');
      canvas.width = Math.floor(w * outputScale);
      canvas.height = Math.floor(h * outputScale);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      ctx.setTransform(outputScale, 0, 0, outputScale, 0, 0);

      renderTask = page.render({ canvasContext: ctx, viewport });
      try {
        await renderTask.promise;
      } catch (e) {}
    }

    renderPage();
    return () => {
      cancelled = true;
      if (renderTask) renderTask.cancel();
    };
  }, [pdfDoc, pageNum, containerHeight, containerWidth, shouldRender]);

  return (
    <div
      ref={wrapperRef}
      id={`book-page-${pageNum}`}
      className="flex justify-center items-center py-3 snap-center shrink-0"
    >
      <div
        style={{
          width: `${dimensions.width}px`,
          height: `${dimensions.height}px`,
          boxShadow: '0 12px 35px rgba(44, 40, 37, 0.16)'
        }}
        className="bg-white rounded-lg overflow-hidden border border-[#E3D7C5] flex items-center justify-center"
      >
        {shouldRender ? (
          <canvas ref={canvasRef} className="block" />
        ) : (
          <span className="text-xs text-[#9E958C] font-medium">
            {pageNum}
          </span>
        )}
      </div>
    </div>
  );
}

export default function BookReaderModal({ book, onClose, lang, Icons }) {
  const [pdfDoc, setPdfDoc] = useState(null);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [viewportSize, setViewportSize] = useState({ height: 650, width: 800 });
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    if (!book?.pdfUrl) return;
    let isMounted = true;
    let loadedDoc = null;
    setLoading(true);
    setCurrentPage(1);
    setPdfDoc(null);

    loadPdfJs()
      .then((pdfjsLib) =>
        pdfjsLib.getDocument({
          url: book.pdfUrl,
          disableAutoFetch: true,
          disableStream: false
        }).promise
      )
      .then((doc) => {
        if (!isMounted) {
          doc.destroy();
          return;
        }
        loadedDoc = doc;
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setLoading(false);
      })
      .catch(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
      if (loadedDoc) loadedDoc.destroy();
    };
  }, [book]);

  useEffect(() => {
    const updateSize = () => {
      if (scrollContainerRef.current) {
        setViewportSize({
          height: scrollContainerRef.current.clientHeight,
          width: scrollContainerRef.current.clientWidth
        });
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, [loading]);

  const goToPage = (targetPage) => {
    const clamped = Math.max(1, Math.min(numPages, targetPage));
    setCurrentPage(clamped);
    const el = document.getElementById(`book-page-${clamped}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  if (!book) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-2 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ width: '95vw', maxWidth: '1240px', height: '92vh' }}
        className="bg-[#FAF8F5] rounded-2xl flex flex-col overflow-hidden shadow-2xl border border-[#C4944C]"
      >
        <div
          style={{
            background: 'linear-gradient(135deg, #2B211C 0%, #191513 100%)',
            borderBottom: '1px solid rgba(212, 163, 89, 0.45)'
          }}
          className="px-4 sm:px-6 py-3 flex items-center justify-between gap-3 shrink-0 text-white"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-[#E8C078] text-lg hidden sm:inline">❖</span>
            <div className="min-w-0">
              <span className="block text-xs font-bold uppercase tracking-wider text-[#E8C078]">
                {book.year} • {lang === 'ru' ? 'Собрание сочинений Хаджи-Умара Алборты' : 'Ӕлборты Хадзы-Умары уацмыстӕ'}
              </span>
              <h3 className="font-serif text-base sm:text-xl font-bold text-white leading-tight truncate">
                {lang === 'ru' ? book.titleRu : book.titleOs}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={book.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#8C3B2B] text-white text-xs font-semibold hover:opacity-90 transition"
            >
              {lang === 'ru' ? 'PDF ↓' : 'PDF ↓'}
            </a>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-white/10 text-white hover:bg-[#8C3B2B] transition"
              aria-label="Закрыть книгу"
            >
              <Icons.X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'row' }} className="flex-grow overflow-hidden bg-[#EFECE6]">
          <div
            style={{ width: '250px', borderRight: '1px solid #E3D7C5' }}
            className="hidden md:flex shrink-0 bg-[#FAF8F5] p-5 flex-col justify-between"
          >
            <div className="space-y-3">
              {book.cover ? (
                <img
                  src={book.cover}
                  alt={book.titleRu}
                  className="w-full rounded-xl shadow-md border border-[#E3D7C5]"
                />
              ) : (
                <div
                  style={{
                    background: 'linear-gradient(145deg, #2B547E 0%, #1B3652 100%)',
                    border: '2px solid #C4944C'
                  }}
                  className="aspect-[3/4] rounded-xl p-4 flex flex-col justify-between text-white shadow-md"
                >
                  <span className="text-xs uppercase tracking-widest text-[#E8C078]">
                    {book.year}
                  </span>
                  <div className="space-y-1">
                    <p className="font-serif text-lg font-bold leading-snug">{book.titleOs}</p>
                    <p className="text-xs text-stone-200">{book.titleRu}</p>
                  </div>
                  <span className="text-xs text-[#E8C078]">Ӕлборты Хадзы-Умар</span>
                </div>
              )}

              <div className="pt-1">
                <p className="text-xs uppercase tracking-wider text-[#7A7167] font-semibold">Автор</p>
                <p className="font-serif text-base font-bold text-[#1F1C1A]">
                  {lang === 'ru' ? 'Хаджи-Умар Алборты' : 'Ӕлборты Хадзы-Умар'}
                </p>
              </div>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-[#E6DFD5]">
              <p className="text-xs text-center font-bold text-[#1F1C1A]">
                {lang === 'ru'
                  ? `Страница ${currentPage} из ${numPages || '...'}`
                  : `Фарс ${currentPage} / ${numPages || '...'}`}
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => goToPage(currentPage - 1)}
                                    disabled={currentPage <= 1}
                  className="flex-1 py-2 rounded-xl border border-[#E3D7C5] bg-white text-xs font-semibold text-[#1F1C1A] hover:bg-[#EFECE6] transition disabled:opacity-40"
                >
                  ← {lang === 'ru' ? 'Назад' : 'Фӕстӕмӕ'}
                </button>
                <button
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage >= numPages}
                  className="flex-1 py-2 rounded-xl bg-[#2B547E] text-white text-xs font-semibold hover:opacity-90 transition disabled:opacity-40"
                >
                  {lang === 'ru' ? 'Вперёд' : 'Размӕ'} →
                </button>
              </div>
            </div>
          </div>

          <div
            ref={scrollContainerRef}
            style={{ scrollSnapType: 'y mandatory' }}
            className="flex-grow overflow-y-auto px-2 sm:px-6 flex flex-col items-center"
          >
            {loading ? (
              <div className="h-full flex items-center justify-center text-sm font-medium text-[#5C544D]">
                {lang === 'ru' ? 'Открываем книгу...' : 'Чиныг кӕнӕм...'}
              </div>
            ) : (
              Array.from({ length: numPages }, (_, idx) => idx + 1).map((pageNum) => (
                <PdfPageCanvas
                  key={pageNum}
                  pdfDoc={pdfDoc}
                  pageNum={pageNum}
                  containerHeight={viewportSize.height}
                  containerWidth={viewportSize.width}
                  shouldRender={Math.abs(pageNum - currentPage) <= 2}
                  onVisible={setCurrentPage}
                />
              ))
            )}
          </div>
        </div>

        <div className="md:hidden bg-white border-t border-[#E6DFD5] px-4 py-2 flex items-center justify-between text-xs">
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage <= 1}
            className="px-3 py-1.5 rounded-lg bg-[#FAF8F5] border border-[#E3D7C5] font-semibold disabled:opacity-40"
          >
            ← {lang === 'ru' ? 'Назад' : 'Фӕстӕмӕ'}
          </button>
          <span className="font-bold text-[#1F1C1A]">
            {currentPage} / {numPages}
          </span>
          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage >= numPages}
            className="px-3 py-1.5 rounded-lg bg-[#2B547E] text-white font-semibold disabled:opacity-40"
          >
            {lang === 'ru' ? 'Вперёд' : 'Размӕ'} →
          </button>
        </div>
      </div>
    </div>
  );
}
