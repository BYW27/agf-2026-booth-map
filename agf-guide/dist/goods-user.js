(() => {
  function item(type, name, terms, file, sheet) {
    return { type, distribution: type === "gift" ? "free" : undefined, name, terms, image: `assets/goods/${file}.webp`, source: `assets/${sheet}.png` };
  }

  const a14Gift = (name, terms, file) => item("gift", name, terms, `a14-${file}`, "a14-rewards");
  const a33Gift = (name, terms, file) => item("gift", name, terms, `a33-${file}`, "a33-gifts");
  const a33Sale = (name, terms, file) => item("sale", name, terms, `a33-${file}`, "a33-shop");

  window.AGF_USER_GOODS = {
    A14: [
      a14Gift("데롱데롱 아크릴 키링", "게임 시연 또는 인터랙션 존 가위바위보 참여. 두 미션 모두 키링이 보상이며, 디자인은 3종 중 랜덤입니다.", "acrylic-keyring"),
      a14Gift("박스 티슈", "미니게임 2종 중 1개 참여 · 3종 중 랜덤 1종", "tissue"),
      a14Gift("마우스 장패드", "스탬프 3개를 모은 뒤 인포메이션에서 수령", "desk-mat"),
      a14Gift("자이언트 서클백", "인포메이션에서 센터장 등록 완료 화면 제시 · 3종 중 랜덤 1종 · 행사 기간 중 1회 수령", "circle-bag"),
      a14Gift("L홀더", "인포메이션에서 공식 X 팔로우 또는 YouTube 구독 인증", "folder"),
    ],
    A33: [
      a33Gift("마법활동 키링", "스탬프 4개 기본 보상 · 디자인 랜덤 1종", "keyring"),
      a33Gift("렌티큘러 카드", "스탬프 4개 기본 보상 · 디자인 랜덤 1종", "lenticular"),
      a33Gift("스트링 백", "스탬프 4개 기본 보상", "drawstring"),
      a33Gift("인형 키링", "스탬프 4개 기본 보상", "doll-keyring"),
      a33Gift("특구청 명함 케이스", "스탬프 5개 이상 · 기본 4종에 추가", "card-case"),
      a33Gift("영지관리회 폴딩 카트", "스탬프 6개 이상 · 기본 4종과 명함 케이스에 추가, 스티커 제공", "cart"),
      a33Sale("티저아트북", "25,000원", "artbook"),
      a33Sale("2027 캘린더", "20,000원", "calendar"),
      a33Sale("아크릴 액자", "28,000원", "frame"),
      a33Sale("데스크 매트", "25,000원", "desk-mat"),
      a33Sale("캐릭터 캔 뱃지 (2종)", "각 6,000원", "badges"),
      a33Sale("하프컷 스티커 (2종)", "각 3,000원 · 2개 세트 5,000원 · 동일 종류 2개 조합 가능", "stickers"),
    ],
  };
})();
