/**
 * 日期刊印式写法
 *
 * NotionNext 给的 publishDay 是 "2021-7-2" 这种不补零的原样字符串，
 * 摆在全大写小字里像机器吐出来的。这里改成图廓式的日-月-年：
 *   2021-7-2  ->  02 JUL 2021
 */
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']

export function dateLabel(raw) {
  if (!raw) return ''
  const m = String(raw).match(/^(\d{4})[-/.](\d{1,2})(?:[-/.](\d{1,2}))?/)
  if (!m) return String(raw)
  const year = m[1]
  const month = MONTHS[Number(m[2]) - 1] || ''
  if (!m[3]) return month ? `${month} ${year}` : year
  return `${m[3].padStart(2, '0')} ${month} ${year}`
}

export default dateLabel
