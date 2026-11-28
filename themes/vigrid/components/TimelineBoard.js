import { Fragment, useMemo, useState } from 'react'
import { ERAS, TIMELINE } from '../data/timeline'
import { codexById } from '../data/codex'

/**
 * 年表：竖向时间轴 + 时代筛选。
 * 桌面端为「左侧年份 / 中部轴线 / 右侧条目」三栏；移动端压缩为单栏。
 */
const TimelineBoard = () => {
  const [era, setEra] = useState('all')

  const list = useMemo(
    () => (era === 'all' ? TIMELINE : TIMELINE.filter(t => t.era === era)),
    [era]
  )

  const eraLabel = id => {
    const e = ERAS.find(x => x.id === id)
    return e ? e.label : ''
  }

  return (
    <div className='vg-tl'>
      <header className='vg-tl-head'>
        <p className='vg-tl-kicker'>CHRONOLOGY</p>
        <h1 className='vg-tl-title'>TIMELINE</h1>
        <p className='vg-tl-sub'>
          {TIMELINE.length} ENTRIES // 1973 — 2030 // SOURCE: SITE ARCHIVE
        </p>
      </header>

      <nav className='vg-tl-tabs' role='tablist'>
        <button
          type='button'
          className={`vg-tl-tab${era === 'all' ? ' is-on' : ''}`}
          onClick={() => setEra('all')}>
          ALL
        </button>
        {ERAS.map(e => (
          <button
            key={e.id}
            type='button'
            className={`vg-tl-tab${era === e.id ? ' is-on' : ''}`}
            onClick={() => setEra(e.id)}>
            {e.label}
            <em>{e.cn}</em>
          </button>
        ))}
      </nav>

      <ol className='vg-tl-list'>
        {list.map((t, i) => {
          const refs = (t.refs || []).map(id => codexById(id)).filter(Boolean)
          const year = String(t.date).slice(0, 4)
          const monthDay = String(t.date).slice(4).replace(/^[\s.·]+/, '')
          const prev = i > 0 ? String(list[i - 1].date).slice(0, 4) : null
          const isYearStart = year !== prev
          const prevEra = i > 0 ? list[i - 1].era : null
          const isEraStart = t.era !== prevEra
          const eraMeta = ERAS.find(e => e.id === t.era)
          return (
            <Fragment key={`${t.date}-${i}`}>
              {isEraStart ? (
                <li className={`vg-tl-eraband is-${t.era}`}>
                  <span className='vg-tl-eraband-label'>
                    {eraMeta ? eraMeta.label : ''}
                    <em>{eraMeta ? eraMeta.cn : ''}</em>
                  </span>
                  <span className='vg-tl-eraband-range'>
                    {eraMeta ? eraMeta.range : ''}
                  </span>
                </li>
              ) : null}
              <li
                className={`vg-tl-row is-${t.era}${
                  isYearStart ? ' is-year-start' : ''
                }`}>
                <div className='vg-tl-date'>
                  {isYearStart ? (
                    <>
                      <span className='vg-tl-year'>{year}</span>
                      {monthDay ? <b>{monthDay}</b> : null}
                    </>
                  ) : (
                    <b className='vg-tl-date-sub'>{t.date}</b>
                  )}
                  <span className='vg-tl-era'>{eraLabel(t.era)}</span>
                </div>
                <div className='vg-tl-axis' aria-hidden='true'>
                  <i />
                </div>
                <div className='vg-tl-body'>
                  <h3 className='vg-tl-et'>
                    {t.cn}
                    <em>{t.en}</em>
                  </h3>
                  <p className='vg-tl-txt'>{t.body}</p>
                  <div className='vg-tl-meta'>
                    {refs.map(r => (
                      <a key={r.id} className='vg-tl-chip' href='/codex'>
                        {r.cn}
                      </a>
                    ))}
                    <a className='vg-tl-src' href={t.source}>
                      SOURCE →
                    </a>
                  </div>
                </div>
              </li>
            </Fragment>
          )
        })}
      </ol>

      <p className='vg-tl-note'>
        DATES ARE IN-UNIVERSE // 部分年份为区间推断，原文未给出确切月日
      </p>
    </div>
  )
}

export default TimelineBoard
