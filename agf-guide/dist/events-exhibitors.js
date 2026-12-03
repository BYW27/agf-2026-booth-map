(() => {
  const directory = "https://www.agfkorea.com/information";
  const bushiroad = "https://bushiroad.com/2026bushiroadexpo_korea_special_kr";
  const galaxy = "https://community.samsung.com/kr/conversations/galaxy-store/agf-2026/6b07bcc34bc9bc1753a2585a";
  const dnc = "https://x.com/dnc_comics/status/2124669335469961708";
  const vloom = "https://x.com/VLooM_Corp/status/2125410247825379684";
  const segno = "https://x.com/studio_segno/status/2124071529273299348";
  const mystic = "https://x.com/mymu_cos/status/2127730117413876062";
  const hope = "https://www.inews24.com/view/2033401";
  const crunchyroll = "https://biz.chosun.com/it-science/ict/2026/11/13/GYQZTFC32ZBWDJFG6TZXIF6QOY/";

  const events = {
    B01: [
      {name:"웹툰 원작 콘텐츠 전시", description:"웹툰이 애니메이션·게임·캐릭터 상품으로 옮겨간 모습을 한 부스에서 살펴볼 수 있어요.", source:directory},
    ],
    B02: [
      {sale:true, name:"그 비스크 돌은 사랑을 한다 굿즈 판매", description:"메이드복을 입은 마린과 이누이 자매의 일러스트로 만든 굿즈를 판매해요.", time:"12월 4일(금)–6일(일)", source:"https://x.com/ANIPLUS_SHOP/status/2126269807192637571"}
    ],
    B03: [
      {sale:true, name:"AMNIBUS 작품 굿즈 판매", description:"최애의 아이, 윈드 브레이커, 은혼 상품을 한자리에서 판매해요.", source:"https://x.com/daewonmedia_tv/status/2127682020407206351"}
    ],
    B04: [
      {sale:true, name:"봇치 더 록! 굿즈 판매", description:"애니메이트의 한국 AGF 판매 라인업에는 봇치 더 록! 신규 일러스트 상품이 포함돼요.", source:"https://x.com/animate_hongdae/status/2123703235026591789"}
    ],
    B06: [
      {name:"무한성 포토존", description:"극장판 속 무한성을 재현한 공간에서 기념사진을 찍을 수 있어요.", source:directory}
    ],
    B08: [
      {sale:true, name:"카도카와 현장 판매", description:"리제로, 코노스바, 최애의 아이 등 출품작 굿즈와 AGF 선행 판매 신상품을 만나보세요.", source:"https://www.gamemeca.com/view.php?gid=1782527"}
    ],
    B09: [
      {name:"애니플렉스 작품 체험 코너", description:"귀멸의 칼날, 마법사의 밤, 마도카☆마기카, 봇치 더 록!을 주제로 꾸민 코너를 둘러보세요.", source:directory},
      {name:"신작 TV 애니메이션 선행 상영", description:"애니플렉스가 준비한 신작 애니메이션을 미리 관람할 수 있어요.", time:"12월 6일(일)", location:"블루 스테이지", source:directory}
    ],
    B10: [
      {name:"체인소 맨 카페 포토존", description:"극장판에서 덴지와 레제가 만난 카페를 배경으로 사진을 찍고 포치타를 만나보세요.", source:crunchyroll},
      {name:"템빨 무기 퍼즐", description:"커다란 퍼즐 조각을 맞춰 작품 속 무기를 완성해 보세요.", source:crunchyroll},
      {name:"작품 속 레코드숍 포토부스", description:"신경쓰이는 사람이 남자가 아니었다의 레코드숍을 재현한 공간에서 촬영할 수 있어요.", source:crunchyroll},
      {name:"덴지 역 토야 키쿠노스케 토크", description:"체인소 맨의 덴지를 연기한 성우가 작품 속 에피소드를 들려줘요.", time:"12월 6일(일) 14:15–15:00", location:"블루 스테이지", source:"https://www.inven.co.kr/webzine/news/?news=323336"}
    ],
    B11: [
      {name:"하쿠호도 애니메이션 전시", description:"무직전생과 전생한 대성녀는 성녀임을 철저히 숨긴다 등 출품작을 만나보세요.", source:directory}
    ],
    B13: [
      {name:"가치아쿠타·원펀맨 출품", description:"KT스튜디오지니의 AGF 출품작으로 두 애니메이션을 만날 수 있어요.", source:directory}
    ],
    C01: [
      {sale:true, name:"뱅드림! 굿즈 팝업 존", description:"아워 노트와 유메미타 굿즈, 부시로드 이벤트 상품을 선행 판매해요.", time:"12월 4일(금)–6일(일)", location:"C01 부시로드 크리에이티브", source:"https://x.com/BushiCreativeKR/status/2125457131675812107"},
      {name:"메가하우스·CCS 피규어 전시", description:"메가하우스 룩업 시리즈와 CCS의 합금 메카 피규어를 볼 수 있어요.", source:directory}
    ],
    C03: [
      {name:"코믹 존 작품 전시", description:"2027년 출간을 앞둔 둘이서 버스와 오와 바둑, 애니메이션 방영 예정인 상처와 붕대의 작품 공간을 관람해 보세요.", source:dnc},
    ],
    C04: [
      {sale:true, name:"리코리스 리코일 굿즈 전시", description:"작품 굿즈를 관람하고 현장에서 구매할 수 있어요.", source:directory},
      {sale:true, name:"스킵과 로퍼 종이책 선판매", description:"와이앤케이미디어 부스에서 스킵과 로퍼 종이책을 먼저 구매할 수 있어요.", source:directory}
    ],
    C07: [
      {sale:true, name:"한림사 아트북·도서 판매", description:"명조: 워더링 웨이브 아트웍스, 페이트/스트레인지 페이크 아트북 등 현장 판매 도서를 만날 수 있어요.", time:"12월 4일(금)–6일(일)", source:"https://x.com/hanlimsa01/status/2125159442891395205"}
    ],
    C08: [
      {sale:true, name:"그 비스크 돌은 사랑을 한다 박스판 선판매", description:"Vol.1~3 모두 행사 첫날부터 구매할 수 있어요. 권별로 날짜를 나눠 판매하지 않아요.", time:"12월 4일(금)–6일(일)", source:"https://x.com/SomyMedia/status/2125506844147978593"}
    ],
    C10: [
      {sale:true, name:"블룸 IP 협업 상품 판매", description:"블룸이 사전 공개한 IP 협업 상품을 현장 가격 29,000원에 판매해요.", time:"12월 4일(금)–6일(일)", source:vloom},
      {name:"적묘 코스프레 투샷", description:"부스에서 코스어 적묘와 함께 기념사진을 찍을 수 있어요.", source:vloom}
    ],
    C13: [
      {sale:true, name:"홀로라이브 English in Monotones 굿즈", description:"아크릴 스탠드와 티셔츠 등 홀로라이브 공식 상품을 판매해요.", source:"https://x.com/amiami_k_event/status/2126239777569870243"}
    ],
    C14: [
      {sale:true, name:"그리드맨 포토카드 뽑기", description:"SSSS.GRIDMAN 캐릭터를 담은 포토카드 8종 중 1종을 랜덤으로 뽑아요. 1회 5,000원이에요.", source:"https://x.com/POCAIVE_/status/2127915650500673698"},
      {sale:true, name:"언데이즈 포토카드 뽑기", description:"버튜버 크루 언데이즈의 포토카드 5종 중 1종을 랜덤으로 뽑아요. 1회 5,000원이에요.", source:"https://x.com/POCAIVE_/status/2126984071511478569"}
    ],
    C20: [
      {name:"플로토이 피규어 전시", description:"스튜디오오리진의 컬렉터블 토이 브랜드 플로토이에서 캐릭터의 이야기를 담은 피규어를 소개해요.", source:directory}
    ],
    C21: [
      {name:"피규어·캐릭터 굿즈 뽑기", description:"럭앤픽 부스에서 게임과 애니메이션 캐릭터의 피규어·굿즈 뽑기를 체험해 보세요.", source:directory}
    ],
    C22: [
      {name:"애니메이션·웹툰 컬렉션 전시", description:"진격의 거인, 헌터×헌터, 귀멸의 칼날, 역대급 영지 설계사 컬렉션을 만날 수 있어요.", source:directory}
    ],
    C26: [
      {name:"변형 피규어·메카 프라모델 전시", description:"52TOYS의 변형 피규어와 블라인드 박스, 화모선의 조립식 메카 프라모델을 살펴보세요.", source:directory}
    ],
    D01: [
      {name:"DJ Kazu 클로징 파티", description:"DJ Kazu가 AGF의 마지막 무대에서 디제잉 공연을 펼쳐요. 이번 공연은 자유 입장으로 안내됐어요.", time:"12월 6일(일) 17:00–17:45", location:"5B홀 레드 스테이지", source:"https://x.com/AGF_Korea/status/2122877452124934151"}
    ],
    D02: [
      {name:"아이바배 흑백 주사위 챌린지", description:"예선에서 이기면 준결승에 진출해요. 결승에서는 성우 아이바 아이나와 주사위로 대결해요.", time:"12월 4일(금) 예선 11:00·12:30·14:30, 준결승 16:30 / 12월 6일(일) 결승 12:30", source:bushiroad},
      {name:"아이바 아이나 스페셜 사인회", description:"당일 부시로드 판매 구역에서 2만 원 이상 구매한 뒤 영수증을 제시하면 30명 한정 사인회 추첨에 참여할 수 있어요.", time:"12월 5일(토) 16:45", source:bushiroad},
      {name:"바이스 슈발츠 온라인 시연", description:"부시로드 부스에서 실물 카드게임을 디지털로 옮긴 바이스 슈발츠 온라인을 플레이할 수 있어요.", source:"https://bushiroad.com/2026bushiroadexpo_korea_booth_kr"}
    ],
    D03: [
      {name:"구글플레이 아지트", description:"Play Points 다이아몬드 회원 전용 공간에서 쉬고 현장 기프트를 확인할 수 있어요.", source:directory}
    ],
    D04: [
      {name:"희망스피커 사인회", description:"금요일에는 샘웨와 성우 정의진, 토요일에는 달림과 이슬영웅이 결식아동 지원 기부 부스에서 사인회를 열어요.", time:"12월 4일(금)·5일(토)", source:hope},
      {name:"논코드와 사진 촬영", description:"희망스튜디오의 기부 부스에서 코스어 논코드와 함께 사진을 찍을 수 있어요.", time:"12월 6일(일)", source:hope}
    ],
    D05: [
      {name:"니지산지 유닛 전시·특별 영상", description:"3SKM, VOLTACTION, RhyZyGy를 주제로 한 부스에서 3SKM과 VOLTACTION의 특별 영상을 볼 수 있어요.", source:directory},
      {name:"3SKM 토크쇼", description:"RhyZyGy의 오프닝으로 시작해 니지산지 유닛 3SKM이 토크쇼를 진행해요.", time:"12월 6일(일) 10:30–11:15", location:"레드 스테이지", source:directory}
    ],
    D07: [
      {name:"레노버 리전 게임 체험", description:"리전 게이밍 기기로 직접 게임을 플레이할 수 있어요.", source:directory}
    ],
    D08: [
      {name:"비비와 채팅 체험", description:"사무실을 테마로 꾸민 부스에서 캐릭터 비비와 채팅해 보세요.", source:directory},
      {sale:true, name:"베이비즈 현장 굿즈", description:"아크릴 스탠드·디오라마, 렌티큘러 카드, 사원증, 마우스패드 등을 행사 한정으로 판매해요.", source:"https://www.babechat.ai/agf2026"}
    ],
    D09: [
      {name:"버추얼 스트리머 팬미팅·팬사인회", description:"SOOP 부스의 메인 무대에서 버추얼 스트리머와 팬이 만나는 프로그램을 진행해요.", source:"https://www.inven.co.kr/webzine/news/?news=324083"},
      {name:"AGF 음원 청음·네컷사진", description:"청음존에서 음원을 듣거나 네컷사진존에서 기념사진을 남길 수 있어요.", source:"https://www.xportsnews.com/article/2224427"},
      {sale:true, name:"버추얼 스트리머 크리스마스 굿즈", description:"버추얼 스트리머들과 협업한 단체 굿즈 일부를 현장 굿즈존에서 판매해요.", source:"https://www.ipnn.co.kr/news/articleView.html?idxno=418501"}
    ],
    D11: [
      {name:"크버상사 파트너즈 단체 팬미팅", description:"AGF 당일 입장권을 지참해 원하는 회차에 부스를 방문하세요. 참여 인원은 현장 혼잡도에 따라 제한될 수 있어요.", time:"12월 6일(일) 12:00·13:00·13:30·14:00·14:30·15:00·15:30·16:00·17:00", source:"https://x.com/creatorbus_/status/2121106029224317158"},
      {sale:true, name:"크버상사 PVC 사원증", description:"파트너즈 사원증 17종 중 원하는 디자인을 골라 구매할 수 있어요. 개당 8,000원이에요.", source:"https://x.com/creatorbus_/status/2122208044646097205"}
    ],
    D15: [
      {name:"원피스 쵸파 특별 일러스트 전시", description:"오다 에이치로가 국경없는의사회를 위해 그린 토니토니 쵸파 일러스트를 국내에서 처음 전시해요.", source:"https://www.playforum.net/news/articleView.html?idxno=635806"}
    ],
    D16: [
      {name:"세라픽 겨울 상점 소통 이벤트", description:"소속 아티스트를 만나는 겨울 상점 프로그램이에요.", time:"12월 4일(금)–6일(일) 10:30–17:30", source:segno},
      {sale:true, name:"세라픽 앨범·겨울 굿즈 판매", description:"세라픽 음반과 아크릴 스탠드, 캔배지 등 겨울 상점의 현장 상품을 판매해요.", source:segno}
    ],
    D17: [
      {name:"코스프레 무료 포토타임", description:"그린기린의 노블코믹스 굿즈 부스에서 코스어를 촬영할 수 있어요. 포토타임 이후에는 체키 촬영을 진행해요.", time:"12월 4–6일 매일 포토타임 15:00–16:00 / 체키 16:00–17:00", source:"https://x.com/mai_chan_cos/status/2122996136378343451"},
      {name:"관람객 퀴즈", description:"부스를 방문한 관람객이 현장 퀴즈에 참여할 수 있어요.", source:directory},
      {sale:true, name:"그린기린 노블코믹스 공식 굿즈", description:"아카데미에서 살아남기 등 노블코믹스 IP의 공식 상품을 판매해요.", source:directory}
    ],
    D19: [
      {name:"버튜버 실물 카드게임 체험", description:"네이버에서 체험회를 사전 예약하고 국내 버튜버 실물 카드로 게임을 플레이해 보세요.", source:"https://vo6tcg.com/#agf-play"},
      {name:"VO6 ON STAGE", description:"큐랑·니야·만디와 스페셜 게스트 오토카도 루키가 출연하고 새 버튜버를 공개해요.", time:"12월 4일(금) 11:45–12:30", location:"5A홀 블루 스테이지", source:"https://vo6tcg.com/#agf-stage"},
      {name:"AGF 한정 플레이매트", description:"큐랑, 니야, 이와 에고, 만디의 한정판 플레이매트를 판매해요.", sale:true, source:"https://vo6tcg.com/#agf-playmats"}
    ],
    D20: [
      {name:"코스어 주사위 대결", description:"코스어와 각각 두 번 주사위를 던져 합산 점수가 높은 쪽이 승리해요. 참가비는 1회 3,000원이에요.", source:mystic},
      {name:"코스어 포토타임·체키 촬영", description:"전속 코스어의 포토타임과 즉석사진 촬영 프로그램을 운영해요.", source:directory},
      {sale:true, name:"미스틱뮤즈 굿즈 판매", description:"전속 코스어의 포토카드와 포토북을 현장에서 판매해요.", source:directory}
    ],
    D21: [
      {name:"일러스트레이터 협업 카드 슬리브", description:"민화가 일러스트레이터와 함께 만든 한정 슬리브를 현장에서 선보여요.", source:directory}
    ],
    D22: [
      {sale:true, name:"카드하비 문방구 이치방쿠지·TCG", description:"이치방쿠지 17종과 TCG 박스·싱글 카드·서플라이를 판매해요.", source:"https://x.com/cardhobby_kr/status/2127609075882246346"}
    ],
    D23: [
      {name:"실시간 3D 모션캡처 시연", description:"배우가 광학식 마커를 착용하고 움직이면 3D 캐릭터가 실시간으로 따라 움직이는 모습을 볼 수 있어요.", source:directory}
    ],
    E01: [
      {sale:true, name:"아스트라에 오라티오 × 메가박스", description:"메가박스 부스에서 협업 팝콘통, 캔실링 음료, 코스터를 판매해요.", source:"https://x.com/MEGABOXon/status/2122192946426749287"}
    ],
    E02: [
      {name:"애니플러스 콜라보 카페", description:"마법소녀 마도카☆마기카, 리본 히어로, 카오스 제로 나이트메어를 테마로 한 메뉴를 주문할 수 있어요.", source:directory}
    ]
  };

  for (const booth of ["R01", "R02", "R03"]) {
    events[booth] = [{
      name:"갤럭시 스토어 리프레시존",
      description:"쉬면서 스마트폰을 무료로 충전할 수 있어요.",
      time:"12월 4일(금)–6일(일)", source:galaxy
    }];
  }
  window.AGF_EXHIBITOR_EVENTS = events;
  const galaxyEvent = "https://apps.samsung.com/a/GMPLaunch?action=each_event&url=https%3A%2F%2Fgmp.samsungapps.com%2Fresources%2F20261110063958%2FActivated%2Fhtml%2FMain%2Findex.html%3Ft%3Dprm";
  window.AGF_EXHIBITOR_SITES = {
    D02:"https://bushiroad.com/2026bushiroadexpo_korea_kr",
    D08:"https://www.babechat.ai/agf2026",
    D19:"https://vo6tcg.com/#agf-play",
    R01:galaxyEvent, R02:galaxyEvent, R03:galaxyEvent,
    R04:"https://astraeoratio.plaync.com/ko-kr/conts/agf2026",
    R05:"https://astraeoratio.plaync.com/ko-kr/conts/agf2026"
  };
})();
