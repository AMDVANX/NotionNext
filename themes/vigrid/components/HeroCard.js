import SmartLink from '@/components/SmartLink'
import dateLabel from '../utils/dateLabel'

/**
 * 首图卡片
 * 有封面时：文字压在图上（黑色渐变遮罩），是参考站的核心视觉。
 * 无封面时：退化为纯文字面板，保持硬边。
 *
 * 关于尺寸：试过两条路，都不走。
 *  - next/image：Notion 图床先 302 到 S3，图片优化器判定
 *    “upstream response is invalid” 直接 403，用不了。
 *  - srcSet + Notion 的 width 参数：能省一点字节，但返回的图
 *    比请求的小（要 860 只给 464），在 2x 屏上反而更糊。
 * 所以保持单张原图，只补两个零风险提示：高优先级 + 异步解码。
 * 真正的大头在源图本身——这张是 1 MB 的 PNG，换掉才是根治。
 */
const HeroCard = ({ post, kicker = null }) => {
  if (!post) return null
  const href = post.href || `/article/${post.slug}`
  const cover = post.pageCoverThumbnail || post.pageCover

  if (!cover) {
    return (
      <SmartLink href={href} className='vg-hero'>
        <span className='vg-hero-body'>
          <span className='vg-row-kicker'>
            {kicker ? <span className='vg-chip vg-chip--accent'>{kicker}</span> : null}
            {post.category ? <span className='vg-chip vg-chip--ghost'>{post.category}</span> : null}
          </span>
          <span className='vg-hero-title'>{post.title}</span>
          {post.summary ? <span className='vg-hero-sum'>{post.summary}</span> : null}
        </span>
      </SmartLink>
    )
  }

  return (
    <SmartLink href={href} className='vg-hero vg-hero--overlay'>
      <span className='vg-hero-media'>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={cover}
          alt=''
          fetchpriority='high'
          decoding='async'
          referrerPolicy='no-referrer'
        />
        <span className='vg-hero-scrim' aria-hidden='true' />
        <span className='vg-hero-overlay'>
          <span className='vg-row-kicker'>
            {kicker ? <span className='vg-chip vg-chip--accent'>{kicker}</span> : null}
            {post.category ? <span className='vg-chip vg-chip--light'>{post.category}</span> : null}
            {post.publishDay ? <span className='vg-hero-date'>{dateLabel(post.publishDay)}</span> : null}
          </span>
          <span className='vg-hero-title'>{post.title}</span>
          {post.summary ? <span className='vg-hero-sum'>{post.summary}</span> : null}
        </span>
      </span>
    </SmartLink>
  )
}

export default HeroCard
