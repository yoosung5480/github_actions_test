export function setupPresentation() {
  const controller = new AbortController()
  function listen(target, type, handler, options) {
    target.addEventListener(type, handler, { ...options, signal: controller.signal })
  }

  const slides = [...document.querySelectorAll('[data-slide]')]
  const header = document.querySelector('.site-head')
  const links = [...document.querySelectorAll('.main-nav a')]
  const deckbar = document.querySelector('.deckbar')
  const modeButton = document.querySelector('[data-mode]')
  const fullButton = document.querySelector('[data-full]')
  const previous = document.querySelector('[data-prev]')
  const next = document.querySelector('[data-next]')
  const indexDialog = document.querySelector('#index-dialog')
  const sourceDialog = document.querySelector('#source-dialog')
  const lightDialog = document.querySelector('#light-dialog')
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  let presenting = false
  let current = -1
  let readFrame = 0

  // The index and presenter use the same order as the reading view.
  const indexList = indexDialog.querySelector('ol')
  const indexLinks = slides.map(slide => {
    const item = document.createElement('li')
    const link = document.createElement('a')
    link.href = '#' + slide.id
    link.textContent = slide.dataset.name
    item.append(link)
    indexList.append(item)
    return link
  })

  function markLocation(link, selected) {
    if (selected) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }

  function selectSlide(index) {
    if (index < 0 || index >= slides.length || current === index) return
    current = index
    const active = slides[index]
    slides.forEach((slide, n) => slide.classList.toggle('is-current', n === index))
    links.forEach(link => markLocation(link, link.hash.slice(1) === active.dataset.chapter))
    indexLinks.forEach((link, n) => markLocation(link, n === index))
    deckbar.querySelector('.deck-position').textContent = (index + 1) + ' / ' + slides.length + ' · ' + active.dataset.name
    deckbar.style.setProperty('--progress', ((index + 1) / slides.length * 100) + '%')
    previous.disabled = index === 0
    next.textContent = index === slides.length - 1 ? '발표 마치기' : '다음'
  }

  function readPosition() {
    readFrame = 0
    if (presenting) return
    const threshold = header.offsetHeight + Math.min(145, innerHeight * .22)
    let index = 0
    for (let n = 1; n < slides.length; n += 1) {
      if (slides[n].getBoundingClientRect().top > threshold) break
      index = n
    }
    if (document.documentElement.scrollHeight - innerHeight - scrollY < 3) index = slides.length - 1
    selectSlide(index)
  }

  function scheduleRead() {
    if (!presenting && !readFrame) readFrame = requestAnimationFrame(readPosition)
  }

  function recordAnchor(id, replace) {
    const hash = '#' + id
    if (location.hash === hash) return
    try {
      if (replace) history.replaceState(null, '', hash)
      else history.pushState(null, '', hash)
    } catch {
      location.hash = hash
    }
  }

  function visitSlide(index, { record = true, smooth = false } = {}) {
    if (index < 0 || index >= slides.length) return
    selectSlide(index)
    const slide = slides[index]
    if (record) recordAnchor(slide.id, presenting)
    if (presenting) window.scrollTo(0, 0)
    else slide.scrollIntoView({ behavior: smooth && !reducedMotion.matches ? 'smooth' : 'instant' })
    slide.querySelector('h1, h2')?.focus({ preventScroll: true })
  }

  function enterPresentation() {
    presenting = true
    document.body.classList.add('presenting')
    deckbar.hidden = false
    modeButton.querySelector('span').textContent = '발표 종료'
    modeButton.setAttribute('aria-pressed', 'true')
    visitSlide(current)
  }

  function exitPresentation() {
    presenting = false
    document.body.classList.remove('presenting')
    deckbar.hidden = true
    modeButton.querySelector('span').textContent = '발표 모드'
    modeButton.setAttribute('aria-pressed', 'false')
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    visitSlide(current, { record: false })
  }

  listen(modeButton, 'click', () => {
    if (presenting) exitPresentation()
    else enterPresentation()
  })
  listen(previous, 'click', () => visitSlide(current - 1))
  listen(next, 'click', () => {
    if (current === slides.length - 1) exitPresentation()
    else visitSlide(current + 1)
  })

  fullButton.hidden = !document.fullscreenEnabled
  listen(fullButton, 'click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {
      fullButton.hidden = true
    }
  })
  listen(document, 'fullscreenchange', () => {
    const label = document.fullscreenElement ? '전체 화면 끄기' : '전체 화면 켜기'
    fullButton.setAttribute('aria-label', label)
    fullButton.title = label
  })

  listen(document, 'keydown', event => {
    if (!presenting || event.defaultPrevented || event.isComposing || document.querySelector('dialog[open]')) return
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (event.key === 'Escape') {
      event.preventDefault()
      exitPresentation()
      return
    }
    if (event.target.closest('input, textarea, select, [contenteditable="true"], .ln-options, [role="tablist"]')) return
    if (event.key === 'ArrowRight' || event.key === 'PageDown') {
      event.preventDefault()
      visitSlide(current + 1)
    } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
      event.preventDefault()
      visitSlide(current - 1)
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault()
      visitSlide(event.key === 'Home' ? 0 : slides.length - 1)
    }
  })

  function openDialog(dialog) {
    const open = document.querySelector('dialog[open]')
    if (open === dialog) return
    open?.close()
    dialog.showModal()
  }
  document.querySelectorAll('[data-index]').forEach(button => listen(button, 'click', () => openDialog(indexDialog)))
  document.querySelectorAll('[data-sources]').forEach(button => listen(button, 'click', () => openDialog(sourceDialog)))
  document.querySelectorAll('[data-close]').forEach(button => listen(button, 'click', () => button.closest('dialog').close()))
  document.querySelectorAll('dialog').forEach(dialog => {
    listen(dialog, 'click', event => {
      if (event.target !== dialog) return
      const bounds = dialog.getBoundingClientRect()
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close()
    })
  })

  listen(document, 'click', event => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    const anchor = event.target.closest('a[href^="#"]')
    if (!anchor || anchor.hash === '#main') return
    const destination = document.getElementById(anchor.hash.slice(1))
    if (!destination) return
    event.preventDefault()
    anchor.closest('dialog')?.close()
    if (destination.id === 'chapters') {
      if (presenting) openDialog(indexDialog)
      else {
        recordAnchor(destination.id, false)
        destination.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth' })
        destination.querySelector('a').focus({ preventScroll: true })
      }
      return
    }
    visitSlide(slides.indexOf(destination), { smooth: true })
  })
  listen(window, 'hashchange', () => {
    const target = document.getElementById(location.hash.slice(1) || 'opening')
    if (slides.includes(target)) visitSlide(slides.indexOf(target), { record: false })
    else if (target?.id === 'chapters' && presenting) openDialog(indexDialog)
  })

  document.querySelectorAll('[data-lightbox]').forEach(button => {
    listen(button, 'click', () => {
      const thumbnail = button.querySelector('img')
      const enlarged = lightDialog.querySelector('img')
      enlarged.src = thumbnail.currentSrc || thumbnail.src
      enlarged.alt = thumbnail.alt
      lightDialog.querySelector('figcaption').textContent = button.closest('figure').querySelector('figcaption').textContent
      openDialog(lightDialog)
    })
  })

  listen(window, 'scroll', scheduleRead, { passive: true })
  listen(window, 'resize', scheduleRead)
  listen(window, 'load', scheduleRead)
  readPosition()
  document.getElementById(location.hash.slice(1))?.scrollIntoView()
  return () => {
    controller.abort()
    cancelAnimationFrame(readFrame)
    indexList.replaceChildren()
    document.body.classList.remove('presenting')
  }
}
