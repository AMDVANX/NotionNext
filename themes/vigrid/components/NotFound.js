import { useRouter } from 'next/router'
import SmartLink from '@/components/SmartLink'

/**
 * 404 —— 被涂黑的档案
 *
 * 不用「页面不存在」这种话，而是模拟一份「请求的卷宗不在架子上」的档案页：
 * 正文位置是三根涂黑条（说明这里本来有内容，被抹掉了），
 * 右上角盖一个「NOT ON FILE」的印章，底下把请求的路径原样回显。
 */
const NotFound = () => {
  const router = useRouter()
  const path = router?.asPath || '/'

  return (
    <section className='vg-sec vg-404' style={{ marginTop: 18 }}>
      <div className='vg-404-head'>
        <div className='vg-404-kicker'>ERR // 404</div>
        <h1 className='vg-404-title'>Not On File</h1>
        <div className='vg-404-stamp' aria-hidden='true'>
          <span>NOT ON FILE</span>
        </div>
      </div>

      <div className='vg-404-sheet'>
        <div className='vg-404-redact'>
          <span style={{ width: '58%' }} />
          <span style={{ width: '82%' }} />
          <span style={{ width: '37%' }} />
        </div>

        <dl className='vg-404-meta'>
          <div>
            <dt>REQUEST</dt>
            <dd>
              <code>{path}</code>
            </dd>
          </div>
          <div>
            <dt>STATUS</dt>
            <dd className='is-warn'>NOT IN ARCHIVE</dd>
          </div>
        </dl>

        <p className='vg-404-note'>
          这份卷宗要么不存在，要么已被撤出公开档案。也有可能是编号敲错了。
        </p>

        <div className='vg-404-actions'>
          <SmartLink href='/' className='vg-404-btn is-primary'>
            返回索引
          </SmartLink>
          <SmartLink href='/archive' className='vg-404-btn'>
            全部记录
          </SmartLink>
          <SmartLink href='/search' className='vg-404-btn'>
            检索
          </SmartLink>
        </div>
      </div>
    </section>
  )
}

export default NotFound
