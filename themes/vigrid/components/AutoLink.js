import { useEffect } from 'react'
import { CODEX } from '../data/codex'

/**
 * 正文里的专名自动链接。
 *
 * 文章里出现的「哈拉斯」「VMFO」「圣杯教会」这些词，本来是死字；
 * 现在把它们接回 CODEX 档案，点一下就能看到对应条目。
 *
 * 做法是挂载后在 .vg-article 里走一遍文本节点（不改 React 树）。
 * 两个必须处理的现实：
 *  1. 正文由客户端渲染，mount 时容器可能还不存在，也可能还是空的；
 *  2. 之后 React 只要重渲染这块内容，我们插进去的节点就会被冲掉。
 * 所以用 MutationObserver 常驻，每次内容变化就重跑一遍；
 * 跑之前先把已存在的链接收集进 used，保证同一篇里每个词只链一次，
 * 也保证重跑不会把已经链过的词再链一遍。
 */

const linkable = name => {
  if (!name || name.length < 2) return false
  const cjk = (name.match(/[\u4e00-\u9fff]/g) || []).length
  if (cjk > 0) return name.length >= 3
  return name.length >= 5
}

const buildMatcher = () => {
  const seen = new Map()
  CODEX.forEach(item => {
    const names = [item.cn, ...(item.alias ? String(item.alias).split('/') : [])]
    names.forEach(raw => {
      const name = String(raw || '').trim()
      if (!linkable(name)) return
      if (seen.has(name)) return
      seen.set(name, item.id)
    })
  })
  // 长词优先，避免「圣杯教会」被「圣杯」先吃掉
  return [...seen.entries()].sort((a, b) => b[0].length - a[0].length)
}

const SKIP_TAGS = new Set([
  'A',
  'H1',
  'H2',
  'H3',
  'H4',
  'CODE',
  'PRE',
  'SCRIPT',
  'STYLE',
  'BUTTON',
  'SUMMARY'
])

const SKIP_CLASS = ['vg-toc', 'vg-post-head', 'vg-metabar', 'vg-xref']

const shouldSkip = el => {
  let n = el
  while (n && n.nodeType === 1) {
    if (SKIP_TAGS.has(n.tagName)) return true
    if (SKIP_CLASS.some(c => n.classList && n.classList.contains(c))) return true
    n = n.parentElement
  }
  return false
}

const AutoLink = () => {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined

    const pairs = buildMatcher()

    let busy = false
    let timer = null

    // Notion 会给每个标题前面塞一个 hover 才出现的「#」锚点。
    // 它们没有可见文字，也没有可读名称，而且每个都能被 Tab 到——
    // 键盘用户读到一篇文章要先跳过十个「#」。它们只是标题的装饰，
    // 对辅助技术隐藏、并移出 Tab 顺序。
    const quiet = root => {
      root.querySelectorAll('a.notion-hash-link').forEach(a => {
        if (a.getAttribute('aria-hidden') === 'true') return
        a.setAttribute('aria-hidden', 'true')
        a.setAttribute('tabindex', '-1')
      })
    }

    const pass = () => {
      const root = document.querySelector('.vg-article')
      if (!root) return false

      quiet(root)
      if (!pairs.length) return false

      // 已经链过的词先占位，重跑时不会重复链
      const used = new Set(
        [...root.querySelectorAll('.vg-xref')].map(a => a.textContent)
      )

      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: node => {
          const t = node.nodeValue
          if (!t || !t.trim()) return NodeFilter.FILTER_REJECT
          if (shouldSkip(node.parentElement)) return NodeFilter.FILTER_REJECT
          return NodeFilter.FILTER_ACCEPT
        }
      })

      const nodes = []
      let cur = walker.nextNode()
      while (cur) {
        nodes.push(cur)
        cur = walker.nextNode()
      }
      if (!nodes.length) return false

      let added = 0
      busy = true

      nodes.forEach(node => {
        const text = node.nodeValue
        if (!text) return

        const parts = []
        let cursor = 0
        let guard = 0

        while (guard < 24) {
          guard += 1
          let best = null
          for (const [name, id] of pairs) {
            if (used.has(name)) continue
            const at = text.indexOf(name, cursor)
            if (at === -1) continue
            if (!best || at < best.at) best = { name, id, at }
          }
          if (!best) break
          if (best.at > cursor) parts.push({ text: text.slice(cursor, best.at) })
          parts.push({ name: best.name, id: best.id })
          used.add(best.name)
          cursor = best.at + best.name.length
        }

        if (!parts.length) return
        if (cursor < text.length) parts.push({ text: text.slice(cursor) })

        const frag = document.createDocumentFragment()
        parts.forEach(p => {
          if (p.text) {
            frag.appendChild(document.createTextNode(p.text))
            return
          }
          const a = document.createElement('a')
          a.className = 'vg-xref'
          a.href = `/codex?e=${p.id}`
          a.textContent = p.name
          a.title = `档案：${p.name}`
          frag.appendChild(a)
          added += 1
        })

        const parent = node.parentNode
        if (!parent) return
        parent.replaceChild(frag, node)
      })

      window.setTimeout(() => {
        busy = false
      }, 0)
      return added > 0 || true
    }

    pass()

    const schedule = () => {
      if (busy) return
      if (timer) return
      timer = window.setTimeout(() => {
        timer = null
        pass()
      }, 200)
    }

    const obs = new MutationObserver(schedule)
    obs.observe(document.body, { childList: true, subtree: true })

    return () => {
      obs.disconnect()
      if (timer) window.clearTimeout(timer)
    }
  }, [])

  return null
}

export default AutoLink
