import React, { useState } from 'react';
import {
  CheckCircle,
  Eye,
  EyeOff,
  Flower2,
  PenTool,
  RotateCcw,
  Sliders,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AcademicNoteBubble,
  BentoCard,
  ClayButton,
  FloatingLilacEmblem,
} from '../components/BentoCard';
import { AnimatedText } from '../components/MicroAnimations';
import { WhiteboardCanvas } from '../components/WhiteboardCanvas';

/* ============================================================================
   SLIDE 10: АЛГОРИТМ РЕШЕНИЯ УРАВНЕНИЙ, СВОДЯЩИХСЯ К ЛИНЕЙНЫМ (§ 29)
   ============================================================================ */
const SOLVE_STEPS = [
  {
    num: '01',
    title: 'Раскрыть скобки',
    short: 'Тождественные преобразования',
    desc: 'Если в уравнении есть скобки или числовые делители, раскрываем скобки с помощью распределительного свойства умножения.',
  },
  {
    num: '02',
    title: 'Перенести слагаемые',
    short: 'С переменной — влево, числа — вправо',
    desc: 'Переносим слагаемые, содержащие переменную x, в левую часть уравнения, а свободные числа — в правую часть, меняя знаки переносимых слагаемых на противоположные.',
  },
  {
    num: '03',
    title: 'Привести подобные',
    short: 'Приведение к виду ax = b',
    desc: 'Приводим подобные слагаемые в левой и правой частях, получая стандартное линейное уравнение вида ax = b.',
  },
  {
    num: '04',
    title: 'Исследовать число a',
    short: 'Проверка a ≠ 0 или a = 0',
    desc: 'Определяем значение коэффициента a при переменной x: отличен ли он от нуля или равен нулю.',
  },
  {
    num: '05',
    title: 'Найти корень',
    short: 'x = b : a, любое число или ∅',
    desc: 'При a ≠ 0 делим b на a (x = b : a). При 0 · x = 0 ответом является множество всех чисел, а при 0 · x = b (b ≠ 0) — пустое множество ∅.',
  },
];

export const Slide10AlgorithmFlow: React.FC = () => {
  const [selected, setSelected] = useState<number>(0);
  const current = SOLVE_STEPS[selected];

  return (
    <div className="flex flex-col gap-5">
      <div>
        <span className="text-xs font-bold tracking-widest text-purple-200 uppercase">
          Раздел 04 • Методика решения (§ 29, стр. 15–16)
        </span>
        <AnimatedText
          as="h2"
          mode="reveal"
          text="Алгоритм решения линейного уравнения с одной переменной"
          className="font-display mt-1 text-3xl font-black text-white md:text-4xl"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
        {SOLVE_STEPS.map((st, idx) => {
          const active = idx === selected;
          return (
            <BentoCard
              key={st.num}
              variant={active ? 'highlight' : 'panel'}
              onClick={() => setSelected(idx)}
              className={`p-4 transition ${active ? 'ring-2 ring-white/80' : 'opacity-85 hover:opacity-100'}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xs font-black text-purple-200">
                  ШАГ {st.num}
                </span>
                <CheckCircle
                  className={`h-4 w-4 ${active ? 'text-emerald-300' : 'text-white/25'}`}
                />
              </div>
              <div className="font-display mt-2 text-base font-extrabold text-white leading-snug">
                {st.title}
              </div>
              <div className="mt-1.5 text-xs text-purple-100/80">{st.short}</div>
            </BentoCard>
          );
        })}
      </div>

      <AcademicNoteBubble
        key={selected}
        title={`Шаг ${current.num} • ${current.title}`}
      >
        {current.desc}
      </AcademicNoteBubble>
    </div>
  );
};

/* ============================================================================
   SLIDE 11: ПРИМЕР 1 ИЗ УЧЕБНИКА (§ 29, СТР. 14-15 — ЕДИНСТВЕННЫЙ КОРЕНЬ)
   ============================================================================ */
export const Slide11Example1: React.FC = () => {
  const [showSteps, setShowSteps] = useState(false);

  return (
    <div className="flex h-full max-h-[78dvh] flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold tracking-widest text-purple-200 uppercase">
            Раздел 05 • Практикум (§ 29, стр. 14–15)
          </span>
          <AnimatedText
            as="h2"
            mode="words"
            text="Пример 1 — Уравнение с единственным корнем"
            className="font-display mt-0.5 text-2xl font-black text-white md:text-3xl"
          />
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-purple-200/35 bg-purple-300/15 px-3.5 py-1 text-xs font-bold text-purple-100">
          <PenTool className="h-3.5 w-3.5 text-pink-200" />
          <span>Интерактивная доска</span>
        </span>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-12 min-h-0">
        <BentoCard
          variant="highlight"
          tilt={false}
          className="flex flex-col justify-between p-5 md:p-6 lg:col-span-4"
        >
          <div className="space-y-4">
            <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold tracking-wider text-purple-100 uppercase">
              Задание (§ 29, Пример 1)
            </span>

            <div className="rounded-2xl border border-white/25 bg-black/25 p-4">
              <div className="text-xs font-bold text-purple-200 uppercase">
                Найдите корень уравнения:
              </div>
              <div className="font-display mt-3 flex flex-wrap items-center gap-1.5 text-xl font-black text-white md:text-2xl tabular-nums">
                <span>(&minus;14x + 0,55) : 0,5 =</span>
                <span className="inline-flex flex-col items-center text-base leading-tight">
                  <span className="border-b border-white px-1">2</span>
                  <span>3</span>
                </span>
                <span>x &minus; 170,9</span>
              </div>
            </div>

            {showSteps && (
              <div className="space-y-1.5 rounded-2xl border border-emerald-300/30 bg-emerald-500/15 p-3.5 text-xs leading-relaxed text-white tabular-nums">
                <div>1) &minus;28x + 1,1 = (2/3)x &minus; 170,9</div>
                <div>2) &minus;28x &minus; (2/3)x = &minus;1,1 &minus; 170,9</div>
                <div>3) &minus;28(2/3)x = &minus;172</div>
                <div className="font-bold text-emerald-200">
                  4) x = 172 : (86/3) = 6 &nbsp; (Ответ: 6)
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowSteps((v) => !v)}
            className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold text-purple-100 transition hover:bg-white/20"
          >
            {showSteps ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            <span>{showSteps ? 'Скрыть ход решения' : 'Сверка хода решения'}</span>
          </button>
        </BentoCard>

        <div className="flex flex-col lg:col-span-8 min-h-[260px]">
          <WhiteboardCanvas boardId="merey-ex-1" />
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 12: ПРИМЕР 2 ИЗ УЧЕБНИКА (§ 29, СТР. 16 — ПУСТОЕ МНОЖЕСТВО ∅)
   ============================================================================ */
export const Slide12Example2: React.FC = () => {
  const [showSteps, setShowSteps] = useState(false);

  return (
    <div className="flex h-full max-h-[78dvh] flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold tracking-widest text-pink-200 uppercase">
            Раздел 05 • Практикум (§ 29, стр. 16)
          </span>
          <AnimatedText
            as="h2"
            mode="words"
            text="Пример 2 — Случай пустого множества решений"
            className="font-display mt-0.5 text-2xl font-black text-white md:text-3xl"
          />
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-pink-200/35 bg-pink-300/15 px-3.5 py-1 text-xs font-bold text-pink-100">
          <PenTool className="h-3.5 w-3.5 text-pink-200" />
          <span>Интерактивная доска</span>
        </span>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-12 min-h-0">
        <BentoCard
          variant="amber"
          tilt={false}
          className="flex flex-col justify-between p-5 md:p-6 lg:col-span-4"
        >
          <div className="space-y-4">
            <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold tracking-wider text-pink-100 uppercase">
              Задание (§ 29, Пример 2)
            </span>

            <div className="rounded-2xl border border-white/25 bg-black/25 p-4">
              <div className="text-xs font-bold text-pink-200 uppercase">Решите уравнение:</div>
              <div className="font-display mt-3 text-2xl font-black text-white tabular-nums">
                &minus;5x &minus; 0,74 = &minus;5x + 0,26
              </div>
            </div>

            {showSteps && (
              <div className="space-y-1.5 rounded-2xl border border-pink-200/30 bg-black/25 p-3.5 text-xs leading-relaxed text-white tabular-nums">
                <div>1) &minus;5x + 5x = 0,74 + 0,26</div>
                <div>2) 0 &middot; x = 1</div>
                <div className="font-bold text-pink-200">
                  Корней нет (множество решений пустое). Ответ: &empty;
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowSteps((v) => !v)}
            className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold text-pink-100 transition hover:bg-white/20"
          >
            {showSteps ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            <span>{showSteps ? 'Скрыть ход решения' : 'Сверка хода решения'}</span>
          </button>
        </BentoCard>

        <div className="flex flex-col lg:col-span-8 min-h-[260px]">
          <WhiteboardCanvas boardId="merey-ex-2" />
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 13: ПРИМЕР 3 ИЗ УЧЕБНИКА (§ 29, СТР. 16 — МНОЖЕСТВО ВСЕХ ЧИСЕЛ)
   ============================================================================ */
export const Slide13Example3: React.FC = () => {
  const [showSteps, setShowSteps] = useState(false);

  return (
    <div className="flex h-full max-h-[78dvh] flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold tracking-widest text-emerald-200 uppercase">
            Раздел 05 • Практикум (§ 29, стр. 16)
          </span>
          <AnimatedText
            as="h2"
            mode="words"
            text="Пример 3 — Бесконечное множество решений"
            className="font-display mt-0.5 text-2xl font-black text-white md:text-3xl"
          />
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/35 bg-emerald-300/15 px-3.5 py-1 text-xs font-bold text-emerald-100">
          <PenTool className="h-3.5 w-3.5 text-emerald-200" />
          <span>Интерактивная доска</span>
        </span>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-12 min-h-0">
        <BentoCard
          variant="emerald"
          tilt={false}
          className="flex flex-col justify-between p-5 md:p-6 lg:col-span-4"
        >
          <div className="space-y-4">
            <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold tracking-wider text-emerald-100 uppercase">
              Задание (§ 29, стр. 16)
            </span>

            <div className="rounded-2xl border border-white/25 bg-black/25 p-4">
              <div className="text-xs font-bold text-emerald-200 uppercase">Решите уравнение:</div>
              <div className="font-display mt-3 text-2xl font-black text-white tabular-nums">
                (1,8x &minus; 4,5) : 9 = &minus;0,5 + 0,2x
              </div>
            </div>

            {showSteps && (
              <div className="space-y-1.5 rounded-2xl border border-emerald-200/30 bg-black/25 p-3.5 text-xs leading-relaxed text-white tabular-nums">
                <div>1) 0,2x &minus; 0,5 = &minus;0,5 + 0,2x</div>
                <div>2) 0,2x &minus; 0,2x = &minus;0,5 + 0,5</div>
                <div>3) 0 &middot; x = 0</div>
                <div className="font-bold text-emerald-200">
                  Ответ: множество всех чисел (любое число).
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowSteps((v) => !v)}
            className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold text-emerald-100 transition hover:bg-white/20"
          >
            {showSteps ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            <span>{showSteps ? 'Скрыть ход решения' : 'Сверка хода решения'}</span>
          </button>
        </BentoCard>

        <div className="flex flex-col lg:col-span-8 min-h-[260px]">
          <WhiteboardCanvas boardId="merey-ex-3" />
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 14: ИНТЕРАКТИВНАЯ ЛАБОРАТОРИЯ УРАВНЕНИЯ ax = b
   ============================================================================ */
export const Slide14InteractiveLab: React.FC = () => {
  const [a, setA] = useState<number>(4);
  const [b, setB] = useState<number>(12);

  const rootStatus =
    a !== 0
      ? `Единственный корень: x = ${Number((b / a).toFixed(3)).toString().replace('.', ',')}`
      : b === 0
      ? 'Бесконечно много корней (x — любое число)'
      : 'Корней нет (множество решений пустое: ∅)';

  const barData = [-2, -1, 0, 1, 2, 3, 4].map((xVal) => ({
    xLabel: `x=${xVal}`,
    diff: Number((a * xVal - b).toFixed(2)),
  }));

  return (
    <div className="flex flex-col gap-5">
      <div>
        <span className="text-xs font-bold tracking-widest text-purple-200 uppercase">
          Раздел 06 • Интерактивное моделирование
        </span>
        <AnimatedText
          as="h2"
          mode="blur"
          text="Исследователь коэффициентов уравнения ax = b"
          className="font-display mt-1 text-3xl font-black text-white md:text-4xl"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <BentoCard variant="highlight" noSwipe className="flex flex-col justify-between p-6 lg:col-span-5">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-purple-100 uppercase">
              <Sliders className="h-4 w-4 text-pink-200" />
              <span>Параметры a и b</span>
            </div>

            <div className="rounded-2xl border border-white/25 bg-black/25 p-4 text-center">
              <div className="font-display text-3xl font-black text-white tabular-nums">
                {a} &middot; x = {b}
              </div>
              <div className="mt-2 text-sm font-bold text-pink-200">{rootStatus}</div>
            </div>

            <div className="space-y-3" data-no-swipe="true">
              <label className="flex flex-col gap-1 text-sm">
                <span className="font-semibold text-purple-100">Коэффициент a = {a}</span>
                <input
                  type="range"
                  min={-10}
                  max={10}
                  step={1}
                  value={a}
                  onChange={(e) => setA(Number(e.target.value))}
                  className="accent-purple-300"
                />
              </label>

              <label className="flex flex-col gap-1 text-sm">
                <span className="font-semibold text-pink-100">Свободное число b = {b}</span>
                <input
                  type="range"
                  min={-15}
                  max={15}
                  step={1}
                  value={b}
                  onChange={(e) => setB(Number(e.target.value))}
                  className="accent-pink-300"
                />
              </label>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2" data-no-swipe="true">
            <button
              type="button"
              onClick={() => {
                setA(4);
                setB(12);
              }}
              className="rounded-xl bg-emerald-400/25 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-400/40"
            >
              a &ne; 0 (4x = 12)
            </button>
            <button
              type="button"
              onClick={() => {
                setA(0);
                setB(0);
              }}
              className="rounded-xl bg-purple-400/25 px-3 py-1.5 text-xs font-bold text-white hover:bg-purple-400/40"
            >
              0 &middot; x = 0
            </button>
            <button
              type="button"
              onClick={() => {
                setA(0);
                setB(7);
              }}
              className="rounded-xl bg-pink-400/25 px-3 py-1.5 text-xs font-bold text-white hover:bg-pink-400/40"
            >
              0 &middot; x = 7 (&empty;)
            </button>
          </div>
        </BentoCard>

        <BentoCard variant="panel" noSwipe className="p-6 lg:col-span-7">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-display text-sm font-bold text-white">
              Значение невязки (ax &minus; b) при различных x
            </span>
            <span className="text-xs text-purple-200/80">Корень там, где ax &minus; b = 0</span>
          </div>

          <div className="h-[225px] w-full" data-no-swipe="true">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.12)" />
                <XAxis dataKey="xLabel" stroke="rgba(255,255,255,0.7)" tick={{ fontSize: 12 }} />
                <YAxis stroke="rgba(255,255,255,0.7)" tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(38, 16, 60, 0.94)',
                    border: '1px solid rgba(233,213,255,0.3)',
                    borderRadius: '14px',
                    color: '#fff',
                  }}
                />
                <Bar dataKey="diff" name="ax − b" fill="#D8B4FE" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </BentoCard>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 15: ЗАКЛЮЧЕНИЕ И ВЫВОДЫ ПО ТЕМЕ (ЧИСТО АКАДЕМИЧЕСКИЙ ФИНАЛ)
   ============================================================================ */
export const Slide15Finale: React.FC<{ onGoToSlide: (idx: number) => void }> = ({
  onGoToSlide,
}) => (
  <div className="flex flex-col items-center justify-center gap-6 text-center">
    <FloatingLilacEmblem label="ax=b" />

    <div className="space-y-3">
      <div className="inline-flex items-center gap-2 rounded-full border border-purple-200/35 bg-purple-300/18 px-4 py-1.5 text-xs font-bold tracking-widest text-purple-100 uppercase">
        <Flower2 className="h-3.5 w-3.5 text-pink-200" />
        <span>Итоги темы • Линейные уравнения с одной переменной</span>
      </div>

      <AnimatedText
        as="h2"
        mode="chars"
        text="Благодарю за внимание!"
        className="font-display text-4xl font-black text-white sm:text-5xl xl:text-6xl"
      />

      <AnimatedText
        as="p"
        mode="blur"
        delay={0.2}
        text="Свойства верных числовых равенств и равносильных преобразований позволяют свести сложное уравнение к виду ax = b и точно определить множество его решений."
        className="mx-auto max-w-2xl text-base leading-relaxed text-purple-50/85 md:text-lg"
      />

      <div className="pt-1">
        <span className="inline-flex items-center gap-2.5 rounded-2xl border border-purple-200/35 bg-white/12 px-5 py-2.5 font-display text-base font-extrabold text-white">
          <span className="h-2.5 w-2.5 rounded-full bg-pink-300 shadow-[0_0_8px_#f9a8d4]" />
          <span>Выполнила: Үміткәрімова Мерей</span>
        </span>
      </div>
    </div>

    <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-3xl">
      <button
        type="button"
        onClick={() => onGoToSlide(2)}
        className="rounded-full border border-purple-200/25 bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/20"
      >
        Свойства равенств (03)
      </button>
      <button
        type="button"
        onClick={() => onGoToSlide(4)}
        className="rounded-full border border-purple-200/25 bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/20"
      >
        Равносильность (05)
      </button>
      <button
        type="button"
        onClick={() => onGoToSlide(7)}
        className="rounded-full border border-purple-200/25 bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/20"
      >
        Три случая ax = b (08)
      </button>
      <button
        type="button"
        onClick={() => onGoToSlide(10)}
        className="rounded-full border border-purple-200/35 bg-purple-400/25 px-4 py-2 text-xs font-bold text-purple-50 transition hover:bg-purple-400/40"
      >
        Пример 1 (11)
      </button>
      <button
        type="button"
        onClick={() => onGoToSlide(11)}
        className="rounded-full border border-pink-200/35 bg-pink-400/25 px-4 py-2 text-xs font-bold text-pink-50 transition hover:bg-pink-400/40"
      >
        Пример 2 (12)
      </button>
      <button
        type="button"
        onClick={() => onGoToSlide(12)}
        className="rounded-full border border-emerald-200/35 bg-emerald-400/25 px-4 py-2 text-xs font-bold text-emerald-50 transition hover:bg-emerald-400/40"
      >
        Пример 3 (13)
      </button>
    </div>

    <ClayButton onClick={() => onGoToSlide(0)}>
      <RotateCcw className="h-4 w-4" />
      <span>В начало презентации</span>
    </ClayButton>
  </div>
);
