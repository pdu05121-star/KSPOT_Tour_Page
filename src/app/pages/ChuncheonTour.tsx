import { useState, useEffect } from "react";
import { Link } from "react-router";
import { ChevronLeft, MapPin, Car, Sparkles } from "lucide-react";
import LangFormModal from "@/app/components/LangFormModal";
import BrandLogo from "@/app/components/BrandLogo";
import { trackEvent } from "@/app/analytics";

// TODO: 실제 춘천 사진으로 교체 필요 (2026-08-04 신동윤 현장 촬영 — 공유 대기 중)
import chuncheonPlaceholderImg from "@/assets/chuncheon/placeholder.png";

// ─────────────────────────────────────────────
// 디자인 토큰 — "KSPOT Travelog" 서브 브랜드 팔레트 (SuwonTour.tsx와 동일 체계)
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

const WARN_AMBER = "#B8893A";

// 왕복 판단 — 2026-08-04 신동윤 현장 실측 완료.
// 출발: 용산역 08:00 (경의중앙선 → 상봉역 환승 → 경춘선 전철) → 굴봉산역 10:24
// 귀환: 춘천역 경춘선 상봉행 20:13 (실측)
// ⚠ 케이블카 → 춘천역 구간은 버스 실시간 정보 미표시로 택시 예외 이용 (6~7천원)
const ROUND_TRIP_CONFIRMED = true;
const HUB_STATION = "용산역";

type SpotItem = {
  no: string; emoji: string; tag: string; title: string; subtitle: string;
  scene: string; info: string; coord: string; latlng?: string; move?: string; tip: string; caution: string;
  image: string; pip?: string; objectPosition?: string;
};

// 현장 확인 완료 스팟 4곳 (2026-08-04 신동윤)
const SPOTS: SpotItem[] = [
  {
    no: "01", emoji: "🌿", tag: "사랑비 촬영지 · BTS RM 방문지", title: "제이드가든",
    subtitle: "〈사랑비〉 하나 엄마의 집 · 이끼원",
    scene: "〈사랑비〉(2012, 장근석·윤아) 하나 엄마의 집으로 나온 방문자센터. BTS RM이 개인 인스타그램에 '이러고 삽니다'라며 공개한 '이끼원'도 이 수목원 안에 있어요.",
    info: "입장료: 11,000원 · 영업: 09:00~18:00 · 입장마감 17:00 · 연중무휴",
    coord: "춘천시 남산면 햇골길 80",
    latlng: "37.832995, 127.541593",
    move: "제이드가든 → 김유정역, 자체 셔틀버스 13:30 출발 → 굴봉산역(10분) → 경춘선 전철",
    tip: "입구 매표소에서 '티켓들고 할인받자' 안내 먼저 확인 — 이 영수증으로 강촌레일파크·삼악산케이블카에서 10~50% 추가 할인 돼요. 이탈리안 웨딩가든 수로 대칭샷 + 방문자센터 외관(사랑비·신사와 아가씨 촬영지) 순서로 돌면 효율 좋아요.",
    caution: "입장마감 17:00 — 오후 늦게 들어가면 26개 테마원 전부 보기 어려워요. 최소 1시간 이상 여유를 두고 입장하세요.",
    image: chuncheonPlaceholderImg,
  },
  {
    no: "02", emoji: "🚴", tag: "로컬 체험 포인트", title: "강촌레일파크 (김유정역 레일바이크)",
    subtitle: "국내 최장 6km 폐선로 라이딩",
    scene: "더 이상 기차가 다니지 않는 옛 경춘선 철길을 레일바이크로 달려요. 김유정역에서 출발해 강촌역까지 편도로 연결되는 코스라, 레일바이크 타면 저절로 다음 스팟 근처까지 이동되는 구조예요.",
    info: "2인승 40,000원 · 4인승 56,000원 · 영업: 09:00~17:30 (하절기 9회 운행) · 연중무휴",
    coord: "춘천시 신동면 김유정로 1383",
    latlng: "37.816938, 127.713361",
    move: "레일바이크 종료(강촌역) → 경춘선 전철 → 춘천역 (약 10분)",
    tip: "제이드가든 영수증 지참 시 '티켓들고 할인받자' 할인 적용 (매표소 확인). 터널 구간 진입 전 표지판과 레일바이크를 함께 담으면 레트로 감성 사진이 나와요.",
    caution: "주말 성수기 340명×10회차 매진 잦아요 — 사전 온라인 예약 필수. 당일 현장 접수는 선착순만 가능해요.",
    image: chuncheonPlaceholderImg,
  },
  {
    no: "03", emoji: "☂️", tag: "선재 업고 튀어 · 스물다섯 스물하나 촬영 배경", title: "근화수변문화광장숲",
    subtitle: "춘천대교 뷰포인트 · 우산 신 포토존",
    scene: "〈선재 업고 튀어〉(2024) 타임캡슐 약속 후 재회 장면(우산 신), 〈스물다섯 스물하나〉(2022) 배경인 춘천대교를 가장 잘 볼 수 있는 전망 포인트. 옛 뱃나루터를 정비해 만든 문화공원으로, 노을 지면 의암호 반영이 아름다워요.",
    info: "무료 · 상시 개방 (야외)",
    coord: "춘천시 근화동 일대",
    latlng: "37.888613, 127.708428",
    move: "근화수변문화광장숲 → 삼천동숯불갈비, 도보 약 15~20분 (공지천 산책로 경유)",
    tip: "전망대에서 춘천대교를 배경으로 찍으면 드라마 장면과 비슷한 구도가 나와요. 일몰 후에는 춘천대교 분수쇼 감상 포인트이기도 해요 (분수 가동: 일몰~22:40, 매시 정각 40분간).",
    caution: "체류 10분 정도로 짧은 스팟이에요. 저녁 약속과 케이블카 막탑승(19:00) 시간을 역산해서 이동 시간을 여유 있게 잡아주세요.",
    image: chuncheonPlaceholderImg,
  },
  {
    no: "04", emoji: "🚡", tag: "로컬 힐링 포인트", title: "삼악산 호수케이블카",
    subtitle: "국내 최장 3.61km 호수 케이블카 · 노을 뷰",
    scene: "의암호 수면 위 3.61km를 왕복하는 국내 최장 호수 케이블카. 편도 약 18분 동안 소양강 댐과 춘천 시내가 탁 트이게 펼쳐져요. 노을 무렵 탑승하면 온통 주황빛으로 물든 호수 전망을 볼 수 있어요.",
    info: "대인 일반캐빈 18,000원(주중 25% 할인가) · 크리스탈캐빈 21,000원 · 영업: 09:00~20:00 · 마지막 탑승 19:00 · 매월 마지막 주 수요일 정기휴무",
    coord: "춘천시 스포츠타운길 245",
    latlng: "37.843681, 127.659702",
    move: "케이블카 하부 정차장 → 춘천역, 택시 약 10분 (버스 실시간 정보 미표시 경우 있어 택시 권장)",
    tip: "크리스탈캐빈(유리바닥)은 따로 예매 줄이 길 수 있어요 — 일반캐빈도 전망은 동일하게 좋아요. 삼악산케이블카 티켓도 '티켓들고 할인받자' 대상이니 다른 관광지 방문 시 제시하세요.",
    caution: "매월 마지막 주 수요일 정기휴무 — 방문 날짜 확인 필수. 여름엔 캐빈 내 냉방이 없어 더울 수 있어요.",
    image: chuncheonPlaceholderImg,
  },
];

type EatItem = {
  section: "food" | "cafe"; emoji: string; category: string; title: string;
  coord: string; latlng?: string; menu: string; tip: string; view: string; image: string;
};

const EATS: EatItem[] = [
  {
    section: "food", emoji: "🍖", category: "저녁 · 숯불닭갈비",
    title: "삼천동숯불갈비",
    coord: "춘천시 스포츠타운길 443 1층",
    menu: "숯불닭갈비 1인 15,000원 (소금·양념 선택)",
    tip: "근처 영화·드라마 세트장 덕에 촬영 온 연예인들이 자주 들르는 로컬 맛집이라고 해요 (현장 구술, 미검증). 숯불 직화 연기와 불맛이 특징이에요.",
    view: "케이블카 내려와서 춘천역 방향으로 이동하는 동선에 자연스럽게 걸려요. 삼악산 케이블카와 도보 약 20분 거리.",
    image: chuncheonPlaceholderImg,
  },
  {
    section: "cafe", emoji: "🌿", category: "브런치 카페 · 제이드가든 내",
    title: "살롱제이드",
    coord: "춘천시 남산면 햇골길 80 (제이드가든 정문 앞)",
    menu: "브런치 6,000~9,000원대 · 음료",
    tip: "제이드가든 셔틀버스가 12:00~13:30 사이엔 운행하지 않아요 — 이 시간대를 브런치 타임으로 쓰면 딱 맞아요. 셔틀버스 대신 도보 10분 거리 닭갈비 음식점으로 이동하는 것도 가능.",
    view: "제이드가든 관람 후 정문 앞에 바로 붙어 있어요. 브런치 라스트오더 16:00 · 음료 라스트오더 17:30.",
    image: chuncheonPlaceholderImg,
  },
];

type TimetableItem = { time: string; emoji: string; label: string; desc: string };

// 실측 동선 — 2026-08-04 신동윤 현장 확인.
// 출발: 용산역 08:00 (경의중앙선 → 상봉역 환승 → 경춘선 전철) → 굴봉산역 10:24
// 귀환: 춘천역 경춘선 상봉행 20:13 (실측). 막차는 그 이후에도 있으나 이 시간이 현장 실이용 시각.
// ⚠ 케이블카→춘천역 구간 버스 실시간 도착정보 미표시 사례 있어 예외적 택시 이용 권장.
const TIMETABLE: TimetableItem[] = [
  { time: "08:00", emoji: "🚇", label: `${HUB_STATION} 출발`, desc: "경의중앙선 탑승 → 상봉역 환승 → 경춘선 전철 굴봉산역 방향" },
  { time: "10:24", emoji: "🚉", label: "굴봉산역 도착", desc: "제이드가든까지 도보 또는 인근 이동" },
  { time: "11:00", emoji: "🌿", label: "제이드가든 입장", desc: "사랑비 방문자센터 + BTS RM 이끼원 — 입장마감 17:00" },
  { time: "12:00", emoji: "🍽️", label: "살롱제이드 브런치", desc: "제이드가든 정문 앞 카페 — 브런치 LO 16:00 · 음료 LO 17:30" },
  { time: "13:30", emoji: "🚌", label: "제이드가든 셔틀 출발 → 굴봉산역", desc: "셔틀버스 10분 → 굴봉산역 → 경춘선 전철 김유정역 방향" },
  { time: "14:15", emoji: "🚉", label: "김유정역 도착", desc: "강촌레일파크 매표 — 온라인 예약 권장" },
  { time: "14:30", emoji: "🚴", label: "레일바이크 탑승", desc: "김유정역 → 강촌역 편도 6km, 약 55분 소요" },
  { time: "15:25", emoji: "✅", label: "레일바이크 종료 (강촌역)", desc: "강촌역 → 경춘선 탑승 → 춘천역 방향 (15:44 출발, 약 10분)" },
  { time: "16:00", emoji: "🚉", label: "춘천역 도착", desc: "관광안내소(트래블아일랜드)에서 팜플렛 + 외국인 투어택시 정보 확인 가능" },
  { time: "16:55", emoji: "☂️", label: "근화수변문화광장숲", desc: "춘천대교 뷰포인트 — 선재 업고 튀어·스물다섯 스물하나 포토존 (약 10분)" },
  { time: "17:10", emoji: "🌉", label: "춘천사이로248 · 공지천", desc: "의암호 출렁다리 + 공지천 오리배 포토 산책 (약 20분)" },
  { time: "17:35", emoji: "🍖", label: "삼천동숯불갈비 저녁", desc: "숯불닭갈비 1인 15,000원 — 주소: 스포츠타운길 443 1층" },
  { time: "18:50", emoji: "🚡", label: "삼악산 호수케이블카 탑승", desc: "삼천동숯불갈비에서 택시 약 10분 (6~7천원). 마지막 탑승 19:00 주의" },
  { time: "19:50", emoji: "🏁", label: "케이블카 하부 정차장 복귀", desc: "택시 → 춘천역 이동 (약 10분)" },
  { time: "20:00", emoji: "🚉", label: "춘천역 도착", desc: "" },
  { time: "20:13", emoji: "🚃", label: "춘천역 출발 → 상봉역 귀환", desc: "경춘선 전철 상봉행 탑승 (실측). 약 1시간 10~20분 소요." },
];

export default function ChuncheonTour() {
  const [formModalOpen, setFormModalOpen] = useState(false);

  useEffect(() => {
    trackEvent('tour_detail_view', { region: 'chuncheon' });
  }, []);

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
            <span className="hidden sm:inline">다른 투어 보기</span>
          </Link>
          <Link to="/">
            <BrandLogo size={22} />
          </Link>
          <div style={{ width: 60 }} />
        </div>
      </nav>

      {/* HERO */}
      <header className="relative">
        <div className="relative aspect-[4/3] sm:aspect-[16/9] w-full overflow-hidden">
          <img src={chuncheonPlaceholderImg} alt="춘천 제이드가든 이끼원" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(20,51,43,0.75), rgba(20,51,43,0.05) 55%)" }} />
          <div className="absolute bottom-0 left-0 right-0 px-5 sm:px-8 pb-8 sm:pb-10">
            <div className="max-w-2xl mx-auto">
              <span
                className="inline-block text-[11px] font-bold tracking-[0.15em] uppercase px-3 py-1 rounded-full mb-4"
                style={{ backgroundColor: "rgba(255,255,255,0.15)", color: "#fff", border: "1px solid rgba(255,255,255,0.35)" }}
              >
                📍 춘천 · 경춘선 당일치기 코스
              </span>
              <h1
                className="text-[28px] sm:text-[38px] leading-[1.25] font-black text-white"
                style={{ fontFamily: "'Noto Serif KR', serif", wordBreak: "keep-all" }}
              >
                〈사랑비〉 이끼 정원에서<br />BTS · 선재 · 스물다섯까지
              </h1>
            </div>
          </div>
        </div>
      </header>

      {/* INTRO */}
      <section className="max-w-2xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14">
        <p className="text-sm sm:text-base font-bold mb-8" style={{ color: STAMP }}>
          〈사랑비〉 · BTS · 〈선재 업고 튀어〉 · 〈스물다섯 스물하나〉, 이끼 정원부터 춘천대교까지 하루에 다 밟아요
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
            〈사랑비〉 하나 엄마의 집, BTS RM이 다녀간 이끼원, 선재가 우산을 들었던 춘천대교 — 드라마·K팝 성지 4곳과 레일바이크·케이블카까지 한 루트에 담았어요.
          </p>
        </blockquote>

        {/* 왕복 판단 프레임 */}
        <div
          className="rounded-md overflow-hidden mb-10"
          style={{ border: `1px solid ${HAIRLINE}` }}
        >
          <div className="px-4 py-3" style={{ backgroundColor: PAPER_DEEP }}>
            <div className="text-sm font-black flex items-center gap-2" style={{ color: PINE }}>
              오늘 이 코스, 시간 맞추면 돌아올 수 있어요
            </div>
            <p className="text-[11px] font-semibold mt-1" style={{ color: PINE, opacity: 0.65 }}>
              4개 스팟 · {HUB_STATION} 출발 당일치기
            </p>
          </div>

          {ROUND_TRIP_CONFIRMED && (
            <div className="px-4 py-2.5 text-white" style={{ backgroundColor: WARN_AMBER }}>
              <div className="flex items-center justify-between">
                <span className="text-sm font-black">⚠️ GO WITH CARE</span>
                <span className="text-[11px] font-semibold opacity-90">빡빡하지만 막차 여유 있어요</span>
              </div>
              <div
                className="text-[11px] font-semibold opacity-95 mt-1.5 pt-1.5 leading-relaxed"
                style={{ borderTop: "1px solid rgba(255,255,255,0.3)" }}
              >
                아래 3가지 지키면 20:13 귀환열차 탈 수 있어요.
              </div>
              <p className="text-[11px] text-white/90 mt-1.5">✓ {HUB_STATION} 08:00 출발 → 춘천역 20:13 귀환 (경춘선 실측)</p>
              <p className="text-[11px] text-white/90 mt-1">✓ 레일바이크 사전 예약 필수 (주말 매진 잦음)</p>
              <p className="text-[11px] text-white/90 mt-1">✓ 케이블카→춘천역 구간 택시 이용 (버스 실시간 정보 불안정)</p>
            </div>
          )}

          <div
            className="px-4 py-3 text-[12px] leading-relaxed"
            style={{ backgroundColor: PAPER_DEEP, borderTop: `1px solid ${HAIRLINE}` }}
          >
            <p className="font-black" style={{ color: WARN_AMBER }}>⚠ 이 판단이 깨지는 조건</p>
            <p style={{ color: INK, opacity: 0.85 }}>· 삼악산케이블카 마지막 탑승 19:00 — 저녁 식사 후 이동 시간 계산 필수</p>
            <p style={{ color: INK, opacity: 0.85 }}>· 매월 마지막 주 수요일: 삼악산케이블카 정기휴무</p>
            <p style={{ color: INK, opacity: 0.85 }}>· 살롱제이드 셔틀 공백시간(12:00~13:30) — 이 시간대는 브런치로 채움</p>
          </div>

          <div
            className="px-4 py-3 text-[11px] leading-relaxed"
            style={{ backgroundColor: PAPER, borderTop: `1px solid ${HAIRLINE}`, color: INK, opacity: 0.55 }}
          >
            위 코스는 예시 시나리오예요. 가고 싶은 지역과 날짜를 알려주시면, 막차까지 딱 맞게 새로 계산해드려요.
          </div>
        </div>
      </section>

      {/* SPOTS */}
      <section className="max-w-2xl mx-auto px-5 sm:px-8">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-[11px] font-black tracking-[0.2em] uppercase" style={{ color: STAMP }}>Chapter 1</span>
          <div className="flex-1 h-px" style={{ backgroundColor: HAIRLINE }} />
          <span className="text-[11px] font-bold" style={{ color: INK, opacity: 0.5 }}>드라마·K팝 성지 & 로컬 체험</span>
        </div>

        <div className="space-y-16 sm:space-y-20">
          {SPOTS.map((s) => (
            <article key={s.no}>
              <div className="relative mb-5">
                <div
                  className="relative aspect-[4/3] overflow-hidden rounded-sm rotate-[-0.6deg]"
                  style={{ boxShadow: "0 10px 30px rgba(20,51,43,0.18)", border: `6px solid #fff` }}
                >
                  <img src={s.image} alt={s.title} className="w-full h-full object-cover" style={s.objectPosition ? { objectPosition: s.objectPosition } : undefined} />
                  {false && s.pip && (
                    <div
                      className="absolute"
                      style={{
                        top: 12, right: 12,
                        borderRadius: 6,
                        border: "1.5px solid #fff",
                        overflow: "hidden",
                        width: "42%",
                        zIndex: 10,
                      }}
                    >
                      <div className="aspect-[16/9]">
                        <img src={s.pip} alt="" className="w-full h-full object-cover" />
                      </div>
                    </div>
                  )}
                </div>
                <div
                  className="absolute -top-4 -left-3 sm:-left-5 w-16 h-16 rounded-full flex flex-col items-center justify-center rotate-[-8deg]"
                  style={{ backgroundColor: STAMP, color: "#fff", boxShadow: "0 6px 14px rgba(168,68,46,0.4)" }}
                >
                  <span className="text-[9px] font-bold tracking-widest uppercase leading-none">SPOT</span>
                  <span className="text-xl font-black leading-none mt-0.5" style={{ fontFamily: "'Noto Serif KR', serif" }}>{s.no}</span>
                </div>
              </div>

              <p className="text-[10px] font-black tracking-[0.15em] uppercase mb-1.5" style={{ color: STAMP }}>{s.tag}</p>
              <h3
                className="text-xl sm:text-2xl font-black mb-1 flex items-center gap-2"
                style={{ color: PINE, fontFamily: "'Noto Serif KR', serif" }}
              >
                <span>{s.emoji}</span> {s.title}
              </h3>
              <p className="text-xs font-bold mb-4" style={{ color: INK, opacity: 0.55 }}>{s.subtitle}</p>

              <p
                className="text-[15px] leading-relaxed mb-3 italic"
                style={{ fontFamily: "'Noto Serif KR', serif", color: PINE }}
              >
                "{s.scene}"
              </p>

              <div className="space-y-3 text-[13px] leading-relaxed">
                <div className="flex items-start gap-2.5">
                  <MapPin size={15} className="mt-0.5 shrink-0" style={{ color: STAMP }} />
                  <span><b className="font-bold">시크릿 좌표.</b> {s.coord}</span>
                </div>
                {s.move && (
                  <div className="flex items-start gap-2.5">
                    <Car size={15} className="mt-0.5 shrink-0" style={{ color: STAMP }} />
                    <span><b className="font-bold">이동.</b> {s.move}</span>
                  </div>
                )}
                <div
                  className="flex items-start gap-2.5 p-4 rounded-md mt-4"
                  style={{ backgroundColor: PAPER_DEEP }}
                >
                  <Sparkles size={15} className="mt-0.5 shrink-0" style={{ color: TEAL }} />
                  <div>
                    <p className="font-bold mb-1" style={{ color: PINE }}>에디터 시크릿 꿀팁</p>
                    <p className="mb-1.5">{s.tip}</p>
                    <p className="mb-1.5 text-[12px]" style={{ opacity: 0.7 }}>
                      <b className="font-bold" style={{ opacity: 1 }}>운영정보.</b> {s.info}
                    </p>
                    <p style={{ opacity: 0.75 }}>⚠️ {s.caution}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 현지인 찐맛집 */}
      <section className="max-w-2xl mx-auto px-5 sm:px-8 mt-20 sm:mt-24">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-[11px] font-black tracking-[0.2em] uppercase" style={{ color: STAMP }}>Chapter 2</span>
          <div className="flex-1 h-px" style={{ backgroundColor: HAIRLINE }} />
          <span className="text-[11px] font-bold" style={{ color: INK, opacity: 0.5 }}>현지인 찐맛집</span>
        </div>

        {EATS.filter((e) => e.section === "food").map((e, idx) => (
          <div key={idx}>
            <div
              className="relative aspect-[16/9] overflow-hidden rounded-sm mb-4"
              style={{ boxShadow: "0 8px 20px rgba(20,51,43,0.15)", border: "6px solid #fff" }}
            >
              <img src={e.image} alt={e.title} className="w-full h-full object-cover" />
            </div>
            <p className="text-[10px] font-black tracking-[0.15em] uppercase mb-1.5" style={{ color: STAMP }}>{e.category}</p>
            <h4 className="text-lg font-black mb-2" style={{ color: PINE, fontFamily: "'Noto Serif KR', serif" }}>
              {e.emoji} {e.title}
            </h4>
            <div className="space-y-2 text-[13px] leading-relaxed">
              <p><b className="font-bold">📍</b> {e.coord}</p>
              <p><b className="font-bold">추천 메뉴.</b> {e.menu}</p>
              <p style={{ opacity: 0.8 }}><b className="font-bold" style={{ opacity: 1 }}>꿀팁.</b> {e.tip}</p>
              <p style={{ opacity: 0.8 }}>{e.view}</p>
            </div>
          </div>
        ))}
      </section>

      {/* 카페 */}
      <section className="max-w-2xl mx-auto px-5 sm:px-8 mt-20 sm:mt-24">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-[11px] font-black tracking-[0.2em] uppercase" style={{ color: STAMP }}>Chapter 3</span>
          <div className="flex-1 h-px" style={{ backgroundColor: HAIRLINE }} />
          <span className="text-[11px] font-bold" style={{ color: INK, opacity: 0.5 }}>카페</span>
        </div>

        {EATS.filter((e) => e.section === "cafe").map((e, idx) => (
          <div key={idx}>
            <div
              className="relative aspect-[16/9] overflow-hidden rounded-sm mb-4"
              style={{ boxShadow: "0 8px 20px rgba(20,51,43,0.15)", border: "6px solid #fff" }}
            >
              <img src={e.image} alt={e.title} className="w-full h-full object-cover" />
            </div>
            <p className="text-[10px] font-black tracking-[0.15em] uppercase mb-1.5" style={{ color: STAMP }}>{e.category}</p>
            <h4 className="text-lg font-black mb-2" style={{ color: PINE, fontFamily: "'Noto Serif KR', serif" }}>
              {e.emoji} {e.title}
            </h4>
            <div className="space-y-2 text-[13px] leading-relaxed">
              <p><b className="font-bold">📍</b> {e.coord}</p>
              <p><b className="font-bold">추천 메뉴.</b> {e.menu}</p>
              <p style={{ opacity: 0.8 }}><b className="font-bold" style={{ opacity: 1 }}>꿀팁.</b> {e.tip}</p>
              <p style={{ opacity: 0.8 }}>{e.view}</p>
            </div>
          </div>
        ))}
      </section>

      {/* TIMETABLE */}
      <section className="max-w-2xl mx-auto px-5 sm:px-8 mt-20 sm:mt-24">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-[11px] font-black tracking-[0.2em] uppercase" style={{ color: STAMP }}>Chapter 4</span>
          <div className="flex-1 h-px" style={{ backgroundColor: HAIRLINE }} />
          <span className="text-[11px] font-bold" style={{ color: INK, opacity: 0.5 }}>한눈에 보는 실측 동선</span>
        </div>
        <p className="text-[11px] mb-6" style={{ color: INK, opacity: 0.55 }}>
          ※ 2026-08-04 현장 실측 기준 동선입니다. 날씨·현장 상황에 따라 조정될 수 있어요.
        </p>

        <div className="relative pl-7">
          <div className="absolute top-1 bottom-1 left-[7px] w-px" style={{ backgroundColor: HAIRLINE }} />
          <div className="space-y-7">
            {TIMETABLE.map((tt, idx) => (
              <div key={idx} className="relative">
                <div
                  className="absolute -left-7 top-0.5 w-3.5 h-3.5 rounded-full border-2"
                  style={{ backgroundColor: PAPER, borderColor: STAMP }}
                />
                <div className="flex items-baseline gap-3">
                  <span className="text-sm font-black tabular-nums" style={{ color: STAMP, fontFamily: "'Noto Serif KR', serif" }}>{tt.time}</span>
                  <span className="text-base font-bold" style={{ color: PINE }}>{tt.emoji} {tt.label}</span>
                </div>
                {tt.desc && <p className="text-[13px] mt-1" style={{ opacity: 0.75 }}>{tt.desc}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="max-w-xl mx-auto px-5 sm:px-8 mt-28 sm:mt-36 pb-40 sm:pb-44 text-center">
        <div className="w-10 h-px mx-auto mb-7" style={{ backgroundColor: STAMP }} />
        <p className="text-[11px] font-black tracking-[0.2em] uppercase mb-6" style={{ color: STAMP }}>
          ✦ 여기 없는 지역도 궁금하신가요
        </p>
        <h3
          className="text-2xl sm:text-3xl font-black mb-6 leading-snug"
          style={{ color: PINE, fontFamily: "'Noto Serif KR', serif" }}
        >
          원하는 지역도 이 코스처럼<br className="hidden sm:block" /> 막차까지 계산해서 만들어 드려요
        </h3>
        <p className="text-sm sm:text-[15px] leading-relaxed" style={{ color: INK, opacity: 0.65 }}>
          가고 싶은 지역이 궁금하면 알려주세요.<br className="hidden sm:block" /> 신청 많은 곳부터 순서대로 다음 이야기를 만들어요.
        </p>
      </section>

      {/* BOTTOM FIXED CTA BAR */}
      <div
        className="fixed bottom-0 left-0 right-0 z-50 px-5 py-4 shadow-2xl"
        style={{ backgroundColor: "#fff", borderTop: `1px solid ${HAIRLINE}` }}
      >
        <p className="text-center text-[11px] font-bold mb-2" style={{ color: PINE }}>
          여기 없는 지역도 이 코스처럼 만들어 드려요
        </p>
        <div className="flex items-center justify-center">
          <button
            type="button"
            onClick={() => {
              trackEvent('form_modal_open', { region: 'chuncheon' });
              setFormModalOpen(true);
            }}
            className="w-full max-w-md py-4 rounded-[14px] font-bold text-sm shadow-md transition-opacity hover:opacity-90 text-center"
            style={{ backgroundColor: STAMP, color: "#fff" }}
          >
            요청하기 →
          </button>
        </div>
      </div>

      <LangFormModal open={formModalOpen} onClose={() => setFormModalOpen(false)} region="chuncheon" />
    </div>
  );
}
