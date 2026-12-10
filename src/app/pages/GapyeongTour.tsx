import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router";
import { ChevronLeft, MapPin, Car, Sparkles } from "lucide-react";
import LangFormModal from "@/app/components/LangFormModal";
import BrandLogo from "@/app/components/BrandLogo";
import { trackEvent } from "@/app/analytics";
import { FormLang, isFormLang, getStoredLang, setStoredLang } from "@/app/surveyConfig";

import gapyeongHeroImg from "@/assets/gapyeong/hero.jpg";
import spot01Img from "@/assets/gapyeong/arboretum.jpg";
import spot01StillImg from "@/assets/gapyeong/arboretum-pip.png";
import spot02Img from "@/assets/gapyeong/petitfrance.jpg";
import spot02StillImg from "@/assets/gapyeong/petitfrance-pip.png";
import spot03Img from "@/assets/gapyeong/namisum.jpg";
import spot03StillImg from "@/assets/gapyeong/namisum-pip.png";
import eat01Img from "@/assets/gapyeong/dakkgalbi.jpg";
import eat02Img from "@/assets/gapyeong/chorok-latte.jpg";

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

const ROUND_TRIP_CONFIRMED = true;

const ROUTE_COORDS = [
  "37.7439678,127.3524864",
  "37.7148943,127.4903234",
  "37.8035691,127.5259304",
  "37.807206,127.5247619",
];
const GOOGLE_MAPS_ROUTE_URL = `https://www.google.com/maps/dir/?api=1&origin=${ROUTE_COORDS[0]}&destination=${ROUTE_COORDS[ROUTE_COORDS.length - 1]}&waypoints=${ROUTE_COORDS.slice(1, -1).join("|")}&travelmode=driving`;
const GOOGLE_MY_MAPS_URL = "https://www.google.com/maps/d/viewer?mid=1D3ahJJ2EpFWRjxTNH3FUyS_dogOjj7s";

// ─────────────────────────────────────────────
// 언어 설정
// ─────────────────────────────────────────────
type Lang = FormLang;

function resolveInitialLang(searchParams: URLSearchParams): Lang {
  const queryLang = searchParams.get("lang");
  if (isFormLang(queryLang)) {
    setStoredLang(queryLang);
    return queryLang;
  }
  return getStoredLang() ?? "en";
}

const LANGS: { code: Lang; label: string }[] = [
  { code: "ko", label: "한" },
  { code: "en", label: "EN" },
  { code: "ja", label: "日" },
  { code: "zh", label: "中" },
  { code: "vi", label: "VI" },
];

// ─────────────────────────────────────────────
// UI 카피
// ─────────────────────────────────────────────
const UI: Record<Lang, {
  backLink: string;
  heroBadge: string; heroTitle1: string; heroTitle2: string; heroAlt: string;
  introSub: string; blockquote: string;
  frameHeading: string; frameSummary: string;
  verdictLabel: string; verdictTagline: string; verdictDetail: string;
  evidence1: string; evidence2: string; evidence3: string;
  breakHeading: string; breakCond1: string; breakCond2: string;
  requestNote: string;
  ch1: string; ch2: string; ch3: string; ch4: string;
  secretCoord: string; moveLabel: string; opInfo: string; tipLabel: string;
  recommendedMenu: string; tipLabel2: string;
  timetableNote: string;
  closingEyebrow: string; closingTitle1: string; closingTitle2: string;
  stickySaveBtn: string; stickyVerdict: string; stickyTagline: string; stickyBtn: string;
}> = {
  ko: {
    backLink: "다른 투어 보기",
    heroBadge: "📍 가평 · 경춘선 당일치기 코스",
    heroTitle1: "가평에서 만나는",
    heroTitle2: "〈환혼〉의 연못에서 시작해 〈겨울연가〉의 터널로 끝나는 하루",
    heroAlt: "가평 당일치기 코스",
    introSub: "〈환혼〉 · 〈폭군의 쉐프〉 · 〈겨울연가〉, 순환버스 하나로 세 편 성지 다 밟아요",
    blockquote: "세 편 드라마 현장을 당일치기 한 루트에 묶은 페이지, KSPOT 가평이 처음이에요.",
    frameHeading: "오늘 이 코스, 서두르면 무사히 돌아와요",
    frameSummary: "3개 스팟 · 경춘선 당일치기",
    verdictLabel: "✅ GO",
    verdictTagline: "막차 여유 충분, 전 코스 즐기고 와요",
    verdictDetail: "막차(가평역 23:12)까지 여유 충분 — 아래 3가지만 지키면 무사히 돌아와요.",
    evidence1: "✓ 상봉역 10:09 출발 → 가평역 19:35 귀환 (경춘선 왕복)",
    evidence2: "✓ 막차(가평역 23:12)까지 여유 확인됨",
    evidence3: "✓ 전 스팟 운영시간 현장 확인됨",
    breakHeading: "⚠ 이 판단이 깨지는 조건",
    breakCond1: "· 순환버스 A/B 배차 1시간 — 놓치면 동선 전체 1시간 지연",
    breakCond2: "· 화요일은 안반지 닭갈비 영업 불확실 — 방문 전 전화 확인 필수",
    requestNote: "위 코스는 예시 시나리오예요. 가고 싶은 지역과 날짜를 알려주시면, 막차까지 딱 맞게 새로 계산해드려요.",
    ch1: "과몰입 촬영지 BEST 3", ch2: "현지인 찐맛집", ch3: "카페", ch4: "한눈에 보는 당일치기 타임테이블",
    secretCoord: "시크릿 좌표.", moveLabel: "이동.", opInfo: "운영정보.", tipLabel: "에디터 시크릿 꿀팁",
    recommendedMenu: "추천 메뉴.", tipLabel2: "꿀팁.",
    timetableNote: "순환버스 배차 1시간 기준 — 연결 놓치면 전체 일정 1시간 지연됩니다.\n출발역(청평역)과 귀환역(가평역)이 다르니 귀환 시 가평역으로 이동해야 합니다.",
    closingEyebrow: "✦ 아직 안 끝났어요",
    closingTitle1: "내 날짜에 맞춘 정확한 판단은",
    closingTitle2: "지금 요청해야 받을 수 있어요",
    stickySaveBtn: "🗺️ 지도 저장",
    stickyVerdict: "✅ GO", stickyTagline: "· 막차까지 여유 충분", stickyBtn: "요청하기 →",
  },
  en: {
    backLink: "See other tours",
    heroBadge: "📍 Gapyeong · Gyeongchun Line Day Trip",
    heroTitle1: "A day in Gapyeong —",
    heroTitle2: "from 〈Alchemy of Souls〉's pond to 〈Winter Sonata〉's tree tunnel",
    heroAlt: "Gapyeong day trip course",
    introSub: "〈Alchemy of Souls〉 · 〈The Tyrant's Chef〉 · 〈Winter Sonata〉 — three drama pilgrimage sites on one shuttle bus",
    blockquote: "The first page to bundle three K-drama filming locations into one day-trip route — that's KSPOT Gapyeong.",
    frameHeading: "This course — you'll be back safely if you stay on pace",
    frameSummary: "3 spots · Gyeongchun Line day trip",
    verdictLabel: "✅ GO",
    verdictTagline: "Last train has plenty of room — enjoy every stop",
    verdictDetail: "Plenty of time before the last train (Gapyeong Station 23:12) — just follow these 3 rules and you'll get home fine.",
    evidence1: "✓ Depart Sangbong 10:09 → Return Gapyeong Station 19:35 (Gyeongchun Line)",
    evidence2: "✓ Last train (Gapyeong Station 23:12) confirmed",
    evidence3: "✓ All spot operating hours confirmed on-site",
    breakHeading: "⚠ When this verdict breaks down",
    breakCond1: "· Shuttle bus runs every 1 hour — miss it and the whole itinerary shifts by 1 hour",
    breakCond2: "· Anbanjigi dakgalbi uncertain on Tuesdays — call ahead before visiting",
    requestNote: "The course above is a sample scenario. Tell us your destination and dates, and we'll recalculate it to fit the last train exactly.",
    ch1: "Top 3 obsession-worthy filming spots", ch2: "Local favorite restaurant", ch3: "Café", ch4: "Day-trip timetable at a glance",
    secretCoord: "Secret coordinates.", moveLabel: "Getting there.", opInfo: "Hours.", tipLabel: "Editor's secret tip",
    recommendedMenu: "Recommended.", tipLabel2: "Tip.",
    timetableNote: "Shuttle bus runs every 1 hour — missing a connection delays the whole itinerary. Note that the departure station (Cheongpyeong) and return station (Gapyeong) are different stops.",
    closingEyebrow: "✦ This isn't over yet",
    closingTitle1: "An accurate verdict for your exact dates",
    closingTitle2: "only comes when you request it",
    stickySaveBtn: "🗺️ Save map",
    stickyVerdict: "✅ GO", stickyTagline: "· Last train has plenty of time", stickyBtn: "Request →",
  },
  ja: {
    backLink: "他のツアーを見る",
    heroBadge: "📍 加平・京春線日帰りコース",
    heroTitle1: "加平で巡る",
    heroTitle2: "〈還魂〉の池から〈冬のソナタ〉の並木道へ続く一日",
    heroAlt: "加平日帰りコース",
    introSub: "〈還魂〉・〈暴君のシェフ〉・〈冬のソナタ〉、循環バス一枚で三作品の聖地を全部巡れます",
    blockquote: "三作品のロケ地を日帰り一ルートにまとめたページ、KSPOTの加平が初めてです。",
    frameHeading: "今日のコース、急げば無事に帰れます",
    frameSummary: "3スポット・京春線日帰り",
    verdictLabel: "✅ GO",
    verdictTagline: "終電まで余裕あり、全コース楽しんで帰れます",
    verdictDetail: "終電（加平駅23:12）まで余裕十分 — 以下の3つを守れば無事に帰れます。",
    evidence1: "✓ 上鳳駅10:09出発 → 加平駅19:35帰還（京春線往復）",
    evidence2: "✓ 終電（加平駅23:12）まで余裕確認済み",
    evidence3: "✓ 全スポットの営業時間を現地確認済み",
    breakHeading: "⚠ この判定が崩れる条件",
    breakCond1: "· 循環バス配車1時間間隔 — 乗り遅れると全行程1時間遅延",
    breakCond2: "· 火曜日は安班地タッカルビの営業が不確実 — 訪問前に電話確認必須",
    requestNote: "上記のコースはサンプルシナリオです。行きたい地域と日程を教えてください。終電まで正確に計算し直します。",
    ch1: "過剰入魂ロケ地 BEST 3", ch2: "地元グルメ", ch3: "カフェ", ch4: "ひと目でわかる日帰りタイムテーブル",
    secretCoord: "シークレット座標.", moveLabel: "移動.", opInfo: "営業情報.", tipLabel: "エディター秘密の裏技",
    recommendedMenu: "おすすめ.", tipLabel2: "裏技.",
    timetableNote: "循環バス配車1時間基準 — 接続を逃すと全行程1時間遅延します。出発駅（清平駅）と帰還駅（加平駅）が異なるのでご注意ください。",
    closingEyebrow: "✦ まだ終わっていません",
    closingTitle1: "自分の日程に合わせた正確な判定は",
    closingTitle2: "リクエストしないと受け取れません",
    stickySaveBtn: "🗺️ 地図を保存",
    stickyVerdict: "✅ GO", stickyTagline: "· 終電まで余裕十分", stickyBtn: "リクエストする →",
  },
  zh: {
    backLink: "查看其他路线",
    heroBadge: "📍 加平·京春线一日游",
    heroTitle1: "在加平邂逅——",
    heroTitle2: "从〈还魂〉的池塘到〈冬季恋歌〉的落羽松大道",
    heroAlt: "加平一日游路线",
    introSub: "〈还魂〉·〈暴君的厨师〉·〈冬季恋歌〉，一张循环巴士票游遍三部剧圣地",
    blockquote: "将三部剧拍摄地整合为一条日游路线的页面，这是KSPOT加平的首创。",
    frameHeading: "今天这条路线，紧凑走可以安全返回",
    frameSummary: "3个景点·京春线一日游",
    verdictLabel: "✅ GO",
    verdictTagline: "末班车时间充裕，全程慢慢逛",
    verdictDetail: "末班车（加平站23:12）时间充裕——遵守以下3条，一定能安全返回。",
    evidence1: "✓ 上凤站10:09出发 → 加平站19:35返回（京春线往返）",
    evidence2: "✓ 末班车（加平站23:12）时间已确认",
    evidence3: "✓ 所有景点营业时间已现场确认",
    breakHeading: "⚠ 此判定可能失效的情况",
    breakCond1: "· 循环巴士每小时一班——错过则全程延迟1小时",
    breakCond2: "· 周二安反地炒鸡排营业不确定——访前务必电话确认",
    requestNote: "以上路线为示例方案。告诉我们目的地和日期，我们将重新精确计算末班车时间。",
    ch1: "沉浸式取景地 BEST 3", ch2: "本地人气美食", ch3: "咖啡店", ch4: "一目了然的一日游时间表",
    secretCoord: "秘密坐标.", moveLabel: "交通.", opInfo: "营业信息.", tipLabel: "编辑私藏秘诀",
    recommendedMenu: "推荐.", tipLabel2: "小贴士.",
    timetableNote: "以循环巴士每小时一班为基准——错过接驳将延误整个行程。出发站（清平站）与返回站（加平站）不同，请注意。",
    closingEyebrow: "✦ 还没结束哦",
    closingTitle1: "适合你出行日期的精准判断",
    closingTitle2: "只有提交申请才能收到",
    stickySaveBtn: "🗺️ 保存地图",
    stickyVerdict: "✅ GO", stickyTagline: "· 末班车时间充裕", stickyBtn: "提交申请 →",
  },
  vi: {
    backLink: "Xem các tour khác",
    heroBadge: "📍 Gapyeong · Chuyến tham quan một ngày tuyến Gyeongchun",
    heroTitle1: "Một ngày ở Gapyeong —",
    heroTitle2: "từ ao hồ 〈Hoàn Hồn〉 đến hành lang cây 〈Bản Tình Ca Mùa Đông〉",
    heroAlt: "Lịch trình một ngày ở Gapyeong",
    introSub: "〈Hoàn Hồn〉 · 〈Đầu bếp của Bạo Chúa〉 · 〈Bản Tình Ca Mùa Đông〉 — cả ba thánh địa với một vé xe bus vòng",
    blockquote: "Trang đầu tiên gói gọn ba địa điểm quay phim vào một lịch trình một ngày — đó là KSPOT Gapyeong.",
    frameHeading: "Hành trình này — về đến nhà an toàn nếu đi đúng giờ",
    frameSummary: "3 điểm đến · Chuyến một ngày tuyến Gyeongchun",
    verdictLabel: "✅ GO",
    verdictTagline: "Còn nhiều thời gian trước tàu cuối — tận hưởng toàn bộ lịch trình",
    verdictDetail: "Còn nhiều thời gian trước chuyến tàu cuối (Ga Gapyeong 23:12) — chỉ cần tuân theo 3 điều sau là bạn sẽ về nhà an toàn.",
    evidence1: "✓ Ga Sangbong khởi hành 10:09 → Ga Gapyeong trở về 19:35 (tuyến Gyeongchun)",
    evidence2: "✓ Chuyến tàu cuối (Ga Gapyeong 23:12) đã được xác nhận",
    evidence3: "✓ Giờ hoạt động của tất cả các điểm đã được xác minh tại chỗ",
    breakHeading: "⚠ Khi nào kế hoạch này có thể thất bại",
    breakCond1: "· Xe bus vòng chạy 1 tiếng một chuyến — lỡ chuyến sẽ trễ cả lịch trình 1 tiếng",
    breakCond2: "· Thứ Ba, Anbanjigi Dakgalbi có thể không mở cửa — gọi điện xác nhận trước khi đến",
    requestNote: "Lịch trình trên chỉ là ví dụ. Hãy cho chúng tôi biết điểm đến và ngày đi của bạn, chúng tôi sẽ tính toán lại chính xác theo chuyến tàu cuối.",
    ch1: "Top 3 địa điểm quay phim cuồng nhiệt nhất", ch2: "Nhà hàng yêu thích của người địa phương", ch3: "Quán cà phê", ch4: "Thời gian biểu một ngày",
    secretCoord: "Tọa độ bí mật.", moveLabel: "Di chuyển.", opInfo: "Giờ mở cửa.", tipLabel: "Mẹo bí mật của biên tập viên",
    recommendedMenu: "Gợi ý.", tipLabel2: "Mẹo nhỏ.",
    timetableNote: "Xe bus vòng chạy 1 tiếng một chuyến — lỡ chuyến sẽ trễ toàn bộ lịch trình. Lưu ý ga khởi hành (Cheongpyeong) và ga trở về (Gapyeong) là hai ga khác nhau.",
    closingEyebrow: "✦ Chưa kết thúc đâu nhé",
    closingTitle1: "Phán đoán chính xác cho ngày bạn đi",
    closingTitle2: "chỉ có khi bạn gửi yêu cầu",
    stickySaveBtn: "🗺️ Lưu bản đồ",
    stickyVerdict: "✅ GO", stickyTagline: "· Còn nhiều thời gian trước tàu cuối", stickyBtn: "Yêu cầu →",
  },
};

// ─────────────────────────────────────────────
// 데이터 타입
// ─────────────────────────────────────────────
type SpotItem = {
  no: string; emoji: string; tag: string; title: string; subtitle: string;
  scene: string; info: string; coord: string; latlng?: string; move?: string; tip: string; caution: string;
  image: string; pip?: string; objectPosition?: string;
};

type EatItem = {
  section: "food" | "cafe"; emoji: string; category: string; title: string;
  coord: string; latlng?: string; menu: string; tip: string; view: string; image: string;
};

type TimetableItem = { time: string; emoji: string; label: string; desc: string };

// ─────────────────────────────────────────────
// SPOTS
// ─────────────────────────────────────────────
const SPOTS: Record<Lang, SpotItem[]> = {
  ko: [
    {
      no: "01", emoji: "🌿", tag: "환혼 · 옥씨부인전 촬영지", title: "아침고요수목원",
      subtitle: "서화연이 걸어 나오던 연못가 정자",
      scene: "연못가에 홀로 서 있는 정자. 〈환혼〉에서 서화연이 자락을 끌며 걸어 나오던 그 장면이 촬영된 곳이에요.",
      info: "입장료: 11,000원 · 휴무: 없음",
      coord: "가평군 상면 수목원로 432", latlng: "37.7439678, 127.3524864",
      move: "아침고요수목원 → 쁘띠프랑스, 순환버스 B코스 약 60분",
      tip: "입구에서 팜플렛 먼저 받아요 — 드라마 촬영 구역 지도가 있어서 없으면 절반 이상 그냥 지나쳐요.",
      caution: "야간 운영(23:00까지)은 토요일만 · 평일·일요일은 21:00 마감",
      image: spot01Img, pip: spot01StillImg,
    },
    {
      no: "02", emoji: "🏰", tag: "폭군의 쉐프 촬영지로 알려진", title: "쁘띠프랑스 & 이탈리아마을",
      subtitle: "가평 호반 언덕 위의 유럽 테마 마을",
      scene: "프랑스와 이탈리아 두 테마 마을이 가평 호반 언덕 위에 올려진 곳. 이탈리아마을 구역이 〈폭군의 쉐프〉 촬영지로 알려져 있어요.",
      info: "입장료: 12,000원 · 운영: 09:00~18:00",
      coord: "가평군 청평면 호반로 1063", latlng: "37.7148943, 127.4903234",
      move: "쁘띠프랑스 → 남이섬, 순환버스 A코스 약 40분",
      tip: "당일 공연 시간표가 동선의 기준이에요 — 입구에서 먼저 받아야 해요.",
      caution: "매표 17:00 마감 · 두 구역 다 보려면 15:00 이전 도착 필요",
      image: spot02Img, pip: spot02StillImg,
    },
    {
      no: "03", emoji: "🍂", tag: "겨울연가 촬영지", title: "남이섬 메타세쿼이아길",
      subtitle: "배용준·최지우가 달리던 그 나무 터널",
      scene: "직선으로 뻗은 메타세쿼이아 터널. 〈겨울연가〉에서 배용준·최지우가 자전거를 나란히 달리던 그 길이에요.",
      info: "입장료: 19,000원 · 도선: 08:00~21:00",
      coord: "강원 춘천시 남산면 남이섬길 1", latlng: "37.8035691, 127.5259304",
      move: "남이섬 → 안반지 닭갈비, 도선 후 도보 5~10분",
      tip: "입구에서 지도 배부 여부를 꼭 확인해보세요 — 있으면 챙기고, 없으면 안내판 기준으로 움직여요.",
      caution: "도선 막배 21:00 · 섬 넓어 최소 2시간은 잡아야 해요",
      image: spot03Img, pip: spot03StillImg, objectPosition: "bottom",
    },
  ],
  en: [
    {
      no: "01", emoji: "🌿", tag: "Alchemy of Souls · Okssibuin-jeon Filming Location", title: "Garden of Morning Calm",
      subtitle: "The lakeside pavilion where Seo Hwayeon walked",
      scene: "A solitary pavilion by the pond. The spot in 〈Alchemy of Souls〉 where Seo Hwayeon walked, trailing her robes.",
      info: "Admission: ₩11,000 · Open daily",
      coord: "가평군 상면 수목원로 432", latlng: "37.7439678, 127.3524864",
      move: "Garden of Morning Calm → Petit France, Shuttle Bus Course B, ~60 min",
      tip: "Grab the brochure at the entrance first — it has a map of the drama filming zones. Without it, you'll walk right past most spots.",
      caution: "Night hours (until 23:00) on Saturdays only · Weekdays & Sunday close at 21:00",
      image: spot01Img, pip: spot01StillImg,
    },
    {
      no: "02", emoji: "🏰", tag: "Known filming location of 〈The Tyrant's Chef〉", title: "Petit France & Italian Village",
      subtitle: "A European-themed village on a hilltop by the Gapyeong reservoir",
      scene: "Two themed villages — France and Italy — perched on a hillside above Gapyeong reservoir. The Italian Village section is known as a filming location for 〈The Tyrant's Chef〉.",
      info: "Admission: ₩12,000 · Hours: 09:00–18:00",
      coord: "가평군 청평면 호반로 1063", latlng: "37.7148943, 127.4903234",
      move: "Petit France → Nami Island, Shuttle Bus Course A, ~40 min",
      tip: "The day's performance schedule is your route — pick it up at the entrance first.",
      caution: "Ticket office closes 17:00 · Arrive before 15:00 to see both zones",
      image: spot02Img, pip: spot02StillImg,
    },
    {
      no: "03", emoji: "🍂", tag: "Winter Sonata Filming Location", title: "Nami Island Metasequoia Road",
      subtitle: "The tree tunnel where Bae Yong-jun and Choi Ji-woo rode",
      scene: "A straight tunnel of metasequoia trees. The road from 〈Winter Sonata〉 where Bae Yong-jun and Choi Ji-woo cycled side by side.",
      info: "Admission: ₩19,000 · Ferry: 08:00–21:00",
      coord: "강원 춘천시 남산면 남이섬길 1", latlng: "37.8035691, 127.5259304",
      move: "Nami Island → Anbanjigi Dakgalbi, 5–10 min walk from the ferry",
      tip: "Check if maps are available at the entrance — grab one if they have it; if not, use the signs on-site.",
      caution: "Last ferry 21:00 · Allow at least 2 hours on the island",
      image: spot03Img, pip: spot03StillImg, objectPosition: "bottom",
    },
  ],
  ja: [
    {
      no: "01", emoji: "🌿", tag: "〈還魂〉・〈玉氏夫人伝〉ロケ地", title: "アチムコヨ樹木園",
      subtitle: "ソ・ファヨンが歩いてきた池のほとりの東屋",
      scene: "池のほとりにひとつ佇む東屋。〈還魂〉でソ・ファヨンが裾を引きながら歩いてきたそのシーンが撮影された場所です。",
      info: "入場料：11,000ウォン・定休日なし",
      coord: "가평군 상면 수목원로 432", latlng: "37.7439678, 127.3524864",
      move: "アチムコヨ樹木園→プチフランス、循環バスBコース約60分",
      tip: "入口でパンフレットを先に受け取りましょう — ドラマのロケ区域マップが入っているので、ないと半分以上そのまま通り過ぎてしまいます。",
      caution: "夜間営業（23:00まで）は土曜のみ・平日・日曜は21:00閉園",
      image: spot01Img, pip: spot01StillImg,
    },
    {
      no: "02", emoji: "🏰", tag: "〈暴君のシェフ〉ロケ地として知られる", title: "プチフランス＆イタリア村",
      subtitle: "加平の湖畔の丘の上に建つヨーロッパのテーマビレッジ",
      scene: "フランスとイタリアの2つのテーマビレッジが加平の湖畔の丘に建てられています。イタリア村エリアが〈暴君のシェフ〉のロケ地として知られています。",
      info: "入場料：12,000ウォン・営業：09:00〜18:00",
      coord: "가평군 청평면 호반로 1063", latlng: "37.7148943, 127.4903234",
      move: "プチフランス→南怡島、循環バスAコース約40分",
      tip: "当日のパフォーマンス時間表が動線の基準です — 入口で先に受け取っておきましょう。",
      caution: "チケット売り場17:00終了・両エリアを見るには15:00前到着が必要",
      image: spot02Img, pip: spot02StillImg,
    },
    {
      no: "03", emoji: "🍂", tag: "冬のソナタロケ地", title: "南怡島メタセコイア並木",
      subtitle: "ペ・ヨンジュンとチェ・ジウが駆け抜けたあの木のトンネル",
      scene: "まっすぐ伸びるメタセコイアのトンネル。〈冬のソナタ〉でペ・ヨンジュンとチェ・ジウが並んで自転車を漕いだその道です。",
      info: "入場料：19,000ウォン・渡し船：08:00〜21:00",
      coord: "강원 춘천시 남산면 남이섬길 1", latlng: "37.8035691, 127.5259304",
      move: "南怡島→安班地タッカルビ、渡し船後徒歩5〜10分",
      tip: "入口でマップが配布されているか確認してみてください — あれば受け取り、なければ案内板を基準に動きましょう。",
      caution: "最終渡し船21:00・島は広いので最低2時間は確保を",
      image: spot03Img, pip: spot03StillImg, objectPosition: "bottom",
    },
  ],
  zh: [
    {
      no: "01", emoji: "🌿", tag: "〈还魂〉·〈玉氏夫人传〉拍摄地", title: "晨静树木园",
      subtitle: "徐花燕走来的湖边亭子",
      scene: "湖边独立的亭子。〈还魂〉中徐花燕拖着裙摆走来的那个场景就在这里拍摄。",
      info: "门票：11,000韩元·无休假日",
      coord: "가평군 상면 수목원로 432", latlng: "37.7439678, 127.3524864",
      move: "晨静树木园→小法国村，循环巴士B路线约60分钟",
      tip: "入口处先领小册子 — 里面有剧组拍摄区域地图，没有的话超过一半的地方都会错过。",
      caution: "夜间营业（至23:00）仅周六·平日及周日21:00关门",
      image: spot01Img, pip: spot01StillImg,
    },
    {
      no: "02", emoji: "🏰", tag: "〈暴君的厨师〉拍摄地", title: "小法国村与意大利村",
      subtitle: "坐落在加平湖畔山丘上的欧洲主题小镇",
      scene: "法国和意大利两个主题村，坐落在加平湖畔的山丘上。意大利村区域是〈暴君的厨师〉的拍摄地。",
      info: "门票：12,000韩元·营业：09:00~18:00",
      coord: "가평군 청평면 호반로 1063", latlng: "37.7148943, 127.4903234",
      move: "小法国村→南怡岛，循环巴士A路线约40分钟",
      tip: "当天的表演时间表是行动路线的基准 — 入口处先拿到手。",
      caution: "售票处17:00关闭·两个区域都想看的话需在15:00前到达",
      image: spot02Img, pip: spot02StillImg,
    },
    {
      no: "03", emoji: "🍂", tag: "《冬季恋歌》拍摄地", title: "南怡岛落羽松大道",
      subtitle: "裴勇俊与崔智友骑车奔跑的那条林荫道",
      scene: "笔直延伸的落羽松隧道。〈冬季恋歌〉中裴勇俊与崔智友并排骑自行车的那条路。",
      info: "门票：19,000韩元·渡船：08:00~21:00",
      coord: "강원 춘천시 남산면 남이섬길 1", latlng: "37.8035691, 127.5259304",
      move: "南怡岛→安反地炒鸡排，下渡船后步行5~10分钟",
      tip: "在入口确认是否有地图发放 — 有的话一定领取，没有的话按指示牌行动。",
      caution: "末班渡船21:00·岛较大，至少预留2小时",
      image: spot03Img, pip: spot03StillImg, objectPosition: "bottom",
    },
  ],
  vi: [
    {
      no: "01", emoji: "🌿", tag: "Địa điểm quay 〈Hoàn Hồn〉 · 〈Phu nhân họ Ngọc〉", title: "Vườn cây Achimsogo",
      subtitle: "Chiếc đình ven hồ nơi Seo Hwayeon bước ra",
      scene: "Chiếc đình đứng một mình bên ao hồ. Nơi cảnh 〈Hoàn Hồn〉 quay cảnh Seo Hwayeon bước ra với váy áo thướt tha.",
      info: "Vé vào cửa: 11.000 won · Mở cửa hàng ngày",
      coord: "가평군 상면 수목원로 432", latlng: "37.7439678, 127.3524864",
      move: "Vườn cây Achimsogo → Petit France, Xe bus vòng tuyến B, khoảng 60 phút",
      tip: "Lấy tờ rơi ở cửa trước — có bản đồ khu vực quay phim, không có thì bỏ lỡ hơn nửa các điểm.",
      caution: "Mở cửa đêm (đến 23:00) chỉ thứ Bảy · Ngày thường và Chủ nhật đóng lúc 21:00",
      image: spot01Img, pip: spot01StillImg,
    },
    {
      no: "02", emoji: "🏰", tag: "Địa điểm quay phim của 〈Đầu bếp của Bạo Chúa〉", title: "Petit France & Làng Ý",
      subtitle: "Làng chủ đề châu Âu trên đồi ven hồ Gapyeong",
      scene: "Hai ngôi làng chủ đề Pháp và Ý nằm trên đồi ven hồ Gapyeong. Khu làng Ý được biết đến là địa điểm quay phim 〈Đầu bếp của Bạo Chúa〉.",
      info: "Vé vào cửa: 12.000 won · Giờ mở cửa: 09:00~18:00",
      coord: "가평군 청평면 호반로 1063", latlng: "37.7148943, 127.4903234",
      move: "Petit France → Đảo Nami, Xe bus vòng tuyến A, khoảng 40 phút",
      tip: "Lịch biểu diễn trong ngày là cơ sở lên kế hoạch — hãy lấy ở cửa vào trước.",
      caution: "Bán vé đến 17:00 · Cần đến trước 15:00 để tham quan cả hai khu",
      image: spot02Img, pip: spot02StillImg,
    },
    {
      no: "03", emoji: "🍂", tag: "Địa điểm quay 〈Bản Tình Ca Mùa Đông〉", title: "Con đường cây Metasequoia đảo Nami",
      subtitle: "Đường hầm cây nơi Bae Yong-jun và Choi Ji-woo đạp xe",
      scene: "Đường hầm metasequoia thẳng tắp. Con đường trong 〈Bản Tình Ca Mùa Đông〉 nơi Bae Yong-jun và Choi Ji-woo đạp xe song song.",
      info: "Vé vào cửa: 19.000 won · Phà: 08:00~21:00",
      coord: "강원 춘천시 남산면 남이섬길 1", latlng: "37.8035691, 127.5259304",
      move: "Đảo Nami → Anbanjigi Dakgalbi, đi bộ 5~10 phút từ bến phà",
      tip: "Hỏi xem cửa vào có phát bản đồ không — nếu có thì lấy, nếu không thì di chuyển theo biển chỉ dẫn.",
      caution: "Chuyến phà cuối 21:00 · Đảo rộng, cần ít nhất 2 tiếng",
      image: spot03Img, pip: spot03StillImg, objectPosition: "bottom",
    },
  ],
};

// ─────────────────────────────────────────────
// EATS
// ─────────────────────────────────────────────
const EATS: Record<Lang, EatItem[]> = {
  ko: [
    {
      section: "food", emoji: "🍗", category: "저녁 · 닭갈비", title: "남이섬 안반지 닭갈비",
      coord: "남이섬 도선장 도보 5~10분", latlng: "37.807206, 127.5247619",
      menu: "소금구이 닭갈비 (최소 2인분)",
      tip: "LO 평일 19:20·주말 19:50 — 화요일이라면 방문 전 전화로 영업 여부 먼저 확인하세요.",
      view: "도선장에서 도보 5~10분 — 남이섬에서 나오는 동선에 자연스럽게 걸리는 코스 마지막 맛집이에요.",
      image: eat01Img,
    },
    {
      section: "cafe", emoji: "🌱", category: "수목원 내 카페 · 기념품", title: "초록상점",
      coord: "아침고요수목원 내부",
      menu: "쑥임자라떼 (비건 음료)",
      tip: "일요일 정기휴무 · LO 16:45 — 수목원 동선을 16:30 이전에 마쳐야 들를 수 있어요.",
      view: "수목원 출구 방향 마지막 동선 — 따로 찾아가지 않아도 나오는 길목에 있어요.",
      image: eat02Img,
    },
  ],
  en: [
    {
      section: "food", emoji: "🍗", category: "Dinner · Dakgalbi", title: "Anbanjigi Dakgalbi (near Nami Island)",
      coord: "남이섬 도선장 도보 5~10분", latlng: "37.807206, 127.5247619",
      menu: "Salt-grilled dakgalbi (minimum 2 servings)",
      tip: "Last order: weekdays 19:20, weekends 19:50 — if it's Tuesday, call ahead to confirm they're open.",
      view: "5–10 min walk from the Nami Island ferry — naturally falls on your way out of the island.",
      image: eat01Img,
    },
    {
      section: "cafe", emoji: "🌱", category: "In-Garden Café · Souvenir", title: "Chorok Sangjeom (Green Shop)",
      coord: "아침고요수목원 내부",
      menu: "Ssuk-imja latte (vegan)",
      tip: "Closed Sundays · Last order 16:45 — finish your garden walk before 16:30 to stop here.",
      view: "Last stop heading toward the exit — it comes naturally as you walk out.",
      image: eat02Img,
    },
  ],
  ja: [
    {
      section: "food", emoji: "🍗", category: "夕食・タッカルビ", title: "安班地タッカルビ（南怡島近く）",
      coord: "남이섬 도선장 도보 5~10분", latlng: "37.807206, 127.5247619",
      menu: "塩焼きタッカルビ（最低2人前）",
      tip: "LO 平日19:20・週末19:50 — 火曜日の場合は訪問前に電話で営業確認を。",
      view: "渡し船乗り場から徒歩5〜10分 — 南怡島から出てくるルート上に自然に来ます。",
      image: eat01Img,
    },
    {
      section: "cafe", emoji: "🌱", category: "園内カフェ・お土産", title: "チョロクサンジョム（緑商店）",
      coord: "아침고요수목원 내부",
      menu: "ヨモギゴマラテ（ビーガンドリンク）",
      tip: "日曜定休・LO 16:45 — 樹木園の動線を16:30前に終えないと立ち寄れません。",
      view: "出口方向に向かうルートの最後 — わざわざ探さなくても出口に向かう途中にあります。",
      image: eat02Img,
    },
  ],
  zh: [
    {
      section: "food", emoji: "🍗", category: "晚餐·炒鸡排", title: "安反地炒鸡排（南怡岛附近）",
      coord: "남이섬 도선장 도보 5~10분", latlng: "37.807206, 127.5247619",
      menu: "盐烤炒鸡排（最少2人份）",
      tip: "LO 平日19:20·周末19:50 — 若是周二，访前务必电话确认营业。",
      view: "从渡船码头步行5~10分钟 — 自然地落在从南怡岛出来的路线上。",
      image: eat01Img,
    },
    {
      section: "cafe", emoji: "🌱", category: "园内咖啡店·纪念品", title: "Chorok Sangjeom（绿色商店）",
      coord: "아침고요수목원 내부",
      menu: "艾草芝麻拿铁（纯素饮品）",
      tip: "周日定休·LO 16:45 — 需在16:30前结束树木园游览才能顺路停留。",
      view: "位于前往出口方向的最后一站 — 无需特意寻找，沿出口方向走自然就遇到。",
      image: eat02Img,
    },
  ],
  vi: [
    {
      section: "food", emoji: "🍗", category: "Bữa tối · Dakgalbi", title: "Anbanjigi Dakgalbi (gần đảo Nami)",
      coord: "남이섬 도선장 도보 5~10분", latlng: "37.807206, 127.5247619",
      menu: "Dakgalbi nướng muối (tối thiểu 2 phần)",
      tip: "Giờ cuối gọi món: ngày thường 19:20, cuối tuần 19:50 — Nếu là thứ Ba, hãy gọi điện trước để xác nhận.",
      view: "Đi bộ 5~10 phút từ bến phà đảo Nami — tự nhiên nằm trên đường bạn rời đảo.",
      image: eat01Img,
    },
    {
      section: "cafe", emoji: "🌱", category: "Quán cà phê trong vườn · Quà lưu niệm", title: "Chorok Sangjeom (Cửa hàng xanh)",
      coord: "아침고요수목원 내부",
      menu: "Latte rau má vừng (đồ uống thuần chay)",
      tip: "Đóng cửa Chủ nhật · Cuối giờ gọi món 16:45 — cần kết thúc tham quan vườn trước 16:30 để ghé qua.",
      view: "Điểm cuối trên đường ra cổng — không cần tìm, tự nhiên gặp khi đi về phía lối ra.",
      image: eat02Img,
    },
  ],
};

// ─────────────────────────────────────────────
// TIMETABLE
// ─────────────────────────────────────────────
const TIMETABLE: Record<Lang, TimetableItem[]> = {
  ko: [
    { time: "10:09", emoji: "🚃", label: "상봉역 출발", desc: "경춘선 탑승 — ITX 또는 무궁화호" },
    { time: "10:58", emoji: "🚉", label: "청평역 도착", desc: "30-7번 버스 → 수목원 방향 (약 30분)" },
    { time: "11:52", emoji: "🌿", label: "아침고요수목원 도착", desc: "환혼 정자 구역부터, 팜플렛 먼저 챙기기" },
    { time: "12:30", emoji: "🌱", label: "초록상점", desc: "비건 카페 겸 기념품샵, LO 16:45" },
    { time: "13:30", emoji: "🚌", label: "수목원 출발 → 순환버스 B코스", desc: "배차 1시간 간격, 놓치면 전체 1시간 지연" },
    { time: "14:30", emoji: "🏰", label: "쁘띠프랑스 & 이탈리아마을", desc: "통합이용권으로 프랑스·이탈리아 두 구역 탐방" },
    { time: "15:30", emoji: "🚌", label: "쁘띠프랑스 출발 → 순환버스 A코스", desc: "남이섬 방향, 약 40분" },
    { time: "16:10", emoji: "🍂", label: "남이섬 도착", desc: "도선 타고 입도 — 겨울연가 메타세쿼이아길로" },
    { time: "18:00", emoji: "🍗", label: "코스 종료 · 안반지 닭갈비", desc: "도선 후 도보 5~10분 · LO 19:20 (평일)" },
    { time: "19:10", emoji: "✅", label: "식사 종료", desc: "10-4번 버스 → 가평역 (약 7분)" },
    { time: "19:25", emoji: "🚉", label: "가평역 도착", desc: "" },
    { time: "19:35", emoji: "🚃", label: "가평역 출발 → 상봉역 귀환", desc: "경춘선 탑승 — 막차 23:12까지 여유 있어요." },
    { time: "20:55", emoji: "🚉", label: "상봉역 도착 (귀환 완료)", desc: "" },
  ],
  en: [
    { time: "10:09", emoji: "🚃", label: "Depart Sangbong Station", desc: "Gyeongchun Line — ITX or Mugunghwa" },
    { time: "10:58", emoji: "🚉", label: "Arrive Cheongpyeong Station", desc: "Bus 30-7 → toward the Arboretum (about 30 min)" },
    { time: "11:52", emoji: "🌿", label: "Arrive Garden of Morning Calm", desc: "Start at the Hwanhon pavilion zone — grab the brochure first" },
    { time: "12:30", emoji: "🌱", label: "Chorok Sangjeom", desc: "Vegan café & souvenir shop, last order 16:45" },
    { time: "13:30", emoji: "🚌", label: "Depart Garden → Shuttle Bus Course B", desc: "Runs every 1 hour — missing it delays the whole schedule" },
    { time: "14:30", emoji: "🏰", label: "Petit France & Italian Village", desc: "Explore both zones with the combined ticket" },
    { time: "15:30", emoji: "🚌", label: "Depart Petit France → Shuttle Bus Course A", desc: "Toward Nami Island, about 40 min" },
    { time: "16:10", emoji: "🍂", label: "Arrive Nami Island", desc: "Take the ferry over — head to the 〈Winter Sonata〉 metasequoia road" },
    { time: "18:00", emoji: "🍗", label: "Course ends · Anbanjigi Dakgalbi", desc: "5–10 min walk from ferry · Last order 19:20 (weekdays)" },
    { time: "19:10", emoji: "✅", label: "Meal done", desc: "Bus 10-4 → Gapyeong Station (about 7 min)" },
    { time: "19:25", emoji: "🚉", label: "Arrive Gapyeong Station", desc: "" },
    { time: "19:35", emoji: "🚃", label: "Depart Gapyeong → Return to Sangbong", desc: "Gyeongchun Line — last train confirmed until 23:12." },
    { time: "20:55", emoji: "🚉", label: "Arrive Sangbong Station (Trip complete)", desc: "" },
  ],
  ja: [
    { time: "10:09", emoji: "🚃", label: "上鳳駅出発", desc: "京春線乗車 — ITXまたは無窮花号" },
    { time: "10:58", emoji: "🚉", label: "清平駅到着", desc: "30-7番バス → 樹木園方面（約30分）" },
    { time: "11:52", emoji: "🌿", label: "アチムコヨ樹木園到着", desc: "還魂の東屋エリアから、パンフレットを先に" },
    { time: "12:30", emoji: "🌱", label: "チョロクサンジョム", desc: "ビーガンカフェ兼お土産店、LO 16:45" },
    { time: "13:30", emoji: "🚌", label: "樹木園出発 → 循環バスBコース", desc: "配車1時間間隔、乗り遅れると全体1時間遅延" },
    { time: "14:30", emoji: "🏰", label: "プチフランス＆イタリア村", desc: "共通券でフランス・イタリア両エリアを見学" },
    { time: "15:30", emoji: "🚌", label: "プチフランス出発 → 循環バスAコース", desc: "南怡島方面、約40分" },
    { time: "16:10", emoji: "🍂", label: "南怡島到着", desc: "渡し船で上陸 — 冬のソナタ メタセコイア並木へ" },
    { time: "18:00", emoji: "🍗", label: "コース終了・安班地タッカルビ", desc: "渡し船後徒歩5〜10分・LO 19:20（平日）" },
    { time: "19:10", emoji: "✅", label: "食事終了", desc: "10-4番バス → 加平駅（約7分）" },
    { time: "19:25", emoji: "🚉", label: "加平駅到着", desc: "" },
    { time: "19:35", emoji: "🚃", label: "加平駅出発 → 上鳳駅帰還", desc: "京春線乗車 — 終電23:12まで余裕あり。" },
    { time: "20:55", emoji: "🚉", label: "上鳳駅到着（帰還完了）", desc: "" },
  ],
  zh: [
    { time: "10:09", emoji: "🚃", label: "上凤站出发", desc: "乘坐京春线 — ITX或无穷花号" },
    { time: "10:58", emoji: "🚉", label: "清平站到达", desc: "30-7路巴士 → 树木园方向（约30分钟）" },
    { time: "11:52", emoji: "🌿", label: "晨静树木园到达", desc: "从还魂亭子区域开始，先领取小册子" },
    { time: "12:30", emoji: "🌱", label: "Chorok Sangjeom", desc: "素食咖啡厅兼纪念品店，LO 16:45" },
    { time: "13:30", emoji: "🚌", label: "树木园出发 → 循环巴士B路线", desc: "每小时一班，错过则全程延迟1小时" },
    { time: "14:30", emoji: "🏰", label: "小法国村与意大利村", desc: "凭联票游览法国和意大利两个区域" },
    { time: "15:30", emoji: "🚌", label: "小法国村出发 → 循环巴士A路线", desc: "前往南怡岛方向，约40分钟" },
    { time: "16:10", emoji: "🍂", label: "南怡岛到达", desc: "乘渡船上岛 — 前往冬季恋歌落羽松大道" },
    { time: "18:00", emoji: "🍗", label: "行程结束·安反地炒鸡排", desc: "下渡船步行5~10分钟·LO 19:20（平日）" },
    { time: "19:10", emoji: "✅", label: "用餐结束", desc: "乘10-4路巴士 → 加平站（约7分钟）" },
    { time: "19:25", emoji: "🚉", label: "加平站到达", desc: "" },
    { time: "19:35", emoji: "🚃", label: "加平站出发 → 返回上凤站", desc: "乘坐京春线 — 末班车23:12，时间充裕。" },
    { time: "20:55", emoji: "🚉", label: "上凤站到达（行程完成）", desc: "" },
  ],
  vi: [
    { time: "10:09", emoji: "🚃", label: "Khởi hành ga Sangbong", desc: "Tuyến Gyeongchun — ITX hoặc Mugunghwa" },
    { time: "10:58", emoji: "🚉", label: "Đến ga Cheongpyeong", desc: "Xe bus 30-7 → hướng vườn cây (khoảng 30 phút)" },
    { time: "11:52", emoji: "🌿", label: "Đến Vườn cây Achimsogo", desc: "Bắt đầu từ khu vực đình Hwanhon — nhớ lấy tờ rơi trước" },
    { time: "12:30", emoji: "🌱", label: "Chorok Sangjeom", desc: "Quán cà phê thuần chay & quà lưu niệm, cuối giờ gọi 16:45" },
    { time: "13:30", emoji: "🚌", label: "Rời vườn cây → Xe bus vòng tuyến B", desc: "Chạy mỗi tiếng — lỡ chuyến sẽ trễ cả lịch trình 1 tiếng" },
    { time: "14:30", emoji: "🏰", label: "Petit France & Làng Ý", desc: "Khám phá cả hai khu với vé liên hợp" },
    { time: "15:30", emoji: "🚌", label: "Rời Petit France → Xe bus vòng tuyến A", desc: "Hướng đảo Nami, khoảng 40 phút" },
    { time: "16:10", emoji: "🍂", label: "Đến đảo Nami", desc: "Lên phà vào đảo — tìm đường cây metasequoia 〈Bản Tình Ca Mùa Đông〉" },
    { time: "18:00", emoji: "🍗", label: "Kết thúc lịch trình · Anbanjigi Dakgalbi", desc: "Đi bộ 5~10 phút từ bến phà · Cuối giờ gọi 19:20 (ngày thường)" },
    { time: "19:10", emoji: "✅", label: "Ăn xong", desc: "Xe bus 10-4 → Ga Gapyeong (khoảng 7 phút)" },
    { time: "19:25", emoji: "🚉", label: "Đến ga Gapyeong", desc: "" },
    { time: "19:35", emoji: "🚃", label: "Ga Gapyeong khởi hành → Về ga Sangbong", desc: "Tuyến Gyeongchun — chuyến tàu cuối được xác nhận đến 23:12." },
    { time: "20:55", emoji: "🚉", label: "Đến ga Sangbong (Hoàn thành chuyến đi)", desc: "" },
  ],
};

// ─────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────
export default function GapyeongTour() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [lang, setLang] = useState<Lang>(() => resolveInitialLang(searchParams));
  const [formModalOpen, setFormModalOpen] = useState(false);

  useEffect(() => {
    trackEvent('tour_detail_view', { region: 'gapyeong' });
  }, []);

  function changeLang(l: Lang) {
    setStoredLang(l);
    setLang(l);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("lang", l);
      return next;
    }, { replace: true });
  }

  const t = UI[lang];
  const spots = SPOTS[lang];
  const eats = EATS[lang];
  const timetable = TIMETABLE[lang];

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
            <span className="hidden sm:inline">{t.backLink}</span>
          </Link>
          <Link to="/">
            <BrandLogo size={22} />
          </Link>
          <div className="flex gap-0.5 sm:gap-1 rounded-full p-0.5 shrink-0" style={{ backgroundColor: PAPER_DEEP }}>
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => changeLang(l.code)}
                className="text-[10px] sm:text-[11px] px-1.5 sm:px-2 py-1 rounded-full font-bold transition-colors whitespace-nowrap"
                style={
                  lang === l.code
                    ? { backgroundColor: STAMP, color: "#fff" }
                    : { backgroundColor: "transparent", color: INK, opacity: 0.6 }
                }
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
          <img src={gapyeongHeroImg} alt={t.heroAlt} className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(20,51,43,0.75), rgba(20,51,43,0.05) 55%)" }} />
          <div className="absolute bottom-0 left-0 right-0 px-5 sm:px-8 pb-8 sm:pb-10">
            <div className="max-w-2xl mx-auto">
              <span
                className="inline-block text-[11px] font-bold tracking-[0.15em] uppercase px-3 py-1 rounded-full mb-4"
                style={{ backgroundColor: "rgba(255,255,255,0.15)", color: "#fff", border: "1px solid rgba(255,255,255,0.35)" }}
              >
                {t.heroBadge}
              </span>
              <h1
                className="text-[28px] sm:text-[38px] leading-[1.25] font-black text-white"
                style={{ fontFamily: "'Noto Serif KR', serif", wordBreak: "keep-all" }}
              >
                {t.heroTitle1}<br />{t.heroTitle2}
              </h1>
            </div>
          </div>
        </div>
      </header>

      {/* INTRO */}
      <section className="max-w-2xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14">
        <p className="text-sm sm:text-base font-bold mb-8" style={{ color: STAMP }}>
          {t.introSub}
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
            {t.blockquote}
          </p>
        </blockquote>

        {/* 왕복 판단 프레임 */}
        <div
          className="rounded-md overflow-hidden mb-10"
          style={{ border: `1px solid ${HAIRLINE}` }}
        >
          <div className="px-4 py-3" style={{ backgroundColor: PAPER_DEEP }}>
            <div className="text-sm font-black flex items-center gap-2" style={{ color: PINE }}>
              {t.frameHeading}
            </div>
            <p className="text-[11px] font-semibold mt-1" style={{ color: PINE, opacity: 0.65 }}>
              {t.frameSummary}
            </p>
          </div>

          {ROUND_TRIP_CONFIRMED && (
            <div className="px-4 py-2.5 text-white" style={{ backgroundColor: TEAL }}>
              <div className="flex items-center justify-between">
                <span className="text-sm font-black">{t.verdictLabel}</span>
                <span className="text-[11px] font-semibold opacity-90">{t.verdictTagline}</span>
              </div>
              <div
                className="text-[11px] font-semibold opacity-95 mt-1.5 pt-1.5 leading-relaxed"
                style={{ borderTop: "1px solid rgba(255,255,255,0.3)" }}
              >
                {t.verdictDetail}
              </div>
              <p className="text-[11px] text-white/90 mt-1.5">{t.evidence1}</p>
              <p className="text-[11px] text-white/90 mt-1">{t.evidence2}</p>
              <p className="text-[11px] text-white/90 mt-1">{t.evidence3}</p>
            </div>
          )}

          <div
            className="px-4 py-3 text-[12px] leading-relaxed"
            style={{ backgroundColor: PAPER_DEEP, borderTop: `1px solid ${HAIRLINE}` }}
          >
            <p className="font-black" style={{ color: WARN_AMBER }}>{t.breakHeading}</p>
            <p style={{ color: INK, opacity: 0.85 }}>{t.breakCond1}</p>
            <p style={{ color: INK, opacity: 0.85 }}>{t.breakCond2}</p>
          </div>

          <div
            className="px-4 py-3 text-[11px] leading-relaxed"
            style={{ backgroundColor: PAPER, borderTop: `1px solid ${HAIRLINE}`, color: INK, opacity: 0.55 }}
          >
            {t.requestNote}
          </div>
        </div>
      </section>

      {/* SPOTS */}
      <section className="max-w-2xl mx-auto px-5 sm:px-8">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-[11px] font-black tracking-[0.2em] uppercase" style={{ color: STAMP }}>Chapter 1</span>
          <div className="flex-1 h-px" style={{ backgroundColor: HAIRLINE }} />
          <span className="text-[11px] font-bold" style={{ color: INK, opacity: 0.5 }}>{t.ch1}</span>
        </div>

        <div className="space-y-16 sm:space-y-20">
          {spots.map((s) => (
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
                      style={{ top: 12, right: 12, borderRadius: 6, border: "1.5px solid #fff", overflow: "hidden", width: "42%", zIndex: 10 }}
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
                  <span><b className="font-bold">{t.secretCoord}</b> {s.coord}</span>
                </div>
                {s.move && (
                  <div className="flex items-start gap-2.5">
                    <Car size={15} className="mt-0.5 shrink-0" style={{ color: STAMP }} />
                    <span><b className="font-bold">{t.moveLabel}</b> {s.move}</span>
                  </div>
                )}
                <div
                  className="flex items-start gap-2.5 p-4 rounded-md mt-4"
                  style={{ backgroundColor: PAPER_DEEP }}
                >
                  <Sparkles size={15} className="mt-0.5 shrink-0" style={{ color: TEAL }} />
                  <div>
                    <p className="font-bold mb-1" style={{ color: PINE }}>{t.tipLabel}</p>
                    <p className="mb-1.5">{s.tip}</p>
                    <p className="mb-1.5 text-[12px]" style={{ opacity: 0.7 }}>
                      <b className="font-bold" style={{ opacity: 1 }}>{t.opInfo}</b> {s.info}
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
          <span className="text-[11px] font-bold" style={{ color: INK, opacity: 0.5 }}>{t.ch2}</span>
        </div>

        {eats.filter((e) => e.section === "food").map((e, idx) => (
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
              <p><b className="font-bold">{t.recommendedMenu}</b> {e.menu}</p>
              <p style={{ opacity: 0.8 }}><b className="font-bold" style={{ opacity: 1 }}>{t.tipLabel2}</b> {e.tip}</p>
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
          <span className="text-[11px] font-bold" style={{ color: INK, opacity: 0.5 }}>{t.ch3}</span>
        </div>

        {eats.filter((e) => e.section === "cafe").map((e, idx) => (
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
              <p><b className="font-bold">{t.recommendedMenu}</b> {e.menu}</p>
              <p style={{ opacity: 0.8 }}><b className="font-bold" style={{ opacity: 1 }}>{t.tipLabel2}</b> {e.tip}</p>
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
          <span className="text-[11px] font-bold" style={{ color: INK, opacity: 0.5 }}>{t.ch4}</span>
        </div>
        <p className="text-[11px] mb-6 whitespace-pre-line" style={{ color: INK, opacity: 0.55 }}>
          {t.timetableNote}
        </p>

        <div className="relative pl-7">
          <div className="absolute top-1 bottom-1 left-[7px] w-px" style={{ backgroundColor: HAIRLINE }} />
          <div className="space-y-7">
            {timetable.map((tt, idx) => (
              <div key={idx} className="relative">
                <div
                  className="absolute -left-7 top-0.5 w-3.5 h-3.5 rounded-full border-2"
                  style={{
                    backgroundColor: (idx === 0 || idx === timetable.length - 1) ? STAMP : PAPER,
                    borderColor: STAMP,
                  }}
                />
                <div className="flex items-baseline gap-3">
                  <span className="text-sm font-black tabular-nums" style={{ color: STAMP, fontFamily: "'Noto Serif KR', serif" }}>{tt.time}</span>
                  <span className="text-base font-bold" style={{ color: PINE }}>{tt.emoji} {tt.label}</span>
                </div>
                <p className="text-[13px] mt-1" style={{ opacity: 0.75 }}>{tt.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="max-w-xl mx-auto px-5 sm:px-8 mt-28 sm:mt-36 pb-40 sm:pb-44 text-center">
        <div className="w-10 h-px mx-auto mb-7" style={{ backgroundColor: STAMP }} />
        <p className="text-[11px] font-black tracking-[0.2em] uppercase mb-6" style={{ color: STAMP }}>
          {t.closingEyebrow}
        </p>
        <h3
          className="text-2xl sm:text-3xl font-black leading-snug"
          style={{ color: PINE, fontFamily: "'Noto Serif KR', serif" }}
        >
          {t.closingTitle1}<br className="hidden sm:block" /> {t.closingTitle2}
        </h3>
      </section>

      {/* BOTTOM FIXED CTA BAR */}
      <div
        className="fixed bottom-0 left-0 right-0 z-50 px-4 sm:px-5 py-3 shadow-2xl"
        style={{ backgroundColor: "#fff", borderTop: `1px solid ${HAIRLINE}` }}
      >
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-2 sm:gap-3">
          <div className="text-[11px] sm:text-xs leading-tight min-w-0">
            <span className="font-black" style={{ color: TEAL }}>{t.stickyVerdict}</span>
            <span className="font-semibold ml-1" style={{ color: STAMP, opacity: 0.9 }}>{t.stickyTagline}</span>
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
                {t.stickySaveBtn}
              </a>
            )}
            <button
              type="button"
              onClick={() => {
                trackEvent('form_modal_open', { region: 'gapyeong' });
                setFormModalOpen(true);
              }}
              className="py-3 px-4 sm:px-5 rounded-xl font-bold text-[11px] sm:text-sm shadow-md transition-opacity hover:opacity-90 text-center whitespace-nowrap"
              style={{ backgroundColor: STAMP, color: "#fff" }}
            >
              {t.stickyBtn}
            </button>
          </div>
        </div>
      </div>

      <LangFormModal open={formModalOpen} onClose={() => setFormModalOpen(false)} region="gapyeong" pageLang={lang} />
    </div>
  );
}
