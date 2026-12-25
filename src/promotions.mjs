// Official, unmodified brand-kit assets. Provenance: docs/promotion-assets.md.
export const promotions=[
 {id:'tools',name:'Everyday Tools',url:'https://tools.iamdenny.com/',image:'/promotions/tools-ko.png',width:1080,height:1080},
 {id:'games',name:'Denny Games',url:'https://games.iamdenny.com/ko/',image:'/promotions/games-ko.png',width:336,height:280},
 {id:'modutt',name:'MODU TT · 모두의핑퐁',url:'https://modutt.kr/',image:'/promotions/modutt-light.svg',width:300,height:250}
];
export function promotionBlock(lang,rest=''){
 const label={ko:'광고 · 함께 둘러보세요',en:'Promotion · More to explore',ja:'広告 · こちらもどうぞ'}[lang];
 return (lang==='ko'&&(rest===''||rest==='how-to-make/')?heroCards(lang,'squishy'):'')+'<aside class="promotions" aria-label="'+label+'"><p class="eyebrow">'+label+'</p><div class="promotion-grid">'+promotions.map(p=>{const url=new URL(p.url);url.search=new URLSearchParams({utm_source:'squishy_garden',utm_medium:'cross_promotion',utm_campaign:'craft_discovery'});return '<a class="promotion-banner" href="'+url.href.replaceAll('&','&amp;')+'" target="_blank" rel="sponsored noopener noreferrer" data-promotion="'+p.id+'"><img src="'+p.image+'" width="'+p.width+'" height="'+p.height+'" alt="'+p.name+' — '+({ko:'서비스 홍보 배너',en:'Korean promotional banner',ja:'韓国語の紹介バナー'}[lang])+'" loading="lazy" decoding="async"></a>'}).join('')+'</div></aside>';
}

const heroes = {
  squishy: { url: "https://squishy.iamdenny.com/", icon: "✿", name: { ko: "말랑모아 스퀴시 도안", en: "Squishy Garden templates", ja: "スクイーズ型紙", es: "Plantillas squishy" }, desc: { ko: "무료 인쇄 도안 890여 개", en: "890+ free printable templates", ja: "無料型紙890点以上", es: "Más de 890 plantillas gratis" } },
  print: { url: "https://print.iamdenny.com/", icon: "▦", name: { ko: "Denny Print 학습지", en: "Denny Print worksheets", ja: "Denny Print ワークシート", es: "Hojas Denny Print" }, desc: { ko: "빙고·학습지 무료 인쇄", en: "Free printable bingo & worksheets", ja: "ビンゴ・学習プリント無料", es: "Bingo y fichas gratis" } },
  spin: { url: "https://spin.iamdenny.com/", icon: "◎", name: { ko: "Denny Spin 룰렛", en: "Denny Spin wheel", ja: "Denny Spin ルーレット", es: "Ruleta Denny Spin" }, desc: { ko: "발표자·당첨자 뽑기 룰렛", en: "Pick a winner with a spin", ja: "抽選ルーレット", es: "Gira y elige ganador" } },
  bracket: { url: "https://bracket.iamdenny.com/", icon: "⑂", name: { ko: "Denny Bracket 대진표", en: "Denny Bracket maker", ja: "Denny Bracket トーナメント表", es: "Cuadro Denny Bracket" }, desc: { ko: "토너먼트 대진표 만들기", en: "Build a tournament bracket", ja: "トーナメント表を作成", es: "Crea un cuadro de torneo" } },
};
export function heroCards(lang, self) {
  const l = heroes.squishy.name[lang] ? lang : "en";
  const cards = Object.entries(heroes).filter(([id]) => id !== self).map(([id, h]) =>
    `<a class="hero-cross-card" href="${h.url}${l}/?utm_source=cross_banner&utm_medium=banner&utm_campaign=cross" target="_blank" rel="noopener noreferrer"><span class="hero-cross-icon">${h.icon}</span><span><strong>${h.name[l]}</strong><small>${h.desc[l]}</small></span><span>→</span></a>`).join("");
  return `<nav class="hero-cross" aria-label="${{ko:"함께 쓰면 좋은 서비스",en:"More free tools",ja:"あわせて使えるサービス",es:"Más herramientas gratis"}[l]}">${cards}</nav>`;
}

export function affiliateBlock(lang,config){
 if(!config.enabled||lang!=='ko')return '';
 const url=new URL(config.url);
 if(!config.channelRegistered||url.protocol!=='https:'||url.hostname!=='link.coupang.com'||!url.pathname.startsWith('/a/'))throw Error('Verified Coupang channel and issued link required');
 return '<aside id="supplies-ad" class="affiliate-supplies" aria-label="쿠팡 파트너스 광고"><p class="eyebrow">광고 · 쿠팡 파트너스</p><h2>종이 공방 준비물 살펴보기</h2><p>스퀴시 만들기 재료를 쿠팡에서 찾아보세요. 구매 전 상품 구성과 용도를 확인해 주세요.</p><p class="affiliate-disclosure">이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.</p><a class="button" href="'+url.href+'" target="_blank" rel="sponsored nofollow noopener noreferrer" data-promotion="coupang">쿠팡에서 준비물 보기 ↗</a></aside>';
}

export function affiliateCompact(lang,config,placement){
 if(!config.enabled||lang!=='ko')return '';
 const url=new URL(config.url);
 if(!config.channelRegistered||url.protocol!=='https:'||url.hostname!=='link.coupang.com'||!url.pathname.startsWith('/a/'))throw Error('Verified Coupang link required');
 return `<aside class="coupang-compact coupang-${placement}" aria-label="쿠팡 파트너스 광고"><div><small>광고 · 쿠팡 파트너스</small><h2>종이·테이프·솜, 준비물 챙기기</h2><p>만들 도안에 맞는 재료와 상품 구성을 확인해 주세요.</p></div><a class="button" href="${url.href}" target="_blank" rel="sponsored nofollow noopener noreferrer" data-promotion="coupang" data-placement="${placement}">쿠팡에서 준비물 보기 ↗</a><p class="affiliate-disclosure">이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.</p></aside>`;
}

export function affiliateRail(lang,config,placement){
 if(!config.enabled||lang!=='ko')return '';
 const url=new URL(config.url);
 if(!config.channelRegistered||url.protocol!=='https:'||url.hostname!=='link.coupang.com'||!url.pathname.startsWith('/a/'))throw Error('Verified Coupang link required');
 const copy=placement==='left'?['A4 종이와 색칠 도구','도안에 맞는 종이와 꾸미기 재료를 살펴보세요.']:['투명 테이프와 솜','붙이고 채울 재료의 구성과 용도를 확인해 보세요.'];
 return `<aside class="coupang-rail" aria-label="쿠팡 파트너스 광고 · ${placement}"><small>광고 · 쿠팡 파트너스</small><h2>${copy[0]}</h2><p>${copy[1]}</p><a class="button" href="${url.href}" target="_blank" rel="sponsored nofollow noopener noreferrer" data-promotion="coupang" data-placement="${placement}">준비물 살펴보기 ↗</a><p class="affiliate-disclosure">이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.</p></aside>`;
}
