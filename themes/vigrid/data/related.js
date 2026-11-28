/**
 * 文章 ↔ 档案 关联表
 * 依据站内 17 篇正文手工建的索引：slug（去掉前后的 /）→ codex 条目 id。
 * 只放正文里真正出现过、且值得单独开档案的实体。
 */
export const RELATED = {
  'CAUTION/NO-Pedo-Apolitical': ['vigrid', 'montreux', 'vmfo'],
  'Compose/Registry': ['vmfo', 'town', 'fenrir'],
  'Interludium/D-016': ['fenrir', 'grail-lily', 'ngia', 'charitenberg'],
  'Interludium/Elephantsgraveyard': ['fura', 'grail'],
  'Interludium/Grail': ['grail', 'grail-lily'],
  'Interludium/Lily': ['grail-lily', 'ngia', 'sacred-tree'],
  'Interludium/Metsavennad': ['metsavennad', 'grail'],
  'Interludium/ODIN': ['odin', 'sacred-tree', 'ngia', 'stirling'],
  'Interludium/TheBar': ['stirling', 'stirling-bar', 'odin'],
  'Motive/Haras': ['haras', 'fenrir'],
  'Motive/ProjectFenrir': [
    'fenrir',
    'town',
    'charitenberg',
    'silence-clause',
    'subject-a',
    'lever'
  ],
  'Motive/VMFO': ['vmfo', 'montreux', 'charitenberg', 'vigrid'],
  'Motive/Vigrid': ['vigrid', 'montreux', 'vmfo', 'town'],
  Welcome: ['vigrid', 'montreux']
}

/** 归一化 slug：兼容带/不带前导斜杠、以及大小写差异 */
export const relatedFor = slug => {
  if (!slug) return []
  const key = String(slug).replace(/^\/+|\/+$/g, '')
  if (RELATED[key]) return RELATED[key]
  const hit = Object.keys(RELATED).find(
    k => k.toLowerCase() === key.toLowerCase()
  )
  return hit ? RELATED[hit] : []
}
