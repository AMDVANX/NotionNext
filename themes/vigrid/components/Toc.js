import { useEffect, useRef, useState } from 'react'

/**
 * 可折叠目录
 *
 * Notion 的 toc 结构：[{ id, text, indentLevel }]
 *
 * 宽屏（≥1024px）默认展开，移动端默认折叠。
 * 这里用 ref 直接改 DOM 的 open 属性，而不是给 <details> 传 open prop ——
 * 因为现代 Chromium 对折叠的 <details> 用了 content-visibility，
 * 纯 CSS 覆盖 display 无效；这样也能避免 SSR/CSR 首次渲染的水合差异。
 *
 * 另外做了滚动跟随：长文读一半的时候，目录本身要能回答「我现在在第几节」。
 * 折叠状态下把标题栏从 `10 SECTIONS` 换成 `03/10 · 引子`，不额外占版面。
 */
const Toc = ({ toc }) => {
  const ref = useRef(null)
  const [active, setActive] = useState(-1)
  const list = Array.isArray(toc) ? toc.filter(t => t && t.text) : []

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const mq = window.matchMedia('(min-width: 1024px)')
    const apply = () => {
      if (mq.matches) el.open = true
    }
    apply()
    if (mq.addEventListener) mq.addEventListener('change', apply)
    else mq.addListener(apply)
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', apply)
      else mq.removeListener(apply)
    }
  }, [])

  // 滚动跟随：取「最后一个已经过了吸顶线的标题」
  useEffect(() => {
    if (list.length < 2) return undefined

    // Notion 的锚点 id 在渲染时去掉了连字符
    const targets = list.map(t =>
      document.getElementById(String(t.id || '').replace(/-/g, ''))
    )

    let raf = 0
    const measure = () => {
      raf = 0
      const line = 132 // 吸顶导航 + 标题栏
      let cur = -1
      for (let i = 0; i < targets.length; i += 1) {
        const node = targets[i]
        if (!node) continue
        if (node.getBoundingClientRect().top <= line) cur = i
      }
      setActive(prev => (prev === cur ? prev : cur))
    }
    const onScroll = () => {
      if (raf) return
      raf = window.requestAnimationFrame(measure)
    }

    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (raf) window.cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [list.length])

  if (list.length < 2) return null

  const current = active >= 0 ? list[active] : null

  return (
    <>
      {/* 目录在文章开头，读到第 5 节时它早就滚出屏幕了。
          所以除了给目录本身做高亮，还在左下角留一个常驻读数：
          你在第几节、这一节叫什么。右侧是「回到顶部」，两个角落各司其职。 */}
      <div
        className={`vg-ticker${current ? ' is-on' : ''}`}
        aria-hidden='true'
        hidden={!current}>
        <b>{String(active + 1).padStart(2, '0')}</b>
        <i>/</i>
        {String(list.length).padStart(2, '0')}
        <em>{current ? current.text : ''}</em>
      </div>

      <details className='vg-toc' ref={ref}>
        <summary>
          <span>CONTENTS</span>
          <span className='vg-toc-now'>
            {current ? (
              <>
                <b>{String(active + 1).padStart(2, '0')}</b>
                <i>/</i>
                {String(list.length).padStart(2, '0')}
                <em>{current.text}</em>
              </>
            ) : (
              <>
                {String(list.length).padStart(2, '0')} SECTIONS
              </>
            )}
          </span>
        </summary>
        <nav className='vg-toc-list'>
          {list.map((t, i) => (
            <a
              key={t.id || i}
              href={`#${String(t.id || '').replace(/-/g, '')}`}
              className={[
                t.indentLevel >= 1 ? 'lv3' : '',
                i === active ? 'is-on' : ''
              ]
                .filter(Boolean)
                .join(' ')}>
              {t.text}
            </a>
          ))}
        </nav>
      </details>
    </>
  )
}

export default Toc
