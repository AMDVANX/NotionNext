import NotionPage from '@/components/NotionPage'
import SmartLink from '@/components/SmartLink'
import dateLabel from '../utils/dateLabel'
import { IconArrow } from './Icons'

/**
 * 紧急行动电文（Emergency Action Message）
 *
 * 内容就是 Notion 数据库里 slug 为 EAM 的那一个页面：
 * 标题、正文都在 Notion 里改，站点按 ISR 间隔（约一分钟）自动更新。
 * 页面的 status 改成 Draft / Invisible 时，首页入口会一起消失。
 */

// 页面若设了 category，slug 会变成「分类/EAM」，所以只比最后一段
const isEam = (page, slug) =>
  String(page?.slug || '').split('/').pop().toLowerCase() ===
  String(slug || '').toLowerCase()

/** 首页 HUD 下方的入口条；Notion 里没有这一页（或没发布）时不渲染，避免死链 */
export const EamLink = ({ pages, slug }) => {
  const page = Array.isArray(pages) ? pages.find(p => isEam(p, slug)) : null
  if (!page) return null

  return (
    <SmartLink href={page.href || `/${page.slug}`} className='vg-eam-link'>
      <span className='vg-eam-lamp' aria-hidden='true' />
      <span className='vg-eam-link-text'>获取紧急行动电文（EAM）</span>
      <IconArrow className='vg-eam-link-arrow' />
    </SmartLink>
  )
}

/**
 * 电文时间：
 * Notion 里填了 Date 就照填的显示（可以写剧情内日期），
 * 没填就用页面最后编辑时间，换算成 UTC。
 */
const eamTime = post => {
  // 数据库里这一列叫「Date」（大写），站点默认只认小写 date，两种都接
  const { start_date: day, start_time: time } = post?.date || post?.Date || {}
  if (day) return time ? `${dateLabel(day)} / ${time}` : dateLabel(day)

  const d = new Date(post?.lastEditedDate)
  if (Number.isNaN(d.getTime())) return ''
  const iso = d.toISOString()
  return `${dateLabel(iso.slice(0, 10))} / ${iso.slice(11, 16)}Z`
}

/** 电文正文页 */
const EamBulletin = ({ post }) => {
  const time = eamTime(post)
  // 只剩页面自身这一个 block，说明正文被清空了
  const empty = Object.keys(post?.blockMap?.block || {}).length <= 1

  return (
    <article className='vg-eam'>
      <header className='vg-eam-head'>
        <div className='vg-eam-bar'>
          <span className='vg-eam-label'>
            <span className='vg-eam-lamp' aria-hidden='true' />
            Emergency Action Message
          </span>
          {time ? <span className='vg-eam-time'>{time}</span> : null}
        </div>
        <h1 className='vg-eam-title'>{post.title}</h1>
        {post.summary ? <p className='vg-eam-sum'>{post.summary}</p> : null}
      </header>

      <div className='vg-article'>
        {empty ? <p>目前没有生效的紧急行动电文。</p> : <NotionPage post={post} />}
      </div>

      <SmartLink href='/' className='vg-eam-back'>
        ← 返回首页
      </SmartLink>
    </article>
  )
}

export { isEam }
export default EamBulletin
