import Router from 'next/router'

const EXTERNAL_HTTP_LINK = /^https?:\/\//i

const mergeRelValues = (...values) => {
  const rel = new Set()

  values
    .filter(Boolean)
    .join(' ')
    .split(/\s+/)
    .filter(Boolean)
    .forEach(token => rel.add(token))

  return rel.size > 0 ? Array.from(rel).join(' ') : undefined
}

// www.vigrid.icu 和 vigrid.icu 视为同一个站
const sameSite = (a, b) =>
  a.protocol === b.protocol &&
  a.hostname.replace(/^www\./, '') === b.hostname.replace(/^www\./, '')

const isExternalHttpLink = (href, siteOrigin) => {
  if (typeof href !== 'string' || !EXTERNAL_HTTP_LINK.test(href)) {
    return false
  }

  if (!siteOrigin) {
    return true
  }

  try {
    return !sameSite(new URL(href), new URL(siteOrigin))
  } catch {
    return true
  }
}

/**
 * 站内链接返回站内路径（/xxx?y#z），否则返回 null。
 * 正文里写成 https://www.vigrid.icu/... 的链接也算站内。
 */
const getInternalPath = href => {
  if (typeof window === 'undefined' || typeof href !== 'string') return null
  if (!href || href.startsWith('#')) return null
  try {
    const url = new URL(href, window.location.href)
    if (!/^https?:$/.test(url.protocol)) return null
    if (!sameSite(url, window.location)) return null
    return `${url.pathname}${url.search}${url.hash}`
  } catch {
    return null
  }
}

export const shouldOpenNotionLinkInNewTab = (href, target, siteOrigin) => {
  if (target === '_blank') {
    return true
  }

  const fallbackOrigin =
    siteOrigin ||
    (typeof window !== 'undefined' && window.location
      ? window.location.origin
      : null)

  return isExternalHttpLink(href, fallbackOrigin)
}

const NotionLink = ({ href, target, rel, onClick, ...props }) => {
  const shouldOpenInNewTab = shouldOpenNotionLinkInNewTab(href, target)
  const normalizedTarget = shouldOpenInNewTab ? '_blank' : target
  const normalizedRel = shouldOpenInNewTab
    ? mergeRelValues(rel, 'noopener noreferrer')
    : rel

  // 站内链接走 Next.js 的页面切换，不整页刷新，这样音乐播放器不会被打断
  const handleClick = e => {
    onClick?.(e)
    if (e.defaultPrevented || shouldOpenInNewTab) return
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const path = getInternalPath(href)
    if (!path) return
    e.preventDefault()
    Router.push(path)
  }

  return (
    <a
      {...props}
      href={href}
      target={normalizedTarget}
      rel={normalizedRel}
      onClick={handleClick}
    />
  )
}

export default NotionLink
