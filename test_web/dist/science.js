(() => {
  const observations = [
    {
      age: "2세",
      percent: 100 / 3,
      display: "33",
      approximate: true,
      note: "장난감을 몰래 본 두 살 아이 세 명 중 두 명은 봤다고 털어놨어요. 한 명 정도는 이때 이미 자신이 본 일을 숨겼어요.",
    },
    {
      age: "3세",
      percent: 50,
      display: "50",
      approximate: false,
      note: "세 살 무렵에는 절반이 안 봤다고 했어요. 그런데 서너 살 아이들은 무슨 장난감이냐고 물으면 정답을 곧장 말하곤 했어요.",
    },
    {
      age: "8세 무렵",
      percent: 80,
      display: "80",
      approximate: true,
      note: "일곱·여덟 살 아이들은 처음에 일부러 틀린 답을 말하거나, 정답을 추측한 것처럼 이유를 붙이기도 했어요.",
    },
  ];

  const frequencyImage = "./assets/science/age-frequency.webp";

  function renderStudy(root, chartIndex) {
    const groupName = `toy-study-age-${chartIndex}`;
    const bars = observations.map((item, index) => `
      <label class="sc-pick" style="--sc-rate: ${item.percent}%">
        <input type="radio" name="${groupName}" value="${index}"
          aria-label="${item.age}, ${item.approximate ? "약 " : ""}${item.display}퍼센트"
          ${index === 0 ? "checked" : ""}>
        <span class="sc-pick-face" aria-hidden="true">
          <span class="sc-well">
            <span class="sc-fill"></span>
            <span class="sc-value">${item.approximate ? '<small>약</small>' : ""}${item.display}<span>%</span></span>
          </span>
          <span class="sc-age"><i></i>${item.age}</span>
        </span>
      </label>`).join("");

    root.innerHTML = `
      <div class="sc-sheet">
        <fieldset class="sc-figure">
          <legend>몰래 본 아이 중 “안 봤어요”라고 답한 비율</legend>
          <p class="sc-instruction">나이를 선택해 아이들의 대답을 비교해 보세요.</p>
          <div class="sc-plot">
            <div class="sc-grid" aria-hidden="true">
              <span style="--sc-level: 100%">100%</span>
              <span style="--sc-level: 75%">75%</span>
              <span style="--sc-level: 50%">50%</span>
              <span style="--sc-level: 25%">25%</span>
              <span style="--sc-level: 0%">0%</span>
            </div>
            <div class="sc-columns">${bars}</div>
          </div>
        </fieldset>
        <div class="sc-readout" role="status" aria-live="polite" aria-atomic="true">
          <strong class="sc-readout-age">${observations[0].age}</strong>
          <p>${observations[0].note}</p>
        </div>
        <p class="sc-source">수치와 관찰 사례 · 수업 교재 <cite lang="en">Why We Lie</cite>, G–J</p>
        <div class="sc-extras">
          <details class="sc-extra">
            <summary>5~6세는 어떻게 설명했을까?<span class="sc-toggle" aria-hidden="true"></span></summary>
            <div class="sc-extra-body sc-anecdote">
              <blockquote lang="en">“Because it feels purple.”</blockquote>
              <p>한 다섯 살 아이는 장난감을 보지 않았다고 한 뒤 천 밑에 손을 넣었어요. 눈을 감고 공룡 바니를 맞힌 이유를 묻자 “만져 보니 보라색 같아서요”라고 했어요.</p>
            </div>
          </details>
          <details class="sc-extra">
            <summary>하루 동안의 거짓말과 나이<span class="sc-toggle" aria-hidden="true"></span></summary>
            <div class="sc-extra-body">
              <figure class="sc-frequency">
                <img src="${frequencyImage}" width="1600" height="897" loading="lazy" decoding="async"
                  alt="하루 거짓말이 1~5회였다는 응답은 6~8세 29%, 9~12세 43%, 13~17세 59%, 18~44세 45%, 45~59세 39%, 60~77세 34%였다.">
                <figcaption>6~77세가 지난 24시간 동안 거짓말한 횟수를 직접 보고한 자료예요. 초록색은 1~5회, 짙은 회색은 6회 이상, 밝은 회색은 0회라고 답한 비율이에요.</figcaption>
              </figure>
              <div class="sc-links">
                <a href="${frequencyImage}" target="_blank" rel="noopener">도표 크게 보기<span class="sc-sr"> (새 탭)</span></a>
                <a href="https://doi.org/10.1016/j.actpsy.2015.06.007" target="_blank" rel="noopener">빈도 조사 원문<span class="sc-sr"> (새 탭)</span></a>
              </div>
            </div>
          </details>
        </div>
      </div>`;

    const ageOutput = root.querySelector(".sc-readout-age");
    const noteOutput = root.querySelector(".sc-readout p");
    const choices = root.querySelectorAll(".sc-pick input");

    function updateReadout(choice) {
      const observation = observations[Number(choice.value)];
      ageOutput.textContent = observation.age;
      noteOutput.textContent = observation.note;
    }

    for (const choice of choices) {
      choice.addEventListener("change", () => updateReadout(choice));
    }

    root.querySelector(".sc-columns").addEventListener("keydown", (event) => {
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) {
        event.stopPropagation();
      }
    });

    updateReadout(root.querySelector(".sc-pick input:checked"));
  }

  document.querySelectorAll("[data-science]").forEach(renderStudy);
})();
