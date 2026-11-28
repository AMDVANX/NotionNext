import SmartLink from '@/components/SmartLink'
import CONFIG from '../config'
import SectionHead from './SectionHead'
import { REGIONS } from '../data/mapData'
import { CODEX, DEPARTMENTS } from '../data/codex'
import { TIMELINE } from '../data/timeline'

/**
 * 首页的世界入口条
 *
 * 地图 / 档案库 / 年表本来只活在导航里，第一次来的人根本不知道它们存在。
 * 这里用三个数字把规模摆出来：11 个区、26 份档案、17 条事件——
 * 数字本身就是钩子，比写「点这里查看地图」有用得多。
 */
const ENTRIES = [
  { href: '/map', count: REGIONS.length, unit: 'SECTORS', cn: '战区地图' },
  {
    href: '/codex',
    count: CODEX.length + DEPARTMENTS.length,
    unit: 'ENTRIES',
    cn: '档案库'
  },
  { href: '/timeline', count: TIMELINE.length, unit: 'EVENTS', cn: '年表' }
]

const WorldBand = () => {
  if (CONFIG.VIGRID_HIDE_WORLD) return null
  return (
  <section className='vg-sec vg-world'>
    <SectionHead index='00' title='WORLD' />
    <div className='vg-world-grid'>
      {ENTRIES.map(e => (
        <SmartLink key={e.href} href={e.href} className='vg-world-item'>
          <span className='vg-world-num'>{e.count}</span>
          <span className='vg-world-unit'>{e.unit}</span>
          <span className='vg-world-cn'>{e.cn}</span>
        </SmartLink>
      ))}
    </div>
  </section>
  )
}

export default WorldBand
