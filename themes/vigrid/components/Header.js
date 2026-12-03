import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import CONFIG from '../config'
import { IconSearch } from './Icons'

/**
 * 顶栏
 *
 * 桌面端：品牌 + Notion 菜单 + 搜索（无左侧竖线）
 * 移动端：三条横线 → 展开 SubMenu，把桌面导航整体搬进抽屉
 *
 * CODEX / MAP / TIME 暂不对外，已从顶栏移除。
 */
const Header = props => {
  const { siteInfo, customMenu, customNav } = props
  const router = useRouter()
  const path = router?.asPath || '/'
  const [open, setOpen] = useState(false)

  const title = siteInfo?.title || siteConfig('TITLE', null, CONFIG) || 'VIGRID'
  const tagline = siteInfo?.description || ''

  const menus = Array.isArray(customMenu) && customMenu.length > 0
    ? customMenu
    : Array.isArray(customNav) && customNav.length > 0
      ? customNav
      : []

  const isActive = href => {
    if (!href || href === '/#') return false
    const h = href.split('?')[0]
    if (h === '/') return path === '/'
    return path === h || path.startsWith(h + '/')
  }

  // 换页、按 ESC、点遮罩都关抽屉
  useEffect(() => { setOpen(false) }, [path])

  useEffect(() => {
    if (!open) return undefined
    const onKey = e => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    // 锁滚动要锁在 <html> 上：站点给 html 设了 overflow-x: hidden，
    // 这时再锁 body 会让 body 变成自己的滚动容器，顶栏的 sticky 失效、
    // 滚过一段后打开菜单，顶栏（连同关闭按钮）会被甩出屏幕外，菜单就关不掉了。
    const root = document.documentElement
    const prev = root.style.overflowY
    root.style.overflowY = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      root.style.overflowY = prev
    }
  }, [open])

  const drawer = (
    <div className='vg-drawer' role='dialog' aria-modal='true' aria-label='MENU'>
      <nav className='vg-drawer-nav'>
        {menus.map((m, i) => {
          const subs = Array.isArray(m.subMenus) ? m.subMenus.filter(s => s && s.show !== false) : []
          const label = m.name || m.title || ''
          const href = m.href || '/#'

          return (
            <div className='vg-drawer-group' key={m.id || i}>
              {subs.length === 0 ? (
                <SmartLink
                  href={href}
                  className={`vg-drawer-link ${isActive(href) ? 'is-active' : ''}`}>
                  {label}
                </SmartLink>
              ) : (
                <>
                  <div className='vg-drawer-head'>{label}</div>
                  {subs.map((s, j) => (
                    <SmartLink
                      key={s.id || j}
                      href={s.href || '/#'}
                      className={`vg-drawer-link is-sub ${isActive(s.href) ? 'is-active' : ''}`}>
                      {s.name || s.title}
                    </SmartLink>
                  ))}
                </>
              )}
            </div>
          )
        })}

        <SmartLink href='/search' className='vg-drawer-link'>
          SEARCH
        </SmartLink>
      </nav>

      <div className='vg-drawer-foot'>{title}</div>
    </div>
  )

  return (
    <>
    <header className={`vg-head ${open ? 'is-open' : ''}`}>
      <div className='vg-head-inner'>
        <button
          type='button'
          className='vg-burger'
          aria-label={open ? 'CLOSE MENU' : 'OPEN MENU'}
          aria-expanded={open}
          aria-controls='vg-drawer'
          onClick={() => setOpen(v => !v)}>
          <span className='vg-burger-bar' />
          <span className='vg-burger-bar' />
          <span className='vg-burger-bar' />
        </button>

        <SmartLink href='/' className='vg-brand' aria-label={title}>
          <span className='vg-brand-name'>{title}</span>
          {tagline ? <span className='vg-brand-sub'>{tagline}</span> : null}
        </SmartLink>

        <span className='vg-head-spacer' />

        {menus.length > 0 && (
          <nav className='vg-nav' aria-label='MAIN NAVIGATION'>
            {menus.map((m, i) => {
              const subs = Array.isArray(m.subMenus) ? m.subMenus.filter(s => s && s.show !== false) : []
              const label = m.name || m.title || ''
              const href = m.href || '/#'

              if (subs.length === 0) {
                return (
                  <SmartLink
                    key={m.id || i}
                    href={href}
                    className={`vg-nav-item ${isActive(href) ? 'is-active' : ''}`}>
                    {label}
                  </SmartLink>
                )
              }

              return (
                <div key={m.id || i} className='vg-nav-item'>
                  <span>{label}</span>
                  <div className='vg-nav-drop'>
                    {subs.map((s, j) => (
                      <SmartLink key={s.id || j} href={s.href || '/#'}>
                        {s.name || s.title}
                      </SmartLink>
                    ))}
                  </div>
                </div>
              )
            })}
          </nav>
        )}

        <SmartLink href='/search' className='vg-head-action' aria-label='SEARCH'>
          <IconSearch className='w-[18px] h-[18px]' />
        </SmartLink>
      </div>

    </header>

    <div id='vg-drawer' aria-hidden={!open}>
      {open ? drawer : null}
    </div>
    </>
  )
}

export default Header
