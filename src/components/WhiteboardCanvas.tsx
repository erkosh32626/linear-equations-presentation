import React, { useEffect, useRef, useState } from 'react';
import { Eraser, PenTool, RotateCcw, Trash2 } from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

interface Stroke {
  points: Point[];
  color: string;
  width: number;
  eraser?: boolean;
}

// Persistent in-memory store across slide transitions so drawings stay saved during the exam!
const BOARD_MEMORY: Record<string, Stroke[]> = {};

const PEN_COLORS = [
  { id: 'white', label: 'Белый мел', hex: '#FFFFFF' },
  { id: 'violet', label: 'Сиреневый мел', hex: '#E9D5FF' },
  { id: 'emerald', label: 'Изумрудный', hex: '#34D399' },
  { id: 'amber', label: 'Розово-сиреневый', hex: '#F9A8D4' },
];

interface WhiteboardCanvasProps {
  boardId: string;
  hintFormula?: string;
}

export const WhiteboardCanvas: React.FC<WhiteboardCanvasProps> = ({
  boardId,
  hintFormula,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeColor, setActiveColor] = useState<string>('#FFFFFF');
  const [isEraser, setIsEraser] = useState<boolean>(false);
  const [strokeCount, setStrokeCount] = useState<number>(() => (BOARD_MEMORY[boardId] || []).length);

  const strokesRef = useRef<Stroke[]>(BOARD_MEMORY[boardId] || []);
  const currentStrokeRef = useRef<Stroke | null>(null);
  const isDrawingRef = useRef<boolean>(false);

  const redrawAll = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);

    const allStrokes = currentStrokeRef.current
      ? [...strokesRef.current, currentStrokeRef.current]
      : strokesRef.current;

    for (const st of allStrokes) {
      if (st.points.length === 0) continue;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = st.width;

      if (st.eraser) {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.strokeStyle = 'rgba(0,0,0,1)';
      } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = st.color;
        ctx.shadowColor = st.color;
        ctx.shadowBlur = 6;
      }

      ctx.beginPath();
      const pts = st.points;
      ctx.moveTo(pts[0].x, pts[0].y);

      if (pts.length === 1) {
        ctx.lineTo(pts[0].x + 0.1, pts[0].y + 0.1);
      } else {
        for (let i = 1; i < pts.length - 1; i++) {
          const midX = (pts[i].x + pts[i + 1].x) / 2;
          const midY = (pts[i].y + pts[i + 1].y) / 2;
          ctx.quadraticCurveTo(pts[i].x, pts[i].y, midX, midY);
        }
        const last = pts[pts.length - 1];
        ctx.lineTo(last.x, last.y);
      }

      ctx.stroke();
      ctx.restore();
    }
  };

  useEffect(() => {
    strokesRef.current = BOARD_MEMORY[boardId] || [];
    setStrokeCount(strokesRef.current.length);

    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;
      const rect = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      redrawAll();
    };

    resizeCanvas();
    const ro = new ResizeObserver(resizeCanvas);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [boardId]);

  const getLocalPoint = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getLocalPoint(e);
    currentStrokeRef.current = {
      points: [pt],
      color: activeColor,
      width: isEraser ? 26 : 3.6,
      eraser: isEraser,
    };
    redrawAll();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !currentStrokeRef.current) return;
    e.stopPropagation();
    const pt = getLocalPoint(e);
    currentStrokeRef.current.points.push(pt);
    redrawAll();
  };

  const finishStroke = () => {
    if (!isDrawingRef.current || !currentStrokeRef.current) return;
    isDrawingRef.current = false;
    strokesRef.current = [...strokesRef.current, currentStrokeRef.current];
    BOARD_MEMORY[boardId] = strokesRef.current;
    currentStrokeRef.current = null;
    setStrokeCount(strokesRef.current.length);
    redrawAll();
  };

  const handleUndo = () => {
    if (strokesRef.current.length === 0) return;
    strokesRef.current = strokesRef.current.slice(0, -1);
    BOARD_MEMORY[boardId] = strokesRef.current;
    setStrokeCount(strokesRef.current.length);
    redrawAll();
  };

  const handleClear = () => {
    strokesRef.current = [];
    BOARD_MEMORY[boardId] = [];
    setStrokeCount(0);
    redrawAll();
  };

  return (
    <div
      data-no-swipe="true"
      className="whiteboard-surface relative flex h-full w-full flex-col overflow-hidden rounded-[26px] border border-white/20"
    >
      {/* Compact Whiteboard Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/12 bg-white/[0.04] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <PenTool className="h-4 w-4 text-violet-300" />
          <span className="font-display text-xs font-bold tracking-wider text-white/80 uppercase">
            Доска для решения кистью
          </span>
          {hintFormula && (
            <span className="hidden md:inline-block rounded-full border border-violet-300/25 bg-violet-500/15 px-3 py-0.5 text-xs font-semibold text-violet-200">
              {hintFormula}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {PEN_COLORS.map((c) => {
            const selected = !isEraser && activeColor === c.hex;
            return (
              <button
                key={c.id}
                type="button"
                title={c.label}
                aria-label={c.label}
                onClick={() => {
                  setIsEraser(false);
                  setActiveColor(c.hex);
                }}
                className={`h-6 w-6 rounded-full border-2 transition ${
                  selected ? 'scale-115 border-white shadow-[0_0_10px_rgba(255,255,255,0.75)]' : 'border-white/25 opacity-75 hover:opacity-100'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            );
          })}

          <div className="mx-1 h-4 w-px bg-white/15" />

          <button
            type="button"
            onClick={() => setIsEraser((v) => !v)}
            title="Ластик"
            className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition ${
              isEraser
                ? 'bg-white text-[#241B4D] shadow-[0_0_12px_rgba(255,255,255,0.6)]'
                : 'bg-white/10 text-white/80 hover:bg-white/20'
            }`}
          >
            <Eraser className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Ластик</span>
          </button>

          <button
            type="button"
            onClick={handleUndo}
            disabled={strokeCount === 0}
            title="Отменить штрих"
            className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-white/80 transition hover:bg-white/20 disabled:opacity-35"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={handleClear}
            disabled={strokeCount === 0}
            title="Очистить доску"
            className="flex items-center gap-1 rounded-full bg-rose-500/20 px-2.5 py-1 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/35 disabled:opacity-35"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Очистить</span>
          </button>
        </div>
      </div>

      {/* Drawing Surface */}
      <div ref={containerRef} className="relative flex-1 w-full min-h-[210px]">
        {strokeCount === 0 && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="font-display text-sm font-semibold tracking-wide text-white/22 md:text-base">
              Напишите решение стилусом, пальцем, мышью или маркером интерактивной доски
            </span>
          </div>
        )}
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishStroke}
          onPointerCancel={finishStroke}
          style={{ touchAction: 'none' }}
          className="h-full w-full cursor-crosshair"
        />
      </div>
    </div>
  );
};
