import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/router'
import { CODEX, CODEX_TYPES, DEPARTMENTS, codexById } from '../data/codex'
import { RELATED } from '../data/related'

/**
 * VIGRID CODEX — 世界观实体索引
 *
 * 按书末索引组织：条目是一行字，右边指向它出自的那篇文章，
 * 不编造档案编号（真实档案不这么整齐）。
 */

// RELATED 是「文章 → 实体」，这里反过来建成「实体 → 文章」，
// 这样从一份档案也能走回讨论它的正文。
const APPEARS_IN = {}
Object.keys(RELATED).forEach(slug => {
  ;(RELATED[slug] || []).forEach(id => {
    if (!APPEARS_IN[id]) APPEARS_IN[id] = []
    APPEARS_IN[id].push(slug)
  })
})

const slugKey = s => String(s || '').replace(/^\/+|\/+$/g, '')
const ThreatBar = ({ level }) => {
  const n = Number(level) || 0
  if (!n) return <span className='vg-codex-threat is-none'>—</span>
  return (
    <span className='vg-codex-threat' aria-label={`THREAT ${n} / 5`}>
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} className={i <= n ? 'on' : ''} />
      ))}
    </span>
  )
}

const STATUS_TONE = status => {
  const s = (status || '').toUpperCase()
  if (/HOSTILE|LETHAL|CONTESTED|BLACK|PURSUED|NO-ENTRY/.test(s)) return 'is-hot'
  if (/CONCEALED|SEALED|DORMANT|UNVERIFIED|DISPUTED|FRAGMENTED|LEGACY/.test(s))
    return 'is-dim'
  if (/ACTIVE|DEPLOYED|BINDING|IN FORCE|ONGOING|MANDATED|EXCLUSIVE/.test(s))
    return 'is-live'
  return 'is-dim'
}

/* 把 /Motive/ProjectFenrir 变成 “Motive / Project Fenrir” */
const sourceLabel = src => {
  if (!src) return ''
  return src
    .replace(/^\/+|\/+$/g, '')
    .split('/')
    .map(s => decodeURIComponent(s).replace(/([a-z])([A-Z])/g, '$1 $2'))
    .join(' / ')
}

const Line = ({ item, active, onPick }) => (
  <li>
    <button
      type='button'
      className={`vg-codex-line${active ? ' is-active' : ''}`}
      aria-expanded={active}
      aria-controls='vg-codex-file'
      onClick={() => onPick(item.id)}>
      <span className='vg-codex-line-main'>
        <span className='vg-codex-line-cn'>
          {item.numeral ? <i className='vg-codex-line-num'>{item.numeral}</i> : null}
          {item.cn}
        </span>
        <span className='vg-codex-line-en'>{item.en}</span>
      </span>
      <span className='vg-codex-line-src'>{sourceLabel(item.source)}</span>
    </button>
  </li>
)

const Dossier = ({ item, onPick, onBack, posts }) => {
  if (!item) return null
  const typeMeta = CODEX_TYPES.find(t => t.id === item.type)
  const related = (item.related || []).map(codexById).filter(Boolean)

  return (
    <article className='vg-codex-file-inner'>
      <div className='vg-codex-file-top'>
        <span className='vg-codex-file-type'>
          {typeMeta ? typeMeta.label : 'Entity'}
        </span>
        <span className='vg-codex-file-src'>{sourceLabel(item.source)}</span>
        {onBack ? (
          <button type='button' className='vg-codex-back' onClick={onBack}>
            Close
          </button>
        ) : null}
      </div>

      <h2 className='vg-codex-file-title'>{item.cn}</h2>
      <p className='vg-codex-file-en'>
        {item.en}
        {item.alias ? <em> / {item.alias}</em> : null}
      </p>

      <div className='vg-codex-rows'>
        <div className='vg-codex-row'>
          <span className='vg-codex-key'>Status</span>
          <span className={`vg-codex-status ${STATUS_TONE(item.status)}`}>
            {item.status || 'Unknown'}
          </span>
        </div>
        <div className='vg-codex-row'>
          <span className='vg-codex-key'>Threat</span>
          <ThreatBar level={item.threat} />
        </div>
        {(item.facts || []).map(([k, v]) => (
          <div className='vg-codex-row' key={k}>
            <span className='vg-codex-key'>{k}</span>
            <span className='vg-codex-val'>{v}</span>
          </div>
        ))}
      </div>

      <div className='vg-codex-body'>
        {(item.body || []).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      {related.length ? (
        <div className='vg-codex-related'>
          <span className='vg-codex-related-label'>See also</span>
          <div className='vg-codex-related-list'>
            {related.map(r => (
              <button
                key={r.id}
                type='button'
                className='vg-codex-chip'
                onClick={() => onPick(r.id)}>
                {r.cn}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {(() => {
        const slugs = APPEARS_IN[item.id] || []
        if (!slugs.length) return null
        const rows = slugs
          .map(slug => {
            const key = slugKey(slug)
            const post = (posts || []).find(
              p => slugKey(p.slug) === key || slugKey(p.href).endsWith(key)
            )
            return { slug: key, post }
          })
          .filter(r => r.post)
        if (!rows.length) return null
        return (
          <div className='vg-codex-appears'>
            <span className='vg-codex-related-label'>Appears in</span>
            <ul className='vg-codex-appears-list'>
              {rows.map(r => (
                <li key={r.slug}>
                  <a href={r.post.href || `/article/${r.post.slug}`}>
                    <span className='vg-codex-appears-cat'>
                      {r.post.category || 'UNFILED'}
                    </span>
                    <span className='vg-codex-appears-title'>
                      {r.post.title}
                    </span>
                    <span className='vg-codex-appears-go'>→</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )
      })()}
      {item.source ? (
        <a className='vg-codex-source' href={item.source}>
          Read the source document <span>→</span>
        </a>
      ) : null}
    </article>
  )
}

export default function CodexBoard(props = {}) {
  const posts = props.allNavPages || props.posts || []
  const router = useRouter()
  const [type, setType] = useState('all')
  const [q, setQ] = useState('')
  const [picked, setPicked] = useState(null)
  const fileRef = useRef(null)

  // 正文里的专名链接形如 /codex?e=haras，进页面直接展开那一条
  useEffect(() => {
    const id = router?.query?.e
    if (typeof id !== 'string' || !id) return
    if (!codexById(id)) return
    setPicked(id)
    setType('all')
    setQ('')
  }, [router?.query?.e])

  const all = useMemo(
    () =>
      CODEX.concat(
        DEPARTMENTS.map(d => ({
          ...d,
          type: 'organ',
          numeral: d.numeral
        }))
      ),
    []
  )

  const counts = useMemo(() => {
    const c = { all: all.length }
    CODEX_TYPES.forEach(t => {
      c[t.id] = all.filter(e => e.type === t.id).length
    })
    return c
  }, [all])

  const groups = useMemo(() => {
    const needle = q.trim().toLowerCase()
    const match = e => {
      if (!needle) return true
      return (
        e.cn.toLowerCase().includes(needle) ||
        (e.en || '').toLowerCase().includes(needle) ||
        (e.alias || '').toLowerCase().includes(needle)
      )
    }
    const list = all
      .filter(e => (type === 'all' ? true : e.type === type))
      .filter(match)
    const byType = {}
    list.forEach(e => {
      if (!byType[e.type]) byType[e.type] = []
      byType[e.type].push(e)
    })
    return CODEX_TYPES.filter(t => byType[t.id]).map(t => ({
      ...t,
      items: byType[t.id]
    }))
  }, [all, type, q])

  const active = codexById(picked) || null

  useEffect(() => {
    if (!picked || typeof window === 'undefined') return
    const el = fileRef.current
    if (el) {
      const reduce =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const top = el.getBoundingClientRect().top + window.scrollY - 70
      window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
    }
  }, [picked])

  const shown = groups.reduce((n, g) => n + g.items.length, 0)

  return (
    <div className='vg-codex'>
      <header className='vg-codex-head'>
        <h1 className='vg-codex-title'>Codex</h1>
        <p className='vg-codex-sub'>
          {all.length} entries — 凡正文出现过的人、物、组织，收在此处
        </p>
      </header>

      <div className='vg-codex-filter'>
        <div className='vg-codex-tabs'>
          <button
            type='button'
            className={`vg-codex-tab${type === 'all' ? ' is-on' : ''}`}
            aria-pressed={type === 'all'}
            onClick={() => setType('all')}>
            All <em>{counts.all}</em>
          </button>
          {CODEX_TYPES.map(t => (
            <button
              key={t.id}
              type='button'
              className={`vg-codex-tab${type === t.id ? ' is-on' : ''}`}
              aria-pressed={type === t.id}
              onClick={() => setType(t.id)}>
              {t.label} <em>{counts[t.id]}</em>
            </button>
          ))}
        </div>
        <label className='vg-codex-search'>
          <span className='sr-only'>Search codex</span>
          <input
            type='search'
            value={q}
            placeholder='Search'
            onChange={e => setQ(e.target.value)}
          />
        </label>
      </div>

      <div className='vg-codex-index'>
        <p className='sr-only' aria-live='polite'>
          {shown} records shown
        </p>
        {groups.length ? (
          groups.map(g => (
            <section className='vg-codex-group' key={g.id}>
              <h2 className='vg-codex-group-head'>
                <span>{g.label}</span>
                <em>{g.cn}</em>
                <b>{String(g.items.length).padStart(2, '0')}</b>
              </h2>
              <ul className='vg-codex-lines'>
                {g.items.map(item => (
                  <Line
                    key={item.id}
                    item={item}
                    active={item.id === picked}
                    onPick={setPicked}
                  />
                ))}
              </ul>
            </section>
          ))
        ) : (
          <p className='vg-codex-empty'>No record on file.</p>
        )}
      </div>

      <section className='vg-codex-file' id='vg-codex-file' ref={fileRef}>
        {active ? (
          <Dossier
            item={active}
            posts={posts}
            onPick={setPicked}
            onBack={() => setPicked(null)}
          />
        ) : (
          <p className='vg-codex-hint'>从上方索引选择一条，档案在此展开。</p>
        )}
      </section>
    </div>
  )
}
