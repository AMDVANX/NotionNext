import { useEffect, useState } from 'react'

/**
 * 欢迎语
 *
 * 每次打开页面随机抽一种语言的「欢迎来到 VIGRID」，使用各语言的正式/官方语体。
 * 十三种：英 / 日 / 俄 / 韩 / 中 / 法 / 芬 / 瑞 / 德 / 西 / 意 / 阿 / 挪威。
 *
 * 首屏服务端渲染固定用英文（索引 0），挂载后再随机替换 ——
 * 避免 SSR 与客户端不一致导致的 hydration 报错。
 */

const GREETINGS = [
  { code: 'EN', lang: 'en', text: 'WELCOME TO VIGRID' },
  { code: 'JP', lang: 'ja', text: 'VIGRID へようこそ' },
  { code: 'RU', lang: 'ru', text: 'ДОБРО ПОЖАЛОВАТЬ В VIGRID' },
  { code: 'KO', lang: 'ko', text: 'VIGRID에 오신 것을 환영합니다' },
  { code: 'CN', lang: 'zh-Hans', text: '欢迎莅临 VIGRID' },
  { code: 'FR', lang: 'fr', text: 'BIENVENUE À VIGRID' },
  { code: 'FI', lang: 'fi', text: 'TERVETULOA VIGRIDIIN' },
  { code: 'SV', lang: 'sv', text: 'VÄLKOMMEN TILL VIGRID' },
  { code: 'DE', lang: 'de', text: 'WILLKOMMEN BEI VIGRID' },
  { code: 'ES', lang: 'es', text: 'BIENVENIDO A VIGRID' },
  { code: 'IT', lang: 'it', text: 'BENVENUTI A VIGRID' },
  { code: 'AR', lang: 'ar', dir: 'rtl', text: 'مرحباً بكم في فيغريد' },
  { code: 'NO', lang: 'no', text: 'VELKOMMEN TIL VIGRID' }
]

const Welcome = ({ random = true, fixedText = '' }) => {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    if (!random) return
    setIdx(Math.floor(Math.random() * GREETINGS.length))
  }, [random])

  const g = GREETINGS[idx] || GREETINGS[0]
  const text = random ? g.text : fixedText || GREETINGS[0].text

  return (
    <section className='vg-welcome'>
      {/* 这是首页唯一的 h1：它确实是这个站点的标题，只是每次用不同语言说。
          lang 跟着语言走，屏幕阅读器才不会拿中文音库念俄语。 */}
      <h1
        className='vg-welcome-text'
        lang={random ? g.lang : 'en'}
        dir={random && g.dir ? g.dir : undefined}
        suppressHydrationWarning
      >
        {text}
      </h1>
    </section>
  )
}

export default Welcome
