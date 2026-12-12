import { jsPDF } from 'jspdf';
import { domToCanvas } from 'modern-screenshot';

export interface PdfSliceRange {
  y: number;
  height: number;
}

export interface AvoidBreakRange {
  top: number;
  bottom: number;
}

export function computePdfSliceRanges(
  totalHeight: number,
  maxSliceHeight: number,
  isRowBlank: (y: number) => boolean,
  avoidRanges: AvoidBreakRange[] = []
): PdfSliceRange[] {
  if (totalHeight <= 0 || maxSliceHeight <= 0) {
    return [];
  }
  if (totalHeight <= maxSliceHeight) {
    return [{ y: 0, height: totalHeight }];
  }

  const breakableAvoidRanges = avoidRanges.filter(
    (r) => r.bottom > r.top && r.bottom - r.top <= maxSliceHeight * 0.78
  );
  const isInsideAvoidRange = (y: number): boolean =>
    breakableAvoidRanges.some((r) => y > r.top + 2 && y < r.bottom - 2);

  const slices: PdfSliceRange[] = [];
  let cursor = 0;

  while (cursor < totalHeight) {
    const remaining = totalHeight - cursor;
    if (remaining <= maxSliceHeight) {
      slices.push({ y: cursor, height: remaining });
      break;
    }

    const targetEnd = cursor + maxSliceHeight;
    const minBreakY = cursor + Math.max(40, Math.floor(maxSliceHeight * 0.55));
    const minTailHeight = Math.floor(maxSliceHeight * 0.14);
    const searchStart =
      totalHeight - targetEnd < minTailHeight
        ? Math.max(minBreakY, totalHeight - minTailHeight)
        : targetEnd;
    let breakY = searchStart;
    let foundBreak = false;

    // Prefer a blank whitespace gap outside any .print-avoid-break range
    for (let y = searchStart; y >= minBreakY; y--) {
      if (!isInsideAvoidRange(y) && isRowBlank(y)) {
        let gapTop = y;
        while (
          gapTop > minBreakY &&
          !isInsideAvoidRange(gapTop - 1) &&
          isRowBlank(gapTop - 1)
        ) {
          gapTop -= 1;
        }
        breakY = Math.floor((y + gapTop) / 2);
        foundBreak = true;
        break;
      }
    }

    // Fallback to any blank gap if no whitespace exists outside protected blocks
    if (!foundBreak) {
      for (let y = searchStart; y >= minBreakY; y--) {
        if (isRowBlank(y)) {
          let gapTop = y;
          while (gapTop > minBreakY && isRowBlank(gapTop - 1)) {
            gapTop -= 1;
          }
          breakY = Math.floor((y + gapTop) / 2);
          break;
        }
      }
    }

    // Guarantee forward progress
    if (breakY <= cursor) {
      breakY = targetEnd;
    }

    slices.push({ y: cursor, height: breakY - cursor });
    cursor = breakY;
  }

  return slices;
}

function createIsRowBlankChecker(canvas: HTMLCanvasElement): (y: number) => boolean {
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) {
    return () => false;
  }
  const { width, height } = canvas;
  const imageData = ctx.getImageData(0, 0, width, height).data;
  const cache = new Map<number, boolean>();

  return (y: number) => {
    if (y < 0 || y >= height) return false;
    const cached = cache.get(y);
    if (cached !== undefined) return cached;

    const rowOffset = y * width * 4;
    // Sample every 2nd pixel so thin Nastaliq diacritics/dots are reliably detected
    let blank = true;
    for (let x = 0; x < width; x += 2) {
      const idx = rowOffset + x * 4;
      const r = imageData[idx];
      const g = imageData[idx + 1];
      const b = imageData[idx + 2];
      if (r < 246 || g < 246 || b < 246) {
        blank = false;
        break;
      }
    }
    cache.set(y, blank);
    return blank;
  };
}

export interface ExportNotesPdfOptions {
  sheetSelector?: string;
  fileName?: string;
  onProgress?: (current: number, total: number) => void;
}

export async function exportNotesToPdf({
  sheetSelector = '#notes-document-root .a4-sheet',
  fileName = 'Surah_Aal_e_Imran_Complete_Notes_HSSC1.pdf',
  onProgress,
}: ExportNotesPdfOptions = {}): Promise<number> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const sheets = Array.from(document.querySelectorAll<HTMLElement>(sheetSelector));
  if (sheets.length === 0) {
    throw new Error('No document sheets found to export.');
  }

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidthMm = 210;
  const pageHeightMm = 297;
  const marginMm = 9.5;
  const contentWidthMm = pageWidthMm - marginMm * 2; // 191mm
  const contentHeightMm = pageHeightMm - marginMm * 2; // 278mm

  // Hidden offscreen fixed-width A4 staging host so mobile & desktop produce identical A4 output
  const stage = document.createElement('div');
  stage.setAttribute('dir', 'rtl');
  stage.style.position = 'fixed';
  stage.style.left = '-10000px';
  stage.style.top = '0';
  stage.style.width = '794px';
  stage.style.background = '#FFFFFF';
  stage.style.zIndex = '-1';
  stage.style.pointerEvents = 'none';
  document.body.appendChild(stage);

  let addedPages = 0;

  try {
    for (let i = 0; i < sheets.length; i++) {
      onProgress?.(i + 1, sheets.length);

      const clone = sheets[i].cloneNode(true) as HTMLElement;
      clone.style.width = '794px';
      clone.style.margin = '0';
      clone.style.border = 'none';
      clone.style.boxShadow = 'none';
      clone.style.backgroundColor = '#FFFFFF';
      clone.style.padding = '14px 24px 18px 24px';

      // Prevent browser scrollbars on responsive tables inside the A4 capture stage
      clone.querySelectorAll<HTMLElement>('.overflow-x-auto').forEach((el) => {
        el.classList.remove('overflow-x-auto');
        el.style.overflow = 'visible';
      });

      stage.replaceChildren(clone);

      // Let fonts & layout flush cleanly before capture
      await new Promise<void>((resolve) =>
        window.requestAnimationFrame(() => window.requestAnimationFrame(() => resolve()))
      );

      const exportScale = 2;
      const cloneRect = clone.getBoundingClientRect();
      const blockAvoidRanges: AvoidBreakRange[] = Array.from(
        clone.querySelectorAll<HTMLElement>('.print-avoid-break')
      )
        .map((el) => {
          const rect = el.getBoundingClientRect();
          return {
            top: Math.max(0, Math.floor((rect.top - cloneRect.top) * exportScale)),
            bottom: Math.ceil((rect.bottom - cloneRect.top) * exportScale),
          };
        })
        .filter((r) => r.bottom > r.top);

      // Prevent section headings from dangling alone at the bottom of a page
      const headingAvoidRanges: AvoidBreakRange[] = Array.from(
        clone.querySelectorAll<HTMLElement>('.pdf-keep-with-next')
      )
        .map((headingEl) => {
          const hRect = headingEl.getBoundingClientRect();
          const nextEl = headingEl.nextElementSibling as HTMLElement | null;
          if (!nextEl) return null;
          const anchorTarget =
            nextEl.tagName === 'UL' || nextEl.tagName === 'OL' || nextEl.tagName === 'DIV'
              ? ((nextEl.firstElementChild as HTMLElement | null) ?? nextEl)
              : nextEl;
          const targetRect = anchorTarget.getBoundingClientRect();
          const top = Math.max(0, Math.floor((hRect.top - cloneRect.top) * exportScale));
          const maxSpan = top + Math.floor(240 * exportScale);
          const bottom = Math.min(
            maxSpan,
            Math.ceil((targetRect.bottom - cloneRect.top) * exportScale)
          );
          return bottom > top ? { top, bottom } : null;
        })
        .filter((r): r is AvoidBreakRange => r !== null);

      const avoidRanges: AvoidBreakRange[] = [...blockAvoidRanges, ...headingAvoidRanges];

      const canvas = await domToCanvas(clone, {
        scale: exportScale,
        backgroundColor: '#FFFFFF',
        onCloneEachNode: (clonedNode) => {
          if (!(clonedNode instanceof HTMLElement)) return;

          // Keep root A4 sheet width fixed at 794px, but allow height to grow naturally
          if (clonedNode.classList.contains('a4-sheet')) {
            clonedNode.style.removeProperty('block-size');
            clonedNode.style.removeProperty('height');
            return;
          }

          // Remove copied computed height/block-size so multi-line Urdu/Arabic text never overlaps siblings
          clonedNode.style.removeProperty('block-size');
          clonedNode.style.removeProperty('height');

          const tag = clonedNode.tagName;
          if (tag === 'TABLE') {
            clonedNode.style.setProperty('width', '100%', 'important');
            clonedNode.style.setProperty('min-width', '0', 'important');
            clonedNode.style.removeProperty('inline-size');
          } else if (tag !== 'TH' && tag !== 'TD' && tag !== 'COL' && tag !== 'IMG' && tag !== 'SVG') {
            // Avoid freezing exact subpixel width/inline-size on flex/text nodes (prevents trailing-word wrapping)
            clonedNode.style.removeProperty('inline-size');
            clonedNode.style.removeProperty('width');
          }
        },
      });

      const maxSliceHeightPx = Math.floor(
        canvas.width * (contentHeightMm / contentWidthMm)
      );
      const isRowBlank = createIsRowBlankChecker(canvas);
      const sliceRanges = computePdfSliceRanges(
        canvas.height,
        maxSliceHeightPx,
        isRowBlank,
        avoidRanges
      );

      for (const slice of sliceRanges) {
        const sliceCanvas = document.createElement('canvas');
        sliceCanvas.width = canvas.width;
        sliceCanvas.height = slice.height;

        const sliceCtx = sliceCanvas.getContext('2d');
        if (!sliceCtx) continue;

        sliceCtx.fillStyle = '#FFFFFF';
        sliceCtx.fillRect(0, 0, sliceCanvas.width, sliceCanvas.height);
        sliceCtx.drawImage(
          canvas,
          0,
          slice.y,
          canvas.width,
          slice.height,
          0,
          0,
          canvas.width,
          slice.height
        );

        const imgData = sliceCanvas.toDataURL('image/jpeg', 0.93);
        const renderHeightMm = (slice.height / canvas.width) * contentWidthMm;

        if (addedPages > 0) {
          pdf.addPage('a4', 'portrait');
        }
        pdf.addImage(
          imgData,
          'JPEG',
          marginMm,
          marginMm,
          contentWidthMm,
          renderHeightMm,
          undefined,
          'FAST'
        );
        addedPages += 1;
      }
    }

    pdf.save(fileName);
    return addedPages;
  } finally {
    stage.remove();
  }
}
