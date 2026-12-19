/*
 * 나들이 행사 데이터 (매주 일요일 자동 업데이트 루틴이 이 파일을 갱신합니다)
 *
 * 필드:
 *   id          고유 ID. 형식: "YYYYMMDD-짧은영문슬러그" (행사 시작일 기준, 예: "20261114-songpa-puppet")
 *   title       행사명 (공식 명칭)
 *   category    분류 키: show | exhibit | festival | experience | family | local | science
 *   sido        "서울" | "경기" | "인천"
 *   city        시·구 (예: "성남시 분당구", "송파구", "수원시")
 *   near        성남·분당 인근(성남, 용인, 수원, 과천, 서울 강남·송파·서초 등)이면 true
 *   place       장소
 *   start, end  행사 기간 (YYYY-MM-DD, 하루 행사면 end 생략)
 *   time        운영 시간 (선택)
 *   age         대상 연령 (선택)
 *   price       비용 (선택)
 *   applyStart  예약·신청 시작 (선택, YYYY-MM-DD 또는 YYYY-MM-DDTHH:mm)
 *   applyEnd    예약·신청 마감 (선택, 있으면 오른쪽 달력에 표시)
 *   applyHow    신청 방법 (선택)
 *   summary     무슨 행사인지, 아이와 가족이 실제로 무엇을 하는지 1~2문장
 *   pick        그 주말 가장 추천하는 행사면 true (선택)
 *   url         공식 안내 링크 (확인된 개별 링크)
 *   checkedAt   정보를 확인한 날짜 (YYYY-MM-DD)
 *   links       관련 글 최대 3개 (선택). 각 항목: { title, url, source, kind, date }
 *                 title  글 제목 그대로 / url  글 주소(https) / source  "네이버 블로그", "네이버 카페", "뉴스" 등
 *                 kind   review(후기) | notice(공지) | news(기사) | info(소개) / date  글 작성일 YYYY-MM-DD (선택)
 */
window.NADRI_EVENTS = {
  updatedAt: "2026-12-20",
  events: [
    {
      id: "20260524-gcm-pizza",
      title: "경기도어린이박물관 상설 프로그램 <조각-조각 함께요! 피자요!>",
      category: "experience",
      sido: "경기", city: "용인시 기흥구", near: true,
      place: "경기도어린이박물관 3층 <모두의 식탁>",
      start: "2026-05-24", end: "2026-12-31",
      time: "주말·공휴일 11:00, 15:00 (회차당 30분)",
      age: "5세 이상 어린이(회차별 12명), 보호자 1인 동반 가능",
      price: "무료 (박물관 입장 예약 필요)",
      applyHow: "지지씨 멤버스 사전 예약. 같은 날짜·회차 박물관 입장권을 먼저 예매해야 함",
      summary: "미래의 피자 재료를 상상해 자투리 천·종이·스티커로 피자 조각 상자를 꾸미고, 친구들 조각과 이어 '피자 생태계'를 만들며 자원 순환을 배운다.",
      url: "https://gcm.ggcf.kr/edus/785",
      links: [
        {"title": "[백남준아트센터] 색동: 우주오페라 / [경기도어린이박물관] 모두의식탁 프로그램참여 (2026.06.06 토)", "url": "https://blog.naver.com/allaboutmyday/224309655845", "source": "네이버 블로그", "kind": "review", "date": "2026-06-08"},
        {"title": "경기도어린이박물관 아이와 나들이｜모두의 식탁 피자 만들기부터 자석블록 놀이까지", "url": "https://blog.naver.com/4everluvyou/224449031367", "source": "네이버 블로그", "kind": "review", "date": "2026-10-21"},
        {"title": "용인 아이랑 갈 만한 곳｜경기도어린이박물관 체험 3가지, 예약부터 주차까지", "url": "https://blog.naver.com/playwithkids_kr/224454685665", "source": "네이버 블로그", "kind": "info", "date": "2026-10-26"}
      ],
      checkedAt: "2026-11-10"
    },
    {
      id: "20260801-jeongjo-k-stage",
      title: "2026 정조테마공연장 주말 프로그램 <정조 K 스테이지>",
      category: "local",
      sido: "경기", city: "수원시 팔달구", near: true,
      place: "정조테마공연장 어울마당·어울무대",
      start: "2026-08-01", end: "2026-12-19",
      time: "매주 금·토·일 (프로그램별 시간 다름)",
      age: "전 연령",
      price: "무료 (자유 관람)",
      summary: "화성행궁 옆 정조테마공연장 마당에서 열리는 주말 버스킹 공연과 가족 전통놀이 마당. 토요일에는 재현배우와 함께하는 특별 전통놀이 체험도 있다.",
      url: "https://www.swcf.or.kr/?p=29_view&idx=3031",
      note: "날씨에 따라 일정 변경, 전용 주차장 없음",
      checkedAt: "2026-11-15"
    },
    {
      id: "20260801-nfm-find-folk",
      title: "[2026년 하반기 주말 교육] 찾아라! 민속",
      category: "family",
      sido: "서울", city: "종로구", near: false,
      place: "국립민속박물관 상설전시관·야외전시장 (활동지 배부: 상설전시관 2·3관 사이)",
      start: "2026-08-01", end: "2026-11-29",
      time: "매주 토·일 14:30~16:30 (활동지는 16:10까지 배부)",
      age: "어린이 동반 가족",
      price: "무료",
      applyHow: "사전 신청 없이 현장 접수",
      summary: "가족이 전시실과 야외전시장을 돌며 주제별 활동지(1장 약 30분)를 푸는 자율 탐방 프로그램. 하루 2장까지 받을 수 있고, 2장을 완성하면 기념품을 준다. 11월 남은 날짜는 14·15·21·22·28·29일.",
      url: "https://www.nfm.go.kr/kids/nfmkid/education/selectEducation.do?e_seq=13918&pageIndex=1&subType=I",
      links: [
        {"title": "국립민속박물관 아이랑 갔다가 무료 체험 발견, 찾아라 민속! 활동지 풀면 선물 받아요", "url": "https://blog.naver.com/san-bom/224286476206", "source": "네이버 블로그", "kind": "review", "date": "2026-05-15"}
      ],
      checkedAt: "2026-11-12"
    },
    {
      id: "20260927-gcm-family-voice",
      title: "[주말가족] 너의 목소리가 들려",
      category: "family",
      sido: "경기", city: "용인시 기흥구", near: true,
      place: "경기도어린이박물관 2층 교육실 1",
      start: "2026-09-27", end: "2026-12-13",
      time: "매주 일요일 1회차 11:00(만 4~6세), 2회차 15:00(만 7~9세), 50분",
      age: "어린이 동반 가족, 2회차 만 7~9세 권장 (보호자 1+어린이 1이 한 팀, 회차당 6팀)",
      price: "팀당 2,000원 (입장권 별도)",
      applyEnd: "2026-12-12",
      applyHow: "지지씨 멤버스 사전 예약. 각 회차 30일 전부터 1일 전까지 신청(마지막 12/13 회차는 12/12까지). 입장권 먼저 예약",
      summary: "가족이 대화하며 '귀 기울여 듣기'를 몸으로 체험하고 함께 가족 카드를 만드는 전시 연계 교육. 남은 회차는 11/15, 11/22, 11/29, 12/6, 12/13.",
      url: "https://gcm.ggcf.kr/edus/800",
      links: [
        {"title": "용인 경기도어린이박물관｜ 아기랑 실내 가볼 만한 곳 ·주차정보·11월 무료 운영일·체험 프로그램 예약 안내", "url": "https://blog.naver.com/nae-ongi/224432746679", "source": "네이버 블로그", "kind": "info", "date": "2026-10-06"},
        {"title": "아이 체험하는곳 서울 경기 6곳 (예약 꿀팁 총정리)", "url": "https://blog.naver.com/beallthere__/224466592576", "source": "네이버 블로그", "kind": "info", "date": "2026-11-06"},
        {"title": "아이와 경기도어린이박물관 11월 나들이, 무료운영일 7 · 8 · 21 · 22일 · 3층 공사 · 회차 예매 · 주차비", "url": "https://blog.naver.com/sopoong-kids/224466016575", "source": "네이버 블로그", "kind": "info", "date": "2026-11-06"}
      ],
      checkedAt: "2026-11-10"
    },
    {
      id: "20261020-namm-chantak",
      title: "2026 국립농업박물관 테마전 <따스하게 달그락>",
      category: "exhibit",
      sido: "경기", city: "수원시 권선구", near: true,
      place: "국립농업박물관 전시동 중앙홀",
      start: "2026-10-20", end: "2026-12-13",
      time: "화~일 10:00~18:00 (17:00 입장 마감)",
      price: "무료",
      summary: "옛 부엌에서 음식과 그릇을 보관하던 가구 '찬탁'의 쓰임과 역사를 보여 주고, 작가가 이를 새롭게 해석한 가구 작품도 함께 전시한다. 아이 전용 체험은 안내되어 있지 않다.",
      url: "https://www.swcf.or.kr/?p=29_view&idx=3075",
      links: [
        {"title": "국립농업박물관 전시｜부엌의 일상을 새롭게 바라보다, 《따스하게 달그락》", "url": "https://blog.naver.com/agriculturalmuseum/224472598240", "source": "네이버 블로그", "kind": "notice", "date": "2026-11-11"},
        {"title": "따스하게 달그락, 수원 국립농업박물관", "url": "https://blog.naver.com/ubouno/224471209458", "source": "네이버 블로그", "kind": "review", "date": "2026-11-10"},
        {"title": "수원 아이와 가볼만한곳 국립농업박물관 주말 나들이! 곤충관·식물원부터 11월 기획전시까지 (어린이박물관 휴관 정보)", "url": "https://blog.naver.com/blanc-mj/224470266060", "source": "네이버 블로그", "kind": "review", "date": "2026-11-09"}
      ],
      checkedAt: "2026-11-10"
    },
    {
      id: "20261104-cinderella-suwon",
      title: "어린이라이브뮤지컬 신데렐라 - 수원",
      category: "show",
      sido: "경기", city: "수원시 팔달구", near: true,
      place: "KBS수원아트홀",
      start: "2026-11-04", end: "2026-11-29",
      time: "주말·공휴일 11:00, 13:00 (50분)",
      age: "24개월 이상",
      price: "전석 35,000원 (기본할인 20,000원)",
      applyHow: "NOL티켓 예매, 관람 전날 17시까지",
      summary: "동화 『신데렐라』를 배우들이 노래와 함께 들려주는 50분짜리 어린이 라이브 뮤지컬. 11/29(일)이 마지막 공연이다.",
      url: "https://nol.yanolja.com/ticket/products/26012894",
      checkedAt: "2026-11-22"
    },
    {
      id: "20261113-botanic-winter-exhibit",
      title: "서울식물원 겨울전시 '겨울과 식물사이'",
      category: "exhibit",
      sido: "서울", city: "강서구", near: false,
      place: "서울식물원 전시온실 (열대관 '오늘, 난', 지중해관 '겨울의 축복')",
      start: "2026-11-13", end: "2027-01-31",
      price: "전시온실 입장권 성인 5,000원 (씨앗도서관 겨울전시 12/1~2/28는 무료)",
      summary: "온실 안을 국산 포인세티아 300여 그루로 꾸민 크리스마스 정원과 열대 난초 포토존을 둘러보는 겨울 전시. 식물문화센터 씨앗도서관에서는 씨앗·열매로 만든 크리스마스 장식을 보고 QR 영상으로 소품 만들기를 따라 해 볼 수 있다.",
      url: "https://mediahub.seoul.go.kr/archives/2020083",
      note: "서울시 미디어허브 안내 기사 링크. 운영시간·휴관일은 서울식물원 누리집 확인",
      checkedAt: "2026-11-29"
    },
    {
      id: "20261113-toy-music-festival",
      title: "제7회 장난감 음악제",
      category: "festival",
      sido: "서울", city: "서초구", near: true,
      place: "샤론아트홀(13일), 더샵갤러리(14~15일)",
      start: "2026-11-13", end: "2026-11-15",
      time: "13일 19:30 / 14·15일 로비 음악회 15:00, 본공연 16:30",
      age: "누구나 (15일 16:30은 어린이·가족 대상)",
      price: "13일 2만 원, 14일 3만 원, 15일 2만 원",
      summary: "장난감 악기와 토이피아노로 꾸미는 음악 축제. 15일(일)에는 어린이·가족 대상 키즈컬 「플라스틱 나라」와 워크숍이 열린다.",
      url: "https://sites.google.com/view/toymusicfestival/2026-festival",
      links: [
        {"title": "장난감 악기의 경계를 넘어 현대음악의 새로운 음향을 탐색하다", "url": "https://blog.naver.com/klingsol/224476669894", "source": "네이버 블로그", "kind": "review", "date": "2026-11-14"},
        {"title": "2026 제7회 장난감 음악제, 아이와 볼까? 공연 일정·티켓 가격 정리", "url": "https://blog.naver.com/narcissus0103/224469647012", "source": "네이버 블로그", "kind": "info", "date": "2026-11-09"},
        {"title": "장난감음악제 2026, 작은 피아노 앞에 어른 연주자들이 모였습니다", "url": "https://blog.naver.com/sell_memories/224462239450", "source": "네이버 블로그", "kind": "info", "date": "2026-11-02"}
      ],
      checkedAt: "2026-11-10"
    },
    {
      id: "20261114-tightrope-child",
      title: "창작연희극 <줄 타는 아이와 아프리카도마뱀>",
      category: "show",
      sido: "경기", city: "수원시 권선구", near: true,
      place: "수원문화원 빛누리아트홀",
      start: "2026-11-14",
      time: "14:00~15:00",
      age: "초등학생 이상",
      price: "전석 10,000원",
      applyHow: "NOL티켓(인터파크) 예매",
      summary: "부모를 찾아 아프리카도마뱀과 환상 여행을 떠나는 아이 이야기를 전통 줄타기, 음악, 춤, 재담으로 풀어낸 가족 공연. 눈앞에서 줄타기 묘기를 볼 수 있다.",
      url: "https://www.swcf.or.kr/?p=29_view&idx=3072",
      links: [
        {"title": "[광대생각] 예술경영지원센터 2025 공연예술 지역 유통지원사업 <줄 타는 아이와 아프리카도마뱀> 공연 후기 in 군산예술의전당", "url": "https://blog.naver.com/2013playedu/224110488543", "source": "네이버 블로그", "kind": "review", "date": "2025-12-15"},
        {"title": "이번 주 수원 행사 4선 | 2026년 11월 13~15일 주말 가볼 만한 곳", "url": "https://blog.naver.com/shin_jm_/224472979858", "source": "네이버 블로그", "kind": "info", "date": "2026-11-11"},
        {"title": "\"딱 하루만 열린다고?\" 이번 주말 수원에서 아이와 꼭 봐야 할 이색 공연!", "url": "https://blog.naver.com/harusuzip-/224476382800", "source": "네이버 블로그", "kind": "info", "date": "2026-11-14"}
      ],
      checkedAt: "2026-11-10"
    },
    {
      id: "20261114-dorimcheon-eco-festa",
      title: "제2회 별빛내린 도림천 생태공예문화 페스타",
      category: "festival",
      sido: "서울", city: "구로구", near: false,
      place: "안양천 생태초화원 잔디광장 일대 (도림천역·신도림역)",
      start: "2026-11-14", end: "2026-11-15",
      time: "11:00~19:00",
      age: "누구나, 가족 단위 환영",
      price: "무료 (체험 키트는 오전 선착순 하루 250명)",
      summary: "하천 생태를 주제로 한 야외 축제. 아이들은 한지 생태지도 만들기, 수질 측정, 생태해설 투어, 공예 부스를 체험하고, 15일에는 가족 생태음악극 《물의 기억》을 본다.",
      url: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=977",
      note: "전용 주차장 없음, 대중교통 권장",
      links: [
        {"title": "🌿 2026 제2회 별빛내린 도림천 생태공예문화 페스타 총정리! 일정·체험·공연 시간표·주차 안내", "url": "https://blog.naver.com/ssanggaya/224472880784", "source": "네이버 블로그", "kind": "info", "date": "2026-11-12"},
        {"title": "2026 별빛내린 도림천 페스타 무료 체험키트 선착순 250명, 몇 시에 가야 할까?", "url": "https://blog.naver.com/darimpick/224473594332", "source": "네이버 블로그", "kind": "info", "date": "2026-11-12"},
        {"title": "2026 별빛내린 도림천 페스타｜서울 아이와 무료 체험·공연, 예약과 주차", "url": "https://blog.naver.com/3chaediary/224472748628", "source": "네이버 블로그", "kind": "info", "date": "2026-11-11"}
      ],
      checkedAt: "2026-11-10"
    },
    {
      id: "20261114-gcart-photo-reporter",
      title: "과천문화재단 문화예술 아카데미 <찰칵찰칵! 사진기자단>",
      category: "experience",
      sido: "경기", city: "과천시", near: true,
      place: "과천시민회관 예술강좌실3",
      start: "2026-11-14", end: "2026-12-12",
      time: "매주 토 10:00~11:00 (총 5회)",
      age: "초1~4 (비고란에는 초3~4로 표기, 신청 전 확인 필요)",
      price: "100,000원 (재료비 포함)",
      applyStart: "2026-11-05T16:00",
      applyEnd: "2026-11-13T17:00",
      applyHow: "과천문화재단 홈페이지 수강신청, 선착순 10명 (마감 후 대기는 02-2009-9700)",
      summary: "어린이가 스마트폰을 들고 사진기자처럼 취재·촬영해 보는 5주 단기 강좌. 촬영용 스마트폰(공기계 가능)이 필요하다.",
      url: "https://www.gcart.or.kr/kr/academy/familyAcaView.do?acaIdx=384",
      checkedAt: "2026-11-10"
    },
    {
      id: "20261114-takipoo-incheon",
      title: "뮤지컬 타키포오 [몬스터 전쟁의 서막 ; 더 좀비]",
      category: "show",
      sido: "인천", city: "남동구", near: false,
      place: "남동소래아트홀 대공연장",
      start: "2026-11-14", end: "2026-11-15",
      time: "14일 11:00·14:00·16:00 / 15일 11:00·14:00 (70분)",
      age: "24개월 이상",
      price: "R석 70,000원, S석 60,000원 (할인가 별도)",
      applyHow: "NOL티켓 등 예매처 사전 예매. 당일 예매분은 취소·환불 불가",
      summary: "유튜브 캐릭온TV 캐릭터들이 나오는 몬스터 세계 전쟁 이야기의 캐릭터 뮤지컬. 아이가 좋아하는 캐릭터를 무대에서 직접 본다.",
      url: "https://nol.yanolja.com/ticket/products/26011601",
      links: [
        {"title": "인천 남동소래아트홀 어린이 뮤지컬 할인, 11월 타키포오·12월 루돌프 공연정보", "url": "https://blog.naver.com/yull_velymom/224471686726", "source": "네이버 블로그", "kind": "info", "date": "2026-11-10"},
        {"title": "대구 어린이 세상 타키포오 뮤지컬 후기｜8살 아이와 뮤지컬, 주차 팁까지", "url": "https://blog.naver.com/dalbodreday/224410002053", "source": "네이버 블로그", "kind": "review", "date": "2026-09-13"},
        {"title": "뮤지컬 타키포오 「몬스터 전쟁의 서막 ; 더 좀비」 관람 후기", "url": "https://blog.naver.com/farrr/224406112814", "source": "네이버 블로그", "kind": "review", "date": "2026-09-09"}
      ],
      checkedAt: "2026-11-10"
    },
    {
      id: "20261114-under-the-sea-suwon",
      title: "송승환의 가족뮤지컬 〈더 스토리 오브 언더더씨〉 - 수원",
      category: "show",
      sido: "경기", city: "수원시 팔달구", near: true,
      place: "경기아트센터 대극장",
      start: "2026-11-14", end: "2026-11-15",
      time: "14일 11:00·14:00·16:30 / 15일 11:00·14:00 (80분)",
      age: "24개월 이상",
      price: "R석 77,000원, S석 55,000원",
      applyHow: "NOL티켓 예매",
      summary: "바닷속 세계를 배경으로 한 대극장 가족 뮤지컬. 큰 무대에서 노래와 춤이 어우러진 공연을 온 가족이 함께 본다.",
      url: "https://nol.yanolja.com/ticket/products/26007683",
      links: [
        {"title": "[인터파크티켓] 송승환의 가족뮤지컬〈더 스토리 오브 언더더씨〉- 수원 티켓오픈 안내", "url": "https://blog.naver.com/hohomom0225/224295694685", "source": "네이버 블로그", "kind": "notice", "date": "2026-05-25"},
        {"title": "어린이뮤지컬 추천｜송승환의 더 스토리 오브 언더더씨 관람 후기", "url": "https://blog.naver.com/wooju--/224470219469", "source": "네이버 블로그", "kind": "review", "date": "2026-11-10"},
        {"title": "올림픽공원 어린이 뮤지컬 추천, 6살 아이와 본 더 스토리 오브 언더더씨 관람 후기", "url": "https://blog.naver.com/rhoseunga/224409933533", "source": "네이버 블로그", "kind": "review", "date": "2026-09-13"}
      ],
      checkedAt: "2026-11-10"
    },
    {
      id: "20261115-childrenpark-taekwondo",
      title: "서울어린이대공원 명성태권도 시범단 공연",
      category: "local",
      sido: "서울", city: "광진구", near: false,
      place: "서울어린이대공원 열린무대",
      start: "2026-11-15",
      time: "14:00~17:00",
      summary: "어린이대공원 야외 열린무대에서 열리는 태권도 시범 공연. 공원 산책과 놀이터 나들이에 곁들여 보기 좋다.",
      url: "https://www.sisul.or.kr/open_content/sub/schedule/detail.do?year=2026&month=11&day=15&site_div=childrenpark",
      links: [
        {"title": "[공연 초대] 구의동 명성태권도 시범단, 어린이대공원 열린무대에서 만나요!", "url": "https://blog.naver.com/myeongseong_tkd/224471711224", "source": "네이버 블로그", "kind": "notice", "date": "2026-11-10"},
        {"title": "어린이대공원 숲속의 무대 태권도 무료 공연 - 명성태권도 시범단", "url": "https://blog.naver.com/myeongseong_tkd/224240160068", "source": "네이버 블로그", "kind": "notice", "date": "2026-04-04"}
      ],
      checkedAt: "2026-11-10"
    },
    {
      id: "20261121-kkomabyeol-treasure",
      title: "꼬마별이 만든 보물성",
      category: "show",
      sido: "경기", city: "수원시 팔달구", near: true,
      place: "정조테마공연장",
      start: "2026-11-21",
      time: "16:00 (50분)",
      age: "36개월 이상",
      price: "전석 20,000원",
      applyHow: "NOL티켓 예매",
      summary: "경기국악원과 정조테마공연장이 함께 만든 가족 국악 공연. 흩어진 보물을 찾아 성의 네 문(지혜·나눔·힘·평등)을 지나는 꼬마별 이야기를 국악으로 듣는다.",
      url: "https://www.swcf.or.kr/?p=29_view&idx=3022",
      links: [
        {"title": "💛경기국악원에서 공연 관람했어요~💛", "url": "https://blog.naver.com/ysl2787174/224400462519", "source": "네이버 블로그", "kind": "review", "date": "2026-09-04"},
        {"title": "#인인화락 | 깊어지는 가을, 11월 소식 미리보기", "url": "https://blog.naver.com/swcf_kr/224457863139", "source": "네이버 블로그", "kind": "notice", "date": "2026-10-29"},
        {"title": "경기 국악원 [꼬마별이 만든 보물성]", "url": "https://blog.naver.com/bh_kids/224446777562", "source": "네이버 블로그", "kind": "info", "date": "2026-10-19"}
      ],
      checkedAt: "2026-11-15"
    },
    {
      id: "20261121-namsan-night-walk",
      title: "반짝반짝 남산밤길",
      category: "local",
      sido: "서울", city: "중구", near: false,
      place: "남산골한옥마을 천우각 집결 → 남산 팔각정 (약 3km)",
      start: "2026-11-21",
      time: "19:00~21:00 (약 90분)",
      age: "누구나",
      price: "무료",
      applyHow: "사전 신청 없이 현장 선착순 700명",
      summary: "남산골한옥마을에서 남산공원길을 따라 팔각정까지 3km를 걷는 야간 트레킹. 야광 팔찌와 기념품을 받고 가족이 함께 밤 산책을 즐긴다.",
      url: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=952",
      checkedAt: "2026-11-15"
    },
    {
      id: "20261121-apple-kung-seongnam",
      title: "2026 베스트셀러 뮤지컬 〈사과가 쿵!〉 - 성남",
      category: "show",
      sido: "경기", city: "성남시 분당구", near: true,
      place: "성남아트센터 앙상블시어터",
      start: "2026-11-21", end: "2026-11-22",
      time: "11:00, 14:00, 16:30 (55분)",
      age: "24개월 이상, 성인 보호자 동반 필수",
      price: "전석 40,000원 (할인가 별도)",
      applyHow: "NOL티켓 예매, 관람 2시간 전까지",
      summary: "그림책 『사과가 쿵!』을 옮긴 어린이 라이브 뮤지컬. 커다란 사과를 두고 동물 친구들이 모이는 이야기를 노래와 함께 본다. 집 가까운 곳이라 다음 주 나들이로 좋다.",
      url: "https://nol.yanolja.com/ticket/products/26013058",
      links: [
        {"title": "성남 영유아 뮤지컬 사과가 쿵, 11월 공연 일정과 티켓 할인 예매 팁", "url": "https://blog.naver.com/daldal_123/224457538103", "source": "네이버 블로그", "kind": "info", "date": "2026-10-29"},
        {"title": "사과가 쿵! 어린이 뮤지컬 | 37개월 아이와 주말 공연 관람", "url": "https://blog.naver.com/sunnylee0917/224465781996", "source": "네이버 블로그", "kind": "review", "date": "2026-11-05"},
        {"title": "25개월 아기 첫 뮤지컬 사과가 쿵 후기｜55분 끝까지 볼 수 있을까?", "url": "https://blog.naver.com/chosen_zip/224426545467", "source": "네이버 블로그", "kind": "review", "date": "2026-09-30"}
      ],
      checkedAt: "2026-11-10"
    },
    {
      id: "20261121-boardgame-festa",
      title: "2026 보드게임페스타(시즌2)",
      category: "festival",
      sido: "서울", city: "강남구", near: true,
      place: "세텍(SETEC) 1·2 전시실",
      start: "2026-11-21", end: "2026-11-22",
      time: "21일 10:00~18:00 / 22일 10:00~17:00",
      price: "1인 5,000원 (사전예매 4,500원)",
      summary: "새로 나온 보드게임과 출시 예정작을 직접 해 보는 체험 행사. 가족이 체험존에서 함께 게임을 하고, 루미큐브 등 보드게임 대회와 할인 판매존도 둘러볼 수 있다.",
      url: "http://www.boardgamefesta.com",
      note: "공식 홈페이지 접속 실패(503), 행사 정보는 축제 안내 페이지 기준. 어린이 요금은 공식 확인 필요",
      links: [
        {"title": "2026 보드게임페스타 시즌2 일정 총정리 | 요금·위치·시간·체험·가족나들이·주차", "url": "https://blog.naver.com/maplesonic6/224461310015", "source": "네이버 블로그", "kind": "info", "date": "2026-11-02"},
        {"title": "2026 보드게임페스타 시즌2 예매 가격, 어린이 무료입장 세텍 일정과 주차 총정리", "url": "https://blog.naver.com/mysticbp/224471107712", "source": "네이버 블로그", "kind": "info", "date": "2026-11-10"},
        {"title": "2026 보드게임페스타 시즌2｜세텍 일정·입장료·아이와 체험할 거리", "url": "https://blog.naver.com/puffmori/224476030891", "source": "네이버 블로그", "kind": "info", "date": "2026-11-13"}
      ],
      checkedAt: "2026-11-12"
    },
    {
      id: "20261128-saturday-kids-classic",
      title: "2026년 〈토요키즈클래식〉 (하반기) - 11월",
      category: "show",
      sido: "경기", city: "용인시 수지구", near: true,
      place: "용인포은아트홀",
      start: "2026-11-28",
      time: "15:00 (60분)",
      age: "48개월 이상",
      price: "1층석 20,000원, 2층석 15,000원",
      applyEnd: "2026-11-27T17:00",
      applyHow: "NOL티켓 단독 판매, 토요일 공연은 전날 17시까지 예매",
      summary: "용인문화재단의 어린이 해설 클래식 시리즈 하반기 마지막 회차. 아이들이 공연장에서 해설과 함께 클래식 연주를 듣는다. 11월 회차의 곡과 주제는 예매 페이지에 나와 있지 않다.",
      url: "https://nol.yanolja.com/ticket/products/26008730",
      checkedAt: "2026-11-22"
    },
    {
      id: "20261128-insider-family-incheon",
      title: "라이브 시트콤 뮤지컬 〈인싸가족〉 (인천)",
      category: "show",
      sido: "인천", city: "남동구", near: false,
      place: "인천문화예술회관 대공연장",
      start: "2026-11-28", end: "2026-11-29",
      time: "11:00, 14:00, 16:30 (70분)",
      age: "24개월 이상",
      price: "R석 70,000원, S석 60,000원",
      applyHow: "NOL티켓 예매, 관람 2시간 전까지 (11/22 확인 때 '예매대기' 상태)",
      summary: "공연 장면을 무대 위에서 실시간으로 찍어 영상으로 함께 보여 주는 '라이브 시트콤' 형식의 가족 뮤지컬. 촬영 중에 객석 관객의 얼굴과 목소리도 담길 수 있다.",
      url: "https://nol.yanolja.com/ticket/products/26012921",
      checkedAt: "2026-11-22"
    },
    {
      id: "20261201-christmas-daesodong-suwon",
      title: "어린이뮤지컬 크리스마스대소동 (수원)",
      category: "show",
      sido: "경기", city: "수원시 팔달구", near: true,
      place: "KBS수원아트홀",
      start: "2026-12-01", end: "2026-12-27",
      time: "주말 11:00, 13:00 (50분) / 12/24 15:00, 12/25 10:30·12:00·13:30·15:00 추가",
      age: "24개월 이상",
      price: "전석 35,000원 (기본할인 20,000원)",
      applyHow: "NOL티켓 예매. 월~토 공연은 전날 17시, 일요일 공연은 전날 11시까지",
      summary: "크리스마스를 소재로 한 50분짜리 어린이 뮤지컬. 성탄 주간에는 추가 회차가 있다.",
      pick: true,
      url: "https://nol.yanolja.com/ticket/products/26015563",
      checkedAt: "2026-12-06"
    },
    {
      id: "20261205-matchgirl-seongnam",
      title: "2026 겨울특집 가족 뮤지컬 〈성냥팔이소녀〉 - 성남",
      category: "show",
      sido: "경기", city: "성남시 분당구", near: true,
      place: "성남아트센터 앙상블시어터",
      start: "2026-12-05", end: "2026-12-06",
      time: "토·일 11:00, 14:00, 16:30 (55분)",
      age: "24개월 이상",
      price: "전석 40,000원 (기본할인 22,000원)",
      applyHow: "NOL티켓 예매 (11/12 확인 때 '예매대기' 상태, 예매 오픈일은 페이지에 없음)",
      summary: "안데르센 동화 『성냥팔이 소녀』를 옮긴 겨울 가족 뮤지컬. 집 가까운 성남아트센터에서 연말 분위기의 공연을 본다.",
      url: "https://nol.yanolja.com/ticket/products/26014948",
      checkedAt: "2026-11-12"
    },
    {
      id: "20261206-suwon-christmas-tree-lighting",
      title: "2026 성탄트리 점등식 (수원)",
      category: "local",
      sido: "경기", city: "수원시 장안구", near: true,
      place: "수원KT위즈파크 앞 (트리 설치: 장안구청사거리 교통섬)",
      start: "2026-12-06",
      time: "16:40~18:00 (행사 개요에는 17:00 시작으로 표기)",
      age: "누구나",
      price: "무료",
      summary: "버스킹 사전공연, 경기소년소녀합창단 공연을 보고 다 함께 대형 성탄트리에 불을 켜는 행사. 참석 시민 100명에게 점등식용 대형 야광봉을 나눠 준다.",
      url: "https://www.suwon.go.kr/culture/ingCultureView.do?ctrSeqNo=2194",
      checkedAt: "2026-11-29"
    },
    {
      id: "20261211-seoul-winter-festival",
      title: "2026 서울윈터페스티벌",
      category: "festival",
      sido: "서울", city: "종로구·중구 일대", near: false,
      place: "광화문광장, 청계천, 서울광장, DDP, 보신각, 뚝섬한강공원",
      start: "2026-12-11", end: "2027-01-31",
      time: "통합 개막식 12/12(토) 18:00 광화문광장",
      summary: "52일간 서울 도심 곳곳에서 열리는 겨울 축제. 개막식에서는 빛 퍼레이드와 점등식을 보고, 기간 중에는 청계천 서울빛초롱축제(포켓몬·쿠키런 빛 조형물), 광화문 마켓(12/11~1/10), 한강 크리스마스마켓(12/24~27)을 즐길 수 있다.",
      url: "https://mediahub.seoul.go.kr/archives/2020167",
      note: "공식 누리집 https://www.winterfestival.co.kr/",
      checkedAt: "2026-12-06"
    },
    {
      id: "20261212-clap-picturebook-concert",
      title: "ACI 키즈 콘서트 〈클랩 그림책 콘서트〉 Ⅴ",
      category: "show",
      sido: "인천", city: "연수구", near: false,
      place: "아트센터인천 다목적홀",
      start: "2026-12-12",
      time: "15:00 (50분)",
      age: "48개월 이상, 1인 1티켓",
      price: "전석 20,000원",
      applyStart: "2026-03-03T14:00",
      applyEnd: "2026-12-12T10:00",
      applyHow: "NOL티켓 예매, 관람일 오전 10시까지",
      summary: "그림책을 음악과 함께 읽어 주는 어린이 콘서트. 아이들이 그림책 이야기를 연주와 노래로 듣는다.",
      url: "https://nol.yanolja.com/ticket/products/26002894",
      checkedAt: "2026-11-22"
    },
    {
      id: "20261212-octonauts-yongin",
      title: "바다탐험대 옥토넛 시즌4 : 숨겨진 보물을 찾아라! - 용인",
      category: "show",
      sido: "경기", city: "용인시 처인구", near: true,
      place: "용인시문예회관 처인홀",
      start: "2026-12-12", end: "2026-12-13",
      time: "12일 11:00·14:00·16:30 / 13일 11:00·14:00 (65분)",
      age: "24개월 이상",
      price: "R석 70,000원",
      applyEnd: "2026-12-12T11:00",
      applyHow: "NOL티켓 예매. 토요일 공연은 12/11 17시, 일요일 공연은 12/12 11시까지",
      summary: "애니메이션 '바다탐험대 옥토넛' 캐릭터들이 나오는 가족 뮤지컬. 아이들이 좋아하는 캐릭터의 보물찾기 모험을 무대에서 본다.",
      url: "https://nol.yanolja.com/ticket/products/26012095",
      checkedAt: "2026-12-06"
    },
    {
      id: "20261212-santa-post-incheon",
      title: "가족뮤지컬 〈산타우체국〉 - 인천",
      category: "show",
      sido: "인천", city: "계양구", near: false,
      place: "인천어린이과학관 공연장",
      start: "2026-12-12", end: "2026-12-27",
      time: "토·일·공휴일 11:30, 14:00, 16:00 / 평일 11:00 (월요일 없음, 55분)",
      age: "20개월 이상",
      price: "전석 35,000원",
      applyHow: "NOL티켓 예매, 관람 10분 전까지 (조기예매 할인은 12/11 예매분까지)",
      summary: "인천어린이과학관 공연장에서 열리는 크리스마스 가족 뮤지컬. 성탄절 기간 동안 매주 주말 공연한다.",
      url: "https://nol.yanolja.com/ticket/products/26015283",
      checkedAt: "2026-12-06"
    },
    {
      id: "20261218-seoul-plaza-skate",
      title: "서울광장 스케이트장 (2026~2027)",
      category: "experience",
      sido: "서울", city: "중구", near: false,
      place: "서울광장 (시청역 5번 출구)",
      start: "2026-12-18", end: "2027-02-09",
      time: "일~목 10:00~21:30 / 금·토 10:00~다음날 00:30 / 12/24·31 10:00~다음날 01:00",
      age: "2020년생 및 이전 출생자 (스케이트화 180mm부터)",
      price: "1인 1시간 1,000원 (스케이트·헬멧·무릎보호대 대여 포함, 개장일 무료)",
      applyStart: "2026-12-11T10:00",
      applyHow: "네이버 예약(회차당 300명), 매주 월요일 10시에 다음 주 예약 오픈(첫 예약 12/11 10시). 나머지 300명은 현장",
      summary: "도심 한가운데 서울광장에서 1,000원으로 1시간 스케이트를 타는 겨울 명소. 장비를 모두 빌려 주어 아이와 가볍게 타 보기 좋다.",
      url: "https://mediahub.seoul.go.kr/archives/2020215",
      checkedAt: "2026-12-06"
    },
    {
      id: "20261219-suma-winter-festival",
      title: "2026 SUMA 윈터 페스티벌",
      category: "show",
      sido: "경기", city: "수원시 팔달구", near: true,
      place: "수원시립미술관 로비",
      start: "2026-12-19",
      time: "14:00~15:00",
      age: "온 가족 (연령 제한 안내 없음)",
      price: "무료",
      applyHow: "사전 예약 없이 현장 참여",
      summary: "재즈 보컬리스트 조운과 연주자들이 뉴올리언스 스타일 재즈를 들려주는 무료 가족 공연. 화성행궁 나들이와 함께 미술관 로비에서 연말 음악을 듣는다.",
      url: "https://www.suwon.go.kr/culture/ingCultureView.do?ctrSeqNo=2195",
      checkedAt: "2026-11-29"
    },
    {
      id: "20261219-hangang-bomon",
      title: "봄ON한강 (2026 겨울 한강페스티벌)",
      category: "family",
      sido: "서울", city: "영등포구", near: false,
      place: "여의도한강공원 이벤트 광장 일대",
      start: "2026-12-19", end: "2026-12-27",
      time: "13:00~20:00 (찹쌀떡 만들기·떡메치기 12/19~20, 25~27 15:00~17:00)",
      age: "제한 없음",
      price: "무료",
      applyHow: "사전예약 없이 현장 참여. 찹쌀떡 만들기는 하루 100명 현장 선착순(SNS 게시 필요)",
      summary: "한강공원에 세운 대형 돔(포토돔·휴식돔)에서 쉬고 사진을 찍는 겨울 쉼터. 주말에는 아이와 떡메치기를 하고 과일 찹쌀떡을 직접 만들어 본다.",
      url: "https://gov.seoul.go.kr/festa/hangang/y2026/programs?article=47348",
      note: "시간당 5mm 이상 비 예보나 한파·대설 특보 시 취소될 수 있음",
      checkedAt: "2026-12-20"
    },
    {
      id: "20261226-hangang-kite-festival",
      title: "한강바람축제 (2026 겨울 한강페스티벌)",
      category: "experience",
      sido: "서울", city: "영등포구", near: false,
      place: "여의도한강공원 한강버스 선착장 옆",
      start: "2026-12-26", end: "2026-12-27",
      time: "13:00~18:00",
      price: "무료",
      applyStart: "2026-12-11",
      applyHow: "소망 연 만들기는 서울시 공공서비스예약 선착순(하루 300명). 오래 연 날리기 대회는 당일 현장 선착순 30명",
      summary: "붉은 양 모양 가오리연을 직접 만들어 새해 소원을 적고 한강에서 날려 보는 연 축제. 대형 양 풍선연과 100개 줄연 퍼포먼스도 본다.",
      pick: true,
      url: "https://mediahub.seoul.go.kr/archives/2020324",
      note: "예약 페이지 https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261209153824159053 (마감 시각은 안내 기사에 없음)",
      checkedAt: "2026-12-20"
    },
    {
      id: "20270106-hanyangdoseong-winter-class",
      title: "한양도성박물관 2027년 겨울방학 교육",
      category: "experience",
      sido: "서울", city: "종로구", near: false,
      place: "한양도성박물관 (일부 수업은 동대문역사관)",
      start: "2027-01-06", end: "2027-02-04",
      time: "옛 지도 속 한양도성: 매주 화·수 14~16시 / 블록으로 배우는 한양도성: 매주 목·금 14~16시",
      age: "옛 지도 속 한양도성: 초등 (예비)2~3학년 개인 / 블록으로 배우는 한양도성: 초등 (예비)2~6학년 가족(단체)",
      applyStart: "2026-12-07T10:00",
      applyEnd: "2026-12-23T16:00",
      applyHow: "서울시 공공서비스예약 누리집에서 신청",
      summary: "겨울방학에 한양도성박물관에서 옛 지도를 보며 한양도성을 알아보거나, 가족이 함께 블록으로 한양도성을 쌓아 보며 서울 성곽 역사를 배우는 수업.",
      url: "https://news.seoul.go.kr/culture/archives/535636",
      note: "정원·수강료는 안내 페이지에 없음",
      checkedAt: "2026-12-13"
    }
  ]
};
