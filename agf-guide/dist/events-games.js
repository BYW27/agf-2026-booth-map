(() => {
  const organizer = "https://www.agfkorea.com/information";
  const eventSites = {
    A06: "https://fgo.netmarble.com/9thanniversary",
    A13: "https://agf2026.scon.company/",
    A14: "https://fareidolia.nexon.com/events/2026/12/AGF2026",
    A16: "https://azurpromilia.nexon.com/events/2026/11/agf2026",
    A30: "https://www.whif.io/events/agf-2026",
    A33: "https://astraeoratio.plaync.com/ko-kr/conts/agf2026"
  };
  const silverPalace = "https://x.com/SilverPalace_KO/status/2125152462646473215";
  const fate = "https://ch.netmarble.com/Games/GameNews/Detail?bbs_code=1005&post_seq=7146";
  const arc = "https://www.arcsystemworks.asia/bbs/board.php?bo_table=notice&wr_id=1008";
  const neowiz = "https://www.gamechosun.co.kr/webzine/article/view.php?bid=11&no=228144";
  const trickcal = "https://game.naver.com/lounge/Trickcal/board/detail/8516317";
  const smilegate = "https://newsroom.smilegate.com/bbs/board.php?bo_table=news&wr_id=2411";
  const nikke = "https://game.naver.com/lounge/nikke/board/detail/8516232";
  const agatha = "https://x.com/Agatha_Kr__/status/2127317171462348877";
  const stacker = "https://x.com/Stacker_TCG/status/2126549890490900833";
  window.AGF_GAME_SITES = eventSites;
  window.AGF_GAME_EVENTS = {
    A02: [
      {name:"레바 라이브 드로잉쇼 ‘몽타주 파일: 오늘의 용의자’", description:"웹툰 작가 레바가 실버니아의 등장인물을 현장에서 몽타주로 그립니다.", time:"12/5 (토) 14:30–15:30 · 12/6 (일) 13:00–14:00", location:"A02 부스 무대", source:"https://www.gamechosun.co.kr/webzine/article/view.php?bid=17&from=articlelist&no=227752"},
      {name:"탐정일보 특별 수사", description:"탐정이 되어 부스 곳곳에 숨은 단서를 찾아 수사를 마무리하세요.", source:silverPalace},
      {name:"실버 팰리스 시연", description:"실버니아를 테마로 한 체험 공간에서 게임을 플레이합니다.", source:silverPalace}
    ],
    A03: [
      {name:"페르소나4 리바이벌 개발진 토크", description:"와다 카즈히사, 야지마 다이스케, 카바야시 아카네가 참가하는 프로듀서 토크입니다.", time:"12/5 (토) 10:30", location:"블루 스테이지", source:"https://www.ggemguide.com/news/1585346/"},
      {name:"페르소나4 리바이벌 국내 첫 시연", description:"정식 발매를 앞둔 게임을 부스에서 플레이합니다.", source:organizer},
      {name:"메타포: 리판타지오 ‘검의 시련’", description:"화면의 동작에 맞춰 검을 휘두르는 체험입니다.", source:organizer}
    ],
    A06: [
      {name:"칼데아 출장 별하늘 관측회 미니게임", description:"망치 치기, 9초 맞추기, 성정석 잡기에 도전하세요. 경품 교환소는 통로 쪽에 있습니다.", location:"2홀 A06", source:fate},
      {name:"9주년 성우 무대", description:"부스 밖 레드 스테이지에서 열리는 9주년 기념 성우 프로그램입니다.", time:"12/5 (토) 13:00", location:"레드 스테이지", source:fate}
    ],
    A07: [
      {name:"가르쳐줘! 시나맨 선생님", description:"인플루언서 시나맨이 한국어판 Fate/EXTRA Record를 플레이하며 관람객과 이야기를 나눕니다.", location:"A07 부스 무대", source:arc},
      {name:"TYPE-MOON 한국어화 타이틀 전시", description:"월희, 마법사의 밤, 페이트/스테이 나이트 REMASTERED, 페이트/할로우 아타락시아 REMASTERED의 일러스트를 관람합니다.", source:arc}
    ],
    A08: [
      {name:"홀로라이브 드림즈 미니게임 무대", description:"부스 무대에서 홀로라이브 드림즈의 미니게임을 체험합니다. 가챠 체험 코너를 운영하며 현장 참여 특전도 예고했습니다.", source:organizer},
      {name:"홀로라이브 탤런트 라이브 무대", description:"홀로라이브 멤버가 실시간으로 출연하는 무대를 관람합니다.", location:"4홀 A08", source:organizer}
    ],
    A09: [
      {name:"냥손 구멍가게 뽑기", description:"냥손 구멍가게에서 꽝 없는 선물 뽑기를 운영합니다.", source:neowiz},
      {name:"키키 포토존과 게임 시연", description:"고양이 키키와 사진을 찍고 시연존에서 게임을 플레이할 수 있습니다.", source:neowiz}
    ],
    A10: [
      {name:"매 정각 깜짝 타임", description:"정각에 부스 앞에 모여 함께하는 현장 프로그램입니다.", time:"12/4–12/6 매일 10:00–18:00 매 정각", source:trickcal}
    ],
    A11: [
      {name:"카제나 마술쇼·라이브 더빙", description:"카오스 제로 나이트메어 무대에서 마술 공연과 라이브 더빙을 관람합니다.", time:"12/4 (금)", source:smilegate},
      {name:"카제나 OST 밴드 라이브", description:"밴드 연주로 게임 OST를 들을 수 있습니다.", time:"12/5 (토)·12/6 (일)", source:smilegate},
      {name:"미래시 코스어와 1분 사인회 데이트", description:"부스 미션을 마치면 무대에서 코스어와 1대1로 만나는 사인회에 선착순으로 참여할 수 있습니다.", source:smilegate}
    ],
    A12: [
      {name:"크리스마스 타운 무대", description:"캐릭터 오디오 쇼를 듣고 글루톡 타임과 무대 퀴즈에 참여할 수 있습니다.", source:neowiz},
      {name:"개발진과의 만남", description:"브라운더스트2 개발진이 현장 관람객을 만납니다.", time:"12/5 (토)", source:neowiz}
    ],
    A13: [
      {name:"나의 작은 골프 첫 3홀 시연", description:"집 안의 가구와 소품이 골프 코스가 됩니다. 현장 체험판에서 처음 세 홀에 도전하세요.", source:organizer},
      {name:"SCON QUEST", description:"퀘스트에 도전해 꾸미기 파츠를 모으고 좋아하는 캐릭터를 꾸밀 수 있습니다.", source:eventSites.A13},
      {name:"라방 카드 배틀 강습", description:"버튜버 카드 게임 라방의 플레이 방법을 강사와 함께 배웁니다.", location:"2홀 A13", source:eventSites.A13},
      {name:"크리에이터 코스프레 포토타임", description:"크리에이터의 캐릭터로 분한 코스플레이어와 정해진 시간에 사진을 찍습니다.", source:eventSites.A13}
    ],
    A14: [
      {name:"타소가레관 스탬프 랠리", description:"리플렛을 받고 한국어판 시연, 메이츠와 가위바위보, 미니게임을 원하는 순서로 체험하세요. 미니게임은 신발 정리와 파 뽑기 중 하나를 선택합니다. 미션을 마치면 인포메이션에서 리플렛을 보여 주세요.", source:eventSites.A14},
      {name:"타소가레관 코스프레 포토존", description:"타소가레관을 재현한 포토존에서 메이츠로 분한 코스플레이어들을 만날 수 있습니다.", source:eventSites.A14}
    ],
    A15: [
      {name:"신작 오즈 국내 첫 공개", description:"신작의 스토리와 대표 일러스트, SNS 형식으로 캐릭터와 소통하는 콘텐츠를 공개합니다.", source:"https://www.inews24.co.kr/view/2019776"},
      {name:"메이크 드라마: MAD 반주년", description:"국내 서비스 반주년을 기념하는 현장 이벤트를 엽니다.", source:"https://www.inews24.co.kr/view/2019776"}
    ],
    A16: [
      {name:"플리스 성방 스탬프 랠리", description:"부스 QR로 로그인한 뒤 철갑 구르미 볼링, 노노의 파워 해머 등을 체험합니다. 게임 로그인과 SNS 업로드는 추가 미션입니다.", source:eventSites.A16}
    ],
    A17: [
      {name:"미션 카드와 경품 돌림판", description:"안내 데스크에서 카드를 받아 게임 설치, 공식 유튜브 구독·X 팔로우·네이버 라운지 가입 중 하나, #니케 #니케AGF2026 #AGF_KOREA_2026 태그를 붙인 사진 게시를 인증하세요. 스탬프 3개로 하루 1회 돌림판에 참여합니다.", source:nikke},
      {name:"VOICE OF NIKKE", description:"니케 성우의 토크쇼와 낭독회를 관람합니다.", time:"매일 12:00–12:30", source:nikke},
      {name:"니케 OST 미니 콘서트", description:"니케의 음악을 밴드 라이브로 들을 수 있습니다.", time:"매일 15:30–16:30", source:nikke}
    ],
    A18: [
      {name:"스테퍼 레트로 체험판 플레이", description:"팀 테트라포드 부스에서 초능력 추리 게임의 체험판을 플레이합니다.", location:"1홀 A18", source:"https://x.com/Team_Tetrapod/status/2112413501725794412"}
    ],
    A19: [
      {name:"하나미즈 한정 가챠", description:"1회 2만 원. 등수에 따라 마우스패드(1등), 디오라마(2등), 쿠션 커버 또는 태피스트리(3등), 타월(4등), 아크릴 스탠드·엽서·배지 세트(5등)를 받습니다. 성인용 상품 구매 시 신분증을 지참하세요.", sale:true, source:"https://x.com/sella_maid/status/2128122340617888048"}
    ],
    A20: [
      {name:"아가타: 연옥 1챕터 스피드런", description:"최초 공개하는 데모의 1챕터를 플레이하고 최단 클리어 기록에 도전합니다.", source:"https://game.donga.com/125401/"},
      {name:"레테 코스프레 포토타임", description:"게임 속 레테로 분한 코스플레이어 도디와 만날 수 있습니다.", time:"매일 11:00–12:00 · 13:00–14:00 · 15:00–16:00 · 17:00–18:00", source:agatha}
    ],
    A22: [
      {name:"일본 인디게임 체험", description:"일본무역진흥기구 공동관에서 일본 개발사들이 가져온 여러 장르의 인디게임을 직접 플레이할 수 있습니다.", source:organizer}
    ],
    A24: [
      {name:"카엘리스 첫 공개 시연", description:"세레노스 아카데미를 배경으로 한 SF RPG ‘카엘리스: 세라프 프로토콜’의 플레이어블 프리뷰를 처음 공개합니다. 부스에서 직접 플레이할 수 있습니다.", time:"12/4–12/6", source:"https://kaelis-jrpg.com/ko"}
    ],
    A25: [
      {name:"스태커배틀 카드 강습회", description:"강사가 처음 접하는 관람객에게 카드 게임의 진행 방법을 알려줍니다.", time:"상시", source:stacker}
    ],
    A29: [
      {name:"뮤즈 대쉬 2 아케이드·모바일", description:"두 기종의 뮤즈 대쉬 2와 새 멀티플레이 모드를 선보입니다.", source:organizer}
    ],
    A31: [
      {name:"주희 애프터 스토리 한정판", description:"부스에서 한정판을 구매해 현장 수령할 수 있습니다. 동봉된 게임 코드는 12월 22일부터 사용할 수 있습니다.", sale:true, source:"https://www.gamemeca.com/view.php?gid=1783539"}
    ],
    A32: [
      {name:"Flight of Bravery 콘서트 맛보기", description:"라스트오리진 OST 밴드 슈퍼민트의 연주를 듣습니다.", time:"12/4(금)·12/5(토)", source:"https://gall.dcinside.com/mgallery/board/view/?id=lastorigin&no=3197052"},
      {name:"레오나·미호 웨딩 코스프레 포토존", description:"두 캐릭터의 웨딩 스킨을 재현한 코스프레 포토존입니다.", source:"https://m.gamemeca.com/amp/view.php?gid=1784246"}
    ],
    A33: [
      {name:"PC 버전 첫 공개 시연", description:"프롤로그 시네마틱과 레이드 2종을 체험하고 이번에 추가된 플레이어블 캐릭터 6명을 만날 수 있습니다.", source:eventSites.A33},
      {name:"7개 미션 스탬프 랠리", description:"공식 X 팔로우, 공식 유튜브 구독, 부스 사진 X 게시, 게임 시연, 시나리오 상영회 관람이 각 1개 미션입니다. 두 퀴즈는 ‘미나토구 소녀들의 마법활동’과 ‘세이란 동우회’입니다.", source:"https://m.inven.co.kr/webzine/wznews.php?idx=323941&iskin=tl"}
    ],
    A34: [
      {name:"뱅드림! 아워 노트 시연", description:"뱅드림의 신작 리듬 게임을 부스에서 직접 플레이합니다.", source:organizer},
      {name:"와타세 유즈키 토크·게임 플레이", description:"와타세 유즈키가 블루 스테이지에서 토크와 게임 플레이를 진행합니다.", time:"12/6 (일) 11:45–12:30", location:"5홀 블루 스테이지", source:"https://x.com/bangdreamon_KR/status/2123651039400484946"}
    ],
    A35: [
      {name:"아우터플레인 코스프레 포토존", description:"금요일에는 죠미와 RORO, 주말에는 강인경까지 참여합니다. 포토존에서 돌리, 루나, 다이안으로 분한 코스어를 만날 수 있습니다.", source:"https://x.com/OP_TWT_KR/status/2126526501105652213"},
      {name:"니케·스텔라 블레이드 OST 음반", description:"니케 4주년 앨범 AKR/IVE: Complete Edition(10CD·250곡), 스텔라 블레이드 OST(9CD·189곡), 클리어 카드 16장을 갈아 끼우는 니케 CD 플레이어를 지니뮤직 코너에서 판매합니다.", sale:true, source:"https://www.genie.co.kr/magazine/subMain?mgz_seq=16554"}
    ]
  };
})();
