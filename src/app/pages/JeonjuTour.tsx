import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router";
import { ChevronLeft, MapPin, Car, Sparkles } from "lucide-react";
import LangFormModal from "@/app/components/LangFormModal";
import BrandLogo from "@/app/components/BrandLogo";
import { trackEvent } from "@/app/analytics";
import { isFormLang, getStoredLang, setStoredLang } from "@/app/surveyConfig";
import {
  type JeonjuLang,
  JEONJU_UI,
  JEONJU_DRAMA_TEXT,
  JEONJU_LOCAL_TEXT,
  JEONJU_EAT_TEXT,
  JEONJU_TT_TEXT,
} from "./jeonju-i18n";

import jeonjuHeroImg from "@/assets/jeonju/hero.jpg";
import spot01Img from "@/assets/jeonju/gyeonggijeon.jpg";
import spot01PipImg from "@/assets/jeonju/gyeonggijeon-pip.png";
import spot03Img from "@/assets/jeonju/hanbeoggul.jpg";
import spot03PipImg from "@/assets/jeonju/hanbeoggul-pip.jpg";
import local01Img from "@/assets/jeonju/cafe1938.jpg";
import local02Img from "@/assets/jeonju/masirange.jpg";
import local03Img from "@/assets/jeonju/jeonju-ilmong.jpg";
import local05Img from "@/assets/jeonju/omokdae.jpg";
import local06Img from "@/assets/jeonju/pungnyun.jpg";
import eat01Img from "@/assets/jeonju/hankookjip.jpg";
import eat02Img from "@/assets/jeonju/jamae-galbi.jpg";
import spot02Img from "@/assets/jeonju/jeondong-cathedral.jpg";

// ─────────────────────────────────────────────
// 디자인 토큰
// ─────────────────────────────────────────────
const TOUR_RUST = "#B5502F";
const TOUR_INK_DEEP = "#20362F";
const TOUR_BODY_INK = "#3A342C";
const TOUR_PAPER = "#F5F0E6";
const TOUR_PAPER_DEEP = "#EAE1CC";
const TOUR_BORDER = "#DED2B8";
const TEAL = "#1D9E75";

const INK = TOUR_BODY_INK;
const PINE = TOUR_INK_DEEP;
const STAMP = TOUR_RUST;
const PAPER = TOUR_PAPER;
const PAPER_DEEP = TOUR_PAPER_DEEP;
const HAIRLINE = TOUR_BORDER;
const CARE_AMBER = "#B45309";

// ─────────────────────────────────────────────
// 왕복 판단 프레임 (코스템플릿_전주, 2026-08-01 현장 확인)
// ─────────────────────────────────────────────
const ROUND_TRIP = {
  confirmed: true,
  departStation: "용산역",
  departTime: "07:03",
  arriveTime: "08:54",
  arriveStation: "전주역",
  lastTrainTime: "23:11",
  lastTrainType: "KTX",
  estimatedStationArrival: "20:50",
  bufferMinutes: 141,
};

const VERDICT_THRESHOLD_GO = 90;
const VERDICT_THRESHOLD_CARE = 45;

const GOOGLE_MAPS_ROUTE_URL = `https://www.google.com/maps/dir/?api=1&origin=35.8172963598659,127.150352379826&destination=35.8184649750579,127.147187712763&waypoints=35.8155189138776,127.150120200082|35.8132038044753,127.149574658463|35.8165291493134,127.148221737953|35.8145128820555,127.148851576698|35.8157166529619,127.150909966589|35.8118872288499,127.160824666268|35.8144023799218,127.154570677765|35.8198119538766,127.153492509422&travelmode=walking`;
const GOOGLE_MY_MAPS_URL = "https://www.google.com/maps/d/viewer?mid=1StQHdtNiVhRQSm8kvXj0VgN4qcKiyDY";

type Verdict = "go" | "care" | "reconsider" | "not_now" | "draft";

function computeVerdict(bufferMinutes: number | null): Verdict {
  if (bufferMinutes === null) return "draft";
  if (bufferMinutes <= 0) return "not_now";
  if (bufferMinutes >= VERDICT_THRESHOLD_GO) return "go";
  if (bufferMinutes >= VERDICT_THRESHOLD_CARE) return "care";
  return "reconsider";
}

const verdict = computeVerdict(ROUND_TRIP.bufferMinutes);

const VERDICT_COLOR: Record<Verdict, string> = {
  go: TEAL,
  care: CARE_AMBER,
  reconsider: "#9B6B1A",
  not_now: "#C0392B",
  draft: "#888",
};

// ─────────────────────────────────────────────
// 언어 설정
// ─────────────────────────────────────────────
const LANGS: { code: JeonjuLang; label: string }[] = [
  { code: "ko", label: "한" },
  { code: "en", label: "EN" },
  { code: "ja", label: "日" },
  { code: "zh", label: "中" },
  { code: "vi", label: "VI" },
];

function resolveInitialLang(searchParams: URLSearchParams): JeonjuLang {
  const queryLang = searchParams.get("lang");
  if (isFormLang(queryLang)) {
    setStoredLang(queryLang);
    if (queryLang === "ko" || queryLang === "ja" || queryLang === "zh" || queryLang === "vi") return queryLang;
    return "en";
  }
  const stored = getStoredLang();
  if (stored === "ko" || stored === "ja" || stored === "zh" || stored === "vi") return stored;
  return "en";
}

// ─────────────────────────────────────────────
// Base 데이터 — 언어 무관 (이미지, 좌표, 순서 고정값)
// ─────────────────────────────────────────────
type SpotBase = { no: string; emoji: string; image: string; pip?: string; objectPosition?: string; coord: string; latlng?: string; };
type LocalBase = { emoji: string; image: string; objectPosition?: string; coord: string; latlng?: string; };
type EatBase  = { section: "lunch" | "dinner"; emoji: string; image: string; objectPosition?: string; coord: string; latlng?: string; };
type TTBase   = { time: string; emoji: string; pin?: string; };

// 인덱스 순서는 jeonju-i18n.ts 배열 순서와 반드시 일치해야 함
const DRAMA_SPOTS_BASE: SpotBase[] = [
  { no: "01", emoji: "🌿", image: spot01Img, pip: spot01PipImg, coord: "전북 전주시 완산구 태조로 44", latlng: "35.8155189138776, 127.150120200082" },
  { no: "02", emoji: "⛪", image: spot02Img, coord: "전북 전주시 완산구 태조로 51", latlng: "35.8132038044753, 127.149574658463" },
  { no: "03", emoji: "🚇", image: spot03Img, pip: spot03PipImg, coord: "전북 전주시 완산구 기린대로 2", latlng: "35.8118872288499, 127.160824666268" },
];

const LOCAL_SPOTS_BASE: LocalBase[] = [
  { emoji: "☕", image: local01Img, coord: "전북 전주시 완산구 어진길 78", latlng: "35.8172963598659, 127.150352379826" },
  { emoji: "🏯", image: local02Img, coord: "전북 전주시 완산구 전동성당길 100", latlng: "35.8145128820555, 127.148851576698" },
  { emoji: "🍶", image: local03Img, coord: "전북 전주시 완산구 경기전길 83", latlng: "35.8157166529619, 127.150909966589" },
  { emoji: "🌅", image: local05Img, coord: "전북 전주시 완산구 기린대로 55", latlng: "35.8144023799218, 127.154570677765" },
  { emoji: "🎁", image: local06Img, coord: "전북 전주시 완산구 팔달로 180", latlng: "35.8184649750579, 127.147187712763" },
];

const EATS_BASE: EatBase[] = [
  { section: "lunch",  emoji: "🍚", image: eat01Img, coord: "전북 전주시 완산구 어진길 119", latlng: "35.8165291493134, 127.148221737953" },
  { section: "dinner", emoji: "🥩", image: eat02Img, coord: "전북 전주시 완산구 기린대로 121", latlng: "35.8198119538766, 127.153492509422" },
];

const TIMETABLE_BASE: TTBase[] = [
  { time: "07:03", emoji: "🚆", pin: "hub" },
  { time: "08:54", emoji: "🚉" },
  { time: "09:30", emoji: "☕" },
  { time: "10:40", emoji: "🌿" },
  { time: "11:30", emoji: "⛪" },
  { time: "12:20", emoji: "🍚" },
  { time: "13:30", emoji: "🏯" },
  { time: "16:30", emoji: "🍶" },
  { time: "18:00", emoji: "🚇" },
  { time: "18:35", emoji: "🌅" },
  { time: "19:05", emoji: "🥩" },
  { time: "20:10", emoji: "🎁" },
  { time: "20:50", emoji: "🚉", pin: "hub" },
  { time: "23:26", emoji: "🚉", pin: "hub" },
];

// ─────────────────────────────────────────────
// 컴포넌트
// ─────────────────────────────────────────────
export default function JeonjuTour() {
  const [searchParams] = useSearchParams();
  const [lang, setLang] = useState<JeonjuLang>(() => resolveInitialLang(searchParams));
  const [formModalOpen, setFormModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    trackEvent('tour_detail_view', { region: 'jeonju' });
  }, []);

  const ui = JEONJU_UI[lang];
  const dt = JEONJU_DRAMA_TEXT[lang];
  const lt = JEONJU_LOCAL_TEXT[lang];
  const et = JEONJU_EAT_TEXT[lang];
  const ttText = JEONJU_TT_TEXT[lang];

  function switchLang(l: JeonjuLang) {
    setStoredLang(l);
    setLang(l);
  }

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: PAPER, color: INK, fontFamily: "'Noto Sans KR', sans-serif" }}
    >
      {/* NAV */}
      <nav className="sticky top-0 z-40 backdrop-blur-md border-b" style={{ backgroundColor: `${PAPER}CC`, borderColor: HAIRLINE }}>
        <div className="max-w-2xl mx-auto px-3 sm:px-5 py-3 sm:py-4 flex items-center justify-between gap-2">
          <Link
            to="/tour"
            className="flex items-center gap-0.5 text-[11px] sm:text-xs font-bold tracking-wide hover:opacity-70 transition-opacity whitespace-nowrap shrink-0"
            style={{ color: INK }}
          >
            <ChevronLeft size={14} />
            <span className="hidden sm:inline">{ui.backLink}</span>
          </Link>
          <Link to="/">
            <BrandLogo size={22} />
          </Link>
          <div className="flex items-center gap-1">
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => switchLang(l.code)}
                className="text-[11px] font-black px-2 py-1 rounded transition-opacity"
                style={{ color: lang === l.code ? STAMP : INK, opacity: lang === l.code ? 1 : 0.4 }}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="relative">
        <div className="relative aspect-[4/3] sm:aspect-[16/9] w-full overflow-hidden">
          <img src={jeonjuHeroImg} alt={ui.heroAlt} className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(20,51,43,0.75), rgba(20,51,43,0.05) 55%)" }} />
          <div className="absolute bottom-0 left-0 right-0 px-5 sm:px-8 pb-8 sm:pb-10">
            <div className="max-w-2xl mx-auto">
              <span
                className="inline-block text-[11px] font-bold tracking-[0.15em] uppercase px-3 py-1 rounded-full mb-4"
                style={{ backgroundColor: "rgba(255,255,255,0.15)", color: "#fff", border: "1px solid rgba(255,255,255,0.35)" }}
              >
                {ui.heroBadge}
              </span>
              <h1
                className="text-[28px] sm:text-[38px] leading-[1.25] font-black text-white"
                style={{ fontFamily: "'Noto Serif KR', serif", wordBreak: "keep-all" }}
              >
                {ui.heroTitle1}<br />{ui.heroTitle2}
              </h1>
            </div>
          </div>
        </div>
      </header>

      {/* INTRO */}
      <section className="max-w-2xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14">
        <p className="text-sm sm:text-base font-bold mb-8" style={{ color: STAMP }}>
          {ui.tagline}
        </p>

        <blockquote
          className="relative pl-6 sm:pl-8 py-1 mb-10"
          style={{ borderLeft: `3px solid ${STAMP}` }}
        >
          <span
            className="absolute -left-1 -top-4 text-6xl select-none"
            style={{ color: STAMP, opacity: 0.25, fontFamily: "'Noto Serif KR', serif" }}
            aria-hidden
          >
            "
          </span>
          <p
            className="text-[15px] sm:text-lg leading-relaxed"
            style={{ fontFamily: "'Noto Serif KR', serif", color: PINE }}
          >
            {ui.blockquote}
          </p>
        </blockquote>

        {/* 왕복 판단 카드 */}
        <div
          className="rounded-md overflow-hidden mb-10"
          style={{ border: `1px solid ${HAIRLINE}` }}
        >
          <div className="px-4 py-3" style={{ backgroundColor: PAPER_DEEP }}>
            <div className="text-sm font-black flex items-center gap-2" style={{ color: PINE }}>
              {ui.verdictTitle[verdict]}
            </div>
            <p className="text-[11px] font-semibold mt-1" style={{ color: PINE, opacity: 0.65 }}>
              {ui.frameSummary}
            </p>
          </div>

          <div className="px-4 py-2.5 text-white" style={{ backgroundColor: VERDICT_COLOR[verdict] }}>
            <div className="flex items-center justify-between">
              <span className="text-sm font-black">{ui.verdictLabel[verdict]}</span>
              <span className="text-[11px] font-semibold opacity-90">{ui.stickyTagline}</span>
            </div>
            <div
              className="text-[11px] font-semibold opacity-95 mt-1.5 pt-1.5 leading-relaxed"
              style={{ borderTop: "1px solid rgba(255,255,255,0.3)" }}
            >
              {ui.verdictDetailText}
            </div>
            <p className="text-[11px] text-white/90 mt-1.5">{ui.evidence1}</p>
            <p className="text-[11px] text-white/90 mt-1">{ui.evidence2}</p>
            <p className="text-[11px] text-white/90 mt-1">{ui.evidence3}</p>
          </div>

          <div
            className="px-4 py-3 text-[12px] leading-relaxed"
            style={{ backgroundColor: PAPER_DEEP, borderTop: `1px solid ${HAIRLINE}` }}
          >
            <p className="font-black" style={{ color: CARE_AMBER }}>{ui.breakLabel}</p>
            <p style={{ color: INK, opacity: 0.85 }}>{ui.breakCond1}</p>
            <p className="mt-1" style={{ color: INK, opacity: 0.85 }}>{ui.breakCond2}</p>
          </div>

          <div
            className="px-4 py-3 text-[11px] leading-relaxed"
            style={{ backgroundColor: PAPER, borderTop: `1px solid ${HAIRLINE}`, color: INK, opacity: 0.55 }}
          >
            {ui.requestNote}
          </div>
        </div>
      </section>

      {/* 드라마 성지 */}
      <section className="max-w-2xl mx-auto px-5 sm:px-8">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-[11px] font-black tracking-[0.2em] uppercase" style={{ color: STAMP }}>Chapter 1</span>
          <div className="flex-1 h-px" style={{ backgroundColor: HAIRLINE }} />
          <span className="text-[11px] font-bold" style={{ color: INK, opacity: 0.5 }}>{ui.ch1}</span>
        </div>

        <div className="space-y-16 sm:space-y-20">
          {DRAMA_SPOTS_BASE.map((base, i) => {
            const s = dt[i];
            return (
              <article key={base.no}>
                <div className="relative mb-5">
                  <div
                    className="relative aspect-[4/3] overflow-hidden rounded-sm rotate-[-0.6deg]"
                    style={{ boxShadow: "0 10px 30px rgba(20,51,43,0.18)", border: `6px solid #fff` }}
                  >
                    <img src={base.image} alt={s.title} className="w-full h-full object-cover" style={base.objectPosition ? { objectPosition: base.objectPosition } : undefined} />
                    {false && base.pip && (
                      <div
                        className="absolute"
                        style={{ top: 12, right: 12, borderRadius: 6, border: "1.5px solid #fff", overflow: "hidden", width: "42%", zIndex: 10 }}
                      >
                        <div className="aspect-[16/9]">
                          <img src={base.pip} alt="" className="w-full h-full object-cover" />
                        </div>
                      </div>
                    )}
                  </div>
                  <div
                    className="absolute -top-4 -left-3 sm:-left-5 w-16 h-16 rounded-full flex flex-col items-center justify-center rotate-[-8deg]"
                    style={{ backgroundColor: STAMP, color: "#fff", boxShadow: "0 6px 14px rgba(168,68,46,0.4)" }}
                  >
                    <span className="text-[9px] font-bold tracking-widest uppercase leading-none">SPOT</span>
                    <span className="text-xl font-black leading-none mt-0.5" style={{ fontFamily: "'Noto Serif KR', serif" }}>{base.no}</span>
                  </div>
                </div>

                <p className="text-[10px] font-black tracking-[0.15em] uppercase mb-1.5" style={{ color: STAMP }}>{s.tag}</p>
                <h3
                  className="text-xl sm:text-2xl font-black mb-1 flex items-center gap-2"
                  style={{ color: PINE, fontFamily: "'Noto Serif KR', serif" }}
                >
                  <span>{base.emoji}</span> {s.title}
                </h3>
                <p className="text-xs font-bold mb-4" style={{ color: INK, opacity: 0.55 }}>{s.subtitle}</p>

                <p
                  className="text-[15px] leading-relaxed mb-5 italic"
                  style={{ fontFamily: "'Noto Serif KR', serif", color: PINE }}
                >
                  &ldquo;{s.scene}&rdquo;
                </p>

                <div className="space-y-3 text-[13px] leading-relaxed">
                  <div className="flex items-start gap-2.5">
                    <MapPin size={15} className="mt-0.5 shrink-0" style={{ color: STAMP }} />
                    <span><b className="font-bold">{ui.labelCoord}</b> {base.coord}</span>
                  </div>
                  {s.move && (
                    <div className="flex items-start gap-2.5">
                      <Car size={15} className="mt-0.5 shrink-0" style={{ color: STAMP }} />
                      <span><b className="font-bold">{ui.labelMove}</b> {s.move}</span>
                    </div>
                  )}
                  <div
                    className="flex items-start gap-2.5 p-4 rounded-md mt-4"
                    style={{ backgroundColor: PAPER_DEEP }}
                  >
                    <Sparkles size={15} className="mt-0.5 shrink-0" style={{ color: TEAL }} />
                    <div>
                      <p className="font-bold mb-1" style={{ color: PINE }}>{ui.labelTip}</p>
                      <p className="mb-1.5">{s.tip}</p>
                      <p className="mb-1.5 text-[12px]" style={{ opacity: 0.7 }}>
                        <b className="font-bold" style={{ opacity: 1 }}>{ui.labelHours}</b> {s.info}
                      </p>
                      <p style={{ opacity: 0.75 }}>⚠️ {s.caution}</p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 로컬 스팟 */}
      <section className="max-w-2xl mx-auto px-5 sm:px-8 mt-20 sm:mt-24">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-[11px] font-black tracking-[0.2em] uppercase" style={{ color: STAMP }}>Chapter 2</span>
          <div className="flex-1 h-px" style={{ backgroundColor: HAIRLINE }} />
          <span className="text-[11px] font-bold" style={{ color: INK, opacity: 0.5 }}>{ui.ch2}</span>
        </div>

        <div className="space-y-12">
          {LOCAL_SPOTS_BASE.map((base, i) => {
            const s = lt[i];
            return (
              <div key={i}>
                <div
                  className="relative aspect-[4/3] overflow-hidden rounded-sm mb-4"
                  style={{ boxShadow: "0 8px 20px rgba(20,51,43,0.15)", border: "6px solid #fff" }}
                >
                  <img src={base.image} alt={s.title} className="w-full h-full object-cover" style={base.objectPosition ? { objectPosition: base.objectPosition } : undefined} />
                </div>
                <p className="text-[10px] font-black tracking-[0.15em] uppercase mb-1.5" style={{ color: STAMP }}>{s.category}</p>
                <h4 className="text-lg font-black mb-3" style={{ color: PINE, fontFamily: "'Noto Serif KR', serif" }}>
                  {base.emoji} {s.title}
                </h4>
                <div className="space-y-2 text-[13px] leading-relaxed">
                  <div className="flex items-start gap-2.5">
                    <MapPin size={15} className="mt-0.5 shrink-0" style={{ color: STAMP }} />
                    <span><b className="font-bold">{ui.labelCoord}</b> {base.coord}</span>
                  </div>
                  {s.move && (
                    <div className="flex items-start gap-2.5">
                      <Car size={15} className="mt-0.5 shrink-0" style={{ color: STAMP }} />
                      <span><b className="font-bold">{ui.labelMove}</b> {s.move}</span>
                    </div>
                  )}
                  <div
                    className="flex items-start gap-2.5 p-4 rounded-md mt-3"
                    style={{ backgroundColor: PAPER_DEEP }}
                  >
                    <Sparkles size={15} className="mt-0.5 shrink-0" style={{ color: TEAL }} />
                    <div>
                      <p className="font-bold mb-1" style={{ color: PINE }}>{ui.labelTip}</p>
                      {s.desc && <p className="mb-1.5 text-[12.5px] leading-relaxed" style={{ opacity: 0.8 }}>{s.desc}</p>}
                      <p className="mb-1.5">{s.tip}</p>
                      <p className="text-[12px]" style={{ opacity: 0.7 }}>
                        <b className="font-bold" style={{ opacity: 1 }}>{ui.labelHours}</b> {s.info}
                      </p>
                      {s.caution && (
                        <p className="mt-1" style={{ opacity: 0.75 }}>⚠️ {s.caution}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 현지인 찐맛집 */}
      <section className="max-w-2xl mx-auto px-5 sm:px-8 mt-20 sm:mt-24">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-[11px] font-black tracking-[0.2em] uppercase" style={{ color: STAMP }}>Chapter 3</span>
          <div className="flex-1 h-px" style={{ backgroundColor: HAIRLINE }} />
          <span className="text-[11px] font-bold" style={{ color: INK, opacity: 0.5 }}>{ui.ch3}</span>
        </div>

        <div className="space-y-12">
          {EATS_BASE.map((base, i) => {
            const e = et[i];
            return (
              <div key={i}>
                <div
                  className="relative aspect-[4/3] overflow-hidden rounded-sm mb-4"
                  style={{ boxShadow: "0 8px 20px rgba(20,51,43,0.15)", border: "6px solid #fff" }}
                >
                  <img src={base.image} alt={e.title} className="w-full h-full object-cover" style={base.objectPosition ? { objectPosition: base.objectPosition } : undefined} />
                </div>
                <p className="text-[10px] font-black tracking-[0.15em] uppercase mb-1.5" style={{ color: STAMP }}>{e.category}</p>
                <h4 className="text-lg font-black mb-3" style={{ color: PINE, fontFamily: "'Noto Serif KR', serif" }}>
                  {base.emoji} {e.title}
                </h4>
                <div className="space-y-2 text-[13px] leading-relaxed">
                  <div className="flex items-start gap-2.5">
                    <MapPin size={15} className="mt-0.5 shrink-0" style={{ color: STAMP }} />
                    <span><b className="font-bold">{ui.labelCoord}</b> {base.coord}</span>
                  </div>
                  <p style={{ opacity: 0.8 }}>{e.view}</p>
                  <div
                    className="flex items-start gap-2.5 p-4 rounded-md mt-3"
                    style={{ backgroundColor: PAPER_DEEP }}
                  >
                    <Sparkles size={15} className="mt-0.5 shrink-0" style={{ color: TEAL }} />
                    <div>
                      <p className="font-bold mb-1" style={{ color: PINE }}>{ui.labelTip}</p>
                      {e.desc && <p className="mb-1.5 text-[12.5px] leading-relaxed" style={{ opacity: 0.8 }}>{e.desc}</p>}
                      <p className="mb-1.5"><b className="font-bold">{ui.labelMenu}</b> {e.menu}</p>
                      <p style={{ opacity: 0.75 }}>⚠️ {e.tip}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* TIMETABLE */}
      <section className="max-w-2xl mx-auto px-5 sm:px-8 mt-20 sm:mt-24">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-[11px] font-black tracking-[0.2em] uppercase" style={{ color: STAMP }}>Chapter 4</span>
          <div className="flex-1 h-px" style={{ backgroundColor: HAIRLINE }} />
          <span className="text-[11px] font-bold" style={{ color: INK, opacity: 0.5 }}>{ui.ch4}</span>
        </div>

        <div
          className="flex items-center gap-3 px-4 py-3 rounded-md mb-6 text-[12px] font-semibold"
          style={{ backgroundColor: PAPER_DEEP, color: PINE }}
        >
          <span style={{ color: TEAL, fontWeight: 900 }}>{ui.verdictLabel[verdict]}</span>
          <span style={{ opacity: 0.7 }}>{ui.timetableNote}</span>
        </div>

        <div className="relative pl-7">
          <div className="absolute top-1 bottom-1 left-[7px] w-px" style={{ backgroundColor: HAIRLINE }} />
          <div className="space-y-7">
            {TIMETABLE_BASE.map((base, i) => {
              const tt = ttText[i];
              return (
                <div key={i} className="relative">
                  <div
                    className="absolute -left-7 top-0.5 w-3.5 h-3.5 rounded-full border-2"
                    style={{
                      backgroundColor: base.pin === "hub" ? STAMP : PAPER,
                      borderColor: STAMP,
                    }}
                  />
                  <div className="flex items-baseline gap-3">
                    <span className="text-sm font-black tabular-nums" style={{ color: STAMP, fontFamily: "'Noto Serif KR', serif" }}>{base.time}</span>
                    <span className="text-base font-bold" style={{ color: PINE }}>{base.emoji} {tt.label}</span>
                  </div>
                  {tt.desc && <p className="text-[13px] mt-1" style={{ opacity: 0.75 }}>{tt.desc}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="max-w-xl mx-auto px-5 sm:px-8 mt-28 sm:mt-36 pb-40 sm:pb-44 text-center">
        <div className="w-10 h-px mx-auto mb-7" style={{ backgroundColor: STAMP }} />
        <p className="text-[11px] font-black tracking-[0.2em] uppercase mb-6" style={{ color: STAMP }}>
          {ui.closingEyebrow}
        </p>
        <h3
          className="text-2xl sm:text-3xl font-black mb-6 leading-snug"
          style={{ color: PINE, fontFamily: "'Noto Serif KR', serif" }}
        >
          {ui.closingTitle1}<br className="hidden sm:block" /> {ui.closingTitle2}
        </h3>
        <p className="text-sm sm:text-[15px] leading-relaxed" style={{ color: INK, opacity: 0.65 }}>
          {ui.closingBody.split("\n").map((line, i) => (
            <span key={i}>{line}{i < ui.closingBody.split("\n").length - 1 && <br className="hidden sm:block" />}</span>
          ))}
        </p>
      </section>

      {/* BOTTOM FIXED CTA BAR */}
      <div
        className="fixed bottom-0 left-0 right-0 z-50 px-4 sm:px-5 py-3 shadow-2xl"
        style={{ backgroundColor: "#fff", borderTop: `1px solid ${HAIRLINE}` }}
      >
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-2 sm:gap-3">
          <div className="text-[11px] sm:text-xs leading-tight min-w-0">
            <span className="font-black" style={{ color: VERDICT_COLOR[verdict] }}>{ui.verdictLabel[verdict]}</span>
            <span className="font-semibold ml-1" style={{ color: STAMP, opacity: 0.9 }}>· {ui.stickyTagline}</span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {GOOGLE_MY_MAPS_URL && (
              <a
                href={GOOGLE_MY_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-3 sm:px-3.5 rounded-xl font-bold text-[11px] sm:text-xs border text-center whitespace-nowrap transition-colors"
                style={{ borderColor: HAIRLINE, color: PINE, backgroundColor: "#fff" }}
              >
                {ui.mapBtn}
              </a>
            )}
            <button
              type="button"
              onClick={() => {
                trackEvent('form_modal_open', { region: 'jeonju' });
                setFormModalOpen(true);
              }}
              className="py-3 px-4 sm:px-5 rounded-xl font-bold text-[11px] sm:text-sm shadow-md transition-opacity hover:opacity-90 text-center whitespace-nowrap"
              style={{ backgroundColor: STAMP, color: "#fff" }}
            >
              {ui.ctaBtn}
            </button>
          </div>
        </div>
      </div>

      <LangFormModal open={formModalOpen} onClose={() => setFormModalOpen(false)} region="jeonju" />
    </div>
  );
}
