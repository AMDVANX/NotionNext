import { useEffect } from 'react'
import { useRouter } from 'next/router'

/**
 * 页面之间的过渡。
 *
 * 现在站内跳转是硬切：旧页消失、新页出现，中间没有任何交代。
 * 用 View Transitions 把两次渲染串起来——旧页轻微上移淡出，
 * 新页从下方淡入，顶栏单独作为一层保持不动。
 *
 * 三条兜底：
 *  - 浏览器不支持 startViewTransition 就直接跳转（Chrome 111+ / Safari 18+ 支持）
 *  - 用户开了「减少动态效果」就不做过渡
 *  - 路由出错也要把 promise 解开，否则页面会卡在过渡里
 */
const ViewTransition = () => {
  const router = useRouter()

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    if (typeof document.startViewTransition !== 'function') return undefined

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduce.matches) return undefined

    let armed = false

    const onStart = () => {
      if (armed) return
      armed = true

      let release
      const hold = new Promise(resolve => {
        release = resolve
      })

      try {
        document.startViewTransition(() => hold)
      } catch (e) {
        release()
        armed = false
        return
      }

      const finish = () => {
        release()
        armed = false
        router.events.off('routeChangeComplete', finish)
        router.events.off('routeChangeError', finish)
      }

      // next/router 的事件是 mitt 发射器，只有 on / off，没有 once
      router.events.on('routeChangeComplete', finish)
      router.events.on('routeChangeError', finish)

      // 兜底：万一两个事件都没来，1.2 秒后强制解开
      window.setTimeout(finish, 1200)
    }

    router.events.on('routeChangeStart', onStart)
    return () => {
      router.events.off('routeChangeStart', onStart)
    }
  }, [router])

  return null
}

export default ViewTransition
