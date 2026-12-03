(() => {
  const sega = "https://www.ggemguide.com/news/1585346/";
  const arc = "https://www.arcsystemworks.asia/bbs/board.php?bo_table=notice&wr_id=1008";
  const smilegate = "https://newsroom.smilegate.com/bbs/board.php?bo_table=news&wr_id=2411";
  const scon = "https://agf2026.scon.company/";
  const agatha = "https://x.com/Agatha_Kr__/status/2127317171462348877";
  const stacker = "https://x.com/Stacker_TCG/status/2126549890490900833";
  const silverRain = "https://x.com/SilverRainKR/status/2127333506879820079";
  const whif = "https://www.whif.io/events/agf-2026";
  const lastOrigin = "https://gall.dcinside.com/mgallery/board/view/?id=lastorigin&no=3197052";
  const bandori = "https://game.naver.com/lounge/BanG_Dream_Our_Notes/board/detail/8488723";
  const genie = "https://www.genie.co.kr/magazine/subMain?mgz_seq=16554";
  const outerplane = "https://x.com/OP_TWT_KR/status/2126526501105652213";

  function perk(name, terms, distribution, source, photo) {
    const item = {name, terms, distribution, source};
    if (photo) item.image = "assets/perks/" + photo + ".webp";
    return item;
  }

  window.AGF_GAME_PERKS = {
    A03: [
      perk("페르소나4 리바이벌 색박 포토카드", "게임 시연을 마치면 8종 중 랜덤 1장을 받습니다.", "free", sega),
      perk("메타포 판타지 소설풍 책자", "‘검의 시련’ 체험자에게 제공합니다. 책 안의 포스트카드 디자인은 랜덤입니다.", "free", sega),
      perk("호모 텐타 손수건", "‘검의 시련’ 체험자 중 일부에게 무작위로 추가 증정합니다.", "draw", sega),
      perk("P4R 뮤직 키링", "부스 미션에 참여해 스탬프 랠리를 완료하면 받습니다.", "free", sega),
      perk("홀로모델 체험판 포토카드", "부스 QR로 Steam에서 ‘페르소나4 리바이벌’을 찜 목록에 추가하세요.", "free", sega),
      perk("P4G 주인공 인형", "아틀러스 코리아 공식 X 팔로우 후 부스 사진을 #AGF_아틀러스 태그와 함께 게시하세요. 행사 종료 후 10명을 추첨합니다.", "draw", sega)
    ],
    A07: [
      perk("Fate/EXTRA Record 스티커·포스터·엽서", "한국어판 시연을 마치면 스티커 4종 중 1종과 포스터, 포스트카드를 함께 받습니다. 일일 수량 한정.", "free", arc),
      perk("마법사의 밤 포스터", "TYPE-MOON 일러스트 전시존을 관람한 방문객에게 배포합니다. 일일 수량 한정.", "free", arc)
    ],
    A09: [
      perk("고양이 인형", "현장 무료 인형뽑기 기계에서 성공하면 획득합니다.", "draw", "https://www.gamechosun.co.kr/webzine/article/view.php?from=articlelist&no=228144&page=6")
    ],
    A11: [
      perk("미래시 특별 리플릿", "미래시 코너를 방문한 관람객 전원에게 배포합니다.", "free", smilegate),
      perk("미래시 캐릭터 캔배지", "미래시 공식 X 팔로우와 게임 사전예약 두 가지를 완료하세요.", "free", smilegate),
      perk("새해 행운 키링", "미래시 스탬프 랠리의 특별 미션을 완료하면 받습니다.", "free", smilegate),
      perk("미래시 키오스크 가챠 경품", "키오스크에서 캐릭터 선정 가챠에 참여하면 추첨 대상이 됩니다. 경품에는 닌텐도 스위치 2, Pulsar 커스텀 키보드·마우스 세트, 캐릭터 담요가 있습니다.", "draw", smilegate)
    ],
    A13: [
      perk("SCON QUEST 키캡", "모카스피어·인챈터즈·SCON FICTION·TCG 라방·푸딩 AI·팬미팅 중 참여한 존에서 내 QR을 인증하세요. 집계 미션 1개면 키캡 1개, 2개면 2개, 3개 이상이면 4개입니다. 하루 한 번 보상 데스크에서 수령하며, 완료 기록은 자정에 초기화됩니다.", "free", scon),
      perk("리레볼루션 웹소설 북마크", "잭, 제미니, 오뉴, 아카이로 류의 낭독 4편을 이어서 모두 들으면 북마크 4종 중 랜덤 1종을 받습니다.", "free", scon + "notice"),
      perk("푸딩 AI 대화 영수증과 티켓", "캐릭터 36명 중 한 명과 대화를 마치면 대화가 인쇄된 영수증과 티켓 1장을 받습니다. 티켓은 이오몽·마로니·루시·박도나·아오토라 유키 중에서 선택합니다.", "free", scon + "notice"),
      perk("크리에이터 명함", "코스프레 포토타임에 선착순으로 배포하며, 준비한 명함이 소진되면 종료합니다.", "free", "https://x.com/SCON_Official/status/2127995508568502308"),
      perk("시루짱·수르짱 프로모 카드", "라방 카드 배틀 강습회 참가자는 ‘필요없어!’와 ‘안무연습’ 중 1장을 받습니다.", "free", "https://x.com/SCON_Official/status/2127679325071925252", "A13-lavang")
    ],
    A17: [
      perk("승리의 날개호 탑승권", "스탬프 미션 3개를 완료한 뒤 럭키 드로우 티켓을 제출해 추첨에 참여하세요. 당첨된 회차에 승선해 니케와 사진을 찍습니다. 매일 13:30–13:50, 14:50–15:30 두 차례 운영하며 탑승권 1매당 1회입니다.", "draw", "https://game.naver.com/lounge/nikke/board/detail/8516232")
    ],
    A18: [
      perk("핫팩과 가방", "스테퍼 레트로 부스에서 3만 원 이상 구매하면 받습니다.", "purchase", "https://x.com/Team_Tetrapod/status/2125146726579503128")
    ],
    A19: [
      perk("2027 하나미즈 달력", "현장 굿즈 가챠에 1회 이상 참여하면 1개를 받습니다. 캐릭터 일러스트 32장이 담긴 달력으로, 하루 100개씩 총 300개입니다.", "purchase", "https://x.com/sella_maid/status/2128122340617888048"),
      perk("하나미즈 수강생증 4종 세트", "현장 굿즈 가챠에 2회 이상 참여하면 캐릭터 4명의 수강생증을 한 장씩 받습니다.", "purchase", "https://x.com/sella_maid/status/2128113176940310921"),
      perk("10회 가챠 추가 특전", "현장 가챠 10회 이상 참여하면 달력과 수강생증 4종에 더해 굿즈 1개 자유 선택, 키링 1개, 특수 배지 4종을 받습니다. 성인용 구성품은 신분증을 지참하세요.", "purchase", "https://x.com/sella_maid/status/2128122340617888048")
    ],
    A20: [
      perk("아가타: 연옥 웰컴 굿즈", "부스 방문객에게 쇼핑백, 배지, 일러스트 굿즈 등을 배포합니다.", "free", agatha, "A20-welcome"),
      perk("아가타 아크릴 스탠드", "데모 시연 후 설문을 제출한 관람객에게 매일 선착순 50명, 각 1종을 증정합니다.", "free", agatha),
      perk("맘스터치 싸이버거 세트 기프티콘", "제한 시간 안에 챕터 1을 클리어하세요. 스피드런 최종 기록 상위 10명에게 1매씩 제공합니다.", "draw", agatha)
    ],
    A25: [
      perk("스탬프 룰렛 경품과 참가상", "스탬프 4개를 모아 직원에게 보여 주세요. 미션은 강습회 참가, 신규 플레이매트 구매, 제품 구매 또는 강습회 후기 SNS 인증(#스태커배틀), 디스코드 입장과 X 팔로우, 4만 원 이상 구매입니다. 참가상은 프로모션 팩 vol.1·vol.2 각 1팩. 룰렛 결과에 따라 로타벨라·라사라 SD 카드, BP01 부스터 박스, 스타터덱·프로모 슬리브, 란 카드슬리브 중 하나를 함께 받습니다. 재고 소진 시 종료.", "purchase", stacker, "A25-roulette"),
      perk("BP02 바운티 헌터 개봉 보너스", "부스터 팩 2탄 ‘디 아키텍트’ 1박스를 사서 부스에서 전부 개봉하세요. 당첨 등급별로 HI는 BP02 1카톤, ER은 반 카톤, MSP는 해당 스태커 SSP 세트, SSP는 랜덤 ASP 카드 1장입니다. 금·일 13:00–15:00, 토 13:00–14:30.", "purchase", stacker),
      perk("MAVAAM 작가 사인", "카엔 또는 에스텔 상품을 구매한 뒤 스탬프를 받아 참여합니다. 12/5(토) 14:30–15:30, 1인 최대 2회.", "purchase", stacker)
    ],
    A26: [
      perk("캐릭터 캔배지", "실버레인 공식 유튜브와 X를 모두 팔로우하고 인증하세요.", "free", silverRain, "A26-badge"),
      perk("캐릭터 아크릴 굿즈", "게임 시연 후 설문을 제출하면 아크릴 키링 또는 아크릴 스탠드 중 하나를 랜덤으로 받습니다.", "free", silverRain, "A26-acrylic"),
      perk("구글 기프트카드 3만 원권", "시연 설문 참여자 중 5명을 추첨합니다. 행사 종료 후 공식 X에 발표하고 당첨자에게 이메일로 안내합니다.", "draw", silverRain, "A26-giftcard")
    ],
    A30: [
      perk("위픽스 쇼핑백과 양면 엽서", "부스 방문 기본 보상입니다. 엽서는 9종 중 하나를 고릅니다.", "free", whif, "A30-visit"),
      perk("기존 회원 위픽스 포토카드 9종 세트", "행사 시작 전에 가입한 계정으로 로그인하고 현장 QR로 체크인하세요. 매일 선착순 100명(총 300명)에게 포토카드 세트와 5~50% 랜덤 할인 쿠폰을 증정합니다. 1인 하루 1회.", "free", whif, "A30-photo"),
      perk("위프 럭키드로우", "현장 미션 페이지에서 회원가입·성인 인증·마케팅 수신 동의 확인 후 직원 인증코드로 참여합니다. 미성년자는 별도 확인 절차가 있습니다. 추첨 경품은 티셔츠 2종 중 택1, 떡메모지, 캔배지 3종 중 랜덤 1종, 포토카드 9종 중 랜덤 2종입니다.", "draw", whif + "-mission", "A30-roulette"),
      perk("랭킹 올리브영 상품권", "부스 체험 미션을 마친 뒤 점수와 연락처를 등록하세요. 안내된 랭킹 경품은 1위 3만 원, 2위 2만 원, 3위 1만 원이며 당첨자에게 개별 연락합니다.", "draw", whif + "-trial", "A30-rank"),
      perk("SNS 인증 할인 쿠폰", "위프 로고 또는 구조물이 보이는 사진을 #WHIFxAGF2026 태그와 함께 공개 SNS·커뮤니티에 올리고 12/6 23:59까지 제출 양식을 작성하세요. 전원 5%, 추첨 5명에게 20% 쿠폰을 제공합니다. 1인 1회, 쿠폰 지급일까지 게시물 공개 유지.", "other", whif)
    ],
    A31: [
      perk("스토브 게임 할인 쿠폰 3종", "부스 방문 시 주희 애프터 스토리 10%(일반판·시크릿플러스), 인티 크리에이츠 타이틀 15% 중복, 스토브 스토어 전체 게임 15% 중복 쿠폰을 받습니다. 스토어 전체 쿠폰은 주희 애프터 스토리 상품에 사용할 수 없습니다.", "other", "https://store.onstove.com/ko/games/105062/community/11458/view?articleId=14652746", "A31-coupons")
    ],
    A32: [
      perk("라스트오리진 럭키 드로우", "ORVVIT 라스트오리진 공식 라운지 가입 화면을 이벤트 존 스태프에게 보여 주세요. 1인 1회 추첨합니다. 경품은 현장에서 공개하는 라스트오리진 굿즈와 스킨 소원권(1명)입니다. 소원권 당첨자는 제작할 스킨의 전투원과 콘셉트를 전달합니다.", "draw", lastOrigin),
      perk("특별 무대 참여 굿즈", "단체 가위바위보·퀴즈·미니 토크쇼·콘서트 맛보기 등 특별 이벤트 참여자에게 AGF 2026 판매 굿즈 일부를 선물합니다. 현장 한정 수량.", "free", lastOrigin)
    ],
    A34: [
      perk("프리 라이브 랜덤 스티커", "게임 화면을 보여주고 한국 공식 SNS를 팔로우한 뒤 원하는 곡과 난이도로 한 번 플레이하세요. 회차마다 1인 1회, 랜덤 1장.", "free", bandori, "A34-stickers"),
      perk("아워 노트 엽서", "프리 라이브에서 난이도와 관계없이 풀 콤보를 달성하거나, 게임 화면을 보여주고 앨범 재킷 퍼즐에 참가하면 1장을 받습니다. 퍼즐은 1인 하루 1회.", "free", bandori, "A34-postcard"),
      perk("아워 노트 포스터", "프리 라이브 난이도 27 이상 풀 콤보 또는 앨범 재킷 퍼즐 2분 30초 이내 완성 시 1장 추가.", "draw", bandori, "A34-poster"),
      perk("게임 아이템 교환 카드", "게임 화면을 스태프에게 보여준 뒤 지정 포토존에서 촬영하고 #아워노트AGF2026 #아워노트인증샷 태그로 X에 공개 게시하세요. 게시물을 확인받으면 카드 1장. 총 2,000장 한정. 한국 서버에서 게임 내 스티커, 미니 부스트 드링크 3개, 희망의 젬 10개, 코인 20,000개로 교환합니다.", "free", bandori, "A34-code"),
      perk("부스 무대 참가·달성 특전", "매일 무작위로 무대 참가자를 선정합니다. 10:30 라이브는 참여 시 스티커, 풀 콤보 시 엽서, 난이도 27 이상 풀 콤보 시 스티커·포스터·엽서 각 1장 추가. 12:30 곡 퀴즈는 참여 시 엽서, 3~4문제 정답 시 포스터, 전부 맞히면 3종 각 1장 추가. 15:30 협력·대결은 참여자 2명에게 엽서, 한 명만 풀 콤보면 그 참가자에게 포스터, 두 명 모두 풀 콤보면 각각 3종 1장씩 추가 증정합니다.", "draw", bandori),
      perk("밴드 투명 카드 VOL.1", "한 번에 5만 원 이상 결제 시 5종 중 랜덤 증정. 1회 결제당 최대 5장, 동일 디자인이 나올 수 있습니다. 총 600장 소진 시 종료.", "purchase", bandori, "A34-bandcard"),
      perk("와타세 유즈키 친필 사인 색지", "12/6(일) 블루 스테이지 토크·게임 플레이 현장 이벤트에서 받을 기회가 있습니다.", "draw", bandori)
    ],
    A35: [
      perk("니케 앨범 커버 엽서", "지니뮤직 코너에서 실물로 소장하고 싶은 니케 앨범에 투표하세요. 선착순으로 랜덤 디자인 엽서를 받습니다.", "free", genie),
      perk("타이틀별 음반 구매 특전", "지니뮤직 현장 구매자에게 구매한 타이틀에 해당하는 한정 특전을 제공합니다. 준비 수량 소진 시 종료.", "purchase", genie),
      perk("니케 쇼핑백", "지니뮤직에서 10만 원 이상 구매하면 타이틀별 특전에 더해 쇼핑백을 받습니다. 선착순 한정.", "purchase", genie, "A35-shopping"),
      perk("아우터플레인 방문 굿즈", "아우터플레인 코너를 방문하면 수령할 수 있습니다. 배포 수량 소진 시 종료.", "free", outerplane, "A35-visit"),
      perk("크리스마스 룰렛 경품", "공식 SNS 팔로우, 게임 다운로드, 부스 방문 사진을 #AGF2026 #아우터플레인AGF 태그로 게시한 뒤 룰렛에 1회 참여하세요. 코스어 체키 등 현장 경품을 받을 기회가 있습니다.", "draw", outerplane, "A35-roulette")
    ]
  };
})();
