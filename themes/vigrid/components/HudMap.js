import { useEffect, useMemo, useRef } from 'react'

/**
 * HUD 世界地图 + 晨昏线（solar terminator）
 *
 * - 底图：public/images/vg-world-land.svg，Natural Earth 1:110m 陆地轮廓（公有领域），
 *   等距圆柱投影，只保留北纬 76° 到南纬 50°（时钟城市全在这个范围里）。
 * - 夜半球：在 canvas 上逐像素算太阳高度角，白天略提亮、夜里压暗，
 *   中间按民用 / 航海 / 天文晨昏蒙影过渡。
 * - 晨昏线：太阳高度角 = 0 的那条线，单独画一条细线。
 * - 太阳位置用 NOAA 的近似公式（赤纬 + 时差），误差在零点几度，肉眼看不出。
 *
 * 只在浏览器里计算，每分钟刷新一次；服务端只输出底图，避免 hydration 不一致。
 */

export const MAP_TOP = 76
export const MAP_BOTTOM = -50
const W = 360
const H = MAP_TOP - MAP_BOTTOM

const RAD = Math.PI / 180

/** 太阳直射点（赤纬、经度，单位：度） */
export function subsolarPoint(date) {
  const start = Date.UTC(date.getUTCFullYear(), 0, 1)
  const dayOfYear = Math.floor((date.getTime() - start) / 86400000) + 1
  const hours =
    date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600
  const g = ((2 * Math.PI) / 365) * (dayOfYear - 1 + (hours - 12) / 24)

  const eqTime =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(g) -
      0.032077 * Math.sin(g) -
      0.014615 * Math.cos(2 * g) -
      0.040849 * Math.sin(2 * g))
  const decl =
    0.006918 -
    0.399912 * Math.cos(g) +
    0.070257 * Math.sin(g) -
    0.006758 * Math.cos(2 * g) +
    0.000907 * Math.sin(2 * g) -
    0.002697 * Math.cos(3 * g) +
    0.00148 * Math.sin(3 * g)

  let lon = -15 * (hours - 12 + eqTime / 60)
  lon = ((((lon + 180) % 360) + 360) % 360) - 180
  return { lat: decl / RAD, lon }
}

const toX = lon => lon + 180
const toY = lat => MAP_TOP - lat

/** 晨昏线：每个经度上太阳高度角为 0 的纬度 */
function terminatorPath(sun) {
  const d = sun.lat * RAD
  // 赤纬几乎为 0（春分秋分）时 tan 会趋近 0，给一个极小值避免除零
  const t = Math.abs(Math.tan(d)) < 1e-6 ? 1e-6 : Math.tan(d)
  const pts = []
  for (let lon = -180; lon <= 180; lon += 2) {
    const hAng = (lon - sun.lon) * RAD
    const lat = Math.atan(-Math.cos(hAng) / t) / RAD
    pts.push(`${toX(lon).toFixed(1)} ${toY(lat).toFixed(1)}`)
  }
  return `M${pts.join('L')}`
}

/** 太阳高度角（度）→ 叠加层颜色：白天轻微提亮，夜里压暗 */
function shade(alt) {
  if (alt >= 0) {
    // 白天：越接近直射越亮一点
    const a = 0.07 + 0.07 * Math.min(1, alt / 50)
    return [240, 240, 238, a]
  }
  // 0 ~ -18°：晨昏蒙影，越往下越暗；过了 -18° 是完全的夜
  const k = Math.min(1, -alt / 18)
  return [2, 2, 4, 0.42 + 0.4 * k]
}

const HudMap = ({ now, markers = [], vigrid, children }) => {
  const canvasRef = useRef(null)
  // 晨昏线按分钟刷新就够了
  const minuteKey = now ? Math.floor(now.getTime() / 60000) : null
  const sun = useMemo(
    () => (minuteKey === null ? null : subsolarPoint(new Date(minuteKey * 60000))),
    [minuteKey]
  )

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !sun) return
    const cw = 360
    const ch = Math.round(cw * (H / W))
    canvas.width = cw
    canvas.height = ch
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const img = ctx.createImageData(cw, ch)
    const sd = Math.sin(sun.lat * RAD)
    const cd = Math.cos(sun.lat * RAD)
    for (let py = 0; py < ch; py++) {
      const lat = MAP_TOP - ((py + 0.5) / ch) * H
      const sl = Math.sin(lat * RAD)
      const cl = Math.cos(lat * RAD)
      for (let px = 0; px < cw; px++) {
        const lon = -180 + ((px + 0.5) / cw) * 360
        const alt =
          Math.asin(
            Math.max(-1, Math.min(1, sl * sd + cl * cd * Math.cos((lon - sun.lon) * RAD)))
          ) / RAD
        const [r, g, b, a] = shade(alt)
        const i = (py * cw + px) * 4
        img.data[i] = r
        img.data[i + 1] = g
        img.data[i + 2] = b
        img.data[i + 3] = Math.round(a * 255)
      }
    }
    ctx.putImageData(img, 0, 0)
  }, [sun])

  return (
    <div className='vg-hud-map'>
      <img aria-hidden='true' className='vg-hud-map-land' src='/images/vg-world-land.svg' alt='' draggable='false' />
      <canvas ref={canvasRef} className='vg-hud-map-shade' aria-hidden='true' />
      <svg
        className='vg-hud-map-over'
        aria-hidden='true'
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio='none'>
        {sun && (
          <>
            <path className='vg-hud-map-term' d={terminatorPath(sun)} />
            <circle
              className='vg-hud-map-sun-halo'
              cx={toX(sun.lon)}
              cy={toY(sun.lat)}
              r='7'
            />
            <circle
              className='vg-hud-map-sun'
              cx={toX(sun.lon)}
              cy={toY(sun.lat)}
              r='2.6'
            />
          </>
        )}
        {markers.map((m, i) =>
          Number.isFinite(m.lat) ? (
            <rect
              key={`${m.code}-${i}`}
              className={`vg-hud-map-city ${m.night ? 'is-night' : ''}`}
              x={toX(m.lon) - 1.6}
              y={toY(m.lat) - 1.6}
              width='3.2'
              height='3.2'
            />
          ) : null
        )}
        {vigrid && (
          <g className='vg-hud-map-vigrid'>
            <circle cx={toX(vigrid.lon)} cy={toY(vigrid.lat)} r='4.2' />
            <circle cx={toX(vigrid.lon)} cy={toY(vigrid.lat)} r='1.3' />
          </g>
        )}
      </svg>
      {children}
    </div>
  )
}

export default HudMap
