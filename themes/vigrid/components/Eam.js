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

/** 首页头图与 HUD 之间的入口条；Notion 里没有这一页（或没发布）时不渲染，避免死链 */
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

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']

/** 从正文里找电文自带的日期时间组（DTG），例如「241730Z DEC 30」→ 24 DEC 2030 / 17:30Z */
const findDtg = post => {
  for (const entry of Object.values(post?.blockMap?.block || {})) {
    const title = (entry?.value || entry)?.properties?.title
    if (!Array.isArray(title)) continue
    const m = title
      .map(seg => seg?.[0] || '')
      .join('')
      .match(/\b(\d{2})(\d{2})(\d{2})Z\s+([A-Z]{3})\s+(\d{2})\b/)
    if (m && MONTHS.includes(m[4])) {
      return `${m[1]} ${m[4]} 20${m[5]} / ${m[2]}:${m[3]}Z`
    }
  }
  return ''
}

/**
 * 电文时间，按优先级：
 * 1. Notion 里填了 Date，照填的显示；
 * 2. 正文里有日期时间组，用电文自己的时间（剧情内日期）；
 * 3. 都没有，就用页面最后编辑时间，换算成 UTC。
 */
const eamTime = post => {
  // 数据库里这一列叫「Date」（大写），站点默认只认小写 date，两种都接
  const { start_date: day, start_time: time } = post?.date || post?.Date || {}
  if (day) return time ? `${dateLabel(day)} / ${time}` : dateLabel(day)

  const dtg = findDtg(post)
  if (dtg) return dtg

  const d = new Date(post?.lastEditedDate)
  if (Number.isNaN(d.getTime())) return ''
  const iso = d.toISOString()
  return `${dateLabel(iso.slice(0, 10))} / ${iso.slice(11, 16)}Z`
}

/**
 * 电文页：标题 + 一张电文纸
 * 电文纸 = 抬头条（类型 / 时间）+ 原文 + 折叠的译文。
 * 译文就是 Notion 里的折叠列表（Toggle），默认收起，贴在电文纸底边。
 */
const EamBulletin = ({ post }) => {
  const time = eamTime(post)
  // 只剩页面自身这一个 block，说明正文被清空了
  const empty = Object.keys(post?.blockMap?.block || {}).length <= 1

  return (
    <article className='vg-eam'>
      <h1 className='vg-eam-title'>{post.title}</h1>
      {post.summary ? <p className='vg-eam-sum'>{post.summary}</p> : null}

      <div className='vg-eam-sheet'>
        <div className='vg-eam-bar'>
          <span className='vg-eam-label'>
            <span className='vg-eam-lamp' aria-hidden='true' />
            Emergency Action Message
          </span>
          {time ? <span className='vg-eam-time'>{time}</span> : null}
        </div>

        <div className='vg-article'>
          {empty ? (
            <p className='notion-text'>目前没有生效的紧急行动电文。</p>
          ) : (
            <NotionPage post={post} />
          )}
        </div>
      </div>

      <SmartLink href='/' className='vg-eam-back'>
        ← 返回首页
      </SmartLink>
    </article>
  )
}

export { isEam }
export default EamBulletin
