import SmartLink from '@/components/SmartLink'
import { IconArrow } from './Icons'

/**
 * 区块标题
 *
 * 排版：`编号  TITLE            ALL →`
 * 不再画分隔线，层级完全靠字号、字距与留白建立。
 *
 * `as` 用来决定标题的语义层级：首页里的区块是 h2（页面另有 h1），
 * 但独立页面（总目 / 栏目 / 检索 / 地图）的标题本身就是整页的标题，
 * 传 `as='h1'` 让每页恰好有一个 h1，屏幕阅读器与搜索引擎都能正确建树。
 */
const SectionHead = ({ index, title, moreHref, moreText = 'ALL', as: Tag = 'h2' }) => (
  <div className='vg-sec-head'>
    {index ? <span className='vg-sec-idx'>{index}</span> : null}
    <Tag className='vg-sec-title'>{title}</Tag>
    {moreHref ? (
      <SmartLink href={moreHref} className='vg-sec-more'>
        {moreText}
        <IconArrow className='w-3 h-3' />
      </SmartLink>
    ) : null}
  </div>
)

export default SectionHead
