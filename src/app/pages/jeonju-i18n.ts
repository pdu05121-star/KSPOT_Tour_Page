// jeonju-i18n.ts — 전주 투어 페이지 다국어 텍스트 (ko / en / ja / zh / vi)
// 구조: 인덱스가 JeonjuTour.tsx의 base 배열과 1:1 대응해야 함
// image, pip, latlng, coord(한국어 주소), objectPosition 은 TSX base 배열에 보관

export type JeonjuLang = "ko" | "en" | "ja" | "zh" | "vi";

// ─────────────────────────────────────────────
// UI 문자열 타입
// ─────────────────────────────────────────────
export interface JeonjuUI {
  backLink: string;
  heroBadge: string;
  heroTitle1: string;
  heroTitle2: string;
  heroAlt: string;
  tagline: string;
  blockquote: string;
  frameSummary: string;
  verdictDetailText: string;
  evidence1: string;
  evidence2: string;
  evidence3: string;
  breakLabel: string;
  breakCond1: string;
  breakCond2: string;
  requestNote: string;
  ch1: string;
  ch2: string;
  ch3: string;
  ch4: string;
  labelCoord: string;
  labelMove: string;
  labelHours: string;
  labelTip: string;
  labelMenu: string;
  timetableNote: string;
  closingEyebrow: string;
  closingTitle1: string;
  closingTitle2: string;
  closingBody: string;
  mapBtn: string;
  ctaBtn: string;
  stickyTagline: string;
  verdictTitle: Record<"go" | "care" | "reconsider" | "not_now" | "draft", string>;
  verdictLabel: Record<"go" | "care" | "reconsider" | "not_now" | "draft", string>;
}

// ─────────────────────────────────────────────
// 스팟 텍스트 타입 (인덱스 = TSX 배열 순서)
// ─────────────────────────────────────────────
export interface DramaSpotText {
  tag: string;
  title: string;
  subtitle: string;
  scene: string;
  info: string;
  move: string;
  tip: string;
  caution: string;
}

export interface LocalSpotText {
  category: string;
  title: string;
  info: string;
  move?: string;
  desc?: string;
  tip: string;
  caution?: string;
}

export interface EatText {
  category: string;
  title: string;
  desc: string;
  menu: string;
  tip: string;
  view: string;
}

export interface TimetableText {
  label: string;
  desc: string;
}

// ─────────────────────────────────────────────
// UI 텍스트 (한/EN/日)
// ─────────────────────────────────────────────
export const JEONJU_UI: Record<JeonjuLang, JeonjuUI> = {
  ko: {
    backLink: "다른 투어 보기",
    heroBadge: "📍 전주 한옥마을 · 당일치기 코스",
    heroTitle1: "드라마 속 그 장면,",
    heroTitle2: "그 골목은 지금도 그대로",
    heroAlt: "전주 한옥마을 당일치기 코스",
    tagline: "〈구르미 그린 달빛〉 〈스물다섯 스물하나〉, 팬들만 아는 도보 성지 루트",
    blockquote: "진짜 로컬 좌표 + 막차 계산 동선 — 전주는 이 페이지 하나면 돼요.",
    frameSummary: "9개 스팟 · KTX 당일치기",
    verdictDetailText: "막차(23:11 KTX)까지 여유 2시간 21분 — 이 페이지 동선 그대로 움직이면 무사히 돌아와요.",
    evidence1: "✓ 용산역 07:03 출발 → 전주역 20:50 귀환 (KTX 왕복)",
    evidence2: "✓ 막차(전주역 23:11)까지 여유 2시간 21분 확인됨",
    evidence3: "✓ 전 스팟 운영시간 현장 확인됨",
    breakLabel: "⚠ 이 판단이 깨지는 조건",
    breakCond1: "· 전주일몽 화·수 휴무 / 자매갈비전골 화요일 휴무 — 화요일은 두 곳 동시 닫힘, 날짜 조정 권장",
    breakCond2: "· KTX 전주행은 휴가철·주말 1달 전에 매진되는 경우 많아요 — 날짜 확정 즉시 예매 권장",
    requestNote: "위 코스는 예시 시나리오예요. 가고 싶은 지역과 날짜를 알려주시면, 막차까지 딱 맞게 새로 계산해드려요.",
    ch1: "과몰입 성지 BEST 3",
    ch2: "카페 · 체험 · 뷰",
    ch3: "현지인 찐맛집",
    ch4: "한눈에 보는 당일치기 타임테이블",
    labelCoord: "시크릿 좌표.",
    labelMove: "이동.",
    labelHours: "운영정보.",
    labelTip: "에디터 시크릿 꿀팁",
    labelMenu: "추천 메뉴.",
    timetableNote: "PNB 본점 20:20 출발 → 전주역 20:50 → 막차 23:11까지 여유 충분",
    closingEyebrow: "✦ 아직 안 끝났어요",
    closingTitle1: "내가 가는 날에 맞춘 정확한 판단은",
    closingTitle2: "지금 요청해야 받을 수 있어요",
    closingBody: "가고 싶은 지역이 있으면 알려주세요.\n신청 많은 곳부터 순서대로 다음 이야기를 만들어요.",
    mapBtn: "🗺️ 지도 저장",
    ctaBtn: "요청하기 →",
    stickyTagline: "막차까지 여유 2시간 21분",
    verdictTitle: {
      go: "오늘 이 코스, 가도 됩니다",
      care: "오늘 이 코스, 서두르면 갈 수 있어요",
      reconsider: "오늘 이 코스, 축소가 필요해요",
      not_now: "오늘 이 코스, 지금은 어려워요",
      draft: "오늘 이 코스, 검토 중이에요",
    },
    verdictLabel: {
      go: "✅ GO",
      care: "⚠ GO WITH CARE",
      reconsider: "🔄 RECONSIDER",
      not_now: "🚫 NOT NOW",
      draft: "— 검토 중",
    },
  },

  en: {
    backLink: "All tours",
    heroBadge: "📍 Jeonju Hanok Village · Day Trip",
    heroTitle1: "The scenes from the drama —",
    heroTitle2: "those alleyways are still there",
    heroAlt: "Jeonju Hanok Village day trip course",
    tagline: "〈Love in the Moonlight〉〈Twenty-Five Twenty-One〉 — a walking pilgrimage only fans know",
    blockquote: "Real local coordinates + last-train timing — this page is all you need for Jeonju.",
    frameSummary: "9 spots · KTX day trip",
    verdictDetailText: "2h 21min buffer before last train (KTX 23:11) — follow this page's route and you'll get home fine.",
    evidence1: "✓ Depart Yongsan 07:03 → Return Jeonju Station 20:50 (KTX round trip)",
    evidence2: "✓ 2h 21min buffer before last train (Jeonju Station 23:11) confirmed",
    evidence3: "✓ All spot operating hours verified on-site",
    breakLabel: "⚠ Conditions that break this plan",
    breakCond1: "· Jeonju Ilmong closed Tue & Wed / Jaemae Galbi closed Tue — both shut on Tuesdays; adjust your date",
    breakCond2: "· KTX to Jeonju often sells out a month ahead on holidays/weekends — book immediately once your date is set",
    requestNote: "The above is a sample scenario. Tell us your region and date — we'll recalculate everything right up to the last train.",
    ch1: "Drama Pilgrimage BEST 3",
    ch2: "Cafés · Experiences · Views",
    ch3: "Local Favourites",
    ch4: "Day-Trip Timetable at a Glance",
    labelCoord: "Location.",
    labelMove: "Getting there.",
    labelHours: "Hours.",
    labelTip: "Editor's Secret Tips",
    labelMenu: "Recommended Menu.",
    timetableNote: "Depart PNB by 20:20 → Jeonju Station 20:50 → plenty of time before last train 23:11",
    closingEyebrow: "✦ One more thing",
    closingTitle1: "For a precise judgement on your exact date —",
    closingTitle2: "request it now",
    closingBody: "Tell us where you want to go.\nWe build the next story from the most-requested destinations.",
    mapBtn: "🗺️ Save Map",
    ctaBtn: "Request →",
    stickyTagline: "2h 21min before last train",
    verdictTitle: {
      go: "This course — safe to go today",
      care: "This course — rush and you'll make it",
      reconsider: "This course — needs to be shortened",
      not_now: "This course — not today",
      draft: "This course — under review",
    },
    verdictLabel: {
      go: "✅ GO",
      care: "⚠ GO WITH CARE",
      reconsider: "🔄 RECONSIDER",
      not_now: "🚫 NOT NOW",
      draft: "— Under Review",
    },
  },

  ja: {
    backLink: "ツアー一覧",
    heroBadge: "📍 全州韓屋村・日帰りコース",
    heroTitle1: "ドラマのあの場面、",
    heroTitle2: "あの路地は今もそのまま",
    heroAlt: "全州韓屋村日帰りコース",
    tagline: "〈구르미 그린 달빛〉〈25、21〉— ファンだけが知る徒歩聖地ルート",
    blockquote: "本物のローカル座標＋終電計算の動線 — 全州はこのページ一枚で大丈夫。",
    frameSummary: "9スポット・KTX日帰り",
    verdictDetailText: "終電（KTX 23:11）まで余裕2時間21分 — このページの動線通りに動けば無事に帰れます。",
    evidence1: "✓ 龍山駅07:03発 → 全州駅20:50帰還（KTX往復）",
    evidence2: "✓ 終電（全州駅23:11）まで余裕2時間21分確認済",
    evidence3: "✓ 全スポット営業時間を現地確認済",
    breakLabel: "⚠ この判定が崩れる条件",
    breakCond1: "· チョンジュイルモンは火・水曜休業 / チャメカルビチョンゴルは火曜休業 — 火曜は両店同時休業、日程変更を推奨",
    breakCond2: "· 全州行きKTXは休暇シーズン・週末は1ヶ月前に売り切れることが多い — 日程確定後すぐ予約を",
    requestNote: "上記コースはサンプルシナリオです。行きたい地域と日程を教えてください。終電まで正確に計算し直します。",
    ch1: "過剰入魂聖地 BEST 3",
    ch2: "カフェ・体験・ビュー",
    ch3: "地元グルメ",
    ch4: "ひと目でわかる日帰りタイムテーブル",
    labelCoord: "シークレット座標.",
    labelMove: "移動.",
    labelHours: "営業情報.",
    labelTip: "エディターのシークレットTips",
    labelMenu: "おすすめメニュー.",
    timetableNote: "PNB本店 20:20出発 → 全州駅 20:50 → 終電 23:11 まで余裕十分",
    closingEyebrow: "✦ まだ終わりじゃないです",
    closingTitle1: "自分の日程に合わせた正確な判定は",
    closingTitle2: "今リクエストしてこそ受け取れます",
    closingBody: "行きたい地域があれば教えてください。\nリクエストの多い地域から順番に次のページを作ります。",
    mapBtn: "🗺️ 地図を保存",
    ctaBtn: "リクエスト →",
    stickyTagline: "終電まで余裕2時間21分",
    verdictTitle: {
      go: "今日のコース、行って大丈夫です",
      care: "今日のコース、急げば行けます",
      reconsider: "今日のコース、短縮が必要です",
      not_now: "今日のコース、今は難しいです",
      draft: "今日のコース、検討中です",
    },
    verdictLabel: {
      go: "✅ GO",
      care: "⚠ GO WITH CARE",
      reconsider: "🔄 RECONSIDER",
      not_now: "🚫 NOT NOW",
      draft: "— 検討中",
    },
  },

  zh: {
    backLink: "查看其他路线",
    heroBadge: "📍 全州韩屋村·一日游路线",
    heroTitle1: "剧中的那个场景——",
    heroTitle2: "那条小巷至今依然如旧",
    heroAlt: "全州韩屋村一日游路线",
    tagline: "〈云画的月光〉〈二十五，二十一〉— 只有粉丝才知道的徒步圣地路线",
    blockquote: "真实本地坐标＋末班车计算动线 — 全州只需这一页就够了。",
    frameSummary: "9个景点·KTX一日游",
    verdictDetailText: "距末班车（KTX 23:11）还有2小时21分钟——按本页动线行动即可安全返回。",
    evidence1: "✓ 龙山站07:03出发 → 全州站20:50返回（KTX往返）",
    evidence2: "✓ 末班车（全州站23:11）余裕2小时21分钟已确认",
    evidence3: "✓ 所有景点营业时间已现场确认",
    breakLabel: "⚠ 此判定可能失效的情况",
    breakCond1: "· 全州一梦周二、三休息 / 姐妹排骨火锅周二休息 — 周二两处同时关闭，建议调整日期",
    breakCond2: "· 全州KTX在假期·周末常提前1个月售罄 — 确定日期后请立即订票",
    requestNote: "以上路线为示例方案。告诉我们目的地和日期，我们将重新精确计算末班车时间。",
    ch1: "沉浸式圣地 BEST 3",
    ch2: "咖啡店·体验·观景",
    ch3: "本地人气美食",
    ch4: "一目了然的一日游时间表",
    labelCoord: "秘密坐标.",
    labelMove: "交通.",
    labelHours: "营业信息.",
    labelTip: "编辑私藏秘诀",
    labelMenu: "推荐菜单.",
    timetableNote: "PNB本店 20:20前出发 → 全州站 20:50 → 距末班车23:11时间充裕",
    closingEyebrow: "✦ 还没结束哦",
    closingTitle1: "适合你出行日期的精准判断",
    closingTitle2: "只有提交申请才能收到",
    closingBody: "有想去的地方请告诉我们。\n申请最多的地方将优先推出下一个故事。",
    mapBtn: "🗺️ 保存地图",
    ctaBtn: "提交申请 →",
    stickyTagline: "距末班车余裕2小时21分",
    verdictTitle: {
      go: "今天这条路线，可以出发",
      care: "今天这条路线，抓紧时间能赶上",
      reconsider: "今天这条路线，需要缩减行程",
      not_now: "今天这条路线，目前有困难",
      draft: "今天这条路线，正在审核中",
    },
    verdictLabel: {
      go: "✅ GO",
      care: "⚠ GO WITH CARE",
      reconsider: "🔄 RECONSIDER",
      not_now: "🚫 NOT NOW",
      draft: "— 审核中",
    },
  },

  vi: {
    backLink: "Xem các tour khác",
    heroBadge: "📍 Làng Hanok Jeonju · Chuyến tham quan một ngày",
    heroTitle1: "Những cảnh quay trong phim —",
    heroTitle2: "con ngõ đó vẫn còn nguyên vẹn đến ngày nay",
    heroAlt: "Lịch trình một ngày tại làng Hanok Jeonju",
    tagline: "〈Ánh Trăng Vẽ Đường Mây〉〈Hai Mươi Lăm, Hai Mươi Mốt〉— tuyến hành hương bộ chỉ fan mới biết",
    blockquote: "Tọa độ địa phương thực tế + lộ trình tính theo tàu cuối — một trang này là đủ cho Jeonju.",
    frameSummary: "9 điểm đến · KTX một ngày",
    verdictDetailText: "Còn 2 tiếng 21 phút trước chuyến tàu cuối (KTX 23:11) — di chuyển theo lộ trình trang này là về nhà an toàn.",
    evidence1: "✓ Ga Yongsan khởi hành 07:03 → Ga Jeonju trở về 20:50 (KTX khứ hồi)",
    evidence2: "✓ Xác nhận còn 2 tiếng 21 phút trước chuyến tàu cuối (Ga Jeonju 23:11)",
    evidence3: "✓ Giờ hoạt động của tất cả các điểm đã được xác minh tại chỗ",
    breakLabel: "⚠ Khi nào kế hoạch này có thể thất bại",
    breakCond1: "· Jeonju Ilmong nghỉ Thứ Ba & Tư / Jaemae Galbi Jeongol nghỉ Thứ Ba — cả hai đóng cửa Thứ Ba; điều chỉnh ngày đi",
    breakCond2: "· KTX đi Jeonju thường hết vé trước 1 tháng vào ngày lễ/cuối tuần — đặt vé ngay khi chốt ngày",
    requestNote: "Lịch trình trên chỉ là ví dụ. Hãy cho chúng tôi biết điểm đến và ngày đi, chúng tôi sẽ tính toán lại chính xác theo chuyến tàu cuối.",
    ch1: "Top 3 thánh địa cuồng nhiệt nhất",
    ch2: "Cà phê · Trải nghiệm · Tầm nhìn",
    ch3: "Ẩm thực yêu thích của người địa phương",
    ch4: "Lịch trình một ngày tổng quan",
    labelCoord: "Tọa độ bí mật.",
    labelMove: "Di chuyển.",
    labelHours: "Giờ mở cửa.",
    labelTip: "Mẹo bí mật của biên tập viên",
    labelMenu: "Món đề xuất.",
    timetableNote: "Rời PNB trước 20:20 → Ga Jeonju 20:50 → còn nhiều thời gian trước tàu cuối 23:11",
    closingEyebrow: "✦ Chưa kết thúc đâu nhé",
    closingTitle1: "Phán đoán chính xác cho ngày bạn đi —",
    closingTitle2: "chỉ có khi bạn gửi yêu cầu",
    closingBody: "Hãy cho chúng tôi biết nơi bạn muốn đến.\nChúng tôi sẽ làm trang tiếp theo cho những điểm được yêu cầu nhiều nhất.",
    mapBtn: "🗺️ Lưu bản đồ",
    ctaBtn: "Gửi yêu cầu →",
    stickyTagline: "Còn 2 tiếng 21 phút trước tàu cuối",
    verdictTitle: {
      go: "Hành trình hôm nay — an toàn để đi",
      care: "Hành trình hôm nay — đi nhanh là kịp",
      reconsider: "Hành trình hôm nay — cần rút gọn lịch trình",
      not_now: "Hành trình hôm nay — khó khăn hôm nay",
      draft: "Hành trình hôm nay — đang xem xét",
    },
    verdictLabel: {
      go: "✅ GO",
      care: "⚠ GO WITH CARE",
      reconsider: "🔄 RECONSIDER",
      not_now: "🚫 NOT NOW",
      draft: "— Đang xem xét",
    },
  },
};

// ─────────────────────────────────────────────
// 드라마 성지 3곳 — 인덱스 0=경기전, 1=전동성당, 2=한벽굴
// ─────────────────────────────────────────────
export const JEONJU_DRAMA_TEXT: Record<JeonjuLang, DramaSpotText[]> = {
  ko: [
    {
      tag: "구르미 그린 달빛 촬영지",
      title: "전주경기전",
      subtitle: "홍살문과 대나무숲 · 구르미 달빛 산책 씬",
      scene: "〈구르미 그린 달빛〉 홍살문 진입·대나무숲 산책·돌담길 씬이 촬영된 곳이에요.",
      info: "입장료: 성인 3,000원 · 09:00–19:00 · 연중무휴",
      move: "전주경기전 → 전동성당, 도보 3분",
      tip: "조선 왕조 태조 이성계의 어진을 모신 사적지라 드라마 배경으로 선택됐어요. 홍살문 안으로 들어서는 순간 세트장이 따로 없어요. 오픈 직후 방문하면 관람객 없이 드라마 앵글 그대로 찍을 수 있어요.",
      caution: "매표 마감 18:00 · 관내 돌담길 일부 사진 금지 구역 표시 있어요",
    },
    {
      tag: "전우치 촬영지",
      title: "전동성당",
      subtitle: "붉은 벽돌 첨탑 · 전우치 성당 앞 씬",
      scene: "〈전우치〉 성당 앞 촬영 씬의 배경이에요.",
      info: "무료입장 · 09:00–17:00",
      move: "전동성당 → 한국집, 도보 6분",
      tip: "1914년 완공된 호남 최초 서양식 성당이에요. 이 건축미 때문에 촬영지로 선택됐어요. 서쪽 담장에서 한옥 기와와 성당 첨탑을 동시에 담는 각도가 정석이에요.",
      caution: "일요일 미사 시간 중 관광 입장 제한 있어요",
    },
    {
      tag: "스물다섯 스물하나 촬영지 ★",
      title: "한벽굴 (한벽터널)",
      subtitle: "달리기 씬 그 터널 · 스물다섯 스물하나",
      scene: "〈스물다섯 스물하나〉에서 나희도와 백이진이 터널을 달리던 그 장면이 촬영된 곳이에요.",
      info: "무료 · 상시 개방 · 연중무휴",
      move: "한벽굴 → 오목대, 도보 12분",
      tip: "일제강점기에 뚫린 옛 철도 터널이에요. 그 역사가 담긴 공간이 드라마 장면과 겹쳐지면서 감동이 배가 돼요. 터널 안에서 밖 햇살 향해 걷는 Out-POV 컷이 드라마 장면과 똑같아요.",
      caution: "야간 조명 18:00 이후 켜져요 — 저녁 방문이면 분위기가 완전히 달라요",
    },
  ],

  en: [
    {
      tag: "Love in the Moonlight Filming Location",
      title: "Gyeonggijeon",
      subtitle: "Hongsalmun Gate & Bamboo Path · Moonlight Walk Scene",
      scene: "The gate entrance, bamboo forest walk, and stone-wall alley scenes from 〈Love in the Moonlight〉 were filmed here.",
      info: "Admission: ₩3,000 · 09:00–19:00 · Open year-round",
      move: "Gyeonggijeon → Jeondong Cathedral, 3-min walk",
      tip: "This Joseon-dynasty royal archive enshrines King Taejo's portrait — that's why it was chosen as a drama backdrop. Step through the Hongsalmun gate and you won't need a film set. Visit right at opening for drama-angle shots with no crowds.",
      caution: "Ticket sales end 18:00 · Some areas along the inner stone wall are no-photo zones",
    },
    {
      tag: "Jeon Woo Chi Filming Location",
      title: "Jeondong Cathedral",
      subtitle: "Red-Brick Steeple · Cathedral Forecourt Scene",
      scene: "The backdrop for the cathedral forecourt scene in 〈Jeon Woo Chi〉.",
      info: "Free entry · 09:00–17:00",
      move: "Jeondong Cathedral → Hangukjip, 6-min walk",
      tip: "Honam's first Western-style cathedral, completed in 1914 — the architecture alone explains why it was chosen as a filming location. From the west wall you can frame both the traditional roof tiles and the steeple in one shot.",
      caution: "Visitor access restricted during Sunday Mass",
    },
    {
      tag: "Twenty-Five Twenty-One Filming Location ★",
      title: "Hanbyeokgul (Hanbyeok Tunnel)",
      subtitle: "The Running Tunnel · Twenty-Five Twenty-One",
      scene: "This is where Na Hee-do and Baek Yi-jin ran through the tunnel in 〈Twenty-Five Twenty-One〉.",
      info: "Free · Open 24h · Year-round",
      move: "Hanbyeokgul → Omokdae, 12-min walk",
      tip: "A former railway tunnel bored during the Japanese colonial era — the weight of that history layered onto the drama scene makes it hit harder. An out-POV shot walking toward the sunlight at the tunnel exit matches the drama frame perfectly.",
      caution: "Tunnel lighting turns on after 18:00 — evening visits give a completely different atmosphere",
    },
  ],

  ja: [
    {
      tag: "雲が描いた月明かり 撮影地",
      title: "全州慶基殿",
      subtitle: "紅箭門と竹林・月明かり散策シーン",
      scene: "〈구르미 그린 달빛〉の紅箭門進入・竹林散策・石塀の小道シーンが撮影された場所です。",
      info: "入場料：成人₩3,000・09:00–19:00・年中無休",
      move: "全州慶基殿 → 殿洞聖堂、徒歩3分",
      tip: "朝鮮王朝の太祖・李成桂の御真を祀る史跡で、ドラマのロケ地に選ばれた理由がわかります。紅箭門をくぐった瞬間、セットは必要ないと実感できます。開館直後に訪れるとドラマのアングルのまま人がいない写真が撮れます。",
      caution: "券売は18:00まで・内部石塀沿いに撮影禁止区域の表示あり",
    },
    {
      tag: "チョン・ウチ 撮影地",
      title: "殿洞聖堂",
      subtitle: "赤レンガの尖塔・聖堂前シーン",
      scene: "〈전우치〉の聖堂前撮影シーンの背景になった場所です。",
      info: "無料・09:00–17:00",
      move: "殿洞聖堂 → 한국집、徒歩6分",
      tip: "1914年完成の湖南地方初の西洋式聖堂で、この建築美がロケ地に選ばれた理由です。西側の石塀から韓屋の瓦と聖堂の尖塔を同時に収める角度が定番です。",
      caution: "日曜日のミサ中は観光入場が制限されます",
    },
    {
      tag: "二十五、二十一 撮影地 ★",
      title: "ハンビョクグル（ハンビョクトンネル）",
      subtitle: "あのランニングトンネル・二十五、二十一",
      scene: "〈25、21〉でナ・ヒドとペク・イジンがトンネルを走ったあのシーンが撮影された場所です。",
      info: "無料・常時開放・年中無休",
      move: "ハンビョクグル → オモクデ、徒歩12分",
      tip: "日本統治時代に掘られた旧鉄道トンネルです。その歴史的な重みがドラマのシーンと重なり、感動が倍増します。トンネル内から出口の陽光に向かって歩くOut-POVカットがドラマのシーンそのままです。",
      caution: "18:00以降にトンネル照明が点灯 — 夜間訪問は雰囲気がガラリと変わります",
    },
  ],

  zh: [
    {
      tag: "《云画的月光》拍摄地",
      title: "全州庆基殿",
      subtitle: "红箭门与竹林·달빛 散步场景",
      scene: "〈云画的月光〉的红箭门进入、竹林散步、石墙小道场景均在此拍摄。",
      info: "门票：成人₩3,000·09:00–19:00·全年开放",
      move: "全州庆基殿 → 殿洞圣堂，步行3分钟",
      tip: "作为供奉朝鲜王朝太祖李成桂御真的史迹，被选为剧集取景地自有其道理。一步入红箭门，无需任何布景。开馆后第一时间前往，可以在没有游客的情况下完美复刻剧中角度拍照。",
      caution: "售票截止18:00·院内石墙沿线部分区域禁止拍照",
    },
    {
      tag: "《全宇治》拍摄地",
      title: "殿洞圣堂",
      subtitle: "红砖尖塔·圣堂前场景",
      scene: "〈全宇治〉圣堂前拍摄场景的取景地。",
      info: "免费入场·09:00–17:00",
      move: "殿洞圣堂 → 한국집，步行6分钟",
      tip: "1914年落成的湖南地区首座西式天主教堂——建筑之美正是被选为取景地的原因。从西侧围墙处可同时将韩屋瓦片与圣堂尖塔纳入同一画面，这是最经典的拍摄角度。",
      caution: "周日弥撒期间限制游客入场",
    },
    {
      tag: "《二十五，二十一》拍摄地 ★",
      title: "寒碧窟（寒碧隧道）",
      subtitle: "那条奔跑的隧道·《二十五，二十一》",
      scene: "〈二十五，二十一〉中罗希度与白伊珍在隧道内奔跑的那个场景就在这里拍摄。",
      info: "免费·全天开放·全年开放",
      move: "寒碧窟 → 梧木台，步行12分钟",
      tip: "日据时期凿通的旧铁路隧道——这段历史的厚重感与剧中场景交叠，令人感触更深。在隧道内朝出口阳光方向行走的Out-POV镜头与剧中场景完全一致。",
      caution: "18:00后隧道照明亮起 — 傍晚前往氛围截然不同",
    },
  ],

  vi: [
    {
      tag: "Địa điểm quay phim 《Ánh Trăng Vẽ Đường Mây》",
      title: "Gyeonggijeon Jeonju",
      subtitle: "Cổng Hongsalmun & Rừng tre · Cảnh dạo bước dưới ánh trăng",
      scene: "Các cảnh đi qua cổng Hongsalmun, dạo bước trong rừng tre và con đường tường đá trong 〈Ánh Trăng Vẽ Đường Mây〉 đều được quay tại đây.",
      info: "Vé vào cửa: ₩3,000 · 09:00–19:00 · Mở cửa quanh năm",
      move: "Gyeonggijeon → Nhà thờ Jeondong, đi bộ 3 phút",
      tip: "Di tích lịch sử triều đại Joseon lưu giữ chân dung vua Taejo — đó là lý do nơi này được chọn làm bối cảnh phim. Bước qua cổng Hongsalmun là không cần trường quay nữa. Đến ngay khi mở cửa để chụp ảnh đúng góc độ như trong phim mà không có đám đông.",
      caution: "Bán vé kết thúc lúc 18:00 · Một số khu vực dọc tường đá bên trong có biển cấm chụp ảnh",
    },
    {
      tag: "Địa điểm quay phim 《Jeon Woo Chi》",
      title: "Nhà thờ Jeondong",
      subtitle: "Tháp chuông gạch đỏ · Cảnh trước cổng nhà thờ",
      scene: "Đây là bối cảnh cho cảnh quay trước cổng nhà thờ trong 〈Jeon Woo Chi〉.",
      info: "Miễn phí · 09:00–17:00",
      move: "Nhà thờ Jeondong → Hangukjip, đi bộ 6 phút",
      tip: "Nhà thờ Công giáo Tây phương đầu tiên ở vùng Honam, hoàn thành năm 1914 — kiến trúc độc đáo này chính là lý do nơi đây được chọn làm bối cảnh phim. Từ bức tường phía tây, bạn có thể chụp cả ngói hanok truyền thống và tháp chuông nhà thờ trong một khung hình.",
      caution: "Hạn chế du khách vào trong giờ lễ Chủ nhật",
    },
    {
      tag: "Địa điểm quay phim 《Hai Mươi Lăm, Hai Mươi Mốt》 ★",
      title: "Hanbyeokgul (Đường hầm Hanbyeok)",
      subtitle: "Đường hầm chạy đó · Hai Mươi Lăm, Hai Mươi Mốt",
      scene: "Đây là nơi Na Hee-do và Baek Yi-jin chạy qua đường hầm trong 〈Hai Mươi Lăm, Hai Mươi Mốt〉.",
      info: "Miễn phí · Mở cửa 24/7 · Quanh năm",
      move: "Hanbyeokgul → Omokdae, đi bộ 12 phút",
      tip: "Đường hầm đường sắt cũ được đào từ thời Nhật chiếm đóng — sức nặng lịch sử đó chồng lên cảnh phim khiến cảm xúc nhân đôi. Góc quay Out-POV đi về phía ánh nắng ở cuối đường hầm giống hệt cảnh trong phim.",
      caution: "Đèn trong đường hầm bật sau 18:00 — buổi tối có không khí hoàn toàn khác",
    },
  ],
};

// ─────────────────────────────────────────────
// 로컬 스팟 5곳 — 인덱스 0=cafe1938, 1=마시랑게, 2=전주일몽, 3=오목대, 4=PNB
// ─────────────────────────────────────────────
export const JEONJU_LOCAL_TEXT: Record<JeonjuLang, LocalSpotText[]> = {
  ko: [
    {
      category: "오픈 카페", title: "cafe 1938",
      info: "09:00–23:00 · 연중무휴",
      move: "cafe 1938 → 전주경기전, 도보 3분",
      desc: "1938년 일제강점기에 지어진 전주 최초 원룸식 아파트 건물을 카페로 재탄생시킨 공간이에요. 해방 후 한독당 전북도당 사무소로 쓰이기도 했고, 당시 구조물을 그대로 살려 각 층마다 다른 분위기를 연출해요.",
      tip: "시그니처 음료와 경기전 뷰 음료 샷, 내부 인테리어 감성샷이 정석이에요.",
    },
    {
      category: "경기전 뷰 카페", title: "마시랑게",
      info: "10:30–21:00 · 연중무휴",
      move: "마시랑게 → 전주일몽, 도보 6분",
      desc: "경기전과 전동성당 두 뷰가 동시에 담기는 통창 카페예요. 2층 원형 포토존에서 경기전 전경이 파노라마로 펼쳐지고, 3층 바테이블은 더 높은 시야로 내려다볼 수 있어요.",
      tip: "2층 아치 창가 자리에서 음료와 경기전 정전을 함께 담으면 압도적인 뷰 샷이 나와요.",
    },
    {
      category: "체험", title: "전주일몽",
      info: "체험비: 28,000원 (예약 후 리뷰 작성 시 25,000원) · 평일 11:30–18:00 · 주말 11:30–19:30",
      move: "전주일몽 → 한벽굴, 도보 22분",
      desc: "막걸리에 대추·계피·생강 등 한약재를 넣고 끓이는 전통 모주를 직접 만드는 공방이에요. 끓이는 과정에서 알코올이 대부분 날아가 도수가 낮고, 완성된 모주는 유리병에 담아 포장해 가져갈 수 있어요.",
      tip: "취향에 따라 핑크 모주·달달한 모주·건강 모주 중 고를 수 있어요. 완성 후 시음까지 약 1시간 소요예요.",
      caution: "사전 예약 필수 (당일 가능) · 화·수 휴무",
    },
    {
      category: "뷰 포인트", title: "오목대",
      info: "무료 · 상시 개방 · 연중무휴",
      move: "오목대 → 자매갈비전골, 도보 9분",
      tip: "노을이 지기 시작하면 한옥 기와가 붉게 물들면서 뷰가 절정이에요. 18:00~18:30 사이가 골든타임 — 이 시간에 맞춰 올라오면 뷰포인트에서 바로 저녁 동선으로 이어져요. 오목대 옆 나무 데크 계단 아래로 내려오면 도보 9분 거리에 자매갈비전골이에요.",
    },
    {
      category: "기념품", title: "PNB 풍년제과 본점",
      info: "08:00–22:00 · 연중무휴",
      move: "PNB 본점 → 전주역, 버스 약 30분",
      desc: "1951년 창업한 전주 빵의 원조 풍년제과 본점. 전주 대표 선물인 초코파이가 주황 PNB 쇼핑백에 담겨 나와요. 전국 어디서도 못 사고, 공항 면세점에도 없는 전주 한정 기념품이에요.",
      tip: "주황 쇼핑백 들고 근처 골목에서 찍는 사진이 전주 여행 마지막 감성샷이에요.",
    },
  ],

  en: [
    {
      category: "Open Café", title: "cafe 1938",
      info: "09:00–23:00 · Open year-round",
      move: "cafe 1938 → Gyeonggijeon, 3-min walk",
      desc: "Jeonju's first apartment building from 1938, reborn as a café. The building served as the Jeollabuk-do office of the Han Independence Party after liberation — the original structure survives, giving each floor a distinct atmosphere.",
      tip: "The signature drink, Gyeonggijeon-view shot, and interior aesthetic shots are the go-to.",
    },
    {
      category: "Gyeonggijeon View Café", title: "Masirange",
      info: "10:30–21:00 · Open year-round",
      move: "Masirange → Jeonju Ilmong, 6-min walk",
      desc: "A panoramic café where both Gyeonggijeon and Jeondong Cathedral are visible through floor-to-ceiling windows. The 2F circular photo zone gives a sweeping view of Gyeonggijeon, while the 3F bar table offers an even higher vantage point.",
      tip: "Sit at the 2F arch window with your drink and Gyeonggijeon's main hall behind it for an overpowering view shot.",
    },
    {
      category: "Experience", title: "Jeonju Ilmong",
      info: "₩28,000 (₩25,000 with reservation + review) · Weekday 11:30–18:00 · Weekend 11:30–19:30",
      move: "Jeonju Ilmong → Hanbyeokgul, 22-min walk",
      desc: "A workshop where you brew makgeolli with traditional herbs — jujube, cinnamon, ginger — to make Jeonju's signature mooju. Alcohol largely evaporates during brewing, leaving a low-ABV drink you can bottle and take home.",
      tip: "Choose from pink mooju, sweet mooju, or healthy mooju. Allow about 1 hour including tasting.",
      caution: "Advance reservation required (same-day possible) · Closed Tue & Wed",
    },
    {
      category: "Viewpoint", title: "Omokdae",
      info: "Free · Open 24h · Year-round",
      move: "Omokdae → Jaemae Galbi Jeongol, 9-min walk",
      tip: "When sunset begins, the hanok roof tiles glow red and the view reaches its peak. 18:00–18:30 is golden hour — arriving then leads naturally into the dinner route. Take the wooden deck steps down from beside Omokdae and walk 9 min to Jaemae Galbi.",
    },
    {
      category: "Souvenir", title: "PNB Pungnyun Main Branch",
      info: "08:00–22:00 · Open year-round",
      move: "PNB → Jeonju Station, ~30-min bus",
      desc: "The original Jeonju bakery founded in 1951. Their choco-pie in the iconic orange PNB shopping bag is the city's signature souvenir — not sold anywhere else in Korea, and not at airport duty-free either.",
      tip: "The orange bag photo in a nearby alley is the perfect final shot of your Jeonju trip.",
    },
  ],

  ja: [
    {
      category: "オープンカフェ", title: "cafe 1938",
      info: "09:00–23:00・年中無休",
      move: "cafe 1938 → 全州慶基殿、徒歩3分",
      desc: "1938年に日本統治下で建てられた全州初のワンルーム式アパートをカフェとして再生した空間。解放後は韓国独立党全北道党の事務所としても使われ、当時の構造物をそのまま活かして各フロアが異なる雰囲気を演出しています。",
      tip: "シグニチャードリンクと慶基殿ビューショット、内装の感性ショットが定番です。",
    },
    {
      category: "慶基殿ビューカフェ", title: "マシランゲ",
      info: "10:30–21:00・年中無休",
      move: "マシランゲ → チョンジュイルモン、徒歩6分",
      desc: "慶基殿と殿洞聖堂の両方が大きな窓から同時に見えるカフェ。2階の円形フォトゾーンからは慶基殿の全景がパノラマで広がり、3階のバーテーブルはさらに高い視点から見下ろすことができます。",
      tip: "2階アーチ窓際の席でドリンクと慶基殿の正殿を一緒に収めると圧倒的なビューショットになります。",
    },
    {
      category: "体験", title: "チョンジュイルモン",
      info: "₩28,000（予約＋レビューで₩25,000）・平日11:30–18:00・週末11:30–19:30",
      move: "チョンジュイルモン → ハンビョクグル、徒歩22分",
      desc: "マッコリに棗・シナモン・生姜などの韓薬材を入れて煮込む全州伝統の모주（モジュ）を自分で作る工房。煮込む過程でアルコールがほぼ飛んでアルコール度数が低くなり、完成したモジュはガラス瓶に入れて持ち帰れます。",
      tip: "ピンクモジュ・甘いモジュ・健康モジュから好みで選べます。試飲まで約1時間かかります。",
      caution: "事前予約必須（当日可）・火・水曜休業",
    },
    {
      category: "ビューポイント", title: "オモクデ",
      info: "無料・常時開放・年中無休",
      move: "オモクデ → チャメカルビチョンゴル、徒歩9分",
      tip: "夕日が差し始めると韓屋の瓦が赤く染まりビューが絶頂。18:00〜18:30がゴールデンタイム — この時間に上がると夕食の動線にそのままつながります。オモクデ横の木製デッキ階段を下りると徒歩9分でチャメカルビチョンゴルです。",
    },
    {
      category: "お土産", title: "PNB プンニョンジェグァ 本店",
      info: "08:00–22:00・年中無休",
      move: "PNB 本店 → 全州駅、バス約30分",
      desc: "1951年創業、全州パンの元祖・プンニョンジェグァの本店。全州名物のチョコパイはオレンジ色のPNBショッピングバッグに入って登場。全国どこでも買えず、空港免税店にもない全州限定のお土産です。",
      tip: "オレンジのバッグを持って近くの路地で撮る写真が、全州旅行最後の感性ショットになります。",
    },
  ],

  zh: [
    {
      category: "开放式咖啡厅", title: "cafe 1938",
      info: "09:00–23:00·全年开放",
      move: "cafe 1938 → 全州庆基殿，步行3分钟",
      desc: "1938年日据时期建造的全州首栋单间公寓楼改建而成的咖啡厅。解放后曾作为韩国独立党全北道党部使用，保留了当时的建筑结构，每层都营造出不同的氛围。",
      tip: "招牌饮品、庆基殿景观饮品照以及内部装饰感性照是这里的打卡标配。",
    },
    {
      category: "庆基殿景观咖啡厅", title: "马思朗格",
      info: "10:30–21:00·全年开放",
      move: "马思朗格 → 全州一梦，步行6分钟",
      desc: "可通过落地大窗同时欣赏庆基殿和殿洞圣堂两处景观的咖啡厅。二楼圆形拍照区可全景俯瞰庆基殿，三楼吧台座位视野更高，俯瞰感更强。",
      tip: "坐在二楼拱形窗边将饮品与庆基殿正殿同框拍摄，可拍出极具震撼感的景观照。",
    },
    {
      category: "体验项目", title: "全州一梦",
      info: "₩28,000（预约后写评价₩25,000）·平日11:30–18:00·周末11:30–19:30",
      move: "全州一梦 → 寒碧窟，步行22分钟",
      desc: "在马格利中加入红枣、肉桂、生姜等韩药材煮制全州传统모주（母酒）的手工坊。煮制过程中酒精大量挥发，度数极低，完成的母酒可装入玻璃瓶带走。",
      tip: "可根据喜好选择粉色母酒、甜口母酒或健康母酒，含品尝约需1小时。",
      caution: "须提前预约（当天亦可）·周二、周三休息",
    },
    {
      category: "观景点", title: "梧木台",
      info: "免费·全天开放·全年开放",
      move: "梧木台 → 姐妹排骨火锅，步行9分钟",
      tip: "夕阳西下时韩屋瓦片染红，景色最为壮观。18:00–18:30是黄金时段——此时上山可直接衔接晚餐路线。从梧木台旁木质台阶步行下山，步行9分钟即到姐妹排骨火锅。",
    },
    {
      category: "纪念品", title: "PNB 丰年制菓 本店",
      info: "08:00–22:00·全年开放",
      move: "PNB 本店 → 全州站，乘巴士约30分钟",
      desc: "1951年创业，全州面包元祖丰年制菓本店。全州代表手信——巧克力派装入橙色PNB购物袋一同送出。全国其他地方买不到，机场免税店也没有，是真正的全州限定纪念品。",
      tip: "拿着橙色购物袋在附近巷子里拍照，是全州之旅的最后一张感性照片。",
    },
  ],

  vi: [
    {
      category: "Cà phê mở", title: "cafe 1938",
      info: "09:00–23:00 · Mở cửa quanh năm",
      move: "cafe 1938 → Gyeonggijeon, đi bộ 3 phút",
      desc: "Tòa chung cư kiểu phòng đơn đầu tiên của Jeonju xây dựng năm 1938 thời Nhật chiếm đóng, được cải tạo thành quán cà phê. Sau giải phóng, tòa nhà từng là văn phòng Đảng Độc lập Hàn Quốc tỉnh Jeollabuk, giữ nguyên cấu trúc gốc, mỗi tầng mang phong cách riêng.",
      tip: "Đồ uống đặc trưng, ảnh tầm nhìn Gyeonggijeon và ảnh nội thất là bộ ba không thể thiếu.",
    },
    {
      category: "Cà phê view Gyeonggijeon", title: "Masirange",
      info: "10:30–21:00 · Mở cửa quanh năm",
      move: "Masirange → Jeonju Ilmong, đi bộ 6 phút",
      desc: "Quán cà phê có cửa sổ kính lớn nhìn ra cả Gyeonggijeon và Nhà thờ Jeondong cùng một lúc. Khu chụp ảnh hình tròn ở tầng 2 mở ra toàn cảnh Gyeonggijeon, trong khi bàn bar tầng 3 có tầm nhìn cao hơn.",
      tip: "Ngồi ở chỗ ngồi cạnh cửa vòm tầng 2, chụp đồ uống cùng chính điện Gyeonggijeon phía sau để có bức ảnh tầm nhìn ấn tượng.",
    },
    {
      category: "Trải nghiệm", title: "Jeonju Ilmong",
      info: "₩28,000 (₩25,000 khi đặt trước + viết đánh giá) · Ngày thường 11:30–18:00 · Cuối tuần 11:30–19:30",
      move: "Jeonju Ilmong → Hanbyeokgul, đi bộ 22 phút",
      desc: "Xưởng tự tay nấu mooju — thức uống truyền thống Jeonju làm từ rượu makgeolli với các thảo dược như táo đỏ, quế, gừng. Cồn bay hơi gần hết trong quá trình đun, mooju thành phẩm được đóng chai thủy tinh mang về.",
      tip: "Có thể chọn mooju hồng, mooju ngọt hoặc mooju tốt cho sức khỏe. Cho khoảng 1 tiếng bao gồm thử nếm.",
      caution: "Cần đặt trước (có thể đặt trong ngày) · Nghỉ thứ Ba và thứ Tư",
    },
    {
      category: "Điểm ngắm cảnh", title: "Omokdae",
      info: "Miễn phí · Mở cửa 24/7 · Quanh năm",
      move: "Omokdae → Jaemae Galbi Jeongol, đi bộ 9 phút",
      tip: "Khi hoàng hôn buông xuống, ngói hanok nhuộm đỏ và tầm nhìn đẹp nhất. 18:00–18:30 là giờ vàng — lên đúng lúc này dẫn thẳng vào lộ trình bữa tối. Đi xuống theo bậc thang gỗ bên Omokdae, đi bộ 9 phút là đến Jaemae Galbi Jeongol.",
    },
    {
      category: "Quà lưu niệm", title: "PNB Pungnyun Chi nhánh chính",
      info: "08:00–22:00 · Mở cửa quanh năm",
      move: "PNB → Ga Jeonju, xe buýt khoảng 30 phút",
      desc: "Tiệm bánh nguyên bản của Jeonju thành lập năm 1951. Bánh choco-pie đặt trong túi mua sắm màu cam PNB biểu tượng là quà lưu niệm đặc trưng của thành phố — không bán ở nơi nào khác tại Hàn Quốc, kể cả cửa hàng miễn thuế sân bay.",
      tip: "Ảnh chụp với túi cam trong một con hẻm gần đó là cú shot cuối đúng chất Jeonju.",
    },
  ],
};

// ─────────────────────────────────────────────
// 맛집 2곳 — 인덱스 0=한국집(점심), 1=자매갈비전골(저녁)
// ─────────────────────────────────────────────
export const JEONJU_EAT_TEXT: Record<JeonjuLang, EatText[]> = {
  ko: [
    {
      category: "점심 · 전주비빔밥", title: "한국집 본점",
      desc: "1952년 개업, 대한민국 최초 전주비빔밥 전문점 · 현재 3대째 운영 중. 놋그릇 밑을 살짝 가열해 누룽지처럼 만든 밥, 직접 담근 장만 사용하는 방식이 70년째 그대로예요.",
      menu: "전주비빔밥(놋그릇) · 육회비빔밥",
      tip: "LO 20:15. 점심 피크 대기 있지만 짧아요. 놋그릇 선택 시 밥이 살짝 눌어 붙어있으니 처음부터 바닥까지 섞어야 해요.",
      view: "전동성당에서 도보 6분 — 성당 관람 후 걸어오면 바로 점심이에요.",
    },
    {
      category: "저녁 · 물갈비", title: "자매갈비전골",
      desc: "30년 넘게 전주 현지인에게 사랑받아온 물갈비 원조 맛집이에요. 전북 고창산 태양초 고춧가루에 전주 콩나물을 넣고 끓인 달큰하고 깊은 국물이 특징이며, 모든 재료 손질을 지금도 손으로 직접 해요.",
      menu: "물갈비전골 + 마무리 볶음밥",
      tip: "LO 20:00. 평일 브레이크타임 15:30–16:30 있어요. 화요일 휴무예요.",
      view: "오목대에서 도보 9분 — 노을 보고 내려오면 자연스럽게 연결돼요.",
    },
  ],

  en: [
    {
      category: "Lunch · Jeonju Bibimbap", title: "Hangukjip Main Branch",
      desc: "Founded in 1952, Korea's first Jeonju bibimbap specialist — now in its 3rd generation. The brass bowl is gently heated to create a nutty crust, and only house-made sauces are used — a 70-year-unchanged method.",
      menu: "Jeonju Bibimbap (brass bowl) · Yukhoe Bibimbap",
      tip: "LO 20:15. Short queue at lunch peak. With the brass bowl, mix all the way to the bottom from the start — the rice sticks a bit.",
      view: "6-min walk from Jeondong Cathedral — walk over after the cathedral for lunch.",
    },
    {
      category: "Dinner · Mulgalbi Hot Pot", title: "Jaemae Galbi Jeongol",
      desc: "A beloved mulgalbi hot pot restaurant among Jeonju locals for over 30 years. The broth uses Gochang sun-dried chilli and Jeonju bean sprouts — sweet and deep — and all ingredients are still prepped by hand.",
      menu: "Mulgalbi Jeongol + Fried Rice finish",
      tip: "LO 20:00. Break 15:30–16:30 on weekdays. Closed Tuesdays.",
      view: "9-min walk from Omokdae — come down after sunset and it flows naturally.",
    },
  ],

  ja: [
    {
      category: "昼食・チョンジュビビンバ", title: "ハングクジブ 本店",
      desc: "1952年創業、大韓民国初の全州ビビンバ専門店・現在3代目。真鍮の器の底をわずかに加熱しておこげ状にする方法と、自家製の醤のみを使う方式が70年間そのままです。",
      menu: "全州ビビンバ（真鍮の器）・ユッケビビンバ",
      tip: "LO 20:15。ランチピーク時は少し並びます。真鍮の器は底まで最初からしっかり混ぜてください。",
      view: "殿洞聖堂から徒歩6分 — 聖堂を見学したらそのまま歩いてランチへ。",
    },
    {
      category: "夕食・ムルカルビ", title: "チャメカルビチョンゴル",
      desc: "30年以上、全州の地元の人に愛されてきたムルカルビの元祖。高敞産の太陽唐辛子粉と全州のコンナムルを入れて煮込む甘く深いスープが特徴で、今でもすべての食材の下処理を手作業でしています。",
      menu: "ムルカルビチョンゴル ＋ 締めのポックンバプ",
      tip: "LO 20:00。平日ブレイクタイム15:30–16:30あり。火曜休業。",
      view: "オモクデから徒歩9分 — 夕日を見てから下りるとそのままつながります。",
    },
  ],

  zh: [
    {
      category: "午餐·全州拌饭", title: "韩国家 本店",
      desc: "1952年创业，韩国首家全州拌饭专门店，目前由第三代经营。轻微加热铜碗底部制造锅巴效果，以及只使用自制酱料的方式70年来从未改变。",
      menu: "全州拌饭（铜碗）·生牛肉拌饭",
      tip: "停止接单20:15。午餐高峰期有排队但不长。使用铜碗时饭粒略微粘底，请从一开始就彻底拌匀至碗底。",
      view: "从殿洞圣堂步行6分钟——参观完圣堂步行过来正好吃午餐。",
    },
    {
      category: "晚餐·水牛肋骨", title: "姐妹排骨火锅",
      desc: "30多年来深受全州本地人喜爱的水牛肋骨元祖店。以全北高敞产太阳椒粉和全州豆芽熬制而成的甜润浓郁汤底为特色，所有食材至今仍坚持手工处理。",
      menu: "姐妹排骨火锅 ＋ 收尾炒饭",
      tip: "停止接单20:00。平日休息时间15:30–16:30。周二休息。",
      view: "从梧木台步行9分钟——看完夕阳下山，自然衔接晚餐路线。",
    },
  ],

  vi: [
    {
      category: "Bữa trưa · Cơm trộn Jeonju", title: "Hangukjip Chi nhánh chính",
      desc: "Thành lập năm 1952, nhà hàng cơm trộn Jeonju chuyên biệt đầu tiên của Hàn Quốc — hiện đang vận hành đời thứ 3. Cách hâm nhẹ đáy bát đồng để tạo lớp cơm cháy và chỉ dùng tương tự làm tại nhà vẫn được giữ nguyên suốt 70 năm.",
      menu: "Cơm trộn Jeonju (bát đồng) · Cơm trộn thịt bò sống",
      tip: "LO 20:15. Giờ cao điểm trưa có xếp hàng nhưng không lâu. Khi dùng bát đồng, cơm hơi dính đáy — hãy trộn đều từ đầu xuống đáy.",
      view: "Đi bộ 6 phút từ Nhà thờ Jeondong — rời nhà thờ là vừa giờ ăn trưa.",
    },
    {
      category: "Bữa tối · Sườn nước", title: "Jaemae Galbi Jeongol",
      desc: "Nhà hàng sườn nước nguyên bản được người dân địa phương Jeonju yêu thích hơn 30 năm. Nước dùng nấu từ ớt bột phơi nắng Gochang và giá đỗ Jeonju — ngọt và đậm đà — tất cả nguyên liệu vẫn được sơ chế thủ công.",
      menu: "Mulgalbi Jeongol + Cơm rang kết thúc bữa",
      tip: "LO 20:00. Nghỉ giữa ngày 15:30–16:30 vào ngày thường. Nghỉ thứ Ba.",
      view: "Đi bộ 9 phút từ Omokdae — xuống núi sau khi ngắm hoàng hôn là nối thẳng vào bữa tối.",
    },
  ],
};

// ─────────────────────────────────────────────
// 타임테이블 14항목 — 인덱스 순서 고정
// ─────────────────────────────────────────────
export const JEONJU_TT_TEXT: Record<JeonjuLang, TimetableText[]> = {
  ko: [
    { label: "용산역 출발", desc: "KTX 탑승 — 전주역까지 약 1시간 51분" },
    { label: "전주역 도착", desc: "전주역 하차 후 cafe 1938으로 이동 (약 30분)" },
    { label: "cafe 1938", desc: "경기전 뷰 브런치 카페로 하루 시작" },
    { label: "전주경기전", desc: "구르미 달빛 홍살문·대나무숲·돌담길 성지" },
    { label: "전동성당", desc: "전우치 성당 앞 촬영지" },
    { label: "한국집 본점", desc: "원조 전주비빔밥 점심" },
    { label: "마시랑게", desc: "경기전 정전 뷰 카페" },
    { label: "전주일몽", desc: "모주 만들기 체험 — 사전 예약 권장 (16:30 타임)" },
    { label: "한벽굴 (한벽터널)", desc: "스물다섯 스물하나 달리기 씬 — 야간 조명 시작" },
    { label: "오목대", desc: "한옥마을 파노라마 뷰 · 노을빛 골든타임" },
    { label: "자매갈비전골", desc: "전주 명물 물갈비 저녁" },
    { label: "PNB 풍년제과 본점", desc: "전주 한정 기념품 · 주황 쇼핑백 마무리 샷" },
    { label: "전주역 도착", desc: "PNB에서 버스 약 30분 — 전주역 → 용산역 귀환 (KTX 21:43)" },
    { label: "용산역 도착 (귀환 완료)", desc: "" },
  ],

  en: [
    { label: "Yongsan Station Depart", desc: "Board KTX — approx. 1h 51min to Jeonju Station" },
    { label: "Jeonju Station Arrive", desc: "Alight at Jeonju and head to cafe 1938 (approx. 30 min)" },
    { label: "cafe 1938", desc: "Start the day at this Gyeonggijeon-view brunch café" },
    { label: "Gyeonggijeon", desc: "Love in the Moonlight gate · bamboo path · stone wall pilgrimage" },
    { label: "Jeondong Cathedral", desc: "Jeon Woo Chi filming location — cathedral forecourt" },
    { label: "Hangukjip Main Branch", desc: "Original Jeonju bibimbap lunch" },
    { label: "Masirange", desc: "Panoramic café overlooking Gyeonggijeon's main hall" },
    { label: "Jeonju Ilmong", desc: "Mooju brewing experience — advance reservation recommended (16:30 slot)" },
    { label: "Hanbyeokgul (Hanbyeok Tunnel)", desc: "Twenty-Five Twenty-One running scene — lighting starts" },
    { label: "Omokdae", desc: "Hanok village panorama · golden-hour sunset" },
    { label: "Jaemae Galbi Jeongol", desc: "Jeonju's signature mulgalbi dinner" },
    { label: "PNB Pungnyun Main Branch", desc: "Jeonju-exclusive souvenir · orange bag finale shot" },
    { label: "Jeonju Station Arrive", desc: "~30-min bus from PNB — Jeonju → Yongsan return (KTX 21:43)" },
    { label: "Yongsan Station Arrive (back home)", desc: "" },
  ],

  ja: [
    { label: "龍山駅 出発", desc: "KTX乗車 — 全州駅まで約1時間51分" },
    { label: "全州駅 到着", desc: "全州駅で下車しcafe 1938へ移動（約30分）" },
    { label: "cafe 1938", desc: "慶基殿ビューのブランチカフェで一日スタート" },
    { label: "全州慶基殿", desc: "雲が描いた月明かり 紅箭門・竹林・石塀の小道 聖地" },
    { label: "殿洞聖堂", desc: "チョン・ウチ 聖堂前撮影地" },
    { label: "ハングクジブ 本店", desc: "元祖全州ビビンバ 昼食" },
    { label: "マシランゲ", desc: "慶基殿正殿ビューカフェ" },
    { label: "チョンジュイルモン", desc: "モジュ作り体験 — 事前予約推奨（16:30の回）" },
    { label: "ハンビョクグル（ハンビョクトンネル）", desc: "二十五、二十一 ランニングシーン — 夜間照明スタート" },
    { label: "オモクデ", desc: "韓屋村パノラマビュー・黄金の夕暮れタイム" },
    { label: "チャメカルビチョンゴル", desc: "全州名物 ムルカルビ 夕食" },
    { label: "PNB プンニョンジェグァ 本店", desc: "全州限定お土産 · オレンジバッグ 締め感性ショット" },
    { label: "全州駅 到着", desc: "PNBからバス約30分 — 全州駅 → 龍山駅 帰還（KTX 21:43）" },
    { label: "龍山駅 到着（帰還完了）", desc: "" },
  ],

  zh: [
    { label: "龙山站 出发", desc: "乘坐KTX — 至全州站约1小时51分钟" },
    { label: "全州站 到达", desc: "在全州站下车后前往cafe 1938（约30分钟）" },
    { label: "cafe 1938", desc: "在庆基殿景观早午餐咖啡厅开启一天" },
    { label: "全州庆基殿", desc: "云画的月光 红箭门·竹林·石墙小道 圣地" },
    { label: "殿洞圣堂", desc: "全宇治 圣堂前拍摄地" },
    { label: "韩国家 本店", desc: "元祖全州拌饭 午餐" },
    { label: "马思朗格", desc: "庆基殿正殿景观咖啡厅" },
    { label: "全州一梦", desc: "母酒制作体验 — 建议提前预约（16:30场次）" },
    { label: "寒碧窟（寒碧隧道）", desc: "二十五，二十一 奔跑场景 — 夜间照明启动" },
    { label: "梧木台", desc: "韩屋村全景·黄金夕阳时段" },
    { label: "姐妹排骨火锅", desc: "全州名物 水牛肋骨 晚餐" },
    { label: "PNB 丰年制菓 本店", desc: "全州限定纪念品 · 橙色购物袋收尾感性照" },
    { label: "全州站 到达", desc: "从PNB乘巴士约30分钟 — 全州站 → 龙山站 返回（KTX 21:43）" },
    { label: "龙山站 到达（返回完成）", desc: "" },
  ],

  vi: [
    { label: "Ga Yongsan Khởi hành", desc: "Lên KTX — khoảng 1 tiếng 51 phút đến Ga Jeonju" },
    { label: "Ga Jeonju Đến nơi", desc: "Xuống tàu tại Jeonju và đi đến cafe 1938 (khoảng 30 phút)" },
    { label: "cafe 1938", desc: "Bắt đầu ngày mới tại quán cà phê brunch view Gyeonggijeon" },
    { label: "Gyeonggijeon", desc: "Ánh Trăng Vẽ Đường Mây — cổng Hongsalmun, rừng tre, tường đá thánh địa" },
    { label: "Nhà thờ Jeondong", desc: "Địa điểm quay phim Jeon Woo Chi — trước cổng nhà thờ" },
    { label: "Hangukjip Chi nhánh chính", desc: "Cơm trộn Jeonju nguyên bản bữa trưa" },
    { label: "Masirange", desc: "Cà phê tầm nhìn chính điện Gyeonggijeon" },
    { label: "Jeonju Ilmong", desc: "Trải nghiệm nấu mooju — khuyến nghị đặt trước (khung 16:30)" },
    { label: "Hanbyeokgul (Đường hầm Hanbyeok)", desc: "Cảnh chạy trong Hai Mươi Lăm, Hai Mươi Mốt — đèn đêm bật" },
    { label: "Omokdae", desc: "Toàn cảnh làng Hanok · Giờ vàng hoàng hôn" },
    { label: "Jaemae Galbi Jeongol", desc: "Bữa tối sườn nước đặc sản Jeonju" },
    { label: "PNB Pungnyun Chi nhánh chính", desc: "Quà lưu niệm đặc sản Jeonju · ảnh kết thúc với túi cam" },
    { label: "Ga Jeonju Đến nơi", desc: "Xe buýt khoảng 30 phút từ PNB — Jeonju → Yongsan về nhà (KTX 21:43)" },
    { label: "Ga Yongsan Đến nơi (Về đến nhà)", desc: "" },
  ],
};
