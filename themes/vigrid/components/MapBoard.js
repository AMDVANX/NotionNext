import { useEffect, useRef, useState } from 'react'
import {
  MAP_IMAGE,
  REGIONS,
  CITIES,
  ZONES,
} from '../data/mapData'
import PROFILE from '../data/profile'

/**
 * VIGRID 态势地图
 *
 * 底图为设定集里的地形图，热点按百分比坐标叠加，颜色代表分区计划类别。
 * 点击热点或编号条 → 面板显示该地区档案。
 * 下方附分区图例与地区索引。
 */

const zoneOf = code => ZONES.find(z => z.code === code) || null

const ThreatBar = ({ level }) => {
  const n = Number(level) || 0
  return (
    <span className='vg-map-threat' aria-label={`THREAT ${n} / 5`}>
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} className={i <= n ? 'on' : ''} />
      ))}
    </span>
  )
}

const Dossier = ({ region, onClose }) => {
  const z = zoneOf(region.zone)
  return (
    <div className='vg-map-dossier'>
      <div className='vg-map-dossier-head'>
        <span className='vg-map-dossier-id'>{region.id}</span>
        <div className='vg-map-dossier-names'>
          {/* 三层地名：中文（正名）／瑞典语（地图标注）／芬兰语（当地名）。
              芬兰语不是每条都有，没有就不占位。 */}
          <span className='vg-map-dossier-cn'>{region.cn}</span>
          <span className='vg-map-dossier-sv'>
            <em className='vg-name-tag'>SV</em>
            {region.sv}
          </span>
          {region.fi ? (
            <span className='vg-map-dossier-fi'>
              <em className='vg-name-tag'>FI</em>
              {region.fi}
            </span>
          ) : null}
        </div>
        <button
          type='button'
          className='vg-map-close'
          onClick={onClose}
          aria-label='CLOSE'>
          ×
        </button>
      </div>

      <div className='vg-map-rows'>
        <div className='vg-map-row'>
          <span className='vg-map-key'>ZONE</span>
          {z ? (
            <span className={`vg-zone-badge is-${z.code.toLowerCase()}`}>
              {z.code} · {z.cn}
            </span>
          ) : (
            <span className='vg-zone-badge is-none'>UNASSIGNED</span>
          )}
        </div>
        <div className='vg-map-row'>
          <span className='vg-map-key'>STATUS</span>
          <span className={`vg-map-status is-${region.status.toLowerCase()}`}>
            {region.status}
          </span>
        </div>
        <div className='vg-map-row'>
          <span className='vg-map-key'>THREAT</span>
          <ThreatBar level={region.threat} />
        </div>
        <div className='vg-map-row'>
          <span className='vg-map-key'>TERRAIN</span>
          <span className='vg-map-val'>{region.terrain}</span>
        </div>
        <div className='vg-map-row'>
          <span className='vg-map-key'>CONTROL</span>
          <span className='vg-map-val'>{region.control}</span>
        </div>
      </div>

      {region.sites.length > 0 && (
        <div className='vg-map-sites'>
          <span className='vg-map-key'>KEY SITES</span>
          <ul>
            {region.sites.map(s => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      )}

      {region.zoneNote ? (
        <p className='vg-map-zone-note'>{region.zoneNote}</p>
      ) : null}

      {region.text ? (
        <p className='vg-map-text'>{region.text}</p>
      ) : (
        <p className='vg-map-text vg-map-text--empty'>
          NO RECORD ON FILE // 该地区档案缺失
        </p>
      )}
    </div>
  )
}

/* 剖面图。数据由生成器沿 A–A' 采样得到（themes/vigrid/data/profile.js），
   这里只负责把高程画成一条线，别的地方不要改它。 */
const SectionProfile = ({ onHover, picked }) => {
  const [hx, setHx] = useState(null)
  const w = 1000
  const h = 132
  const padL = 34
  const padR = 10
  const padT = 18
  const padB = 24
  const vals = PROFILE.samples
  const lo = PROFILE.minM
  const hi = PROFILE.maxM
  const span = Math.max(hi - lo, 1)
  const px = i => padL + (i / (vals.length - 1)) * (w - padL - padR)
  const py = v => padT + (1 - (v - lo) / span) * (h - padT - padB)

  const line = vals.map((v, i) => `${i ? 'L' : 'M'}${px(i).toFixed(1)},${py(v).toFixed(1)}`).join(' ')
  const area = `${line} L${px(vals.length - 1).toFixed(1)},${h - padB} L${padL},${h - padB} Z`
  const ticks = [lo, Math.round((lo + hi) / 2), hi]

  return (
    <div
      className='vg-map-section'
      onMouseMove={ev => {
        // 只在图上那条 svg 上算比例，标题行不算
        const svg = ev.currentTarget.querySelector('.vg-map-section-svg')
        if (!svg || !onHover) return
        const r = svg.getBoundingClientRect()
        if (!r.width) return
        const t = (ev.clientX - r.left) / r.width
        onHover(Math.min(1, Math.max(0, t)))
    setHx(px(t * (vals.length - 1)))
      }}
      onMouseLeave={() => { onHover && onHover(null); setHx(null) }}
    >
      <div className='vg-map-section-head'>
        <span className='vg-map-section-title'>SECTION {PROFILE.label}</span>
        <span className='vg-map-section-meta'>
          {PROFILE.spanKm} KM · {lo}–{hi} M · ×12
        </span>
      </div>
      <svg className='vg-map-section-svg' viewBox={`0 0 ${w} ${h}`} role='img'
        aria-label={`地形剖面 ${PROFILE.label}，${PROFILE.spanKm} 公里，高差 ${lo} 至 ${hi} 米`}>
        {ticks.map(t => (
          <g key={t}>
            <line x1={padL} x2={w - padR} y1={py(t)} y2={py(t)} className='vg-sec-grid' />
            <text x={padL - 6} y={py(t) + 3} className='vg-sec-tick' textAnchor='end'>{t}</text>
          </g>
        ))}
        {hx !== null && (
          <line x1={hx} x2={hx} y1={padT} y2={h - padB}
            stroke='#ff6a1a' strokeWidth='1' opacity='0.85' />
        )}
        {picked !== null && picked !== undefined && (
          <g>
            <line x1={padL + picked * (w - padL - padR)} x2={padL + picked * (w - padL - padR)}
              y1={padT} y2={h - padB}
              stroke='#f0f0ee' strokeWidth='1' strokeDasharray='3 3' opacity='0.75' />
            <text x={padL + picked * (w - padL - padR) + 4} y={padT + 10}
              className='vg-sec-tick' textAnchor='start'>
              {(picked * PROFILE.spanKm).toFixed(1)} KM
            </text>
          </g>
        )}
        <path d={area} className='vg-sec-fill' />
        <path d={line} className='vg-sec-line' />
        <text x={padL} y={h - 8} className='vg-sec-end' textAnchor='start'>A</text>
        <text x={w - padR} y={h - 8} className='vg-sec-end' textAnchor='end'>A′</text>
      </svg>
    </div>
  )
}

// 剖面线在底图（face 裁切后）上的百分比端点，由生成器 PROFILE_A/B 换算得到
const SEC_A = [24.54, 1.19]
const SEC_B = [34.93, 96.70]

const MapBoard = () => {
  // 剖面上鼠标的位置（0–1）。地图与剖面共用这一个值，两边才对得上。
  const [secT, setSecT] = useState(null)
  // 地图上点选的位置（0–1，沿 A–A'），与剖面共用
  const [pickT, setPickT] = useState(null)
  const [active, setActive] = useState(null)
  const [cursor, setCursor] = useState(null)
  // 图廓注记在 860px 显示宽度下是糊的，得能放大看。这里只做平移缩放，不重排版面
  const [zoom, setZoom] = useState({ open: false, scale: 2, tx: 0, ty: 0 })
  const [tilt, setTilt] = useState(false)
  // 标图图层开关。底图常驻，格网和态势各自可关。
  const [layers, setLayers] = useState({ grid: true, names: true, tac: true })
  const dragRef = useRef(null)
  const stageRef = useRef(null)
  // 手势回调里要读最新值，但不能把它们放进 effect 依赖——
  // 否则每次缩放都会重建监听器，指针对表被清空，捏合做到一半就断
  const zoomRef = useRef(zoom)
  zoomRef.current = zoom
  const region = REGIONS.find(r => r.id === active) || null
  const panelRef = useRef(null)
  const canvasRef = useRef(null)

  // 窄屏下面板在地图下方，选中后滚过去，否则看不到档案
  useEffect(() => {
    if (!active || typeof window === 'undefined') return
    if (window.innerWidth >= 1024) return
    const el = panelRef.current
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 70
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }, [active])

  const zoneCounts = ZONES.map(z => ({
    code: z.code,
    cn: z.cn,
    n: REGIONS.filter(r => r.zone === z.code).length
  }))

  /*
    镜头：指针当作机位，三层用不同系数跟着走。
    系数梯度参考 video-shotcraft 的 depth-layer-moves
    （远 0.35 / 中 0.7 / 近 1.4，层间至少差两倍才看得出纵深），
    这里落实成 -7 / -13 / -20px。全部写在 CSS 变量上，
    不进 React state，避免每次移动都重渲染整块板。
  */
  const applyCamera = (el, clientX, clientY) => {
    if (!el) return
    const box = el.getBoundingClientRect()
    if (!box.width || !box.height) return
    const px = ((clientX - box.left) / box.width) * 2 - 1
    const py = ((clientY - box.top) / box.height) * 2 - 1
    el.style.setProperty('--cam-x', px.toFixed(3))
    el.style.setProperty('--cam-y', py.toFixed(3))
    el.style.setProperty('--glow-x', (((px + 1) / 2) * 100).toFixed(1) + '%')
    el.style.setProperty('--glow-y', (((py + 1) / 2) * 100).toFixed(1) + '%')
  }

  const resetCamera = el => {
    if (!el) return
    el.style.setProperty('--cam-x', '0')
    el.style.setProperty('--cam-y', '0')
  }

  const onMove = e => {
    const box = e.currentTarget.getBoundingClientRect()
    if (!box.width || !box.height) return
    applyCamera(canvasRef.current, e.clientX, e.clientY)
    const xp = (e.clientX - box.left) / box.width
    const yp = (e.clientY - box.top) / box.height
    // 1:250 000：整幅 100 × 53.5 km，百公里格 41/62。
    // 这个尺度上 100 米精度是假的，读数只给到 1 公里。
    const east = Math.round(xp * 100)
    const north = Math.round(yp * 53.5)
    setCursor({
      x: xp * 100,
      y: yp * 100,
      east: String(east).padStart(2, '0'),
      north: String(north).padStart(2, '0')
    })
  }

  const openZoom = () => setZoom({ open: true, scale: 2, tx: 0, ty: 0 })
  const closeZoom = () => setZoom(z => ({ ...z, open: false }))

  // 指针化：鼠标、触屏、手写笔走同一套逻辑。滚轮/双指/双击都在这里处理
  useEffect(() => {
    const el = stageRef.current
    if (!el || !zoom.open) return undefined

    const pointers = new Map()
    let gesture = null
    // 双指抬起会连发两个 pointerup，不能当成「双击」

    const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y)

    const onWheel = e => {
      e.preventDefault()
      setZoom(z => ({
        ...z,
        scale: Math.min(6, Math.max(1, z.scale * (e.deltaY < 0 ? 1.25 : 0.8)))
      }))
    }

    const onDown = e => {
      el.setPointerCapture?.(e.pointerId)
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
      const pts = [...pointers.values()]
      const z = zoomRef.current
      if (pts.length === 1) {
        gesture = { mode: 'pan', x: pts[0].x, y: pts[0].y, tx: z.tx, ty: z.ty }
      } else if (pts.length === 2) {
        gesture = { mode: 'pinch', d0: dist(pts[0], pts[1]), scale: z.scale }
      }
    }

    const onMove = e => {
      if (!pointers.has(e.pointerId)) return
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
      const pts = [...pointers.values()]
      if (!gesture) return

      if (gesture.mode === 'pan' && pts.length === 1) {
        const dx = pts[0].x - gesture.x
        const dy = pts[0].y - gesture.y
        setZoom(z => ({ ...z, tx: gesture.tx + dx, ty: gesture.ty + dy }))
      } else if (gesture.mode === 'pinch' && pts.length === 2) {
        const ratio = dist(pts[0], pts[1]) / (gesture.d0 || 1)
        setZoom(z => ({ ...z, scale: Math.min(6, Math.max(1, gesture.scale * ratio)) }))
      }
    }

    const onUp = e => {
      pointers.delete(e.pointerId)
      el.releasePointerCapture?.(e.pointerId)
      const pts = [...pointers.values()]
      const z = zoomRef.current
      if (pts.length === 1) {
        gesture = { mode: 'pan', x: pts[0].x, y: pts[0].y, tx: z.tx, ty: z.ty }
      } else if (pts.length === 0) {
        gesture = null
      }
    }

    // 双击只在鼠标上做：触屏有捏合和拖动，再叠一个双击判定
    // 会和「双指抬起连发两个 pointerup」打架，得不偿失
    const onDouble = e => {
      e.preventDefault()
      setZoom(z => ({ ...z, scale: z.scale > 1.2 ? 1 : 2.5, tx: 0, ty: 0 }))
    }

    el.addEventListener('wheel', onWheel, { passive: false })
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)
    el.addEventListener('dblclick', onDouble)
    return () => {
      el.removeEventListener('wheel', onWheel)
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onUp)
      el.removeEventListener('dblclick', onDouble)
    }
  }, [zoom.open])

  useEffect(() => {
    if (!zoom.open) return
    const onKey = e => { if (e.key === 'Escape') closeZoom() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [zoom.open])

  return (
    <>
      <div className='vg-map'>
        <div className='vg-map-head'>
          <span className='vg-map-title'>SITUATION BOARD</span>
          <span className='vg-map-sub'>
            {cursor
              ? `41 62 ${cursor.east} ${cursor.north}`
              : `VIGRID THEATRE // ${REGIONS.length} SECTORS`}
          </span>
        </div>

        <div className='vg-map-tally'>
          <span className='vg-map-tally-item'>
            <b>{REGIONS.length}</b> SECTORS
          </span>
          <span className='vg-map-tally-sep' />
          {zoneCounts.map(z => (
            <span
              key={z.code}
              className={`vg-map-tally-item is-${z.code.toLowerCase()}`}>
              <i /> <b>{z.n}</b> {z.code}
            </span>
          ))}
        </div>

        <div className='vg-map-body'>
          <div
            className={tilt ? 'vg-map-canvas is-tilt' : 'vg-map-canvas'}
            data-sec={secT === null ? '' : secT.toFixed(3)}
            style={{
              '--sec': secT === null ? '-100%' : (secT * 100).toFixed(2) + '%',
              transform: tilt ? 'perspective(1400px) rotateX(52deg) rotateZ(-8deg) scale(0.94)' : 'none',
              transformOrigin: '50% 55%',
              transition: 'transform .55s cubic-bezier(.2,.7,.2,1)'
            }}
            ref={canvasRef}
            onMouseMove={onMove}
            onMouseLeave={() => {
              setCursor(null)
              resetCamera(canvasRef.current)
            }}
            onClick={ev => {
              const r = ev.currentTarget.getBoundingClientRect()
              if (!r.width || !r.height) return
              const fx = ((ev.clientX - r.left) / r.width) * 100
              const fy = ((ev.clientY - r.top) / r.height) * 100
              const [ax, ay] = SEC_A
              const [bx, by] = SEC_B
              const vx = bx - ax
              const vy = by - ay
              const t = ((fx - ax) * vx + (fy - ay) * vy) / (vx * vx + vy * vy)
              setPickT(Math.min(1, Math.max(0, t)))
            }}>
            <span className='vg-map-glow' aria-hidden='true' />
            {pickT !== null && (
              <span
                className='vg-sec-pick'
                aria-hidden='true'
                style={{
                  left: (SEC_A[0] + pickT * (SEC_B[0] - SEC_A[0])).toFixed(2) + '%',
                  top: (SEC_A[1] + pickT * (SEC_B[1] - SEC_A[1])).toFixed(2) + '%'
                }}
              />
            )}
            {secT !== null && (
              <span
                className='vg-sec-dot'
                aria-hidden='true'
                style={{
                  left: (SEC_A[0] + secT * (SEC_B[0] - SEC_A[0])).toFixed(2) + '%',
                  top: (SEC_A[1] + secT * (SEC_B[1] - SEC_A[1])).toFixed(2) + '%'
                }}
              />
            )}
            <button
              type='button'
              className='vg-map-zoom-btn'
              onClick={openZoom}
              aria-label='放大查看图廓注记'>
              ZOOM
            </button>
            {/*
              三层叠印：底图（地形/水部/等高线）+ 格网 + 态势。
              标图不烘进底图里，读者可以只看地形，也可以只看态势。
            */}
            <img className='vg-map-plate' src={MAP_IMAGE.face} alt={MAP_IMAGE.alt} />
            {/* 水部独立成层：底图本身不含水，避免格网/地名烘进底图后无法切换 */}
            <img className='vg-map-overlay' src={MAP_IMAGE.waterFace} alt='' aria-hidden='true' loading='lazy' />
            {[
                    ['grid', MAP_IMAGE.gridFace],
              ['names', MAP_IMAGE.namesFace],
              ['tac', MAP_IMAGE.tacFace]
            ].map(([key, src]) => (
              <img
                key={key}
                className='vg-map-overlay'
                src={src}
                alt=''
                aria-hidden='true'
                style={{ opacity: layers[key] ? 1 : 0,
                visibility: layers[key] ? 'visible' : 'hidden' }}
              loading='lazy' />
            ))}

            <div className='vg-map-layers' role='group' aria-label='标图图层'>
              <button
                type='button'
                className={tilt ? 'vg-map-layer-btn is-on' : 'vg-map-layer-btn'}
                aria-pressed={tilt}
                onClick={() => setTilt(v => !v)}
                title='倾斜成沙盘视角（纯 CSS，可随时关掉）'>
                TILT
              </button>
              {[
                        ['grid', 'GRID'],
                ['names', 'NAMES'],
                            ].map(([key, label]) => (
                <button
                  key={key}
                  type='button'
                  className={layers[key] ? 'vg-map-layer-btn is-on' : 'vg-map-layer-btn'}
                  aria-pressed={layers[key]}
                  onClick={() => setLayers(v => ({ ...v, [key]: !v[key] }))}>
                  {label}
                </button>
              ))}
            </div>

            {/*
              测绘十字线：鼠标在图上时画出经纬两条细线并带坐标读数，
              取自 Heron AI 的 blueprint 交互（Awwwards SOTD）。
            */}
            {cursor ? (
              <span className='vg-map-cross' aria-hidden='true'>
                <i className='is-v' style={{ left: `${cursor.x}%` }} />
                <i className='is-h' style={{ top: `${cursor.y}%` }} />
                <em
                  className='vg-map-cross-tag'
                  style={{
                    left: `${cursor.x}%`,
                    top: `${cursor.y}%`,
                    transform:
                      cursor.x > 68
                        ? 'translate(-100%, 10px)'
                        : 'translate(10px, 10px)'
                  }}>
                  {cursor.east} {cursor.north}
                </em>
              </span>
            ) : null}

            <div className='vg-map-layer'>
              {CITIES.map(c => (
                <span
                  key={c.name}
                  className='vg-map-city'
                  style={{ left: `${c.x}%`, top: `${c.y}%` }}
                  title={c.name}
                  aria-hidden='true'
                />
              ))}

              {REGIONS.map(r => (
                <button
                  key={r.id}
                  type='button'
                  className={`vg-map-hot is-zone-${(r.zone || 'none').toLowerCase()} ${
                    active === r.id ? 'is-active' : ''
                  }`}
                  style={{ left: `${r.x}%`, top: `${r.y}%` }}
                  onClick={() => setActive(active === r.id ? null : r.id)}
                  aria-pressed={active === r.id}
                  aria-label={`Sector ${r.id} — ${r.sv}${
                    r.zone ? ` — zone ${r.zone}` : ''
                  }`}>
                  <span>{r.id}</span>
                </button>
              ))}
            </div>
          </div>

          <aside className='vg-map-panel' ref={panelRef}>
            {region ? (
              <Dossier region={region} onClose={() => setActive(null)} />
            ) : (
              <div className='vg-map-idle'>
                <span className='vg-map-idle-title'>SELECT A SECTOR</span>
                <span className='vg-map-idle-sub'>点地图上的编号，或下方条带</span>
              </div>
            )}
          </aside>
        </div>

        <SectionProfile onHover={setSecT} picked={pickT} />

        <div className='vg-map-index'>
          {REGIONS.map(r => (
            <button
              key={r.id}
              type='button'
              className={`vg-map-index-item is-zone-${(r.zone || 'none').toLowerCase()} ${
                active === r.id ? 'is-active' : ''
              }`}
              onClick={() => setActive(r.id)}
              aria-pressed={active === r.id}>
              <b>{r.id}</b>
              <span>{r.sv}</span>
            </button>
          ))}
        </div>

        <div className='vg-map-legend'>
          {ZONES.map(z => (
            <span key={z.code} className='vg-map-legend-item'>
              <i className={`dot is-${z.code.toLowerCase()}`} /> {z.code} · {z.cn}
            </span>
          ))}
          <span className='vg-map-legend-item'>
            <i className='dot is-city' /> SETTLEMENT
          </span>
        </div>
      </div>

      {zoom.open ? (
        <div
          className='vg-map-zoom'
          role='dialog'
          aria-modal='true'
          aria-label='地形图放大'
          onClick={closeZoom}>
          <div
            className='vg-map-zoom-stage'
            ref={stageRef}
            onClick={e => e.stopPropagation()}
            style={{ touchAction: 'none' }}>
            <img
              src={MAP_IMAGE.zoom || MAP_IMAGE.wide}
              alt={MAP_IMAGE.alt}
              draggable={false}
              style={{
                transform: `translate(${zoom.tx}px, ${zoom.ty}px) scale(${zoom.scale})`
              }}
            />
          </div>
          <div className='vg-map-zoom-bar'>
            <span>滚轮 / 双指缩放 · 拖拽平移 · ESC 关闭</span>
            <button type='button' onClick={closeZoom}>CLOSE</button>
          </div>
        </div>
      ) : null}
    </>
  )
}

export default MapBoard
