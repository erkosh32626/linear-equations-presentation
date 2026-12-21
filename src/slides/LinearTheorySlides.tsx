import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowLeftRight,
  CheckCircle2,
  Equal,
  EqualNot,
  Flower2,
  Scale,
  RefreshCw,
} from 'lucide-react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceDot,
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
import {
  AnimatedText,
  CountUp,
  StaggerGroup,
  StaggerItem,
} from '../components/MicroAnimations';

/* ============================================================================
   SLIDE 01: ТИТУЛЬНЫЙ СЛАЙД (ҮМІТКӘРІМОВА МЕРЕЙ)
   ============================================================================ */
export const Slide01Hero: React.FC<{ onStart: () => void; onJumpExamples: () => void }> = ({
  onStart,
  onJumpExamples,
}) => (
  <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
    <div className="flex flex-col gap-4 lg:col-span-7">
      <div className="inline-flex w-fit items-center gap-2 rounded-full border border-purple-200/35 bg-purple-300/15 px-4 py-1.5 text-xs font-bold tracking-widest text-purple-100 uppercase">
        <Flower2 className="h-3.5 w-3.5 text-pink-200" />
        <span>Математика • § 29 • Алгебраические равенства</span>
      </div>

      <div>
        <AnimatedText
          as="h1"
          mode="chars"
          text="Линейное уравнение"
          className="font-display text-4xl leading-[1.08] font-black tracking-tight text-white sm:text-5xl xl:text-6xl"
        />
        <AnimatedText
          as="div"
          mode="gradient"
          delay={0.2}
          text="с одной переменной"
          className="font-display mt-1 text-3xl leading-tight font-extrabold sm:text-4xl xl:text-5xl"
        />
      </div>

      <AnimatedText
        as="p"
        mode="blur"
        delay={0.28}
        text="Числовые равенства и их свойства, понятие равносильных уравнений, исследование корней уравнения вида ax = b и методы их решения."
        className="max-w-2xl text-base leading-relaxed text-purple-50/85 md:text-lg"
      />

      {/* Авторская карточка */}
      <div className="inline-flex w-fit items-center gap-3 rounded-2xl border border-purple-200/35 bg-white/12 px-5 py-2.5 backdrop-blur-md">
        <span className="h-2.5 w-2.5 rounded-full bg-pink-300 shadow-[0_0_10px_#f9a8d4]" />
        <span className="text-sm font-medium text-purple-100">Выполнила:</span>
        <span className="font-display text-base font-extrabold tracking-tight text-white">
          Үміткәрімова Мерей
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-3.5 pt-1">
        <ClayButton onClick={onStart}>
          <span>Перейти к теме</span>
          <ArrowRight className="h-4 w-4" />
        </ClayButton>
        <button
          type="button"
          onClick={onJumpExamples}
          className="rounded-full border border-purple-200/30 bg-white/10 px-5 py-3 font-display text-sm font-bold text-white transition hover:bg-white/20"
        >
          Примеры решения (§ 29)
        </button>
      </div>
    </div>

    <StaggerGroup className="grid grid-cols-2 gap-4 lg:col-span-5">
      <StaggerItem className="col-span-2">
        <BentoCard variant="highlight" className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-bold tracking-wider text-purple-100 uppercase">
                Общий вид линейного уравнения
              </div>
              <div className="font-display mt-2 text-4xl font-black tracking-tight text-white md:text-5xl">
                <span className="text-purple-200">a</span>x ={' '}
                <span className="text-pink-200">b</span>
              </div>
              <p className="mt-2 text-sm text-purple-50/85">
                где <strong>x</strong> — переменная (неизвестное), <strong>a</strong> и{' '}
                <strong>b</strong> — некоторые числа.
              </p>
            </div>
            <FloatingLilacEmblem label="ax=b" />
          </div>
        </BentoCard>
      </StaggerItem>

      <StaggerItem>
        <BentoCard variant="emerald" className="p-5">
          <div className="text-xs font-bold tracking-wider text-emerald-100 uppercase">
            Правила равносильности
          </div>
          <div className="font-display mt-1.5 text-3xl font-black text-white md:text-4xl">
            <CountUp end={3} duration={1.0} suffix=" правила" />
          </div>
          <div className="mt-1 text-xs text-emerald-100/85">Сохраняют все корни уравнения</div>
        </BentoCard>
      </StaggerItem>

      <StaggerItem>
        <BentoCard variant="amber" className="p-5">
          <div className="text-xs font-bold tracking-wider text-pink-100 uppercase">
            Исследование корней
          </div>
          <div className="font-display mt-1.5 text-3xl font-black text-white md:text-4xl">
            <CountUp end={3} duration={1.0} suffix=" случая" />
          </div>
          <div className="mt-1 text-xs text-pink-100/85">1 корень • любое число • ∅</div>
        </BentoCard>
      </StaggerItem>
    </StaggerGroup>
  </div>
);

/* ============================================================================
   SLIDE 02: ЧИСЛОВЫЕ РАВЕНСТВА И ИХ ОБЩИЕ СВОЙСТВА
   ============================================================================ */
export const Slide02NumericalEqualities: React.FC = () => (
  <div className="flex flex-col gap-5">
    <div className="flex items-end justify-between">
      <div>
        <span className="text-xs font-bold tracking-widest text-purple-200 uppercase">
          Раздел 01 • Числовые равенства
        </span>
        <AnimatedText
          as="h2"
          mode="reveal"
          text="Числовые равенства и их базовые свойства"
          className="font-display mt-1 text-3xl font-black text-white md:text-4xl"
        />
      </div>
      <FloatingLilacEmblem label="A = B" />
    </div>

    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <BentoCard variant="panel" className="flex flex-col justify-between p-6 md:p-7 lg:col-span-7">
        <div>
          <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold tracking-wider text-purple-100 uppercase">
            Понятие верного числового равенства
          </span>
          <p className="mt-4 text-lg leading-relaxed text-white/95 md:text-xl">
            Два числовых выражения, соединённые знаком <strong>«=»</strong>, образуют{' '}
            <strong className="text-purple-200">числовое равенство</strong>. Если значения левой и
            правой частей совпадают, равенство называют <strong>верным</strong>.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-emerald-300/35 bg-emerald-500/15 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-200 uppercase">
              <Equal className="h-4 w-4" />
              <span>Верное равенство</span>
            </div>
            <div className="font-display mt-2 text-2xl font-black text-white tabular-nums">
              14 + 6 = 4 &middot; 5
            </div>
            <div className="mt-1 text-xs text-emerald-100/80">Обе части равны числу 20</div>
          </div>

          <div className="rounded-2xl border border-pink-300/35 bg-pink-500/15 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-pink-200 uppercase">
              <EqualNot className="h-4 w-4" />
              <span>Неверное равенство</span>
            </div>
            <div className="font-display mt-2 text-2xl font-black text-white tabular-nums">
              15 &minus; 3 = 2 &middot; 5
            </div>
            <div className="mt-1 text-xs text-pink-100/80">12 &ne; 10 (значения различны)</div>
          </div>
        </div>
      </BentoCard>

      <StaggerGroup className="flex flex-col gap-3.5 lg:col-span-5">
        <StaggerItem>
          <BentoCard variant="highlight" className="p-5">
            <div className="text-xs font-bold text-purple-200 uppercase">1. Рефлексивность</div>
            <div className="font-display mt-1 text-2xl font-black text-white">a = a</div>
            <div className="mt-1 text-xs text-purple-100/85">Любое число равно самому себе.</div>
          </BentoCard>
        </StaggerItem>

        <StaggerItem>
          <BentoCard variant="emerald" className="p-5">
            <div className="text-xs font-bold text-emerald-200 uppercase">2. Симметричность</div>
            <div className="font-display mt-1 text-2xl font-black text-white">
              Если a = b, то b = a
            </div>
            <div className="mt-1 text-xs text-emerald-100/85">
              Левую и правую части можно менять местами.
            </div>
          </BentoCard>
        </StaggerItem>

        <StaggerItem>
          <BentoCard variant="amber" className="p-5">
            <div className="text-xs font-bold text-pink-200 uppercase">3. Транзитивность</div>
            <div className="font-display mt-1 text-2xl font-black text-white">
              a = b и b = c &rArr; a = c
            </div>
            <div className="mt-1 text-xs text-pink-100/85">
              Два числа, равные третьему, равны между собой.
            </div>
          </BentoCard>
        </StaggerItem>
      </StaggerGroup>
    </div>
  </div>
);

/* ============================================================================
   SLIDE 03: АРИФМЕТИЧЕСКИЕ СВОЙСТВА ВЕРНЫХ ЧИСЛОВЫХ РАВЕНСТВ (ИНТЕРАКТИВ ВЕСОВ)
   ============================================================================ */
export const Slide03EqualityProperties: React.FC = () => {
  const [val, setVal] = useState<number>(12);
  const [historyOp, setHistoryOp] = useState<string>('Исходное равенство: 3 · 4 = 10 + 2');

  const applyOp = (label: string, nextVal: number) => {
    setVal(nextVal);
    setHistoryOp(label);
  };

  return (
    <div className="flex flex-col gap-5">
      <div>
        <span className="text-xs font-bold tracking-widest text-purple-200 uppercase">
          Раздел 01 • Свойства верных числовых равенств
        </span>
        <AnimatedText
          as="h2"
          mode="words"
          text="Действия над обеими частями верного равенства"
          className="font-display mt-1 text-3xl font-black text-white md:text-4xl"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <BentoCard variant="highlight" className="p-6">
          <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-purple-100 uppercase">
            Свойство сложения и вычитания
          </span>
          <div className="font-display my-4 text-3xl font-black text-white md:text-4xl">
            a = b &rArr; a + <span className="text-pink-300">c</span> = b +{' '}
            <span className="text-pink-300">c</span>
          </div>
          <p className="text-sm leading-relaxed text-purple-50/90 md:text-base">
            Если к обеим частям верного числового равенства прибавить (или из обеих частей вычесть)
            одно и то же число <strong>c</strong>, то получится верное числовое равенство.
          </p>
        </BentoCard>

        <BentoCard variant="emerald" className="p-6">
          <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-emerald-100 uppercase">
            Свойство умножения и деления (c &ne; 0)
          </span>
          <div className="font-display my-4 text-3xl font-black text-white md:text-4xl">
            a = b &rArr; a &middot; <span className="text-emerald-300">c</span> = b &middot;{' '}
            <span className="text-emerald-300">c</span>
          </div>
          <p className="text-sm leading-relaxed text-emerald-50/90 md:text-base">
            Если обе части верного числового равенства умножить или разделить на одно и то же{' '}
            <strong>отличное от нуля число c</strong>, то получится верное числовое равенство.
          </p>
        </BentoCard>
      </div>

      {/* Интерактивная демонстрация равновесия */}
      <BentoCard variant="panel" noSwipe className="p-5 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Scale className="h-6 w-6 text-pink-200" />
            <div>
              <div className="font-display text-sm font-bold text-white">
                Интерактивные математические весы: {historyOp}
              </div>
              <div className="text-xs text-purple-200/80">
                Одинаковое действие над левой и правой частью сохраняет баланс
              </div>
            </div>
          </div>

          <div className="font-display rounded-2xl border border-purple-200/30 bg-black/25 px-6 py-2.5 text-2xl font-black text-white tabular-nums">
            {val} = {val}
          </div>

          <div className="flex flex-wrap items-center gap-2" data-no-swipe="true">
            <button
              type="button"
              onClick={() => applyOp(`Прибавили 6 к обеим частям`, val + 6)}
              className="rounded-xl bg-purple-400/25 px-3.5 py-2 font-display text-xs font-extrabold text-white hover:bg-purple-400/40"
            >
              + 6
            </button>
            <button
              type="button"
              onClick={() => applyOp(`Вычли 4 из обеих частей`, val - 4)}
              className="rounded-xl bg-pink-400/25 px-3.5 py-2 font-display text-xs font-extrabold text-white hover:bg-pink-400/40"
            >
              &minus; 4
            </button>
            <button
              type="button"
              onClick={() => applyOp(`Умножили обе части на 2`, val * 2)}
              className="rounded-xl bg-emerald-400/25 px-3.5 py-2 font-display text-xs font-extrabold text-white hover:bg-emerald-400/40"
            >
              &times; 2
            </button>
            <button
              type="button"
              onClick={() => applyOp(`Разделили обе части на 2`, Number((val / 2).toFixed(2)))}
              className="rounded-xl bg-sky-400/25 px-3.5 py-2 font-display text-xs font-extrabold text-white hover:bg-sky-400/40"
            >
              : 2
            </button>
            <button
              type="button"
              onClick={() => applyOp('Исходное равенство: 3 · 4 = 10 + 2', 12)}
              title="Сбросить"
              className="rounded-xl bg-white/10 p-2 text-white/80 hover:bg-white/20"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </BentoCard>
    </div>
  );
};

/* ============================================================================
   SLIDE 04: УРАВНЕНИЕ И КОРЕНЬ УРАВНЕНИЯ
   ============================================================================ */
export const Slide04EquationAndRoot: React.FC = () => {
  const [candidateX, setCandidateX] = useState<number>(6);
  const lhs = 3 * candidateX - 5;
  const rhs = 13;
  const isRoot = lhs === rhs;

  return (
    <div className="flex flex-col gap-5">
      <div>
        <span className="text-xs font-bold tracking-widest text-pink-200 uppercase">
          Раздел 02 • Базовые определения (§ 29)
        </span>
        <AnimatedText
          as="h2"
          mode="blur"
          text="Переменная, корень уравнения и его решение"
          className="font-display mt-1 text-3xl font-black text-white md:text-4xl"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <StaggerGroup className="flex flex-col gap-4 lg:col-span-7">
          <StaggerItem>
            <BentoCard variant="panel" className="p-5">
              <div className="text-xs font-bold text-purple-200 uppercase">Уравнение</div>
              <p className="mt-1.5 text-base leading-relaxed text-white/95">
                Равенство, содержащее неизвестное число, обозначенное буквой (переменной{' '}
                <strong>x</strong>), называется <strong>уравнением</strong>.
              </p>
            </BentoCard>
          </StaggerItem>

          <StaggerItem>
            <BentoCard variant="highlight" className="p-5">
              <div className="text-xs font-bold text-purple-100 uppercase">Корень уравнения</div>
              <p className="mt-1.5 text-base leading-relaxed text-white/95">
                Значение переменной, при подстановке которого уравнение обращается в{' '}
                <strong className="text-pink-200">верное числовое равенство</strong>, называется{' '}
                <strong>корнем уравнения</strong>.
              </p>
            </BentoCard>
          </StaggerItem>

          <StaggerItem>
            <BentoCard variant="emerald" className="p-5">
              <div className="text-xs font-bold text-emerald-200 uppercase">Решить уравнение</div>
              <p className="mt-1.5 text-base leading-relaxed text-white/95">
                <strong>Решить уравнение</strong> — значит найти все его корни или доказать, что их
                нет (множество решений пустое — <strong>&empty;</strong>).
              </p>
            </BentoCard>
          </StaggerItem>
        </StaggerGroup>

        <BentoCard variant="amber" noSwipe className="flex flex-col justify-between p-6 lg:col-span-5">
          <div>
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-pink-100 uppercase">
              Интерактивная проверка корня
            </span>
            <div className="font-display mt-4 text-center text-3xl font-black text-white">
              3x &minus; 5 = 13
            </div>
            <p className="mt-2 text-center text-xs text-purple-100/85">
              Выберите значение x для подстановки в уравнение:
            </p>

            <div className="mt-4 grid grid-cols-4 gap-2" data-no-swipe="true">
              {[2, 4, 6, 8].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setCandidateX(v)}
                  className={`rounded-xl py-2 font-display text-sm font-black transition ${
                    candidateX === v
                      ? 'bg-white text-[#3B1F54] shadow-[0_0_14px_rgba(255,255,255,0.75)]'
                      : 'bg-white/12 text-white hover:bg-white/22'
                  }`}
                >
                  x = {v}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-white/20 bg-black/25 p-4 text-center">
            <div className="font-display text-lg font-bold text-white tabular-nums">
              3 &middot; {candidateX} &minus; 5 = {lhs}{' '}
              {isRoot ? '= 13' : `≠ ${rhs}`}
            </div>
            <div
              className={`mt-1.5 text-sm font-extrabold ${
                isRoot ? 'text-emerald-300' : 'text-pink-200'
              }`}
            >
              {isRoot
                ? `Верное равенство! Число ${candidateX} — корень уравнения.`
                : `Неверное равенство: ${candidateX} не является корнем.`}
            </div>
          </div>
        </BentoCard>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 05: РАВНОСИЛЬНЫЕ УРАВНЕНИЯ (§ 29, СТР. 15)
   ============================================================================ */
export const Slide05EquivalentEquations: React.FC = () => (
  <div className="flex flex-col gap-5">
    <div className="flex items-end justify-between">
      <div>
        <span className="text-xs font-bold tracking-widest text-purple-200 uppercase">
          Раздел 02 • Равносильность (§ 29, стр. 15)
        </span>
        <AnimatedText
          as="h2"
          mode="reveal"
          text="Равносильные уравнения"
          className="font-display mt-1 text-3xl font-black text-white md:text-4xl"
        />
      </div>
      <FloatingLilacEmblem label="⇔" />
    </div>

    <BentoCard variant="highlight" className="p-6 md:p-7">
      <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-purple-100 uppercase">
        <ArrowLeftRight className="h-4 w-4 text-pink-200" />
        <span>Определение из учебника (§ 29, стр. 15)</span>
      </div>
      <p className="mt-3 text-lg leading-relaxed text-white md:text-2xl">
        Уравнения, имеющие <strong className="text-pink-200">одни и те же корни</strong> или{' '}
        <strong className="text-purple-200">не имеющие корней</strong>, называются{' '}
        <strong>равносильными уравнениями</strong>.
      </p>
    </BentoCard>

    <StaggerGroup className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <StaggerItem>
        <BentoCard variant="panel" className="h-full p-5">
          <span className="rounded-full bg-purple-300/20 px-3 py-0.5 text-xs font-bold text-purple-100">
            Пример 1 (стр. 15)
          </span>
          <div className="font-display mt-3 text-lg font-black text-white">
            x + 8 = 18
            <div className="my-1 text-sm text-pink-300">&hArr; равносильно</div>
            x + 8 &minus; 6x = 18 &minus; 6x
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-purple-100/85">
            Оба уравнения имеют один и тот же единственный корень <strong>x = 10</strong>.
          </p>
        </BentoCard>
      </StaggerItem>

      <StaggerItem>
        <BentoCard variant="emerald" className="h-full p-5">
          <span className="rounded-full bg-emerald-300/20 px-3 py-0.5 text-xs font-bold text-emerald-100">
            Пример 2 (стр. 15)
          </span>
          <div className="font-display mt-3 text-lg font-black text-white">
            |x| = 7
            <div className="my-1 text-sm text-emerald-300">&hArr; равносильно</div>
            (x &minus; 7) &middot; (x + 7) = 0
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-emerald-50/85">
            Множества корней полностью совпадают: оба уравнения имеют корни <strong>7</strong> и{' '}
            <strong>&minus;7</strong>.
          </p>
        </BentoCard>
      </StaggerItem>

      <StaggerItem>
        <BentoCard variant="amber" className="h-full p-5">
          <span className="rounded-full bg-pink-300/20 px-3 py-0.5 text-xs font-bold text-pink-100">
            Случай без корней
          </span>
          <div className="font-display mt-3 text-lg font-black text-white">
            0 &middot; x = 5
            <div className="my-1 text-sm text-pink-200">&hArr; равносильно</div>
            x + 1 = x &minus; 4
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-pink-50/85">
            Ни первое, ни второе уравнение не имеет корней (<strong>&empty;</strong>), поэтому они также равносильны.
          </p>
        </BentoCard>
      </StaggerItem>
    </StaggerGroup>
  </div>
);

/* ============================================================================
   SLIDE 06: ПРАВИЛА РАВНОСИЛЬНЫХ ПРЕОБРАЗОВАНИЙ УРАВНЕНИЙ (§ 29, СТР. 16)
   ============================================================================ */
export const Slide06EquivalenceRules: React.FC = () => (
  <div className="flex flex-col gap-5">
    <div>
      <span className="text-xs font-bold tracking-widest text-purple-200 uppercase">
        Раздел 02 • Свойства уравнений (§ 29, стр. 16)
      </span>
      <AnimatedText
        as="h2"
        mode="words"
        text="Правила равносильных преобразований уравнений"
        className="font-display mt-1 text-3xl font-black text-white md:text-4xl"
      />
    </div>

    <AcademicNoteBubble title="Тождественная замена выражений (стр. 16)">
      Если выражения, стоящие в левой и правой частях уравнения, заменить{' '}
      <strong>тождественно равными выражениями</strong> (раскрыть скобки, привести подобные
      слагаемые), то получится уравнение, <strong>равносильное данному</strong>.
    </AcademicNoteBubble>

    <StaggerGroup className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <StaggerItem>
        <BentoCard variant="highlight" className="h-full p-6">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold text-purple-100">
              Правило 1
            </span>
            <CheckCircle2 className="h-4 w-4 text-pink-200" />
          </div>
          <div className="font-display mt-3 text-xl font-black text-white">
            Перенос слагаемого
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-purple-50/90">
            Если какое-либо слагаемое перенести из одной части уравнения в другую,{' '}
            <strong className="text-pink-200">поменяв его знак на противоположный</strong>, то
            получится равносильное уравнение.
          </p>
        </BentoCard>
      </StaggerItem>

      <StaggerItem>
        <BentoCard variant="panel" className="h-full p-6">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold text-purple-100">
              Правило 2
            </span>
            <CheckCircle2 className="h-4 w-4 text-purple-200" />
          </div>
          <div className="font-display mt-3 text-xl font-black text-white">
            Прибавление числа
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-purple-50/90">
            Если к обеим частям уравнения <strong>прибавить одно и то же число</strong>, то
            получится уравнение, равносильное данному уравнению.
          </p>
        </BentoCard>
      </StaggerItem>

      <StaggerItem>
        <BentoCard variant="emerald" className="h-full p-6">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold text-emerald-100">
              Правило 3
            </span>
            <CheckCircle2 className="h-4 w-4 text-emerald-200" />
          </div>
          <div className="font-display mt-3 text-xl font-black text-white">
            Умножение и деление
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-emerald-50/90">
            Если обе части уравнения умножить или разделить на одно и то же{' '}
            <strong className="text-emerald-200">отличное от нуля число</strong>, то получится
            равносильное уравнение.
          </p>
        </BentoCard>
      </StaggerItem>
    </StaggerGroup>
  </div>
);

/* ============================================================================
   SLIDE 07: ОПРЕДЕЛЕНИЕ ЛИНЕЙНОГО УРАВНЕНИЯ С ОДНОЙ ПЕРЕМЕННОЙ (§ 29, СТР. 14)
   ============================================================================ */
export const Slide07LinearDefinition: React.FC = () => (
  <div className="flex flex-col gap-5">
    <div>
      <span className="text-xs font-bold tracking-widest text-pink-200 uppercase">
        Раздел 03 • Центральное понятие (§ 29, стр. 14)
      </span>
      <AnimatedText
        as="h2"
        mode="chars"
        text="Линейное уравнение с одной переменной"
        className="font-display mt-1 text-3xl font-black text-white md:text-4xl"
      />
    </div>

    <BentoCard variant="highlight" className="p-7">
      <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <span className="rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold tracking-wider text-purple-100 uppercase">
            Строгое определение (§ 29, стр. 14)
          </span>
          <p className="mt-4 text-lg leading-relaxed text-white md:text-xl">
            Уравнение вида <strong className="text-pink-200">ax = b</strong>, где{' '}
            <strong>x</strong> — переменная (неизвестное число, которое нужно найти),{' '}
            <strong>a</strong> и <strong>b</strong> — некоторые числа, называется{' '}
            <strong className="text-purple-200">линейным уравнением с одной переменной</strong>.
          </p>
        </div>

        <div className="rounded-3xl border border-purple-200/35 bg-black/25 px-9 py-5 font-display text-5xl font-black text-white shadow-lg">
          <span className="text-purple-200">a</span>x = <span className="text-pink-300">b</span>
        </div>
      </div>
    </BentoCard>

    <div>
      <div className="mb-2.5 text-xs font-bold tracking-wider text-purple-200 uppercase">
        Примеры линейных уравнений из учебника (§ 29, стр. 14):
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <BentoCard variant="panel" className="p-5">
          <div className="font-display text-2xl font-black text-white tabular-nums">
            &minus;45,8x = 9,16
          </div>
          <div className="mt-2 text-sm text-purple-100/85">
            Коэффициент <strong>a = &minus;45,8</strong>, свободное число <strong>b = 9,16</strong>
          </div>
        </BentoCard>

        <BentoCard variant="emerald" className="p-5">
          <div className="font-display text-2xl font-black text-white tabular-nums">
            &minus;x = 10,7
          </div>
          <div className="mt-2 text-sm text-emerald-50/85">
            Коэффициент <strong>a = &minus;1</strong>, свободное число <strong>b = 10,7</strong>
          </div>
        </BentoCard>

        <BentoCard variant="amber" className="p-5">
          <div className="font-display flex items-center gap-2 text-2xl font-black text-white tabular-nums">
            <span className="inline-flex flex-col items-center text-lg leading-tight">
              <span className="border-b border-white px-1">34</span>
              <span>35</span>
            </span>
            <span>x =</span>
            <span className="inline-flex flex-col items-center text-lg leading-tight">
              <span className="border-b border-white px-1">17</span>
              <span>5</span>
            </span>
          </div>
          <div className="mt-2 text-sm text-pink-50/85">
            Коэффициент <strong>a = 34/35</strong>, число <strong>b = 17/5</strong>
          </div>
        </BentoCard>
      </div>
    </div>
  </div>
);

/* ============================================================================
   SLIDE 08: ИССЛЕДОВАНИЕ КОРНЕЙ УРАВНЕНИЯ ax = b (ТРИ СЛУЧАЯ, СТР. 14, 16)
   ============================================================================ */
export const Slide08ThreeCases: React.FC = () => (
  <div className="flex flex-col gap-5">
    <div>
      <span className="text-xs font-bold tracking-widest text-purple-200 uppercase">
        Раздел 03 • Исследование линейного уравнения (§ 29, стр. 14)
      </span>
      <AnimatedText
        as="h2"
        mode="reveal"
        text="Сколько корней имеет уравнение ax = b?"
        className="font-display mt-1 text-3xl font-black text-white md:text-4xl"
      />
    </div>

    <StaggerGroup className="grid grid-cols-1 gap-5 md:grid-cols-3">
      <StaggerItem>
        <BentoCard variant="emerald" className="flex h-full flex-col justify-between p-6">
          <div>
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold text-emerald-100 uppercase">
              Случай 1 • a &ne; 0
            </span>
            <div className="font-display mt-4 text-2xl font-black text-white">
              Единственный корень
            </div>
            <div className="my-4 rounded-2xl border border-white/20 bg-black/25 py-4 text-center font-display text-3xl font-black text-emerald-200">
              x = b : a = b / a
            </div>
          </div>
          <p className="text-sm leading-relaxed text-emerald-50/90">
            Неизвестный множитель <strong>x</strong> находится делением произведения{' '}
            <strong>b</strong> на известный множитель <strong>a &ne; 0</strong>.
          </p>
        </BentoCard>
      </StaggerItem>

      <StaggerItem>
        <BentoCard variant="highlight" className="flex h-full flex-col justify-between p-6">
          <div>
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold text-purple-100 uppercase">
              Случай 2 • a = 0 и b = 0
            </span>
            <div className="font-display mt-4 text-2xl font-black text-white">
              Любое число
            </div>
            <div className="my-4 rounded-2xl border border-white/20 bg-black/25 py-4 text-center font-display text-3xl font-black text-purple-200">
              0 &middot; x = 0 &rArr; 0 = 0
            </div>
          </div>
          <p className="text-sm leading-relaxed text-purple-50/90">
            При подстановке любого числа <strong>x</strong> получается верное равенство{' '}
            <strong>0 = 0</strong>. Корней бесконечно много.
          </p>
        </BentoCard>
      </StaggerItem>

      <StaggerItem>
        <BentoCard variant="amber" className="flex h-full flex-col justify-between p-6">
          <div>
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold text-pink-100 uppercase">
              Случай 3 • a = 0 и b &ne; 0
            </span>
            <div className="font-display mt-4 text-2xl font-black text-white">
              Корней нет (&empty;)
            </div>
            <div className="my-4 rounded-2xl border border-white/20 bg-black/25 py-4 text-center font-display text-3xl font-black text-pink-200">
              0 &middot; x = b &rArr; x &isin; &empty;
            </div>
          </div>
          <p className="text-sm leading-relaxed text-pink-50/90">
            Равенство <strong>0 &middot; x = b</strong> при <strong>b &ne; 0</strong> неверно при
            любом <strong>x</strong>. Множество решений пустое (<strong>&empty;</strong>).
          </p>
        </BentoCard>
      </StaggerItem>
    </StaggerGroup>
  </div>
);

/* ============================================================================
   SLIDE 09: ГРАФИЧЕСКАЯ ИНТЕРПРЕТАЦИЯ ТРЁХ СЛУЧАЕВ (RECHARTS)
   ============================================================================ */
export const Slide09GraphicalMeaning: React.FC = () => {
  const [mode, setMode] = useState<'one' | 'inf' | 'none'>('one');

  const data = [-2, -1, 0, 1, 2, 3, 4, 5].map((x) => ({
    x,
    lhs: mode === 'one' ? 2 * x : 0,
    rhs: mode === 'one' ? 6 : mode === 'inf' ? 0 : 4,
  }));

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="text-xs font-bold tracking-widest text-pink-200 uppercase">
            Раздел 03 • Наглядное представление
          </span>
          <AnimatedText
            as="h2"
            mode="blur"
            text="Геометрический смысл решения уравнения ax = b"
            className="font-display mt-1 text-3xl font-black text-white md:text-4xl"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="flex flex-col gap-3.5 lg:col-span-5">
          <BentoCard
            variant="emerald"
            onClick={() => setMode('one')}
            className={`p-5 ${mode === 'one' ? 'ring-2 ring-emerald-200' : 'opacity-85'}`}
          >
            <div className="font-display text-lg font-black text-white">
              1) 2x = 6 (a = 2, b = 6)
            </div>
            <p className="mt-1 text-xs leading-relaxed text-emerald-50/90">
              Прямые <strong>y = 2x</strong> и <strong>y = 6</strong> пересекаются ровно в одной
              точке с абсциссой <strong>x = 3</strong>.
            </p>
          </BentoCard>

          <BentoCard
            variant="highlight"
            onClick={() => setMode('inf')}
            className={`p-5 ${mode === 'inf' ? 'ring-2 ring-purple-200' : 'opacity-85'}`}
          >
            <div className="font-display text-lg font-black text-white">
              2) 0 &middot; x = 0 (a = 0, b = 0)
            </div>
            <p className="mt-1 text-xs leading-relaxed text-purple-50/90">
              Прямые <strong>y = 0</strong> и <strong>y = 0</strong> полностью совпадают — общих
              точек бесконечно много.
            </p>
          </BentoCard>

          <BentoCard
            variant="amber"
            onClick={() => setMode('none')}
            className={`p-5 ${mode === 'none' ? 'ring-2 ring-pink-200' : 'opacity-85'}`}
          >
            <div className="font-display text-lg font-black text-white">
              3) 0 &middot; x = 4 (a = 0, b = 4)
            </div>
            <p className="mt-1 text-xs leading-relaxed text-pink-50/90">
              Горизонтальные прямые <strong>y = 0</strong> и <strong>y = 4</strong> параллельны и не
              имеют ни одной точки пересечения (<strong>&empty;</strong>).
            </p>
          </BentoCard>
        </div>

        <BentoCard variant="panel" noSwipe className="p-5 md:p-6 lg:col-span-7">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-display text-sm font-bold text-white">
              Пересечение графиков y = ax и y = b
            </span>
            <span className="rounded-full bg-purple-300/20 px-3 py-0.5 text-xs font-bold text-purple-100">
              {mode === 'one'
                ? 'Точка пересечения: x = 3'
                : mode === 'inf'
                ? 'Прямые совпадают (x — любое)'
                : 'Параллельны (решений нет: ∅)'}
            </span>
          </div>

          <div className="h-[235px] w-full" data-no-swipe="true">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 10, right: 18, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,0.14)" />
                <XAxis dataKey="x" stroke="rgba(255,255,255,0.7)" tick={{ fontSize: 12 }} />
                <YAxis domain={[-4, 10]} stroke="rgba(255,255,255,0.7)" tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(38, 16, 60, 0.94)',
                    border: '1px solid rgba(233,213,255,0.3)',
                    borderRadius: '14px',
                    color: '#fff',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="lhs"
                  name="Левая часть y = ax"
                  stroke="#E9D5FF"
                  strokeWidth={3.5}
                  dot={{ r: 4, fill: '#E9D5FF' }}
                />
                <Line
                  type="monotone"
                  dataKey="rhs"
                  name="Правая часть y = b"
                  stroke="#F472B6"
                  strokeWidth={3}
                  strokeDasharray="6 4"
                  dot={false}
                />
                {mode === 'one' && (
                  <ReferenceDot x={3} y={6} r={7} fill="#34D399" stroke="#FFFFFF" strokeWidth={2} />
                )}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </BentoCard>
      </div>
    </div>
  );
};
