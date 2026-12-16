"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useMotionValue, useTransform } from "motion/react";
import {
  Heart, CheckCircle, XCircle, Timer, ArrowLeft, ArrowRight,
  ArrowCounterClockwise, SignOut, Trophy,
} from "@phosphor-icons/react";
import { useLanguage } from "@/lib/language-context";
import { STATEMENTS, type Answer } from "./statements";
import { TEXT, type MythText } from "./text";
import {
  QUESTIONS_PER_GAME, START_LIVES, AUTO_CONTINUE_SECONDS,
  newGame, levelFor, secondsFor, answer, isLost, isWon, next, type GameState,
} from "./logic";

type Phase = "welcome" | "howto" | "play" | "end";
interface Feedback { correct: boolean; timedOut: boolean }

const MYTH_COLOR = "var(--primary)"; // sindoor
const FACT_COLOR = "var(--teal)";
const SWIPE_DISTANCE = 110;

export default function MythBusterGame() {
  const { language } = useLanguage();
  const tx = TEXT[language];

  const [phase, setPhase] = useState<Phase>("welcome");
  const [game, setGame] = useState<GameState | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  // Timestamps (ms). `now` ticks while playing; the timers are deadlines compared with it.
  const [deadline, setDeadline] = useState(0);
  const [continueAt, setContinueAt] = useState(0);
  const [now, setNow] = useState(0);

  const startQuestion = (index: number) => {
    const t = Date.now();
    setNow(t);
    setDeadline(t + secondsFor(index) * 1000);
    setFeedback(null);
  };

  const startGame = () => {
    setGame(newGame(STATEMENTS));
    setPhase("play");
    startQuestion(0);
  };

  const submit = useCallback(
    (choice: Answer | null) => {
      if (!game || feedback) return;
      const result = answer(game, choice);
      setGame(result.state);
      setFeedback({ correct: result.correct, timedOut: result.timedOut });
      setContinueAt(Date.now() + AUTO_CONTINUE_SECONDS * 1000);
    },
    [game, feedback],
  );

  const goNext = useCallback(() => {
    if (!game) return;
    if (isLost(game) || isWon(game)) {
      setFeedback(null);
      setPhase("end");
      return;
    }
    setGame(next(game));
    const t = Date.now();
    setNow(t);
    setDeadline(t + secondsFor(game.index + 1) * 1000);
    setFeedback(null);
  }, [game]);

  // One clock for the answer timer and the auto-continue after feedback.
  useEffect(() => {
    if (phase !== "play") return;
    const id = window.setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (!feedback && t >= deadline) submit(null);
      else if (feedback && t >= continueAt) goNext();
    }, 100);
    return () => window.clearInterval(id);
  }, [phase, feedback, deadline, continueAt, submit, goNext]);

  // Arrow keys answer: left = Myth, right = Fact.
  useEffect(() => {
    if (phase !== "play" || feedback) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); submit("myth"); }
      if (e.key === "ArrowRight") { e.preventDefault(); submit("fact"); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, feedback, submit]);

  return (
    <div className="w-full max-w-2xl mx-auto" lang={language}>
      <AnimatePresence mode="wait">
        <motion.div
          key={phase}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
        >
          {phase === "welcome" && <Welcome tx={tx} onStart={() => setPhase("howto")} />}
          {phase === "howto" && <HowTo tx={tx} onPlay={startGame} />}
          {phase === "play" && game && (
            <Play
              tx={tx}
              language={language}
              game={game}
              feedback={feedback}
              remainingMs={Math.max(0, deadline - now)}
              continueMs={Math.max(0, continueAt - now)}
              onAnswer={submit}
              onContinue={goNext}
            />
          )}
          {phase === "end" && game && <Results tx={tx} game={game} onAgain={startGame} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ---------------- Screens ---------------- */

function Welcome({ tx, onStart }: { tx: MythText; onStart: () => void }) {
  return (
    <div className="flex flex-col items-center text-center gap-5 py-4">
      <Image src="/characters/devi-curious.png" alt="" width={170} height={170} className="h-40 w-auto" priority />
      <h2 className="font-poster leading-none" style={{ fontSize: "clamp(2.2rem, 7vw, 3.8rem)", color: "var(--ink)" }}>
        {tx.title}
      </h2>
      <div className="flex gap-2">
        <Pill color={MYTH_COLOR}>{tx.myth}</Pill>
        <span className="self-center font-extrabold" style={{ color: "var(--muted)" }}>/</span>
        <Pill color={FACT_COLOR}>{tx.fact}</Pill>
      </div>
      <p className="max-w-md text-base leading-relaxed font-medium" style={{ color: "var(--muted)" }}>{tx.intro}</p>
      <button type="button" onClick={onStart} className="poster-btn" style={{ height: 56, fontSize: 15 }}>
        {tx.start} <ArrowRight size={18} weight="bold" />
      </button>
    </div>
  );
}

function HowTo({ tx, onPlay }: { tx: MythText; onPlay: () => void }) {
  return (
    <div className="flex flex-col items-center text-center gap-6 py-2">
      <h2 className="text-2xl md:text-3xl font-extrabold" style={{ color: "var(--ink)" }}>{tx.howTitle}</h2>

      {/* Swipe demo */}
      <div className="relative w-full max-w-sm h-40 flex items-center justify-center" aria-hidden>
        <span className="absolute left-0 flex items-center gap-1 text-sm font-extrabold" style={{ color: MYTH_COLOR }}>
          <ArrowLeft size={16} weight="bold" /> {tx.myth}
        </span>
        <span className="absolute right-0 flex items-center gap-1 text-sm font-extrabold" style={{ color: FACT_COLOR }}>
          {tx.fact} <ArrowRight size={16} weight="bold" />
        </span>
        <motion.div
          className="poster-card w-44 h-32 flex items-center justify-center p-3"
          style={{ background: "var(--cream)" }}
          animate={{ x: [0, -55, 0, 55, 0], rotate: [0, -8, 0, 8, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-full space-y-2">
            <div className="h-2.5 rounded-full" style={{ background: "var(--border)" }} />
            <div className="h-2.5 rounded-full w-4/5 mx-auto" style={{ background: "var(--border)" }} />
            <div className="h-2.5 rounded-full w-3/5 mx-auto" style={{ background: "var(--border)" }} />
          </div>
        </motion.div>
      </div>

      <ul className="text-left max-w-md space-y-2.5 text-[15px] font-medium" style={{ color: "var(--text)" }}>
        {[tx.howSwipe, tx.howTap, tx.howLives, tx.howLevels].map((line) => (
          <li key={line} className="flex gap-2.5">
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full" style={{ background: "var(--accent)" }} />
            {line}
          </li>
        ))}
      </ul>

      <button type="button" onClick={onPlay} className="poster-btn" style={{ height: 56, fontSize: 15 }}>
        {tx.letsPlay} <ArrowRight size={18} weight="bold" />
      </button>
    </div>
  );
}

function Play({
  tx, language, game, feedback, remainingMs, continueMs, onAnswer, onContinue,
}: {
  tx: MythText;
  language: keyof typeof TEXT;
  game: GameState;
  feedback: Feedback | null;
  remainingMs: number;
  continueMs: number;
  onAnswer: (a: Answer) => void;
  onContinue: () => void;
}) {
  const statement = game.deck[game.index];
  const totalMs = secondsFor(game.index) * 1000;
  const timeShare = feedback ? 0 : remainingMs / totalMs;
  const low = timeShare < 0.3;
  const answerColor = statement.answer === "myth" ? MYTH_COLOR : FACT_COLOR;
  const answerLabel = statement.answer === "myth" ? tx.myth : tx.fact;

  return (
    <div className="flex flex-col gap-4">
      {/* Status bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold" style={{ color: "var(--text)" }}>
        <div className="flex items-center gap-2">
          <span className="poster-tag">{tx.level} {levelFor(game.index)}</span>
          <span className="poster-tag" aria-label={`${game.index + 1} / ${QUESTIONS_PER_GAME}`}>
            {game.index + 1} / {QUESTIONS_PER_GAME}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span>{tx.score}: <b style={{ color: "var(--primary)" }}>{game.score}</b></span>
          <span className="flex items-center gap-0.5" aria-label={`${tx.lives}: ${game.lives}`} role="img">
            {Array.from({ length: START_LIVES }, (_, i) => (
              <Heart key={i} size={22} weight={i < game.lives ? "fill" : "regular"}
                style={{ color: i < game.lives ? "var(--primary)" : "var(--border)" }} />
            ))}
          </span>
        </div>
      </div>

      {/* Timer */}
      <div className="flex items-center gap-2" aria-label={`${tx.timeLeft}: ${Math.ceil(remainingMs / 1000)}`}>
        <Timer size={18} weight="bold" style={{ color: low ? "var(--primary)" : "var(--muted)" }} />
        <div className="h-3 flex-1 rounded-full overflow-hidden border" style={{ borderColor: "var(--ink)", background: "var(--cream)" }}>
          <div
            className="h-full rounded-full"
            style={{ width: `${timeShare * 100}%`, background: low ? "var(--primary)" : "var(--accent)", transition: "width 100ms linear" }}
          />
        </div>
        <span className="w-8 text-right text-sm font-extrabold tabular-nums" style={{ color: low ? "var(--primary)" : "var(--text)" }}>
          {feedback ? "–" : Math.ceil(remainingMs / 1000)}
        </span>
      </div>

      {/* Card with side labels */}
      <div className="relative flex items-center justify-center min-h-[15rem] py-2">
        <SideLabel side="left" color={MYTH_COLOR} label={tx.myth} />
        <SideLabel side="right" color={FACT_COLOR} label={tx.fact} />
        <SwipeCard
          key={statement.id}
          text={statement.text[language]}
          disabled={!!feedback}
          onAnswer={onAnswer}
          stamp={feedback ? { label: answerLabel, color: answerColor } : null}
          mythLabel={tx.myth}
          factLabel={tx.fact}
          hint={tx.swipeHint}
        />
      </div>

      {/* Buttons or feedback */}
      <div aria-live="polite">
        {feedback ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border-[1.5px] p-4 md:p-5"
            style={{
              borderColor: "var(--ink)",
              background: feedback.correct
                ? "color-mix(in srgb, var(--success) 18%, var(--cream))"
                : "color-mix(in srgb, var(--primary) 12%, var(--cream))",
            }}
          >
            <div className="flex items-center gap-2 mb-1.5">
              {feedback.correct ? (
                <CheckCircle size={30} weight="fill" style={{ color: "var(--success)" }} />
              ) : (
                <XCircle size={30} weight="fill" style={{ color: "var(--primary)" }} />
              )}
              <p className="text-lg font-extrabold" style={{ color: "var(--ink)" }}>
                {feedback.correct ? tx.correct : feedback.timedOut ? tx.timeUp : tx.wrong}
              </p>
            </div>
            <p className="text-sm font-bold mb-1" style={{ color: answerColor }}>
              {tx.itsA} {answerLabel}
            </p>
            <p className="text-[15px] leading-relaxed font-medium mb-4" style={{ color: "var(--text)" }}>
              {statement.why[language]}
            </p>
            <button type="button" onClick={onContinue} autoFocus className="poster-btn w-full relative overflow-hidden" style={{ height: 52 }}>
              <span
                aria-hidden
                className="absolute inset-y-0 left-0"
                style={{
                  width: `${(1 - continueMs / (AUTO_CONTINUE_SECONDS * 1000)) * 100}%`,
                  background: "color-mix(in srgb, var(--ink) 12%, transparent)",
                  transition: "width 100ms linear",
                }}
              />
              <span className="relative flex items-center gap-2">{tx.continue} <ArrowRight size={18} weight="bold" /></span>
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <AnswerButton color={MYTH_COLOR} onClick={() => onAnswer("myth")} icon={<ArrowLeft size={20} weight="bold" />}>
              {tx.myth}
            </AnswerButton>
            <AnswerButton color={FACT_COLOR} onClick={() => onAnswer("fact")} icon={<ArrowRight size={20} weight="bold" />} iconAfter>
              {tx.fact}
            </AnswerButton>
          </div>
        )}
      </div>
    </div>
  );
}

function Results({ tx, game, onAgain }: { tx: MythText; game: GameState; onAgain: () => void }) {
  const won = isWon(game);
  return (
    <div className="flex flex-col items-center text-center gap-5 py-4">
      {won ? (
        <div className="w-20 h-20 rounded-3xl border-[1.5px] flex items-center justify-center"
          style={{ borderColor: "var(--ink)", background: "var(--accent)", color: "var(--ink)" }}>
          <Trophy size={44} weight="fill" />
        </div>
      ) : (
        <Image src="/characters/devi-glad.png" alt="" width={150} height={150} className="h-32 w-auto" />
      )}
      <h2 className="text-3xl font-extrabold" style={{ color: "var(--ink)" }}>{won ? tx.wonTitle : tx.lostTitle}</h2>
      <p className="max-w-md font-medium leading-relaxed" style={{ color: "var(--muted)" }}>{won ? tx.wonMsg : tx.lostMsg}</p>

      <div className="grid grid-cols-3 gap-3 w-full max-w-md">
        <Stat label={tx.finalScore} value={game.score} />
        <Stat label={tx.correctAnswers} value={game.correct} />
        <Stat label={tx.tried} value={`${game.tried} / ${QUESTIONS_PER_GAME}`} />
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" onClick={onAgain} className="poster-btn">
          <ArrowCounterClockwise size={16} weight="bold" /> {tx.playAgain}
        </button>
        <Link href="/games" className="poster-btn-ghost">
          <SignOut size={16} weight="bold" /> {tx.exit}
        </Link>
      </div>
    </div>
  );
}

/* ---------------- Pieces ---------------- */

function SwipeCard({
  text, disabled, onAnswer, stamp, mythLabel, factLabel, hint,
}: {
  text: string;
  disabled: boolean;
  onAnswer: (a: Answer) => void;
  stamp: { label: string; color: string } | null;
  mythLabel: string;
  factLabel: string;
  hint: string;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 220], [-14, 14]);
  const mythOpacity = useTransform(x, [-120, -25], [1, 0]);
  const factOpacity = useTransform(x, [25, 120], [0, 1]);

  return (
    <motion.div
      data-testid="myth-card"
      drag={disabled ? false : "x"}
      dragSnapToOrigin
      dragElastic={0.8}
      onDragEnd={(_, info) => {
        if (info.offset.x <= -SWIPE_DISTANCE || info.velocity.x < -600) onAnswer("myth");
        else if (info.offset.x >= SWIPE_DISTANCE || info.velocity.x > 600) onAnswer("fact");
      }}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      style={{ x, rotate, background: "var(--cream)", touchAction: "pan-y" }}
      className={`poster-card poster-shadow relative z-10 w-[78%] max-w-sm min-h-[13rem] px-6 py-8 flex flex-col items-center justify-center text-center select-none ${disabled ? "" : "cursor-grab active:cursor-grabbing"}`}
    >
      {/* Tint while dragging */}
      <motion.span aria-hidden className="pointer-events-none absolute top-3 right-3 rounded-lg border-2 px-2 py-0.5 text-xs font-extrabold -rotate-12"
        style={{ opacity: mythOpacity, color: MYTH_COLOR, borderColor: MYTH_COLOR }}>
        {mythLabel}
      </motion.span>
      <motion.span aria-hidden className="pointer-events-none absolute top-3 left-3 rounded-lg border-2 px-2 py-0.5 text-xs font-extrabold rotate-12"
        style={{ opacity: factOpacity, color: FACT_COLOR, borderColor: FACT_COLOR }}>
        {factLabel}
      </motion.span>

      <p className="text-lg md:text-xl font-bold leading-snug" style={{ color: "var(--ink)" }}>{text}</p>
      {!disabled && (
        <p className="mt-4 text-[11px] font-extrabold uppercase tracking-wider" style={{ color: "var(--muted)" }}>
          ← {hint} →
        </p>
      )}

      {stamp && (
        <motion.span
          initial={{ scale: 1.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="absolute -bottom-4 rounded-xl border-[2.5px] px-4 py-1 text-base font-extrabold tracking-wide -rotate-3"
          style={{ color: "#fff", background: stamp.color, borderColor: "var(--ink)" }}
        >
          {stamp.label}
        </motion.span>
      )}
    </motion.div>
  );
}

function SideLabel({ side, color, label }: { side: "left" | "right"; color: string; label: string }) {
  return (
    <span
      aria-hidden
      className={`absolute ${side === "left" ? "left-0" : "right-0"} top-1/2 -translate-y-1/2 hidden sm:flex flex-col items-center gap-1 text-xs font-extrabold uppercase`}
      style={{ color }}
    >
      {side === "left" ? <ArrowLeft size={18} weight="bold" /> : <ArrowRight size={18} weight="bold" />}
      {label}
    </span>
  );
}

function AnswerButton({
  color, onClick, icon, iconAfter, children,
}: { color: string; onClick: () => void; icon: React.ReactNode; iconAfter?: boolean; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center justify-center gap-2 h-16 rounded-2xl border-[1.5px] text-lg font-extrabold tracking-wide transition-transform active:scale-[0.97] hover:-translate-y-0.5"
      style={{ background: color, color: "#fff", borderColor: "var(--ink)", boxShadow: "4px 4px 0 var(--ink)" }}
    >
      {!iconAfter && icon}
      {children}
      {iconAfter && icon}
    </button>
  );
}

function Pill({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <span className="rounded-full border-[1.5px] px-4 py-1 text-sm font-extrabold" style={{ background: color, color: "#fff", borderColor: "var(--ink)" }}>
      {children}
    </span>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border-[1.5px] px-2 py-3" style={{ borderColor: "var(--ink)", background: "var(--cream)" }}>
      <p className="text-2xl font-extrabold tabular-nums" style={{ color: "var(--ink)" }}>{value}</p>
      <p className="text-[11px] font-bold uppercase tracking-wide" style={{ color: "var(--muted)" }}>{label}</p>
    </div>
  );
}
