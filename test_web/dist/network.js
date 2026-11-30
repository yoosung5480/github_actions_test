(() => {
  const communities = [
    {
      name: '내가 속한 무리',
      person: 12,
      points: [
        [-98, -9], [-73, -48], [-25, -73], [25, -52], [75, -56],
        [101, -9], [79, 35], [36, 61], [-13, 72], [-72, 46],
        [-48, -5], [7, -12], [36, 21], [-16, 30],
      ],
    },
    {
      name: '다른 무리',
      person: 10,
      points: [
        [-101, 10], [-76, -32], [-36, -64], [16, -69], [74, -47],
        [103, 0], [76, 43], [29, 63], [-17, 72], [-73, 49],
        [-44, 4], [3, -22], [42, 13], [-11, 34],
      ],
    },
  ]

  const acquaintances = [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7],
    [7, 8], [8, 9], [9, 0], [0, 10], [1, 10], [2, 10], [2, 11],
    [3, 11], [4, 11], [4, 12], [5, 12], [6, 12], [7, 12],
    [7, 13], [8, 13], [9, 10], [9, 13], [10, 11], [10, 13],
    [11, 12], [11, 13], [12, 13],
  ]

  const modes = {
    direct: {
      name: '직접 아는 사이',
      description: '서로 다른 무리에 속한 두 사람을 연두색으로 표시했습니다. 각 사람 주위로 평소에 만나고 함께 일하는 이웃들이 연결됩니다.',
      alternative: '두 무리 안에서는 사람들을 잇는 실선이 촘촘합니다. 서로 다른 무리의 두 연두색 점 사이에는 선이 없습니다.',
    },
    shared: {
      name: '공유된 이야기',
      description: '처음 만나는 두 사람도 같은 종교나 나라에서 함께 받아들인 믿음과 약속을 바탕으로 협력할 수 있습니다.',
      alternative: '두 무리 사이에 공유된 이야기를 뜻하는 마름모가 나타납니다. 각 무리의 사람들이 같은 마름모에 점선으로 연결됩니다.',
    },
  }

  const wide = {
    width: 800, height: 282, scale: 1, centers: [[181, 125], [619, 125]],
    groupLabels: [[181, 250, 'middle'], [619, 250, 'middle']],
    hub: [400, 125], hubLabel: [400, 173, 'middle'],
  }

  const narrow = {
    width: 370, height: 310, scale: 0.66, centers: [[101, 81], [269, 227]],
    groupLabels: [[25, 23, 'start'], [345, 297, 'end']],
    hub: [182, 155], hubLabel: [161, 180, 'end'],
  }

  function storyPath([x, y], [endX, endY], bend) {
    const dx = endX - x
    const dy = endY - y
    const length = Math.hypot(dx, dy)
    const offsetX = (-dy / length) * bend
    const offsetY = (dx / length) * bend
    return `M${x} ${y} C${x + dx * 0.3 + offsetX} ${y + dy * 0.3 + offsetY},
      ${x + dx * 0.75 + offsetX} ${y + dy * 0.75 + offsetY}, ${endX} ${endY}`
  }

  function label(position, words, className = '') {
    const [x, y, anchor] = position
    return `<text class="ln-label ${className}" x="${x}" y="${y}" text-anchor="${anchor}">${words}</text>`
  }

  function drawNetwork(layout) {
    const { centers, hub, scale } = layout
    const shells = []
    const relationships = []
    const commonBeliefs = []
    const people = []

    communities.forEach((community, group) => {
      const [cx, cy] = centers[group]
      const positions = community.points.map(([x, y]) => [cx + x * scale, cy + y * scale])
      shells.push(`<ellipse class="ln-shell" cx="${cx}" cy="${cy}" rx="${125 * scale}" ry="${89 * scale}"/>`)

      acquaintances.forEach(([a, b]) => {
        const [ax, ay] = positions[a]
        const [bx, by] = positions[b]
        const featured = a === community.person || b === community.person
        relationships.push(`<line class="ln-link${featured ? ' ln-neighbor' : ''}" x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}"/>`)
      })

      positions.forEach(([x, y], person) => {
        const featured = person === community.person
        const bend = ((person * 3) % 11 - 5) * 3.6 * scale
        const path = storyPath([x, y], hub, bend)
        commonBeliefs.push(`<path class="ln-belief${featured ? ' ln-trace' : ''}" d="${path}"/>`)
        if (featured) {
          people.push(`<circle class="ln-ring" cx="${x}" cy="${y}" r="10"/>`)
        }
        people.push(`<circle class="ln-person${featured ? ' ln-chosen' : ''}" cx="${x}" cy="${y}" r="${featured ? 4.4 : 3.2}"/>`)
      })
    })

    return `
      ${shells.join('')}
      ${relationships.join('')}
      <g class="ln-shared">${commonBeliefs.join('')}</g>
      ${people.join('')}
      ${communities.map((community, index) => label(layout.groupLabels[index], community.name)).join('')}
      <g class="ln-direct">
        <path class="ln-gap" transform="translate(${hub.join(' ')})" d="M-26 0h14 m22 0h16 m-31 6 5-12 m3 12 5-12"/>
        ${label(layout.hubLabel, '직접 교류 없음', 'ln-gap-label')}
      </g>
      <g class="ln-shared">
        <g transform="translate(${hub.join(' ')})">
          <circle class="ln-orbit" r="26"/>
          <path class="ln-hub" d="M0-15 15 0 0 15-15 0Z"/>
          <path class="ln-center" d="M0-5 5 0 0 5-5 0Z"/>
        </g>
        ${label(layout.hubLabel, '공유된 이야기', 'ln-hub-label')}
      </g>`
  }

  function mountNetwork(root, index) {
    const id = `lie-social-network-${index}`
    let mode = 'direct'
    let layout

    root.innerHTML = `
      <div class="ln-toolbar">
        <div class="ln-options" role="group" aria-label="관계 유형 선택">
          ${Object.entries(modes).map(([key, item]) =>
            `<button type="button" data-ln-choice="${key}" aria-controls="${id}-plot" aria-pressed="${key === mode}">${item.name}</button>`
          ).join('')}
        </div>
        <span class="ln-note">사회적 관계를 단순화한 개념도</span>
      </div>
      <figure class="ln-figure">
        <div id="${id}-plot" class="ln-field">
          <svg class="ln-canvas" role="img" aria-labelledby="${id}-title ${id}-summary">
            <title id="${id}-title">무리 안과 무리 사이의 연결</title>
            <desc id="${id}-summary"></desc>
            <g class="ln-drawing" aria-hidden="true"></g>
          </svg>
        </div>
        <figcaption class="ln-caption">
          <ul class="ln-legend" aria-label="도식 범례">
            <li><i class="ln-sample-person" aria-hidden="true"></i>사람</li>
            <li><i class="ln-sample-link" aria-hidden="true"></i>일상의 교류</li>
            <li class="ln-story-key" hidden><i class="ln-sample-belief" aria-hidden="true"></i>공통의 믿음</li>
          </ul>
          <p class="ln-description" aria-live="polite" aria-atomic="true"></p>
        </figcaption>
      </figure>`

    const buttons = [...root.querySelectorAll('[data-ln-choice]')]
    const drawing = root.querySelector('.ln-drawing')
    const svg = root.querySelector('.ln-canvas')
    const summary = svg.querySelector('desc')
    const description = root.querySelector('.ln-description')
    const storyKey = root.querySelector('.ln-story-key')

    function select(next) {
      mode = next
      root.dataset.networkMode = mode
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lnChoice === mode)))
      description.textContent = modes[mode].description
      summary.textContent = modes[mode].alternative
      storyKey.hidden = mode !== 'shared'
    }

    buttons.forEach((button, position) => {
      button.addEventListener('click', () => select(button.dataset.lnChoice))
      button.addEventListener('keydown', event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
        event.preventDefault()
        event.stopPropagation()
        const next = buttons[1 - position]
        next.focus()
        select(next.dataset.lnChoice)
      })
    })

    function resize(width) {
      if (width <= 0) return
      const next = width < 540 ? narrow : wide
      if (layout === next) return
      layout = next
      svg.setAttribute('viewBox', `0 0 ${layout.width} ${layout.height}`)
      drawing.innerHTML = drawNetwork(layout)
    }

    select(mode)
    resize(root.getBoundingClientRect().width || window.innerWidth)
    if ('ResizeObserver' in window) {
      new ResizeObserver(([entry]) => resize(entry.contentRect.width)).observe(root)
    } else {
      window.addEventListener('resize', () => resize(root.getBoundingClientRect().width))
    }
  }

  document.querySelectorAll('[data-network]').forEach(mountNetwork)
})()
