(() => {
  const source = {
    B01:"https://game.naver.com/lounge/chzzk/board/detail/8457083",
    B02:"https://x.com/ANIPLUS_SHOP/status/2123718009717916081",
    B03:"https://x.com/daewonmedia_tv/status/2127682020407206351",
    B04:"https://x.com/animate_hongdae/status/2123703235026591789",
    B06:"https://x.com/ANIPLUSTV/status/2127953398125539568",
    B10:"https://biz.chosun.com/it-science/ict/2026/11/13/GYQZTFC32ZBWDJFG6TZXIF6QOY/",
    C03:"https://x.com/dnc_comics/status/2124669335469961708",
    C07:"https://x.com/hanlimsa01/status/2125159442891395205",
    C08:"https://x.com/SomyMedia/status/2125506844147978593",
    C10:"https://x.com/VLooM_Corp/status/2125410247825379684",
    C13:"https://x.com/amiami_k_event/status/2126239777569870243",
    D05:"https://x.com/nijisanji_app/status/2112502875020808486",
    D07:"https://m.kbench.com/?q=node%2F283805",
    D08:"https://www.babechat.ai/agf2026",
    D09:"https://www.ipnn.co.kr/news/articleView.html?idxno=418501",
    D11:"https://x.com/creatorbus_/status/2122208044646097205",
    D15:"https://www.playforum.net/news/articleView.html?idxno=635806",
    D16:"https://x.com/studio_segno/status/2124071529273299348",
    D19:"https://vo6tcg.com/#agf-photocard",
    D20:"https://x.com/mymu_cos/status/2127730117413876062",
    D22:"https://x.com/cardhobby_kr/status/2127609075882246346"
  };
  const hashtag = "#AGF_KOREA_2026 #극장판귀멸의칼날무한성편제1장 #AGF_KOREA_애니플러스";
  const raffle = "도서 등 현장 구매 5만 원당 당일 추첨권 1장. 16:00에 현장 추첨.";
  const amnibus = "해당 작품 상품 3만 원 이상 구매 시 랜덤 1장. 결제 1건당 1장, 특전 재고 소진 시 종료.";
  const entries = {
    B01:[
      ["free","AGF 스페셜 타포린 백팩·캐릭터 티켓 6종","네이버웹툰 부스의 현장 이벤트 참여 기념품. 신청자 대상 스트리머 이벤트와 별도로 일반 관람객도 참여할 수 있어요."]
    ],
    B02:[
      ["purchase","걸즈 밴드 크라이 클리어 시트","애니플러스 자판기에서 걸즈 밴드 크라이 사이다 캔 드링크(7,000원) 구매 시 9종 중 랜덤 1종."]
    ],
    B03:[
      ["purchase","최애의 아이 포스트카드",amnibus,"b03-oshi"],
      ["purchase","윈드 브레이커 포스트카드",amnibus,"b03-wb"],
      ["purchase","은혼 포스트카드",amnibus,"b03-gintama"]
    ],
    B04:[
      ["purchase","봇치 더 록! 클리어 카드","12월 4–6일 B04에서 봇치 더 록! 관련 상품 구매 금액 3만 원당 1장. 디자인 1종.","b04-card"]
    ],
    B06:[
      ["free","무한성편 포스트카드","부스 포토존 사진 1장 이상을 공개 X 또는 인스타그램에 올리고 수령처에서 게시물을 제시하세요. 7종 중 랜덤 1장, 행사 중 1인 1회 선착순. 필수 해시태그 "+hashtag,"b06-postcard"],
      ["free","무한성편 카드 스티커","같은 SNS 인증에서 포토존 사진 2장 이상을 올리면 포스트카드와 카드 스티커를 모두 받아요. 사진을 한 게시물에 함께 올려도 돼요. 스티커 3종 중 랜덤 1장, 행사 중 1인 1회 선착순.","b06-sticker"]
    ],
    B10:[
      ["draw","크런치롤 굿즈·구독권 추첨","크런치롤 앱 다운로드, 공식 SNS 팔로우, 부스 체험 등의 스탬프를 모으면 추첨에 참여할 수 있어요."]
    ],
    C03:[
      ["free","둘이서 버스 작가 사인·코멘트 일러스트 카드","둘이서 버스 코너에서 찍은 인증샷을 #둘이서_버스 태그와 함께 SNS에 게시한 뒤 스태프에게 보여주세요. 현장 상황에 따라 조기 종료.","c03-card"],
      ["free","상처와 붕대·오와 바둑 양면 L홀더","상처와 붕대·오와 바둑 코너를 방문하면 받을 수 있어요.","c03-lfolder"],
      ["free","둘이서 버스 1화 미리보기 소책자","둘이서 버스 코너 방문 기념으로 증정해요.","c03-book"]
    ],
    C07:[
      ["purchase","금요일 1등 · 명조: 워더링 웨이브 아트웍스","12월 4일(금). "+raffle+" 2등은 리버스 1999 설정집 Vol.1, 3등은 아주르 레인 8주년 일러스트북.","c07-fri"],
      ["purchase","토요일 1등 · JOHN KAFKA 그래픽 집업 후디","12월 5일(토). "+raffle+" 2등은 명일방주 설정집 Vol.4, 3등은 블루 아카이브 아트웍스 Vol.4.","c07-sat"],
      ["purchase","일요일 1등 · Ran9u 친필 일러스트보드(A3)","12월 6일(일). "+raffle+" 2등은 걸즈 밴드 크라이 팬북, 3등은 니케 설정집.","c07-sun"]
    ],
    C08:[
      ["purchase","비스크 돌 박스판 Vol.1 한정 코롯토","AGF 현장에서 Vol.1을 10% 할인가 63,000원에 구매하면 증정. 특전 소진 시 종료.","c08-1"],
      ["purchase","비스크 돌 박스판 Vol.2 한정 코롯토","AGF 현장에서 Vol.2를 10% 할인가 63,000원에 구매하면 증정. 특전 소진 시 종료.","c08-2"],
      ["purchase","비스크 돌 박스판 Vol.3 한정 코롯토","AGF 현장에서 Vol.3을 10% 할인가 72,000원에 구매하면 증정. 특전 소진 시 종료.","c08-3"]
    ],
    C10:[
      ["other","블룸 가라폰 경품","부스 가라폰에 피규어(12cm), 강화유리 마우스패드, 장패드(900×400), 미니 피규어 또는 포인트 키캡, 포토카드가 걸려 있어요. 참가 비용은 공지에 기재되지 않았어요."]
    ],
    C13:[
      ["purchase","홀로라이브 브로마이드","홀로라이브 관련 상품 구매 금액 25,000원당 6종 중 랜덤 1장. 사쿠라 미코 CD ‘Blooming Cinderella’ 음반은 대상에서 제외돼요.","c13-bromide"]
    ],
    D05:[
      ["free","니지산지 한정 굿즈 룰렛","부스 룰렛에 참여하면 행사 한정 특전을 랜덤으로 받습니다. 현장 설문에도 참여하면 룰렛을 한 번 더 돌릴 수 있습니다."]
    ],
    D07:[
      ["draw","리전 모니터·스티커·기프티콘 추첨","노트북·태블릿 체험, 리전 퀴즈, 공식 SNS 팔로우 등 부스 스탬프 미션을 완료하고 경품을 뽑아요. 모니터, 노트북 스티커, 치킨·편의점 기프티콘 등이 경품이에요."]
    ],
    D08:[
      ["free","물에 닿으면 드러나는 포토카드","베이비챗 부스 방문 시 3종 중 랜덤 1장.","d08-card"],
      ["free","베이비즈 스티커팩","베이비챗 부스 방문객에게 캐릭터 스티커 5종 세트를 증정해요.","d08-stickers"],
      ["draw","베이비챗 럭키드로우 쿠폰","현장 배포 쿠폰으로 럭키드로우 경품에 도전할 수 있어요.","d08-draw"]
    ],
    D09:[
      ["free","SOOP 방문 기념 엽서","SOOP 부스를 찾은 모든 관람객에게 증정해요."],
      ["free","스트리머 투명 포토카드","현장 SNS 인증과 SOOP 회원 인증 이벤트에 참여하면 28종 중 랜덤 1장을 받아요."],
      ["draw","신규 회원 추가 추첨","12월 SOOP 신규 가입자임을 현장에서 인증하면 추가 추첨 기회를 받아요. AGF 참가 기념 단체 굿즈와 스트리머별 개인 굿즈가 경품이에요."]
    ],
    D11:[
      ["free","크리에이터버스 파트너즈 쇼핑백","파트너즈 공식 X 계정(@creatorbus_) 팔로우 화면을 부스에서 인증하세요. 하루 1인 1개, 한정 수량. 다른 날 다시 참여할 수 있어요.","d11-shopper"]
    ],
    D15:[
      ["free","쵸파 포토카드·스티커","국경없는의사회 부스 방문객 모두에게 증정해요."],
      ["free","쵸파 반창고 세트","국경없는의사회 활동에 관한 현장 퀴즈 미션을 성공하면 받을 수 있어요."]
    ],
    D16:[
      ["draw","세라픽 겨울 상점 MD 가챠 1회","하노코·코롯의 치지직과 유튜브 채널 총 4개를 팔로우하고 스태프에게 인증하세요. 채널당 토큰 1개, 토큰 4개로 가챠 1회. 1인당 1회.","d16-gacha"]
    ],
    D19:[
      ["free","VO6 AGF 기념 포토카드","시즌 1 멤버와 신규 멤버가 함께한 실물 카드 무료 배포. 배포 시간·수량·세부 수령 조건은 추후 안내 예정이에요.","d19-card"]
    ],
    D20:[
      ["free","미스틱뮤즈 보딩 패스","미스틱뮤즈 공식 X를 팔로우하면 7종 중 랜덤 1종. 매일 선착순이며 소진 시 종료.","d20-pass"],
      ["free","미스틱뮤즈 AGF 한정 핫팩","미스틱뮤즈 공식 X 팔로우 후 수령. 매일 선착순, 핫팩 1종.","d20-hot"],
      ["free","미스틱뮤즈 AGF 한정 키링","미스틱뮤즈 공식 X 팔로우 후 수령. 매일 선착순 30명.","d20-key"]
    ],
    D22:[
      ["free","카드하비 문방구 룰렛 경품","카드하비 인스타그램을 팔로우하면 꽝 없는 무료 룰렛에 참여할 수 있어요. 준비된 경품 소진 시 종료.","d22-roulette"]
    ]
  };
  window.AGF_EXHIBITOR_PERKS = Object.fromEntries(Object.entries(entries).map(([id,items]) => [
    id, items.map(([distribution,name,terms,thumbnail]) => ({
      name, terms, distribution, source:source[id],
      ...(thumbnail ? {image:"assets/perks/"+thumbnail+".webp"} : {})
    }))
  ]));
})();
