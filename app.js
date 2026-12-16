const exampleData=[
{type:'works',slug:'dashboard',cat:'UX/UI',title:'복잡한 정보를 읽는 방법',summary:'공공 관제 대시보드의 정보 구조와 사용자 경험에 대한 탐구.',art:0,date:'',body:[['Overview','공공 관제 환경에서 중요한 정보를 빠르게 이해할 수 있는 화면을 고민하는 프로젝트 예시입니다.'],['Problem','정보의 중요도와 상태가 명확하지 않으면 판단에 어려움이 생길 수 있습니다.'],['Approach','사용자 흐름을 관찰하고 정보 그룹과 시각적 위계를 검토합니다.'],['Outcome & Reflection','실제 작업 이미지, 역할 및 검증 결과는 공개 가능 범위를 확인한 뒤 등록합니다.']]},
{type:'works',slug:'huddling',cat:'Side Project',title:'Huddling Club',summary:'긴 글을 읽다가 흐름을 잃는 순간을 위한 읽기 경험 실험.',art:1,date:'2026',body:[['Overview','긴 글을 읽는 과정에서 집중이 흐트러지고 앞부분을 다시 읽게 되는 경험을 탐구하는 개인 프로젝트입니다.'],['Research','설문과 인터뷰를 통해 읽기 환경과 맥락 복귀에 대한 문제를 탐색합니다.'],['Approach','읽던 위치와 맥락으로 돌아가기 쉬운 웹뷰어를 구상합니다.'],['Reflection','진행 중인 프로젝트이며 실제 성과는 검증 후 기록합니다.']]},
{type:'works',slug:'winter',cat:'Creative',title:'유정풍경 — 겨울',summary:'마음이 있는 것들이 모이는 풍경. 독립 만화 창작.',art:2,date:'2026',body:[['Overview','관계와 기다림을 소재로 한 흑백 만화 창작 프로젝트입니다.'],['Approach','짧은 이야기와 절제된 화면으로 감정의 간극을 표현합니다.'],['Reflection','작품과 제작 과정은 공개용 원고가 준비되면 추가합니다.']]},
{type:'journal',slug:'questions',cat:'Insight',title:'칸새, 함께 만들고 서로의 작품을 바라보는 경험',summary:'명함 만들기, 게임잼, 전시와 회지 제작에서 발견한 창작의 즐거움.',date:'예시 글',body:[['경험','칸새 만화 동아리 활동 후기의 초안 자리입니다.'],['발견','다른 창작자의 아이디어와 작품을 보며 얻은 관점, 좋았던 점과 아쉬웠던 점을 기록할 예정입니다.']]},
{type:'journal',slug:'learning',cat:'Study',title:'성남 AI 캠프 참여 회고',summary:'교육 프로그램에서 배운 내용과 실습, 적용 경험을 기록하는 글.',date:'예시 글',body:[['학습','실제 교육 내용과 실습 과정을 추가할 예정입니다.'],['적용과 회고','배운 점, 적용 사례와 한계를 기록합니다.']]},
{type:'journal',slug:'record',cat:'Reflection',title:'나는 코드를 짜고, 개발자는 디자인을 한다.',summary:'AI로 흐려지는 직무의 경계와 디자이너의 정체성에 관한 고찰.',date:'예시 글',body:[['직무의 경계','AI 시대에 직무의 경계가 흐려지면서 느끼는 불편함과 정체성에 대한 질문을 다룰 예정입니다.'],['나의 질문','나의 직무 확장과 타인의 직무 확장을 다르게 받아들이는 이유를 탐구합니다.']]},
{type:'journal',slug:'exhibition',cat:'Insight',format:'Photo Note',title:'전시를 바라보는 여러 가지 시선',summary:'전시 관람 기록의 형태를 탐색하다.',art:3,date:'예시 기록',body:[['전시 회고','전시명, 관람일, 장소, 기획 의도와 인상 깊은 작품을 기록할 수 있는 템플릿입니다.']]},
{type:'journal',slug:'visual',cat:'Insight',format:'Photo Note',title:'선과 면의 기록',summary:'형태를 관찰하는 작은 연습.',art:4,date:'예시 기록',body:[['Visual Note','드로잉 및 시각적 탐구를 이미지와 짧은 문장으로 기록합니다.']]},
{type:'journal',slug:'inspiration',cat:'Insight',format:'Photo Note',title:'작은 인쇄물의 감각',summary:'색과 조형, 종이 위의 여백.',art:5,date:'예시 기록',body:[['Inspiration','독립출판물과 그래픽 디자인에서 발견한 영감을 모으는 공간입니다.']]},
{"type":"journal","cat":"Study","format":"Case Study","content_type":"case_study","related_project_id":"dashboard","slug":"dashboard-case","title":"관제 화면에서 중요한 정보를 빠르게 찾는 방법","summary":"정보 그룹과 시각적 위계에 관한 탐구.","date":"예시 글","body":[["문제","정보의 중요도와 상태를 구분하는 관제 경험을 탐구합니다."],["설계와 검증","공개 가능한 자료와 검증 결과를 확인한 뒤 추가할 예정입니다."]]},
{"type":"journal","cat":"Study","format":"Case Study","content_type":"case_study","related_project_id":"huddling","slug":"huddling-case","title":"긴 글을 읽다가 맥락을 잃는 순간","summary":"반복 읽기 문제에 대한 리서치와 웹뷰어 설계.","date":"예시 글","body":[["문제","집중 이탈과 앞부분으로 돌아가는 경험을 탐구합니다."],["리서치와 설계","설문·인터뷰를 바탕으로 읽기 맥락 복귀를 돕는 방향을 탐색합니다."],["검증","진행 중인 실험이며 효과는 아직 검증되지 않았습니다."]]},
{"type":"journal","cat":"Study","format":"Case Study","content_type":"case_study","related_project_id":"winter","slug":"winter-case","title":"짧은 만화로 관계의 간극을 표현하는 방법","summary":"스토리텔링과 콘티 설계에 관한 창작 기록.","date":"예시 글","body":[["탐구","짧은 이야기와 절제된 화면으로 감정을 전달하는 방법을 고민합니다."],["다음 단계","공개 가능한 원고와 제작 과정을 준비합니다."]]}
];
const data = [
  {
    type: 'works',
    slug: 'remind-of',
    cat: 'Side Project',
    title: '리마인도프 (Remind of)',
    summary: '리마인도프는 여행 사진과 짧은 메모를 바탕으로 내 글투가 담긴 기록집을 만드는 프로젝트입니다. 사진을 찍기 전후에 무슨 일이 있었는지, 그날 무엇이 가장 기억에 남았는지를 글에 담고 싶었습니다.',
    date: '2026',
    meta: {
      role: '1인 프로젝트 · 기획, 디자인, 개발, 사용자 테스트',
      period: '2026년 8~10월',
      status: '개선본 구현 및 소규모 테스트 완료',
    },
    body: [
      ['발견한 문제', '일본 여행 사진으로 만든 첫 글은 상 위의 음식과 음료를 나열하다가 여행과 관계없는 블로그 문장으로 끝났습니다. 사진에 누가 함께 갔는지, 무엇이 가장 기억에 남았는지는 담겨 있지 않았습니다. 성남 AI 캠프 데모데이에서 사진마다 메모를 붙이면 그날의 맥락이 살아날 것이라는 의견을 받았습니다.'],
      ['내가 맡은 일과 주요 결정',
        '사진마다 짧은 메모를 남기고, 글을 쓸 때 메모부터 반영하도록 설계했습니다. 누구와 함께였는지, 무엇이 기억에 남았는지처럼 사진에서 읽기 어려운 정보는 기록을 만드는 사람이 직접 남길 수 있게 했습니다.',
        '평소 글에서 글투의 특징을 뽑아 쓰도록 설계했습니다. 글을 쓴 뒤에는 반복되는 표현을 확인하는 검토 단계를 뒀습니다. 한 페이지 안에서 겹치는 표현과 여러 페이지에 걸쳐 반복되는 표현을 각각 점검하도록 구현했습니다.'],
      ['결과물', '평소에 쓴 글로 자신의 글투를 확인한 뒤, 사진과 메모를 넣어 한 권의 기록집을 만들 수 있습니다. 일본 여행 예시에서는 음식 이름을 나열하던 글에 친구와 저녁에 편의점에 들른 일과 당고가 특히 맛있었다는 기억이 담겼습니다.'],
      ['결과와 근거',
        '지인 5명에게 직접 기록집을 만들어 보고 완성된 글을 평가해 달라고 했습니다. 선택형 테스트에서 5명 중 4명이 “이 글 꽤 나다워요”를 골랐습니다. 지인 5명만 참여한 소규모 테스트였으므로, 이 결과를 전체 사용자의 반응으로 일반화하기는 어렵습니다.',
        '성남 AI 캠프 성과교류회에서 우수 교육생으로 선정됐습니다.'],
    ],
  },
  {
    type: 'journal',
    slug: 'remind-of-photo-notes',
    cat: 'Study',
    title: '사진만 보고는 알 수 없었던 당고 이야기',
    summary: '일본 여행 사진에 메모를 붙이자 음식 목록에 친구와 편의점에 들렀던 저녁의 기억이 담기기 시작했다.',
    date: '2026-12-16',
    related_project_id: 'remind-of',
    body: [
      ['',
        '일본 여행 사진 한 장으로 글을 쓰게 해 봤다. 사진에는 음료와 꼬치, 튀김과 당고가 있었다. 첫 문장은 사진에 보이는 대로였다.',
        {quote: '테이블 위에 음료랑 꼬치랑 튀김이 놓여 있었다.'},
        '글 끝에는 다른 글에서 가져온 문장이 붙었다. 그날 누구와 편의점에 갔는지, 음식 중에 뭐가 가장 맛있었는지는 어디에도 없었다.'],
      ['사진에 메모를 붙여 봤다',
        '리마인도프를 만들면서 사진과 평소 글투를 바탕으로 여행 기록집을 엮어 보고 있었다. 데모데이에서 사진마다 메모를 붙여 보라는 의견을 듣고, 같은 사진에 짧은 메모를 더했다. 5월에 친구와 일본을 여행했고, 저녁에 편의점에 들렀고, 당고가 특히 맛있었다는 내용이었다.',
        '메모를 먼저 반영하도록 바꾼 뒤, 글은 친구와 편의점에 들른 저녁 이야기로 시작했다. 당고는 테이블 위에 놓인 음식 중 하나에서 글쓴이가 다시 먹고 싶어 하는 음식이 됐다.',
        {quote: '당고가 진짜 최고였어용 쫀득쫀득 달달해서 또 먹구 싶당~!'},
        '다음에는 이 장면을 남기는 데 메모 한 줄이면 충분할지 살펴보고 싶다. 두 글을 읽고 그날의 기억이 느껴진 순간이 있었다면, 어느 대목이었나요?'],
    ],
  },
  ...exampleData.map(item => ({...item, isExample: true})),
];
const config={works:{name:'Works',desc:'내가 만든 것. Selected projects and independent experiments.',cats:['All','UX/UI','Side Project','Creative']},journal:{name:'Journal',desc:'생각하고, 경험하고, 배우는 과정의 기록.',cats:['All','Reflection','Insight','Study']}};
const main=document.querySelector('main'),menu=document.querySelector('#menu'),nav=document.querySelector('#nav'); let filters={works:'All',journal:'All'},view='Grid';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const motif=`<svg class="motif" viewBox="0 0 180 180" aria-hidden="true"><rect x="0" y="0" width="86" height="86" fill="#405D8C"/><rect x="22" y="22" width="42" height="42" fill="white"/><circle cx="137" cy="43" r="43" fill="#C74740"/><path d="M0 94H86V180H0Z" fill="#ADA0C5"/><path d="M0 180L86 94V180Z" fill="white"/><circle cx="137" cy="137" r="43" fill="#ADA0C5"/><circle cx="137" cy="137" r="20" fill="white"/></svg>`;
function art(i){let shapes=[`<rect width="480" height="360" fill="#E9EDF4"/><rect x="40" y="60" width="400" height="240" fill="white"/><rect x="40" y="60" width="82" height="240" fill="#405D8C"/><g fill="#E9EDF4"><rect x="137" y="75" width="90" height="56"/><rect x="237" y="75" width="90" height="56"/><rect x="337" y="75" width="90" height="56"/><rect x="137" y="145" width="290" height="140"/></g><path d="M150 254L190 210 225 230 270 177 320 216 365 165 415 185" fill="none" stroke="#405D8C" stroke-width="5"/><g fill="white"><rect x="52" y="84" width="50" height="5"/><rect x="52" y="104" width="40" height="5"/></g>`, `<rect width="480" height="360" fill="#405D8C"/><rect x="107" y="40" width="266" height="280" fill="white"/><text x="132" y="85" font-family="sans-serif" font-size="25" font-weight="600">Huddling Club.</text><rect x="132" y="107" width="212" height="38" fill="#E9EDF4"/>${Array.from({length:9},(_,j)=>`<rect x="132" y="${162+j*14}" width="${j%3===0?160:210}" height="3" fill="#999"/>`).join('')}<rect x="128" y="213" width="220" height="14" fill="#ADA0C5" opacity=".5"/>`, `<rect width="480" height="360" fill="#e8e8e8"/><rect x="130" y="25" width="220" height="310" fill="white" stroke="#171717"/><text x="240" y="74" text-anchor="middle" font-size="24" fill="#171717">유정풍경</text><text x="240" y="99" text-anchor="middle" font-size="13">— 겨울 —</text><g fill="none" stroke="#171717" stroke-width="2"><rect x="150" y="125" width="85" height="85"/><rect x="245" y="125" width="85" height="85"/><rect x="150" y="220" width="85" height="85"/><rect x="245" y="220" width="85" height="85"/><circle cx="192" cy="167" r="23"/><path d="M255 195Q280 135 319 185M158 290L224 240M255 290Q280 220 320 280"/></g>`, `<rect width="480" height="360" fill="#F1EDF5"/><rect x="68" y="38" width="344" height="284" fill="white"/><rect x="92" y="61" width="125" height="238" fill="#171717"/><circle cx="154" cy="164" r="45" fill="#ADA0C5"/><rect x="235" y="61" width="153" height="112" fill="#C74740"/><path d="M235 299L388 185V299Z" fill="#405D8C"/>`, `<rect width="480" height="360" fill="#F4F4F4"/><rect x="80" y="35" width="320" height="290" fill="white"/><g stroke="#171717" fill="none" stroke-width="3"><path d="M110 260Q150 40 240 175T370 95M120 280Q215 80 355 260M120 100Q250 330 360 120"/><circle cx="240" cy="180" r="105"/></g>`, `<rect width="480" height="360" fill="#ADA0C5"/><rect x="125" y="30" width="230" height="300" fill="#fff"/><text x="145" y="62" font-size="12" font-family="monospace">OBJECTS / VOL. 01</text><circle cx="185" cy="130" r="40" fill="#C74740"/><rect x="233" y="90" width="85" height="85" fill="#405D8C"/><path d="M145 190H318V275H145Z" fill="#ADA0C5"/><circle cx="232" cy="232" r="29" fill="white"/>`];return `<div class="cover"><svg viewBox="0 0 480 360" preserveAspectRatio="xMidYMid meet" role="img" aria-label="직접 제작한 예시 그래픽, 실제 작업 이미지 아님">${shapes[i]||shapes[5]}</svg></div>`}
function link(d){return '#/'+d.type+'/'+d.slug}
function card(d) {
  const title = `<span class="label">${esc(d.title)}</span><span aria-hidden="true">↗</span>`;
  const cover = d.art === undefined
    ? `<div class="cover title-cover">${title}</div>`
    : `${art(d.art)}<div class="card-title">${title}</div>`;
  return `<a class="card ${d.type}" href="${link(d)}">${cover}<div class="meta"><i class="dot"></i>${esc(d.cat)}${d.date?' · '+esc(d.date):''}</div></a>`;
}
function row(d){return `<a class="journal-row journal" href="${link(d)}"><span class="category">${esc(d.cat)}${d.content_type==='case_study'?' · Case Study':''}</span><div class="article-title">${d.art!==undefined?`<div class="journal-thumb">${art(d.art)}</div>`:''}<span class="label">${esc(d.title)}</span><p>${esc(d.summary)}</p></div><span class="meta">${esc(d.date)}</span><span class="arrow" aria-hidden="true">↗</span></a>`}
function section(type,num,title,content){return `<section class="section ${type}"><div class="section-head"><span class="index">${num} /</span><h2>${title}</h2><a class="textlink" href="#/${type}">View all ↗</a></div>${content}</section>`}
function home(){return `<section class="hero"><div><div class="eyebrow">Independent personal archive / 2026</div><h1>Observe.<br>Think.<br>Make.</h1><p>관찰하고, 질문하고, 만드는 사람의 기록.</p></div><div class="hero-side">${motif}<a class="textlink" href="#/works">Explore Works ↗</a></div></section>${section('works','01','Selected Works',`<div class="grid featured">${data.filter(d=>d.type==='works').slice(0,3).map(card).join('')}</div>`)}${section('journal','02','Latest Journal',data.filter(d=>d.type==='journal').slice(0,5).map(row).join(''))}<section class="section intro"><h2>Good questions.<br>Better experiences.</h2><div><p>디자인과 일상, 그 사이에서 발견한 것들을 기록합니다. 작업과 생각이 조금씩 쌓여가는 독립적인 공간입니다.</p><a href="#/about">About & Contact ↗</a><p class="demo-note">Prototype v0.7 · 일부 콘텐츠는 예시입니다.</p></div></section>`}
function listing(type){const c=config[type],items=data.filter(d=>d.type===type&&(filters[type]==='All'||d.cat===filters[type]));return `<section class="section ${type}"><div class="page-head"><div class="eyebrow">Index / ${c.name}</div><h1>${c.name}.</h1><p>${c.desc}</p>${type==='journal'?'<p class="meta">Reflection — 내면과 가치관 · Insight — 경험에서 얻은 발견 · Study — 학습·탐구·Case Study</p>':''}</div><div class="toolbar"><div class="filters" aria-label="카테고리 필터">${c.cats.map(cat=>`<button data-filter="${cat}" aria-pressed="${filters[type]===cat}">${cat}</button>`).join('')}</div>${type==='works'?`<div class="switch" aria-label="보기 방식">${['Grid','List'].map(v=>`<button data-view="${v}" aria-pressed="${view===v}">${v}</button>`).join('')}</div>`:''}</div><div class="meta" aria-live="polite">${items.length} items</div>${!items.length?'<p class="empty">등록된 콘텐츠가 없습니다.</p>':type==='journal'?items.map(row).join(''):type==='works'&&view==='List'?items.map((d,i)=>`<a class="list-card" href="${link(d)}"><span class="index">0${i+1}</span><span class="label">${esc(d.title)}</span><span class="meta">${esc(d.cat)}</span><span class="arrow">↗</span></a>`).join(''):`<div class="grid ${type}" style="margin-top:20px">${items.map(card).join('')}</div>`}</section>`}
function relatedJournal(d) {
  const items = data.filter(item => item.type === 'journal' && item.related_project_id === d.slug);
  if (!items.length) return '';

  const title = items.every(item => item.content_type === 'case_study') ? 'Related Case Studies' : 'Related Journal';
  return `<section class="related-studies journal">
    <div class="eyebrow">CONTINUE READING / JOURNAL</div>
    <h2>${title}</h2><p>이 작업이 만들어지기까지의 탐구와 의사결정 과정.</p>
    ${items.map(row).join('')}
  </section>`;
}
const projectMeta={dashboard:{role:'UX/UI Designer',status:'공개 자료 준비 중',features:'관제 화면 · 정보 구조 · 시각적 위계'},huddling:{role:'개인 프로젝트 / Product Design',status:'진행 중 · 효과 미검증',features:'읽기 웹뷰어 · 문단 탐색 · 맥락 복귀'},winter:{role:'개인 창작 / 스토리·작화',status:'공개용 원고 준비 중',features:'흑백 만화 · 콘티 · 시각적 스토리텔링'}};
function renderBody(sections) {
  return sections.map(([heading, ...blocks]) => {
    const title = heading ? `<h2>${esc(heading)}</h2>` : '';
    const content = blocks.map(block => typeof block === 'string'
      ? `<p>${esc(block)}</p>`
      : `<blockquote><p>${esc(block.quote)}</p></blockquote>`).join('');
    return title + content;
  }).join('');
}

function workDetail(d) {
  const meta = d.meta ?? projectMeta[d.slug] ?? {};
  const next = data.find(item => item.type === 'works' && item !== d);
  const content = d.isExample
    ? `<h2>Project overview</h2><p>${esc(d.body[0][1])}</p><h2>Highlights</h2><p>${esc(meta.features || '')}</p><p class="note">실제 작업물 및 검증된 성과는 공개 가능 범위를 확인한 뒤 등록합니다.</p>`
    : renderBody(d.body);
  return `<article class="detail works showcase">
    <a class="back" href="#/works">← Works</a>
    <div class="eyebrow">${esc(d.cat)} / Project</div>
    <h1>${esc(d.title)}</h1><p class="lead">${esc(d.summary)}</p>
    <dl class="project-meta">
      <div><dt>Role</dt><dd>${esc(meta.role || '확인 예정')}</dd></div>
      <div><dt>${meta.period ? 'Period' : 'Year'}</dt><dd>${esc(meta.period || d.date || '확인 예정')}</dd></div>
      <div><dt>Status</dt><dd>${esc(meta.status || '확인 예정')}</dd></div>
    </dl>
    ${d.art === undefined ? '' : `<figure class="showcase-figure">${art(d.art)}<figcaption>예시 그래픽 — 실제 작업 이미지가 아닙니다.</figcaption></figure>`}
    <div class="bodycopy">${content}</div>
    ${relatedJournal(d)}
    <div class="detail-links"><a class="textlink" href="#/works">← Back to index</a>${next ? `<a class="textlink" href="${link(next)}">Next: ${esc(next.title)} ↗</a>` : ''}<a class="textlink" href="#/about">About & Contact ↗</a></div>
  </article>`;
}

function detail(d) {
  if (d.type === 'works') return workDetail(d);
  const next = data.find(item => item.type === 'journal' && item !== d);
  const project = data.find(item => item.type === 'works' && item.slug === d.related_project_id);
  return `<article class="detail journal">
    <a class="back" href="#/journal">← Journal</a>
    <div class="eyebrow">${esc(d.cat)}${d.content_type === 'case_study' ? ' / Case Study' : ''}${d.date ? ' / ' + esc(d.date) : ''}</div>
    <h1>${esc(d.title)}</h1><p class="lead">${esc(d.summary)}</p>
    ${project ? `<a class="textlink project-reference" href="${link(project)}">View project: ${esc(project.title)} ↗</a>` : ''}
    ${d.art === undefined ? '' : art(d.art)}
    <div class="bodycopy">
      ${d.isExample ? '<p class="note">디자인 검토용 초안입니다. 실제 원고, 프로젝트 정보 및 이미지는 공개 전 교체합니다.</p>' : ''}
      ${renderBody(d.body)}
    </div>
    <div class="detail-links"><a class="textlink" href="#/journal">← Back to index</a>${project ? `<a class="textlink" href="${link(project)}">Related project: ${esc(project.title)} ↗</a>` : ''}${next ? `<a class="textlink" href="${link(next)}">Next: ${esc(next.title)} ↗</a>` : ''}<a class="textlink" href="#/about">About & Contact ↗</a></div>
  </article>`;
}
function about(){return `<section class="section about-profile"><div class="page-head"><div class="eyebrow">About / Leesy</div><h1>About.</h1></div><div class="intro"><div class="profile-lead">
    <div class="eyebrow profile-kicker">이수용 / LEESY</div>
    <img class="profile-portrait" src="assets/profile.webp" alt="이수용 프로필 사진" width="420" height="541" decoding="async">
    <p class="profile-role">UX/UI Designer · Product Design</p>
    <h2>좋은 질문에서 시작하는 디자인을 지향합니다.</h2>
  </div><div><p>사용자와 서비스가 놓인 맥락을 관찰하고, 문제를 발견하고, 더 나은 경험을 설계하는 UX/UI 디자이너입니다.</p><p>깊은 공감과 몰입을 바탕으로 사용자의 감정과 맥락을 디자인에 반영하며, 효율적이고 지속 가능한 워크플로우를 고민합니다. 화면뿐 아니라 제품의 흐름과 팀의 협업까지 함께 살피는 디자이너를 지향합니다.</p><p>디지털 프로덕트뿐 아니라 전시, 출판, 시각예술 등 다양한 매체를 통해 경험이 만들어지는 방식을 탐구합니다.</p><h3>Interests</h3><div class="about-tags">${['Design Research','Service Design','AI','Editorial','Visual Arts'].map(t=>`<span>${t}</span>`).join('')}</div></div></div>
<div class="profile-section"><div class="profile-heading"><span class="mono">01 /</span><h2>Experience</h2></div><div class="profile-content">
<div class="profile-entry"><div class="profile-date">2025.10 — 재직중</div><div><h3>헵톤 주식회사</h3><p class="profile-sub">UX/UI Designer</p><p>일상에서 생성되는 위치·공간 데이터를 블록체인 기반으로 수집하고 기여자에게 리워드를 제공하는 공간 데이터 플랫폼 기업입니다. 대표 서비스는 티나지오(TINAGeo)입니다.</p><ul><li>지도 기반 리워드 앱 TINAGeo의 사용자 흐름 및 UI/UX 설계</li><li>장소 등록·검증·보상 과정의 사용성 개선</li><li>Figma 프로토타입, UI 컴포넌트 및 아이콘 디자인</li><li>GA4 데이터 확인을 통한 사용자 행동 분석 및 개선안 제안</li><li>기획·개발팀과 협업하여 서비스 기능 및 정책 구체화</li></ul></div></div>
<div class="profile-entry"><div class="profile-date">2022.11 — 2025.01</div><div><h3>이에스이 주식회사</h3><p class="profile-sub">UX/UI Designer</p><ul><li>스마트 도시 관제 서비스 대시보드 UI 설계</li><li>기존 및 신규 프로젝트의 사용성 개선</li><li>개발자·PM과 협업 및 UX 정책 커뮤니케이션</li><li>Figma 디자인 산출물 및 가이드라인 작성</li></ul></div></div>
<div class="profile-entry"><div class="profile-date">2019.03 — 2019.12</div><div><h3>캐어백 유학원</h3><p class="profile-sub">Graphic Designer</p><ul><li>WordPress 기반 홈페이지 웹디자인</li><li>브로슈어, 리플릿, 세미나 포스터, 로고 및 명함 디자인</li><li>네이버 블로그·카페 및 SNS 운영관리</li></ul></div></div>
<a class="profile-link" href="#/works">Explore Works ↗</a></div></div>
<div class="profile-section"><div class="profile-heading"><span class="mono">02 /</span><h2>Education &amp; Study</h2></div><div class="profile-content">
<div class="profile-entry"><div class="profile-date">2022.03 — 2023.02</div><div><h3>서울디지털대학교</h3><p>미술학사 수료</p></div></div>
<div class="profile-entry"><div class="profile-date">2014.03 — 2017.02</div><div><h3>신구대학교</h3><p>시각디자인과 졸업</p></div></div>
<div class="profile-entry"><div class="profile-date">2024.08</div><div><h3>사용자 중심 디자인 리서치</h3><p>한국디자인진흥원 직무교육 수료</p></div></div>
<div class="profile-entry"><div class="profile-date">2024.02</div><div><h3>빅데이터 분석 및 시각화</h3><p>한국디자인진흥원 직무교육 수료</p></div></div></div></div>
<div class="profile-section"><div class="profile-heading"><span class="mono">03 /</span><h2>Awards &amp; Honors</h2></div><div class="profile-content">
<div class="profile-entry"><div class="profile-date">2024.02 — 2024.04</div><div><span class="profile-award">2nd Place · 아이디어톤</span><h3>2024 Cisco Innovation Challenge</h3><p>아이디어톤 &amp; 해커톤에 UX/UI 디자이너로 참여하여 친환경 스마트 주차장 프로덕트를 팀과 함께 기획하고 개발했습니다. 아이디어톤 2등을 수상했습니다.</p></div></div>
<div class="profile-entry"><div class="profile-date">2024.01 — 2024.02</div><div><span class="profile-award">Top 9 · 선정</span><h3>2024 Web3 Ignition Challenge</h3><p>코드붓다 팀으로 참여하여 블록체인 기술을 활용한 암표 거래 방지 아이디어로 Top 9에 선정되었습니다.</p></div></div></div></div>
<div class="profile-section"><div class="profile-heading"><span class="mono">04 /</span><h2>Skills &amp; Tools</h2></div><div class="profile-content">${[['Research & Strategy',['사용자 중심 디자인 리서치','사용성 개선','데이터 분석 및 시각화 교육 이수']],['UX/UI Design',['서비스 구조 설계','대시보드 UI','디자인 가이드라인','Figma']],['Collaboration',['PM·개발자 협업','UX 정책 커뮤니케이션','팀 프로젝트 기획']],['Visual & Web',['그래픽 디자인','홍보물 디자인','WordPress','SNS 콘텐츠 운영']],['AI-assisted Development (Vibe Coding)',['AI 기반 웹 프로토타입 구현','Supabase 연동 경험','Vercel 배포','Netlify 배포','소셜 로그인 API 연동']]].map(([label,tags])=>`<div class="profile-skill"><h3>${label}</h3><div class="about-tags">${tags.map(t=>`<span>${t}</span>`).join('')}</div></div>`).join('')}</div></div>
<div class="profile-section"><div class="profile-heading"><span class="mono">05 /</span><h2>Certification</h2></div><div class="profile-content"><div class="profile-cert">CILISAT <span>캐나다 온타리오주 통번역 자격증</span></div><div class="profile-cert">시각디자인 산업기사</div><div class="profile-cert">GTQ 1급</div></div></div>
<div class="profile-section"><div class="profile-heading"><span class="mono">06 /</span><h2>Contact</h2></div><div class="profile-content"><p>디자인과 새로운 경험에 관한 이야기를 나눠요.</p><a class="profile-link" href="mailto:leesy6461@gmail.com">leesy6461@gmail.com ↗</a></div></div></section>`}
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
function render(reset=true){let [type,slug,...extra]=location.hash.replace(/^#\/?/,'').split('/');if(type==='main')return;if(type==='archive'&&!extra.length){location.replace('#/journal'+(slug?'/'+slug:''));return;}let d=data.find(x=>x.type===type&&x.slug===slug);main.innerHTML=extra.length?notFound():!type&&!slug?home():type==='about'&&!slug?about():config[type]?(slug?(d?detail(d):notFound()):listing(type)):notFound();document.title=(d?d.title:type&&config[type]?config[type].name:type==='about'?'About':'Personal Archive')+' — Leesy Blog';nav.querySelectorAll('a').forEach(a=>{if(a.getAttribute('href')==='#/'+type)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});if(reset){closeMenu();window.scrollTo(0,0);main.focus({preventScroll:true})}main.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filters[type]=b.dataset.filter;render(false);main.querySelector(`[data-filter="${filters[type]}"]`)?.focus()});main.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{view=b.dataset.view;render(false);main.querySelector(`[data-view="${view}"]`)?.focus()})}
function notFound(){return `<section class="section page-head"><h1>404.</h1><p>해당 페이지를 찾을 수 없습니다.</p><a class="textlink" href="#/">홈으로 돌아가기 ↗</a></section>`}
menu.onclick=()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));if(open)nav.querySelector('a').focus()};document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});document.querySelector('#top').onclick=()=>{window.scrollTo({top:0,behavior:'auto'});document.querySelector('.logo').focus()};document.querySelector('.skip').onclick=e=>{e.preventDefault();main.focus()};window.addEventListener('hashchange',()=>render());render(false);
