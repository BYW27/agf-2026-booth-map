// Transcribed from the supplied AGF 2026 booth directory and exhibitor notices.
(() => {
  const groups = [
    ["A", "게임", [
      ["viviON", "viviON"],
      ["실버 팰리스", "Silver Palace"],
      ["세가/아틀러스", "SEGA/ATLUS"],
      ["요스타", "YOSTAR"],
      ["소녀전선 : 블루코버넌트", "GIRLS' FRONTLINE : THE LUNASIA COVENANT"],
      ["페이트/그랜드 오더", "Fate/Grand Order"],
      ["아크시스템웍스 아시아", "ARC SYSTEM WORKS ASIA"],
      ["hololive Dreams", "hololive Dreams"],
      ["고양이와 스프", "Cats and Soup"],
      ["에피드게임즈의 공식입장이 아닙니다", "None official of EPIDGames"],
      ["스마일게이트", "Smilegate"],
      ["브라운더스트2", "BROWNDUST2"],
      ["스콘", "SCON"],
      ["파레이돌리아", "Fareidolia"],
      ["위메이드커넥트", "Wemade Connect Co., Ltd."],
      ["아주르 프로밀리아", "Azur Promilia"],
      ["승리의 여신: 니케", "GODDESS OF VICTORY: NIKKE"],
      ["스테퍼 레트로:초능력 추리 퀘스트", "Staffer Retro"],
      ["하나미즈온천아카데미 커플쳐부수기", "Hanamizu Onsen Academy Crush the couple"],
      ["주식회사 에어캡", "AIRCAP Inc."],
      ["주식회사 브릿지뮤직", "Bridgemusic Corp."],
      ["Japan Pavilion(JETRO)", "Japan Pavilion(JETRO)"],
      ["SBS아카데미 게임학원", "SBS Academy GAME"],
      ["요시요시 스튜디오", "YoshiYoshi Studio"],
      ["STACKER BATTLE", "STACKER BATTLE"],
      ["실버레인", "SILVER RAIN"],
      ["탭웨이브", "TAPWAVE"],
      ["미술관에 남자가 너무 많아!", "my dear.M"],
      ["뮤즈 대쉬 2", "Muse Dash 2"],
      ["위프", "WHIF"],
      ["러브딜리버리 주희 애프터 스토리", "Love Delivery Juhee's After Story"],
      ["(주) 밸로프", "VALOFE CO., Ltd."],
      ["아스트라에 오라티오", "Astrae Oratio"],
      ["뱅드림! 아워 노트", "BanG Dream! Our Notes"],
      ["지니뮤직 / 아우터플레인", "GENIE MUSIC / OUTERPLANE"]
    ]],
    ["B", "애니메이션", [
      ["네이버웹툰", "NAVER WEBTOON"],
      ["애니플러스샵", "ANIPLUS SHOP"],
      ["대원미디어 그룹", "DAEWON MEDIA GROUP"],
      ["애니메이트", "animate japan manga alliance Ltd."],
      ["에스엠지홀딩스", "SMG HOLDINGS Co., Ltd"],
      ["극장판 귀멸의 칼날: 무한성편 제1장", "Demon Slayer: Kimetsu no Yaiba Infinity Castle I"],
      ["애니프릭스", "ANIME FREAKS"],
      ["KADOKAWA", "KADOKAWA"],
      ["Aniplex Inc.", "Aniplex Inc."],
      ["크런치롤", "Crunchyroll"],
      ["Hakuhodo DY Music & Pictures Inc.", "Hakuhodo DY Music & Pictures Inc."],
      ["한국영상대학교 만화웹툰전공", "Korea University of Media Arts (KUMA) DEPARTMENT OF COMIC & WEBTOON"],
      ["케이티스튜디오지니", "KT Studiogenie Co., Ltd"]
    ]],
    ["C", "굿즈·피규어·출판", [
      ["프레젠스월드/굿스마일컴퍼니/메가하우스/부시로드 크리에이티브/CCS", "PRESENCEWORLD/GOOD SMILE COMPANY/MEGAHOUSE/BUSHIROAD CREATIVE/CCS"],
      ["(주)서울미디어코믹스", "SEOUL MEDIA COMICS"],
      ["(주)디앤씨미디어", "D&C MEDIA"],
      ["주식회사 와이앤케이미디어", "YNK MEDIA"],
      ["티토이스튜디오", "TTOYSTUDIO"],
      ["디엠피북스", "DMP BOOKSTORE"],
      ["한림사", "HANLIMSA"],
      ["(주)소미미디어", "SOMY MEDIA"],
      ["(주)하비프러스", "hobbyplus"],
      ["블룸", "VLooM"],
      ["(주)루츠돌", "LUTSDOLL"],
      ["Minboo LTD", "Minboo LTD"],
      ["AmiAmi", "AmiAmi"],
      ["포카이브 스테이션", "POCAIVE STATION"],
      ["배재대학교 게임애니메이션전공", "Pai Chai University - Game Animation Major"],
      ["노벨피아", "NOVELPIA"],
      ["잇츠하비", "ITSHOBBY"],
      ["델라키", "Della key"],
      ["주식회사 이스타에그", "EstarEgg"],
      ["주식회사 스튜디오오리진", "studioorigin"],
      ["럭앤픽", "Luck & Pick"],
      ["하이라이트 픽", "Highlight Pick"],
      ["주식회사 키쿠", "KIKU Co., Ltd."],
      ["가우리피규어", "GAURI FIGURE"],
      ["GNFTOYZ & 솜꼬리", "GNFTOYZ & Somggori"],
      ["52TOYS · 화모선", "52TOYS · HEMOXIAN"],
      ["블로키코리아 유한책임회사", "Blokees Korea Co., Ltd."]
    ]],
    ["D", "기타", [
      ["DJ Kazu", "DJ Kazu"],
      ["Bushiroad", "Bushiroad"],
      ["구글플레이", "Google Play"],
      ["스마일게이트 희망스튜디오", "Smilegate Foundation"],
      ["NIJISANJI", "NIJISANJI"],
      ["AMD · SANDISK", "AMD · SANDISK"],
      ["레노버", "LENOVO"],
      ["베이비챗", "BabeChat"],
      ["SOOP", "SOOP"],
      ["뮤", "MW:MEU"],
      ["크리에이터버스", "CREATORBUS"],
      ["콘텐츠 인재들의 부트캠프, GCC사관학교", "GCC academy, Global Contents Creator Bootcamp"],
      ["샤카샤카", "ShakaShaka"],
      ["홀로시브", "Holoceive"],
      ["국경없는의사회", "MSF"],
      ["스튜디오 세뇨", "studio segno"],
      ["그린기린", "GREENKIRIN"],
      ["젠잇", "Gen it"],
      ["VO6 TCG", "VO6 TCG"],
      ["미스틱뮤즈", "Mystic Muse"],
      ["민화", "Minhwa"],
      ["카드하비", "CARD HOBBY"],
      ["제로모션", "XEROmotion"]
    ]]
  ];

  const booths = groups.flatMap(([prefix, category, entries]) =>
    entries.map(([name, en], index) => ({
      id: prefix + String(index + 1).padStart(2, "0"), name, en, category
    }))
  );

  function section(title, note, entries) {
    return {title, note, rows: entries.map(([label, value]) => ({label, value}))};
  }

  const details = {
    A14: [
      section("부스 시간표", "시간표에 적용 날짜가 별도로 적혀 있지 않습니다.", [
        ["10:00–10:30", "타소가레관에 어서오세요!"],
        ["11:00–11:30", "메이츠 호흡 테스트"],
        ["12:00–12:30", "메이츠 호흡 테스트"],
        ["12:30–13:00", "Dev Playthrough 상영회"],
        ["13:00–14:00", "파레이돌리아 개발자 토크 · 김용하 본부장, 차민서 PD"],
        ["14:30–15:00", "Dev Playthrough 상영회"],
        ["15:30–16:00", "타소가레관 리스닝 파티 · 미츠키요"],
        ["16:00–16:30", "Dev Playthrough 상영회"],
        ["16:30–17:00", "메이츠 호흡 테스트"],
        ["17:00–17:30", "Dev Playthrough 상영회"]
      ])
    ],
    A33: [
      section("부스 프로그램", "12월 4일 금요일", [
        ["10:00–11:00", "영지관리회 웰컴 그리팅"],
        ["11:30–12:30", "아스오라 인플루언서 초청 이벤트 · 고뇨"],
        ["13:30–14:30", "영지관리회 웰컴 그리팅"],
        ["15:00–16:00", "아스오라 퀴즈 이벤트 · 특구청 입문 퀴즈쇼"],
        ["16:30–17:30", "특구청 경품 이벤트 · 스페셜 럭키드로우"]
      ]),
      section("주말 부스 프로그램", "12월 5일(토)·6일(일)", [
        ["10:00–11:00", "토·일 영지관리회 웰컴 그리팅"],
        ["11:30–12:30", "토요일 캐릭터 추리 퀴즈 · 일요일 클랜 탐문 퀴즈"],
        ["13:30–14:30", "토·일 영지관리회 웰컴 그리팅"],
        ["토 15:30–16:30", "아스오라 인플루언서 초청 이벤트 · 순당무"],
        ["토 17:00–18:00", "특구청 경품 이벤트 · 스페셜 럭키드로우"],
        ["일 15:00–16:00", "아스오라 인플루언서 초청 이벤트 · 김나성"],
        ["일 16:30–17:30", "특구청 경품 이벤트 · 스페셜 럭키드로우"]
      ]),
      section("시나리오 상영회", "12월 4~6일 매일 같은 시각에 시작합니다. 각 관은 1인 1회 관람할 수 있습니다. 예약자는 시작 5분 전까지 대기해야 하며, 빈자리는 현장 대기자에게 배정됩니다.", [
        ["1관 · 프롤로그 프리뷰", "10:00 · 11:25 · 12:50 · 14:15 · 15:40 · 17:05"],
        ["2관 · 신주쿠구 편 프리뷰", "10:40 · 12:05 · 13:30 · 14:55 · 16:20"],
        ["3관 · 미니 스토리 프리뷰", "10:10 · 11:00 · 11:50 · 12:40 · 13:30 · 14:20 · 15:10 · 16:00 · 16:50"]
      ]),
      section("판매 굿즈", "각 품목은 최대 2개까지 구매할 수 있습니다.", [])
    ]
  };

  window.AGF_DATA = {booths, details};
})();
