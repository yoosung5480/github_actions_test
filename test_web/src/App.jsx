import React, { useLayoutEffect, useState } from 'react'
import ScienceStudy from './ScienceStudy'
import SocialNetwork from './SocialNetwork'
import { setupPresentation } from './presentation'

function OpeningChapter() {
  const [original, setOriginal] = useState(false)
  return (
    <section className="cover scene" id="opening" data-slide="" data-chapter="opening" data-name="오프닝" aria-labelledby="cover-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow cover-kicker" lang="en"><span className="dash"></span>UNIT 9<span className="small-rule"></span><span>WHY WE LIE</span></p>
          <h1 id="cover-title" lang="en" tabIndex="-1"><span>How and when</span><span>do we learn</span><span>to <em>lie?</em></span></h1>
          <p className="hero-lede">“안 봤어요.” 장난감을 몰래 본 아이는 언제부터<br className="wide-br" /> 어른을 속일 수 있게 될까?</p>
          <div className="hero-actions">
            <a className="button primary" href="#myth"><svg className="icon play"><use href="#i-play"/></svg>탐구 시작</a>
            <a className="button text-button" href="#chapters"><svg className="icon"><use href="#i-grid"/></svg>목차 보기</a>
          </div>
        </div>
        <figure className={original ? "specimen original" : "specimen"} aria-label="아리스토텔레스 흉상의 원본과 디지털 콜라주">
          <div className="specimen-stage">
            <div className="specimen-grid" aria-hidden="true"></div>
            <div className="orbit" aria-hidden="true"></div>
            <span className="reg reg-tl" aria-hidden="true"></span><span className="reg reg-tr" aria-hidden="true"></span>
            <span className="reg reg-bl" aria-hidden="true"></span><span className="reg reg-br" aria-hidden="true"></span>
            <div className="bust-stack">
              <img className="bust" src="./assets/myth/bust.webp" alt="수염이 난 아리스토텔레스 대리석 흉상" width="1120" height="1429" fetchPriority="high" />
              <div className="cut-strip" aria-hidden="true"><div className="slice-tone"><img src="./assets/myth/bust.webp" alt="" width="1120" height="1429" /></div></div>
            </div>
            <div className="scan-tick tick-left" aria-hidden="true"></div><div className="scan-tick tick-right" aria-hidden="true"></div>
          </div>
          <figcaption className="specimen-caption">
            <span className="specimen-label"><span className="swatches" aria-hidden="true"><i></i><i></i><i></i></span><span>아리스토텔레스 흉상</span></span>
            <button type="button" className="image-toggle" aria-pressed={original} onClick={() => setOriginal(!original)}><svg className="icon"><use href="#i-split"/></svg><span>{original ? "콜라주 보기" : "원본 보기"}</span></button>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

function MythChapter() {
  return (
    <section className="scene paper myth-scene" id="myth" data-slide="" data-chapter="myth" data-name="두 조각상의 우화" aria-labelledby="myth-title">
      <div className="wrap scene-grid">
        <figure className="plate myth-plate">
          <button className="zoom-image" type="button" data-lightbox="" aria-label="프로메테우스 그림 크게 보기"><img src="./assets/myth/prometheus.webp" alt="프로메테우스가 진흙 인체상을 빚고 그 곁에 아테나가 서 있다." width="1280" height="1219" /><span className="zoom-mark"><svg className="icon"><use href="#i-zoom"/></svg></span></button>
          <figcaption>콘스탄틴 한센, 〈진흙으로 인간을 빚는 프로메테우스〉, 1845. 덴마크 국립미술관.</figcaption>
        </figure>
        <div className="section-copy">
          <p className="eyebrow"><span className="dash"></span><span lang="en">01 / MYTH</span></p>
          <h2 id="myth-title" tabIndex="-1">똑같이 생긴<br />두 조각상</h2>
          <p>프로메테우스는 세상에 정의를 전할 ‘진실’을 진흙으로 빚었다. 그가 자리를 비우자 제자 돌루스는 스승의 작품을 똑같이 따라 만들었다. 발을 빚을 차례에 진흙이 떨어졌다.</p>
          <p>돌아온 프로메테우스는 제자의 솜씨마저 자기 공으로 돌리고 싶었다. 그는 두 조각상을 함께 가마에 굽고 생명을 불어넣었다.</p>
          <details className="story-reveal">
            <summary>두 조각상은 어떻게 됐을까?<svg className="icon"><use href="#i-plus"/></svg></summary>
            <p>진실은 차분히 걸어 나갔다. 발이 없는 모조품은 제자리에 남아 ‘거짓’이라는 이름을 얻었다. 진실을 만들던 신의 욕심에서 거짓도 함께 태어났다는 우화다.</p>
          </details>
        </div>
      </div>
    </section>
  )
}

function ScienceChapter() {
  return (
    <section className="scene ink science-scene" id="science" data-slide="" data-chapter="science" data-name="아이들의 장난감 실험" aria-labelledby="science-title">
      <div className="wrap">
        <div className="split-heading">
          <div><p className="eyebrow"><span className="dash"></span><span lang="en">02 / SCIENCE</span></p><h2 id="science-title" tabIndex="-1">“몰래 봤니?”</h2></div>
          <p>개 짖는 소리 뒤에는 강아지 장난감. 그런데 다음 힌트는 베토벤 음악이고, 숨겨진 장난감은 자동차다. 연구자는 “보지 마”라고 부탁하고 잠시 방을 비웠다. 몰래 본 아이들은 그 사실을 얼마나 숨겼을까?</p>
        </div>
        <ScienceStudy />
      </div>
    </section>
  )
}

function StudyChapter() {
  return (
    <section className="scene paper study-scene" id="study" data-slide="" data-chapter="science" data-name="나흘간의 속이기 게임" aria-labelledby="study-title">
      <div className="wrap scene-grid">
        <div className="section-copy">
          <p className="eyebrow"><span className="dash"></span><span lang="en">SCIENCE / THE STUDY</span></p>
          <h2 id="study-title" tabIndex="-1">속이는 법을 배우면<br />무엇이 달라질까?</h2>
          <p>연구진은 처음에 게임 상대를 속이지 못했던 유아들을 무작위로 두 집단에 나눴다. 두 집단 모두 한 손에 간식을 숨겼고, 어른에게는 어느 손인지 맞힐 기회가 한 번 주어졌다.</p>
          <p>한 집단에만 어른을 속여 이기는 방법을 알려줬다. 나흘 뒤 이 집단은 상대가 무엇을 믿는지 짐작하는 <strong>마음이론</strong> 검사와, 충동을 조절하는 <strong>실행기능</strong> 검사에서 비교 집단보다 더 좋은 수행을 보였다.</p>
          <a className="source-link" href="https://pubmed.ncbi.nlm.nih.gov/30076996/" target="_blank" rel="noopener">연구 초록 읽기</a>
        </div>
        <figure className="study-sheet">
          <div className="sheet-heading"><span lang="en">EXPERIMENT DESIGN</span><span>2018</span></div>
          <div className="study-numbers"><div><strong>42</strong><span>참여 유아 수 · 명</span></div><div><strong>4</strong><span>연속 게임 기간 · 일</span></div></div>
          <div className="cohort"><span className="cohort-dot"></span><div><b>실험 집단</b><p>간식 숨기기 + 상대를 속이는 방법 연습</p></div></div>
          <div className="cohort"><span className="cohort-dot hollow"></span><div><b>비교 집단</b><p>같은 기간 동안 간식 숨기기 게임</p></div></div>
          <figcaption>평균 생후 약 40개월. 훈련 직후 두 집단의 인지검사 수행을 비교했다.</figcaption>
        </figure>
      </div>
    </section>
  )
}

function HistoryChapter() {
  return (
    <section className="scene ink history-scene" id="history" data-slide="" data-chapter="history" data-name="공유된 이야기와 협력" aria-labelledby="history-title">
      <div className="wrap">
        <div className="split-heading">
          <div><p className="eyebrow"><span className="dash"></span><span lang="en">03 / HISTORY</span></p><h2 id="history-title" tabIndex="-1">낯선 사람과도<br />한 팀이 되는 법</h2></div>
          <p>『사피엔스』에서 유발 하라리는 침팬지 무리의 예로 20~50마리를, 서로에 대한 이야기를 주고받으며 관계를 맺는 인간 집단의 예로 약 150명을 든다. 그렇다면 수천 명은 어떻게 협력할까? 그는 국가의 법이나 종교의 약속처럼 낯선 이들도 함께 믿는 이야기에 주목했다.</p>
        </div>
        <SocialNetwork />
      </div>
    </section>
  )
}

function CaseChapter() {
  return (
    <section className="scene paper case-scene" id="case" data-slide="" data-chapter="case" data-name="미술관의 기증자" aria-labelledby="case-title">
      <div className="wrap scene-grid">
        <div className="section-copy">
          <p className="eyebrow"><span className="dash"></span><span lang="en">04 / CASE STUDY</span></p>
          <h2 id="case-title" tabIndex="-1">공짜로 들어온<br />그림의 정체</h2>
          <p>마크 랜디스는 약 30년간 미국의 수십 개 미술관에 자신이 그린 모작을 기증했다. 그는 기증 대금도 세금 공제도 받지 않았다.</p>
          <p>2007년 오클라호마시티 미술관에 온 수채화에는 경매 도록 사본과 돌아가신 아버지를 추모하는 편지가 딸려 있었다. 미술관은 그림을 전시했다. 다른 기증품을 조사하면서 의심이 생긴 뒤에야 그림을 내렸다.</p>
          <a className="source-link" href="#comparison">랜디스의 그림 비교하기</a>
        </div>
        <figure className="plate case-plate">
          <button className="zoom-image" type="button" data-lightbox="" aria-label="마크 랜디스 교재 사진 크게 보기"><img src="./assets/landis/portrait.webp" width="1400" height="805" alt="어두운 방의 마크 랜디스와 소녀 얼굴을 그린 액자를 들고 있는 인물" /><span className="zoom-mark"><svg className="icon"><use href="#i-zoom"/></svg></span></button>
          <figcaption>마크 랜디스와 윌리엄 매슈 프라이어 풍의 소녀 초상 모작. 교재 수록 사진, 댄 윈터스 / 내셔널지오그래픽.</figcaption>
        </figure>
      </div>
    </section>
  )
}

function ComparisonChapter() {
  const [value, setValue] = useState(50)
  return (
    <section className="scene gallery-scene" id="comparison" data-slide="" data-chapter="case" data-name="원작과 모작 비교" aria-labelledby="gallery-title">
      <div className="wrap gallery-grid">
        <div className="comparison-col">
          <figure className="comparison-figure">
            <div className="painting-compare" style={{ "--reveal": value + "%" }}>
              <img src="./assets/landis/three-women.webp" alt="랜디스가 모방한 풀밭에 앉은 세 여인 그림" width="600" height="344" />
              <img className="compare-original" src="./assets/landis/three-women-original.webp" alt="찰스 코트니 커런이 1894년에 그린 세 여인 원작" width="640" height="380" />
              <span className="compare-tag original-tag" hidden={value < 12}>원작</span><span className="compare-tag copy-tag" hidden={value > 88}>모작</span>
              <span className="compare-divider" aria-hidden="true"><span className="grip"><i></i><i></i><i></i></span></span>
              <input className="compare-range" type="range" min="0" max="100" value={value} onChange={event => setValue(Number(event.target.value))} step="1" dir="ltr" aria-label="세 여인 원작 표시 비율" aria-valuetext={`원작 ${value}%, 모작 ${100 - value}%`} />
            </div>
            <figcaption>〈세 여인〉 · 왼쪽은 찰스 코트니 커런의 1894년 원작, 오른쪽은 마크 랜디스의 모작.</figcaption>
          </figure>
        </div>
        <div className="section-copy">
          <p className="eyebrow"><span className="dash"></span><span lang="en">CASE STUDY / ARTWORKS</span></p>
          <h2 id="gallery-title" tabIndex="-1">같은 세 여인,<br />다른 붓질</h2>
          <p>경계선을 움직이며 여인들의 옷자락과 풀밭을 살펴보자. 힐리어드 미술관은 기증받은 그림을 현미경으로 들여다보고 물감 아래의 인쇄 흔적을 찾아냈다.</p>
          <figure className="small-plate">
            <button type="button" className="zoom-image" data-lightbox="" aria-label="와토를 모방한 랜디스의 그림 크게 보기"><img src="./assets/landis/reclining-woman.webp" width="620" height="443" alt="긴 의자에 비스듬히 누운 여인을 그린 랜디스의 모작" /><span className="zoom-mark"><svg className="icon"><use href="#i-zoom"/></svg></span></button>
            <figcaption><strong>또 다른 모작</strong>앙투안 와토의 〈긴 의자에 누운 여인〉을 본뜬 랜디스의 그림.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

function ClosingChapter() {
  return (
    <section className="scene ink closing-scene" id="closing" data-slide="" data-chapter="closing" data-name="토론과 마무리" aria-labelledby="closing-title">
      <div className="wrap closing-grid">
        <div>
          <p className="eyebrow"><span className="dash"></span><span lang="en">DISCUSSION</span></p>
          <h2 id="closing-title" tabIndex="-1">우리는 왜 거짓말에<br /><em>취약할까?</em></h2>
          <p>거짓말은 아이의 인지 능력이 자라면서 자연스럽게 나타난다. “안 봤어요” 한마디에는 내가 본 것과 어른이 아는 것을 구분하는 능력이 담겨 있다. 우리는 그 능력으로 다른 사람의 입장도 헤아린다.</p>
          <p>말을 믿어야 함께 일할 수 있다. 그런데 랜디스의 그림처럼 그 믿음이 검증을 대신할 때도 있다. <strong>여러분이라면 어느 지점에서 근거를 물을까?</strong></p>
        </div>
        <aside className="discussion-card">
          <svg className="discussion-eye" aria-hidden="true"><use href="#i-eye"/></svg>
          <p lang="en">What made the painting believable<span>?</span></p>
          <span>그림 자체였을까, 기증자가 들려준 이야기였을까?</span>
        </aside>
      </div>
    </section>
  )
}

export default function App() {
  useLayoutEffect(setupPresentation, [])
  return (
    <>
      <a className="skip" href="#main">본문으로 건너뛰기</a>
      <svg className="icon-defs" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs><filter id="plate-tint" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values=".167 .561 .057 0 0  .208 .698 .070 0 0  .100 .337 .034 0 0  0 0 0 1 0"/></filter></defs>
        <symbol id="i-eye" viewBox="0 0 44 28"><path d="M1 14C8.3 4.5 15.1 1.9 22 1.9S36.5 5.7 43 14c-6.8 8.6-14 12.1-21 12.1S8 23.2 1 14Z" fill="currentColor"/><circle cx="22" cy="14" r="8.6" fill="#151715"/><circle cx="24.5" cy="11.7" r="2.6" fill="currentColor"/></symbol>
        <symbol id="i-frame" viewBox="0 0 24 24"><path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4"/></symbol>
        <symbol id="i-play" viewBox="0 0 24 24"><path d="M7 4.8a.7.7 0 0 1 1.1-.6l12 7.2a.7.7 0 0 1 0 1.2l-12 7.2a.7.7 0 0 1-1.1-.6Z" fill="currentColor" stroke="none"/></symbol>
        <symbol id="i-grid" viewBox="0 0 24 24"><rect x="3.8" y="3.8" width="6.4" height="6.4" rx=".65"/><rect x="13.8" y="3.8" width="6.4" height="6.4" rx=".65"/><rect x="3.8" y="13.8" width="6.4" height="6.4" rx=".65"/><rect x="13.8" y="13.8" width="6.4" height="6.4" rx=".65"/></symbol>
        <symbol id="i-close" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></symbol>
        <symbol id="i-split" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17Z" fill="currentColor" stroke="none"/></symbol>
        <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
        <symbol id="i-zoom" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.6"/><path d="m15.6 15.6 4.9 4.9M10.5 7.5v6m-3-3h6"/></symbol>
        <symbol id="i-book" viewBox="0 0 24 24"><path d="M3 5.2c3.2-.8 6-.3 9 1.3 3-1.6 5.8-2.1 9-1.3v13.4c-3.1-.8-6-.4-9 1.3-3-1.7-5.9-2.1-9-1.3ZM12 6.5v13.4"/></symbol>
      </svg>

      <header className="site-head">
        <div className="wrap head-row">
          <a className="wordmark" href="#opening" aria-label="The Lie Lab 표지"><svg aria-hidden="true"><use href="#i-eye"/></svg><span>The Lie Lab<span className="brand-dot">.</span></span></a>
          <nav className="main-nav" aria-label="발표 장">
            <a href="#opening" aria-current="location">오프닝</a>
            <a href="#myth">신화</a><a href="#science">과학</a><a href="#history">역사</a><a href="#case">미술관 사례</a>
          </nav>
          <div className="head-tools">
            <button className="mode-btn" type="button" data-mode="" aria-pressed="false"><svg className="icon"><use href="#i-frame"/></svg><span>발표 모드</span></button>
            <button className="icon-button mobile-menu" type="button" aria-label="목차 열기" data-index="" aria-haspopup="dialog"><svg className="icon"><use href="#i-grid"/></svg></button>
          </div>
        </div>
      </header>

      <main id="main" tabIndex="-1">
        <OpeningChapter />

        <nav className="chapter-map" id="chapters" aria-labelledby="map-title">
          <div className="wrap">
            <div className="map-title"><h2 id="map-title">탐구 목차</h2><span className="metadata" lang="en">CHAPTER INDEX</span></div>
            <div className="map-grid">
              <a href="#myth" className="map-item">
                <span className="map-art map-myth"><img src="./assets/myth/prometheus.webp" alt="" width="1280" height="1219" /></span>
                <span className="map-text"><span className="map-en" lang="en">01 / Myth</span><strong>진실과 거짓의 탄생</strong></span>
              </a>
              <a href="#science" className="map-item">
                <span className="map-art map-science" aria-hidden="true"><span className="mini-plot"><i></i><i></i><i></i></span></span>
                <span className="map-text"><span className="map-en" lang="en">02 / Science</span><strong>아이들의 거짓말 실험</strong></span>
              </a>
              <a href="#history" className="map-item">
                <span className="map-art map-history" aria-hidden="true"><svg viewBox="0 0 250 84" preserveAspectRatio="xMidYMid slice">
                  <g fill="none" stroke="#818d75" strokeWidth="1.2"><path d="M0 54 24 17l17 50 35-33L24 17M0 54l41 13 35-33 49 11 41-29 26 43 39-35 22 50M166 16l65 8 18-23M192 59l61 15M125 45l67 14M76 34 72 6 24 17M41 67l28 18 7-51M166 16l-12-18M192 59l-21 26"/></g>
                  <g fill="#c4e3b1"><circle cx="24" cy="17" r="3.3"/><circle cx="41" cy="67" r="3.9"/><circle cx="76" cy="34" r="4.1"/><circle cx="72" cy="6" r="2.6"/><circle cx="166" cy="16" r="4"/><circle cx="192" cy="59" r="3.7"/><circle cx="231" cy="24" r="3.2"/></g><circle cx="125" cy="45" r="11" fill="none" stroke="#badf78"/><circle cx="125" cy="45" r="5" fill="#cefa66"/>
                </svg></span>
                <span className="map-text"><span className="map-en" lang="en">03 / History</span><strong>낯선 사람을 잇는 이야기</strong></span>
              </a>
              <a href="#case" className="map-item">
                <span className="map-art map-case"><img src="./assets/landis/three-women.webp" alt="" width="600" height="344" /></span>
                <span className="map-text"><span className="map-en" lang="en">04 / Case study</span><strong>미술관에 들어간 모작</strong></span>
              </a>
            </div>
          </div>
        </nav>

        <MythChapter />

        <ScienceChapter />

        <StudyChapter />

        <HistoryChapter />

        <CaseChapter />

        <ComparisonChapter />

        <ClosingChapter />
      </main>

      <footer className="site-foot"><div className="wrap foot-row">
        <a href="#opening" className="wordmark"><svg aria-hidden="true"><use href="#i-eye"/></svg><span>The Lie Lab<span className="brand-dot">.</span></span></a>
        <span className="foot-unit" lang="en">UNIT 9 / WHY WE LIE</span>
        <button type="button" className="text-button" data-sources="" aria-haspopup="dialog"><svg className="icon"><use href="#i-book"/></svg>자료와 출처</button>
      </div></footer>

      <nav className="deckbar" hidden aria-label="발표 조작">
        <button type="button" className="deck-index" data-index="" aria-haspopup="dialog"><svg className="icon"><use href="#i-grid"/></svg><span>목차</span></button>
        <span className="deck-position" aria-live="polite" aria-atomic="true"></span>
        <span className="deck-hint">좌우 방향키로 이동 · Esc로 종료</span>
        <div className="deck-actions">
          <button type="button" data-prev="">이전</button><button type="button" className="deck-next" data-next="">다음</button>
          <button type="button" className="icon-button" data-full="" aria-label="전체 화면 켜기" title="전체 화면"><svg className="icon"><use href="#i-frame"/></svg></button>
        </div>
      </nav>

      <dialog className="dialog index-dialog" id="index-dialog" aria-labelledby="index-title">
        <div className="dialog-heading"><h2 id="index-title">발표 목차</h2><button type="button" className="icon-button" data-close="" aria-label="목차 닫기"><svg className="icon"><use href="#i-close"/></svg></button></div>
        <ol className="dialog-list"></ol>
        <button className="dialog-sources" type="button" data-sources=""><svg className="icon"><use href="#i-book"/></svg>자료와 출처</button>
      </dialog>

      <dialog className="dialog source-dialog" id="source-dialog" aria-labelledby="sources-title">
        <div className="dialog-heading"><h2 id="sources-title">자료와 출처</h2><button type="button" className="icon-button" data-close="" aria-label="출처 닫기"><svg className="icon"><use href="#i-close"/></svg></button></div>
        <div className="source-body">
          <h3>수업 자료</h3><p>발표자료.md · Unit 9 「Why We Lie」 Lesson 2, G–J · 〈나이와 거짓말〉 · 〈유명한 거짓말〉.</p>
          <h3>우화와 도판</h3>
          <p>파이드루스의 「프로메테우스와 돌루스」. <a href="https://www.mythfolklore.net/aesopica/oxford/530.htm" target="_blank" rel="noopener">로라 깁스 영역본</a></p>
          <p>표지는 로마 국립박물관의 아리스토텔레스 흉상 사진을 재구성했다. 촬영 Jastrow, 배경 분리 Alvaro Marques Hijazo, CC0. <a href="https://commons.wikimedia.org/wiki/File:Aristotle_transparent.png" target="_blank" rel="noopener">원본 사진</a></p>
          <p>콘스탄틴 한센, 1845. 덴마크 국립미술관 소장, CC0. <a href="https://open.smk.dk/en/artwork/image/KMS3665" target="_blank" rel="noopener">프로메테우스 도판</a></p>
          <h3>연구와 역사</h3>
          <p>딩 외, 유아의 속이기 훈련과 인지검사, 2018. <a href="https://www.sciencedirect.com/science/article/pii/S0022096518303564" target="_blank" rel="noopener">Journal of Experimental Child Psychology</a></p>
          <p>드베이 외, 연령에 따른 거짓말의 빈도와 수행, 2015. <a href="https://doi.org/10.1016/j.actpsy.2015.06.007" target="_blank" rel="noopener">Acta Psychologica</a></p>
          <p>유발 하라리, 『사피엔스』 제2장. 관계망은 저자의 설명을 바탕으로 제작한 개념도다. <a href="https://www.ynharari.com/topic/power-and-imagination/" target="_blank" rel="noopener">저자의 발췌문</a></p>
          <h3>마크 랜디스와 작품</h3>
          <p>기증 과정과 오클라호마시티 미술관의 기록. <a href="https://treasuresontrial.winterthur.org/intent/mark-landis/" target="_blank" rel="noopener">윈터서 박물관</a></p>
          <p>랜디스 사진은 댄 윈터스 촬영. <a href="https://www.nationalgeographic.com/photography/article/best-pictures" target="_blank" rel="noopener">내셔널지오그래픽</a></p>
          <p>〈세 여인〉 모작은 힐리어드 미술관 제공. <a href="https://www.artsandartists.org/wp-content/uploads/2018/07/012011_NewYorkTimes.pdf" target="_blank" rel="noopener">도판 및 조사 기록</a></p>
          <p>커런의 원작과 와토를 본뜬 모작 도판은 다큐멘터리 《Art and Craft》 제작진 제공. <a href="https://wnyc.org/story/when-forgery-isnt-a-crime-mark-landis/" target="_blank" rel="noopener">WNYC</a> · <a href="https://archive.pov.org/artandcraft/compare-art-originals-forgeries/" target="_blank" rel="noopener">PBS 작품 대조 자료</a></p>
        </div>
      </dialog>

      <dialog className="dialog light-dialog" id="light-dialog" aria-label="도판 크게 보기"><div className="light-tools"><button type="button" className="icon-button" data-close="" aria-label="도판 닫기"><svg className="icon"><use href="#i-close"/></svg></button></div><figure><img className="light-image" alt="" /><figcaption></figcaption></figure></dialog>
    </>
  )
}
