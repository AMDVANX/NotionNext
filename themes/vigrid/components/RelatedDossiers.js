import { codexById } from '../data/codex'
import { relatedFor } from '../data/related'

/**
 * 文章底部的关联档案。
 * 读到「哈拉斯」「斯特灵酒馆」这类专名时，下面给出可点开的档案卡，
 * 而不是让读者自己去索引页翻。
 */
const RelatedDossiers = ({ post }) => {
  const ids = relatedFor(post?.slug || post?.href)
  const entries = ids.map(id => codexById(id)).filter(Boolean)

  if (!entries.length) return null

  return (
    <section className='vg-rel' aria-label='RELATED DOSSIERS'>
      <div className='vg-rel-head'>
        <span className='vg-rel-kicker'>RELATED DOSSIERS</span>
        <span className='vg-rel-count'>
          {String(entries.length).padStart(2, '0')} FILES
        </span>
      </div>

      <ul className='vg-rel-list'>
        {entries.map(e => (
          <li key={e.id} className='vg-rel-item'>
            <a href='/codex' className='vg-rel-link'>
              <span className='vg-rel-code'>{e.code}</span>
              <span className='vg-rel-body'>
                <span className='vg-rel-cn'>{e.cn}</span>
                <span className='vg-rel-en'>{e.en}</span>
              </span>
              <span
                className={`vg-rel-status ${
                  /HOSTILE|LETHAL|CONTESTED|BLACK|PURSUED/.test(
                    (e.status || '').toUpperCase()
                  )
                    ? 'is-hot'
                    : ''
                }`}>
                {(e.status || '').split('/')[0].trim()}
              </span>
              <span className='vg-rel-arrow' aria-hidden='true'>
                →
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default RelatedDossiers
