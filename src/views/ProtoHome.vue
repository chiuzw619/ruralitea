<template>
  <div class="proto" :class="{ dark }" ref="root">
    <canvas ref="canvas" class="stage" aria-hidden="true"></canvas>

    <!-- 茶包：掛在「茶色的日」前面的一幅線描 -->
    <div class="bag" :class="{ on: bagOn }" ref="bagEl" aria-hidden="true">
      <svg viewBox="-60 -330 120 400">
        <defs>
          <linearGradient id="bagPaper" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#fffdf6" />
            <stop offset="1" stop-color="#ece2cc" />
          </linearGradient>
          <radialGradient id="bagTea" cx="0.5" cy="0.62" r="0.6">
            <stop offset="0" stop-color="#4a1f0c" stop-opacity="0.9" />
            <stop offset="0.55" stop-color="#7a3a18" stop-opacity="0.6" />
            <stop offset="1" stop-color="#9a5a2a" stop-opacity="0" />
          </radialGradient>
          <pattern id="bagGauze" width="3" height="3" patternUnits="userSpaceOnUse">
            <path d="M0 0H3M0 0V3" stroke="#6b5a48" stroke-width="0.25" opacity="0.4" />
          </pattern>
          <filter id="bagShadow" x="-40%" y="-30%" width="180%" height="170%">
            <feDropShadow dx="0" dy="7" stdDeviation="7" flood-color="#2a1408" flood-opacity="0.3" />
          </filter>
          <filter id="bagBlur"><feGaussianBlur stdDeviation="4" /></filter>
          <clipPath id="bagClip"><path d="M-30,-70 L30,-70 L42,-52 L44,56 Q0,72 -44,56 L-42,-52 Z" /></clipPath>
        </defs>
        <!-- 棉線 -->
        <path d="M0,-66 C1,-300 -1,-900 0,-1600" fill="none" stroke="#fbf7ec" stroke-width="1.1" opacity="0.92" />
        <!-- 紙標：上面是丘山的圖徽 -->
        <g transform="rotate(-5 0 -200)" filter="url(#bagShadow)">
          <rect x="-19" y="-206" width="38" height="52" rx="2" fill="#fbf7ec" />
          <circle cx="0" cy="-199" r="1.7" fill="#b9a98c" />
          <image :href="asset('/emblem.png')" x="-14.5" y="-190" width="29" height="15" />
          <line x1="-9" y1="-167" x2="9" y2="-167" stroke="#a8392b" stroke-width="0.7" opacity="0.8" />
        </g>
        <!-- 茶包本體：棉紙、紙紋、透出來的茶葉、封邊、釘書針 -->
        <g filter="url(#bagShadow)">
          <path d="M-30,-70 L30,-70 L42,-52 L44,56 Q0,72 -44,56 L-42,-52 Z" fill="url(#bagPaper)" />
        </g>
        <g clip-path="url(#bagClip)">
          <ellipse cx="-2" cy="24" rx="46" ry="44" fill="url(#bagTea)" filter="url(#bagBlur)" />
          <ellipse cx="8" cy="40" rx="30" ry="20" fill="#3a1608" opacity="0.35" filter="url(#bagBlur)" />
          <rect x="-50" y="-80" width="100" height="160" fill="url(#bagGauze)" />
          <path d="M-42,-52 L42,-52" stroke="#8a7a62" stroke-width="0.6" opacity="0.5" />
          <path d="M-30,-70 L30,-70 L42,-52 L-42,-52 Z" fill="#d9cdb4" opacity="0.45" />
        </g>
        <path d="M-37,-46 L-39,52 Q0,65 39,52 L37,-46" fill="none" stroke="#8a7a62" stroke-width="0.6" stroke-dasharray="1.6 2.2" opacity="0.55" />
        <path d="M-30,-70 L30,-70 L42,-52 L44,56 Q0,72 -44,56 L-42,-52 Z" fill="none" stroke="#7a6a54" stroke-width="0.7" opacity="0.55" stroke-linejoin="round" />
        <line x1="-5" y1="-62" x2="5" y2="-62" stroke="#9a9a98" stroke-width="1.6" stroke-linecap="round" />
      </svg>
    </div>

    <header class="nav">
      <a href="#top" class="brand"><img :src="asset('/favicon.png')" alt="" class="mark" />{{ brand.name }}<span>{{ brand.latin }}</span></a>
      <nav>
        <a href="#menu">茶單</a>
        <a :href="`#${teas[0].id}`">茶款</a>
        <a href="#story">關於</a>
        <a href="#brew">怎麼泡</a>
        <a href="#contact" class="nav-cta">詢問</a>
      </nav>
    </header>

    <ol class="dots" :class="{ show: activeTea >= 0 }" aria-label="茶款">
      <li v-for="(tea, i) in teas" :key="tea.id">
        <a :href="`#${tea.id}`" :class="{ on: activeTea === i }" :style="{ '--dot': tea.look.liquor }" :aria-label="tea.name">
          <span>{{ tea.name }}</span>
        </a>
      </li>
    </ol>

    <main>
      <!-- Hero -->
      <section id="top" class="stop hero" data-stop>
        <div class="hero-copy scrim">
          <p class="eyebrow rv">{{ hero.eyebrow }}</p>
          <h1 class="rv" style="--d: 80ms">
            <template v-for="(line, i) in hero.title" :key="i">{{ line }}<br v-if="i < hero.title.length - 1" /></template>
          </h1>
          <p class="lede rv" style="--d: 160ms">
            <template v-for="(line, i) in hero.lede" :key="i">{{ line }}<br v-if="i < hero.lede.length - 1" /></template>
          </p>
          <a href="#intro" class="cue rv" style="--d: 240ms"><i></i>{{ hero.cta }}</a>
        </div>
        <p class="verse" :aria-label="`${hero.verse}。${hero.verseSource}`">
          {{ hero.verse }}<small>{{ hero.verseSource }}</small>
        </p>
        <span class="seal" aria-hidden="true">丘山</span>
      </section>

      <!-- Intro -->
      <section id="intro" class="stop intro" data-stop>
        <div class="intro-copy scrim">
          <p v-if="intro.eyebrow" class="eyebrow rv">{{ intro.eyebrow }}</p>
          <h2 class="rv" style="--d: 80ms">
            <template v-for="(line, i) in intro.title" :key="i">{{ line }}<br v-if="i < intro.title.length - 1" /></template>
          </h2>
          <p class="rv" style="--d: 160ms">
            <template v-for="(line, i) in intro.note" :key="i">{{ line }}<br v-if="i < intro.note.length - 1" /></template>
          </p>
        </div>
      </section>

      <!-- 茶單：一張手寫的紙 -->
      <section id="menu" class="stop menu" data-stop>
        <div class="sheet-wrap rv">
          <div class="sheet">
            <div class="sheet-inner">
              <div class="col head">
                <span class="shop">{{ menu.shop }}</span>
                <span class="ttl">{{ menu.title }}</span>
              </div>
              <a v-for="tea in teas" :key="tea.id" :href="`#${tea.id}`" class="col item">
                <span class="n">{{ tea.name }}</span>
                <span class="dose">
                  <span>{{ tea.kind }}</span>
                  <span v-if="tea.price">{{ selling.unit + capital(tea.price) }}</span>
                  <span v-else>{{ tea.bag ? menu.leafAsk : menu.ask }}</span>
                  <span v-if="tea.bag">{{ tea.bag.menuUnit + capital(tea.bag.price) }}</span>
                </span>
                <span class="num" v-if="tea.price || tea.bag">NT$ {{ (tea.price || tea.bag.price).toLocaleString() }}</span>
              </a>
              <div class="col sign">
                <span>{{ menu.closing }}</span>
                <span class="by">{{ menu.sign }}</span>
                <i class="stamp">{{ menu.stamp }}</i>
              </div>
            </div>
          </div>
          <p class="sheet-note">{{ menu.lede }}</p>
        </div>
      </section>

      <!-- Teas -->
      <section
        v-for="(tea, i) in teas"
        :id="tea.id"
        :key="tea.id"
        class="stop tea"
        :class="i % 2 ? 'is-right' : 'is-left'"
        data-stop
      >
        <article class="tea-card scrim">
          <p class="count rv"><em>{{ tea.no }}</em><i></i><span v-if="tea.kind">{{ tea.kind }}</span></p>
          <h2 class="rv" style="--d: 60ms">{{ tea.name }}</h2>
          <p class="roman rv" style="--d: 100ms">{{ tea.roman }}</p>
          <p class="hook rv" style="--d: 140ms">{{ tea.hook }}</p>
          <p class="desc rv" style="--d: 180ms">{{ tea.desc }}</p>

          <div v-if="tea.forms" class="forms rv" style="--d: 200ms" role="group" aria-label="型態">
            <button
              v-for="(label, key) in tea.forms"
              :key="key"
              type="button"
              :class="{ on: form === key }"
              :aria-pressed="form === key"
              @click="form = key"
            >{{ label }}</button>
            <p v-if="form === 'bag'">{{ tea.bagNote }}</p>
          </div>

          <dl class="spec rv" style="--d: 240ms">
            <div v-for="[label, value] in tea.specs" :key="label">
              <dt>{{ label }}</dt>
              <dd>{{ value }}</dd>
            </div>
            <div>
              <dt>{{ selling.labels.price }}</dt>
              <dd v-if="offer(tea).price" class="price"><b>NT$ {{ offer(tea).price.toLocaleString() }}</b>／{{ offer(tea).unit }}</dd>
              <dd v-else>{{ selling.ask }}</dd>
            </div>
            <div>
              <dt>{{ selling.labels.pack }}</dt>
              <!-- 茶包：一個盒子 -->
              <dd v-if="offer(tea).box" class="packs">
                <span class="pk on">
                  <span class="ic">
                    <svg class="box" viewBox="0 0 30 22" aria-hidden="true">
                      <path d="M3 8h24v12H3zM3 8l3.5-5h17L27 8M12 8v4.5h6V8" />
                    </svg>
                  </span>
                  <b>{{ offer(tea).pack }}</b>
                </span>
              </dd>
              <!-- 茶葉：一個小茶袋是一包四兩，兩包半斤，四包一斤 -->
              <dd v-else class="packs" role="img" :aria-label="selling.pack">
                <span v-for="p in selling.packs" :key="p.label" class="pk" :class="{ on: p.unit }">
                  <span class="ic">
                    <svg v-for="n in p.count" :key="n" class="pouch" viewBox="0 0 16 22" aria-hidden="true">
                      <path d="M2.5 2.5h11v17h-11zM2.5 5.5h11M5.5 10h5v4.5h-5z" />
                    </svg>
                  </span>
                  <b>{{ p.label }}</b>
                  <small>{{ p.grams }}</small>
                </span>
              </dd>
            </div>
          </dl>
          <div class="asks rv" style="--d: 300ms">
            <a class="btn solid" :href="igMessage || '#contact'" :target="igMessage ? '_blank' : null" rel="noopener" @click="copyInquiry(tea)">
              {{ inquiry.ig }}<i>→</i>
            </a>
            <a class="btn" :href="messengerLink(tea)" target="_blank" rel="noopener">{{ inquiry.messenger }}</a>
            <p>{{ inquiry.hint }}</p>
          </div>
        </article>
      </section>

      <!-- Story：左邊讀故事，右邊一扇圓窗看麒麟潭 -->
      <section id="story" class="stop story" data-stop>
        <div class="story-grid">
          <aside class="lake">
            <div class="lake-window">
              <div class="lake-photo">
                <img
                  v-for="(ph, i) in story.photos"
                  :key="ph.src"
                  :src="asset(ph.src)"
                  :alt="ph.alt"
                  :class="{ on: lakeIndex === i }"
                  loading="lazy"
                />
              </div>
              <!-- 窗花：一圈斜方格的窗櫺，照片的邊緣在它底下淡出 -->
              <svg class="lake-lattice" viewBox="-100 -100 200 200" aria-hidden="true">
                <defs>
                  <pattern id="lakeLat" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <path d="M0 0H9M0 0V9" />
                    <rect x="3" y="3" width="3" height="3" />
                  </pattern>
                </defs>
                <path
                  class="ring"
                  fill="url(#lakeLat)"
                  fill-rule="evenodd"
                  d="M-98,0a98,98 0 1,0 196,0a98,98 0 1,0 -196,0Z M-84,0a84,84 0 1,0 168,0a84,84 0 1,0 -168,0Z"
                />
                <circle r="98" />
                <circle r="84" />
                <circle r="81.5" class="thin" />
              </svg>
            </div>
            <p class="lake-cap">
              <span>{{ story.photoCaption }}</span>
              <b v-for="(ph, i) in story.photos" :key="ph.label" :class="{ on: lakeIndex === i }">{{ ph.label }}</b>
            </p>
          </aside>
          <div class="story-text">
            <p class="eyebrow rv">{{ story.eyebrow }}</p>
            <h2 class="rv" style="--d: 80ms">
              <template v-for="(line, i) in story.title" :key="i">{{ line }}<br v-if="i < story.title.length - 1" /></template>
            </h2>
            <div class="sec-lede rv" style="--d: 160ms">
              <p v-for="para in story.lede" :key="para">{{ para }}</p>
            </div>
            <ol class="beats">
              <li class="rv" v-for="p in story.beats" :key="p.title">
                <em>{{ p.no }}</em>
                <h3>{{ p.title }}</h3>
                <p v-for="para in p.body" :key="para">{{ para }}</p>
              </li>
            </ol>
            <p class="closing rv">{{ story.closing }}</p>
          </div>
        </div>
      </section>

      <!-- Brew -->
      <section id="brew" class="stop brew" data-stop>
        <div class="wrap">
          <p class="eyebrow rv">{{ brew.eyebrow }}</p>
          <h2 class="rv" style="--d: 80ms">{{ brew.title }}</h2>
          <figure class="photos wide rv" style="--d: 120ms">
            <img v-for="ph in brew.photos" :key="ph.src" :src="asset(ph.src)" :alt="ph.alt" loading="lazy" />
          </figure>
          <ul class="ways">
            <li class="rv" v-for="(w, i) in brew.ways" :key="w.title" :style="{ '--d': 160 + i * 80 + 'ms' }">
              <svg class="way-icon" viewBox="0 0 64 64" aria-hidden="true">
                <!-- 冷泡：一只水壺，壺裡浮著茶葉，壺外有水珠 -->
                <g v-if="w.icon === 'cold'">
                  <path d="M26 6h12v5H26z" />
                  <path d="M27 11v4q-6 4-6 11v27q0 5 5 5h12q5 0 5-5V26q0-7-6-11v-4" />
                  <path class="a" d="M21 29q3-2 5.5 0t5.5 0 5.5 0 5.5 0" />
                  <path class="a" d="M27 40q4-4 7 0-4 3-7 0zM31 49q4-3 6 1-4 2-6-1z" />
                  <path class="a" d="M49 30v3M52 40v2M13 36v3" />
                </g>
                <!-- 馬克杯：杯緣掛著茶包的線，杯口有熱氣 -->
                <g v-else-if="w.icon === 'mug'">
                  <path d="M15 24h30v22q0 9-9 9H24q-9 0-9-9z" />
                  <path d="M45 30h3q7 0 7 7t-7 7h-3" />
                  <path class="a" d="M25 24q-1-5-5-3l-5 11" />
                  <path class="a" d="M10 32h8v9h-8z" />
                  <path class="a" d="M27 17q-3-4 0-7M35 17q-3-4 0-7" />
                </g>
                <!-- 蓋杯：蓋、杯、托 -->
                <g v-else>
                  <path d="M29 13h6v4h-6z" />
                  <path d="M17 27q15-18 30 0" />
                  <path d="M14 28h36" />
                  <path d="M17 31q2 16 11 18h8q9-2 11-18" />
                  <path d="M27 49v3h10v-3" />
                  <path class="a" d="M9 53q23 9 46 0" />
                </g>
              </svg>
              <h3>{{ w.title }}</h3>
              <p class="spec-line">{{ w.spec }}</p>
              <p>{{ w.body }}</p>
            </li>
          </ul>
        </div>
      </section>

      <!-- CTA -->
      <section id="contact" class="stop cta" data-stop>
        <div class="cta-copy scrim">
          <h2 class="rv">
            <template v-for="(line, i) in cta.title" :key="i">{{ line }}<br v-if="i < cta.title.length - 1" class="m-only" /></template>
          </h2>
          <p class="rv" style="--d: 80ms">{{ cta.lede }}</p>
          <div class="cta-btns rv" style="--d: 160ms">
            <a class="btn solid" :href="leaveLine(`https://www.instagram.com/${brand.instagram}/`)" target="_blank" rel="noopener">{{ cta.instagram }}</a>
            <a class="btn" :href="leaveLine(brand.facebook)" target="_blank" rel="noopener">{{ cta.facebook }}</a>
          </div>
        </div>
      </section>
    </main>

    <p class="toast" :class="{ on: toast }" role="status" aria-live="polite">{{ inquiry.copied }}</p>

    <footer class="foot">
      <span>© 2026 {{ brand.name }} {{ brand.latin }} · {{ brand.place }}</span>
      <a href="#top">回到最上 ↑</a>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { brand, hero, intro, teas, selling, inquiry, menu, story, brew, cta } from '../data/homeContent'

// IG 私訊連結：填了帳號才會有，點下去直接開啟與該帳號的對話
// LINE 的內建瀏覽器開不了 Facebook、Instagram 的私訊（會顯示「瀏覽器不受支援」）。
// LINE 認得網址上的 openExternalBrowser=1：看到就改用手機的預設瀏覽器開，
// 系統再把 m.me、ig.me 這類連結交給對應的 App。其他瀏覽器不受影響。
function leaveLine(url, ua = navigator.userAgent) {
  if (!/\bLine\//i.test(ua)) return url
  return url + (url.includes('?') ? '&' : '?') + 'openExternalBrowser=1'
}
if (import.meta.env.DEV) window.__leaveLine = leaveLine

const igMessage = brand.instagram ? leaveLine(`https://ig.me/m/${brand.instagram}`) : ''

// 這款茶目前要顯示的售價與包裝：有茶包、且切到「茶包」時用茶包的，否則用茶葉的
const offer = (tea) =>
  tea.bag && form.value === 'bag'
    ? tea.bag
    : { unit: selling.unit, price: tea.price, pack: selling.pack }

// 詢問訊息：依茶款（阿薩姆再依茶葉／茶包）帶入品名與售價
function inquiryText(tea) {
  const o = offer(tea)
  const item = tea.name + (tea.forms ? `（${tea.forms[form.value]}）` : '')
  const unit = o.unit === '盒' ? '一盒' : o.unit
  const price = o.price ? `，${unit} NT$ ${o.price.toLocaleString()}` : ''
  return inquiry.template.replace('{item}', item).replace('{price}', price)
}

// Messenger 可以直接把訊息帶進對話框
const messengerLink = (tea) => leaveLine(`https://m.me/${brand.messenger}?text=${encodeURIComponent(inquiryText(tea))}`)

// IG 不能預先填字，所以先複製到剪貼簿，再開啟私訊，客人貼上即可
const toast = ref(false)
let toastTimer = 0
function copyInquiry(tea) {
  const text = inquiryText(tea)
  let ok = false
  try {
    // 同步複製：在分頁切走之前就完成，手機上比較可靠
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;'
    document.body.appendChild(ta)
    ta.select()
    ta.setSelectionRange(0, text.length)
    ok = document.execCommand('copy')
    ta.remove()
  } catch { /* 改用下面的方式 */ }
  if (!ok) navigator.clipboard?.writeText(text).catch(() => {})
  if (import.meta.env.DEV) window.__lastInquiry = text
  toast.value = true
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toast.value = false }, 6000)
}

// 網站可能放在子路徑（例如 GitHub Pages 的 /專案名/），圖片路徑一律經過這裡
const asset = (path) => import.meta.env.BASE_URL + path.replace(/^\//, '')

// 金額轉成大寫國字（茶單用）：3000 → 參仟圓
const CAP = '零壹貳參肆伍陸柒捌玖'
function capital(n) {
  const units = ['', '拾', '佰', '仟']
  const digits = String(n).split('').map(Number)
  let out = ''
  digits.forEach((d, i) => {
    if (d) out += CAP[d] + units[digits.length - 1 - i]
    else if (out && !out.endsWith('零') && digits.slice(i).some(Boolean)) out += '零'
  })
  return out + '圓'
}

// 阿薩姆紅茶可切換「茶葉／茶包」，預設先給看茶包
const form = ref('bag')

// ---- 一天的光：每個時段的天、遠山、近山、霧 ----
const sky = (skyT, skyB, far, near, mist) => ({ skyT, skyB, far, near, mist })
const DAWN = sky('#D9E2DF', '#F2EEE3', '#AEBDB8', '#3E5248', '#F3F0E7')
// 六款茶依序走過一天：晨光 → 上午 → 正午 → 午後 → 斜陽 → 日落
const DAY = [
  sky('#ECE2C6', '#F7F0DE', '#C0B48E', '#55502F', '#F8F2E3'),
  sky('#E8DEC4', '#F6EFDF', '#B9AE90', '#4F4A32', '#F7F1E4'),
  sky('#DAE5DA', '#F3F1E3', '#A9BBA6', '#3D5540', '#F4F2E8'),
  sky('#CFDCDD', '#F1EDE1', '#A2B3B2', '#3B4D4B', '#F4F2EA'),
  sky('#E6CDA2', '#F4E3C4', '#B8926A', '#4A3322', '#F6E8D0'),
  sky('#DDB08C', '#F2D6B6', '#A8705A', '#3A1E1A', '#F4DEC6'),
]
const EVENING = sky('#C9A58A', '#EBCFB4', '#8C6A5A', '#2A1A16', '#EEDCC8') // 向晚
const DUSK = sky('#2B2E45', '#B9766A', '#5A4A5E', '#15131F', '#2C2A3E')    // 暮色
const TWILIGHT = sky('#1B2238', '#565470', '#343A52', '#0E111C', '#222840')
const NIGHT = sky('#0E1424', '#2A3048', '#232B42', '#080B14', '#1A2036')

// 每個 section 對應一個畫面狀態。d = 桌機橫排，m = 直排（手機、平板）
// xf：日的左右位置（-1 左緣～1 右緣）；sy：上下（0 為畫面中央，0.5 為頂）；sr：半徑（以畫面高度計）
const stops = [
  { ...DAWN, sun: '#EAD9A0', alt: 0.3, veil: 0, mistAmt: 0.75, d: { xf: 0.42, sy: 0.24, sr: 0.055 }, m: { xf: 0.4, sy: 0.3, sr: 0.045 } },
  { ...DAWN, sun: '#EAD9A0', alt: 0.35, veil: 0.08, mistAmt: 0.85, d: { xf: 0, sy: 0.33, sr: 0.04 }, m: { xf: 0, sy: 0.34, sr: 0.035 } },
  // 茶單：晨光裡的一張紙
  { ...DAWN, sun: '#EAD9A0', alt: 0.35, veil: 0.24, mistAmt: 0.85, d: { xf: 0.7, sy: 0.3, sr: 0.035 }, m: { xf: 0.55, sy: 0.38, sr: 0.03 } },
  ...teas.map((t, i) => ({
    ...DAY[i], sun: t.look.liquor, tea: i, id: t.id,
    alt: 0.3 + i * 0.05, veil: 0.05, mistAmt: 0.7,
    d: { xf: i % 2 ? -0.45 : 0.45, sy: 0.19, sr: 0.18 },
    m: { xf: 0, sy: 0.28, sr: 0.12 },
  })),
  { ...DUSK, sun: '#E9A27C', alt: 0.45, veil: 0.42, mistAmt: 0.6, d: { xf: 0.42, sy: 0.02, sr: 0.001 }, m: { xf: 0, sy: 0.25, sr: 0.001 } },
  { ...TWILIGHT, sun: '#E9E2CC', alt: 0.4, veil: 0.6, mistAmt: 0.6, d: { xf: 0.72, sy: 0.33, sr: 0.03 }, m: { xf: 0.55, sy: 0.38, sr: 0.025 } },
  { ...NIGHT, sun: '#F1EAD4', alt: 0.35, veil: 0.03, mistAmt: 0.5, d: { xf: 0.4, sy: 0.3, sr: 0.045 }, m: { xf: 0.4, sy: 0.34, sr: 0.04 } },
]

const COLORS = ['skyT', 'skyB', 'far', 'near', 'mist', 'sun']
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
stops.forEach((s, i) => { COLORS.forEach((k) => { s[k] = hex(s[k]) }); s.drift = i * 0.55 })
const mix = (a, b, t) => a + (b - a) * t
const mix3 = (a, b, t) => a.map((v, i) => mix(v, b[i], t))
const css = (c) => `rgb(${c.map((v) => Math.round(v * 255)).join(' ')})`
const lum = (c) => 0.2126 * c[0] ** 2.2 + 0.7152 * c[1] ** 2.2 + 0.0722 * c[2] ** 2.2

const root = ref(null)
const canvas = ref(null)
const bagEl = ref(null)
const activeTea = ref(-1)
const dark = ref(false)
const lakeIndex = ref(0)   // 圓窗目前顯示第幾張麒麟潭
const bagOn = computed(() => teas[activeTea.value]?.id === 'assam' && form.value === 'bag')
let scene = null
let centers = []
let sections = []
let observer = null
let storyEl = null
let lastPaper = ''
let lastSky = ''
let lastR = ''

// 畫面高度在載入時定下來。手機上（尤其 LINE、IG 的內建瀏覽器）捲動時工具列會收合，
// 整個網頁的可視高度跟著變；如果版面跟著變，每一區的高度都會改，畫面就會閃和跳。
// 所以：觸控裝置只在寬度改變（例如轉橫向）時才重新量高度。
let frozenW = 0
let frozenH = 0
function syncViewport() {
  const w = window.innerWidth, h = window.innerHeight
  const touch = window.matchMedia('(pointer: coarse)').matches
  if (frozenW && touch && w === frozenW) return false
  if (w === frozenW && h === frozenH) return false
  frozenW = w
  frozenH = h
  const el = root.value
  el.style.setProperty('--vh', `${h}px`)
  // 背景畫布多留一段，工具列收起來時底下也有畫面，不必再調整大小
  el.style.setProperty('--vh-stage', `${touch ? h + 120 : h}px`)
  return true
}
const viewH = () => frozenH || window.innerHeight

// force：內容高度可能變了（例如字體載入完成），即使視窗沒變也要重新量各區位置
function measure(force = false) {
  if (!syncViewport() && centers.length && !force) return update()
  scene?.resize()
  centers = sections.map((el) => {
    const r = el.getBoundingClientRect()
    return r.top + window.scrollY + r.height / 2
  })
  update()
}

const onResize = () => measure()

function update() {
  if (!centers.length) return
  const vh = viewH()
  const y = window.scrollY + vh / 2
  let i = 0
  while (i < centers.length - 2 && y >= centers[i + 1]) i++
  let t = Math.min(1, Math.max(0, (y - centers[i]) / (centers[i + 1] - centers[i])))
  t = Math.min(1, Math.max(0, (t - 0.28) / 0.44))
  t = t * t * (3 - 2 * t)
  const a = stops[i], b = stops[i + 1]
  const stacked = window.innerWidth < 1024
  const key = stacked ? 'm' : 'd'

  const state = { scale: (stacked ? 0.72 : 1) * mix(a.tea != null ? 0.84 : 1, b.tea != null ? 0.84 : 1, t) }
  for (const k of COLORS) state[k] = mix3(a[k], b[k], t)
  for (const k of ['alt', 'veil', 'mistAmt', 'drift']) state[k] = mix(a[k], b[k], t)
  for (const k of ['xf', 'sy', 'sr']) state[k] = mix(a[key][k], b[key][k], t)
  if (stacked) state.veil = Math.min(1, state.veil + 0.05)

  const el = root.value
  // 顏色沒變就不要寫：這兩個變數牽動整頁的漸層，每寫一次整頁都要重畫
  const paper = css(state.mist), skyTop = css(state.skyT)
  if (paper !== lastPaper) { el.style.setProperty('--paper', paper); lastPaper = paper }
  if (skyTop !== lastSky) { el.style.setProperty('--sky', skyTop); lastSky = skyTop }
  dark.value = lum(state.mist) < 0.3
  activeTea.value = (t < 0.5 ? a : b).tea ?? -1

  // 關於丘山：讀到哪裡，圓窗就換到哪個時辰
  const st = storyEl?.getBoundingClientRect()
  if (st) lakeIndex.value = Math.max(0, Math.min(2, Math.floor(((vh * 0.5 - st.top) / st.height) * 3)))

  scene?.setTarget(state)
}

function placeBag({ x, y, r }) {
  const el = bagEl.value
  if (!el) return
  el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`
  const rr = `${r.toFixed(1)}px`
  if (rr !== lastR) { el.style.setProperty('--r', rr); lastR = rr }
}

onMounted(async () => {
  sections = [...root.value.querySelectorAll('[data-stop]')]
  storyEl = root.value.querySelector('#story')
  measure()
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', onResize)
  document.fonts?.ready.then(() => measure(true))

  observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); observer.unobserve(e.target) }
    })
  }, { threshold: 0.2 })
  root.value.querySelectorAll('.rv').forEach((el) => observer.observe(el))

  // 畫面延後載入：文字先出現，場景失敗也不影響閱讀
  try {
    const { createMountainScene } = await import('../scene/mountainScene.js')
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    scene = createMountainScene(canvas.value, { calm, onFrame: placeBag })
    if (import.meta.env.DEV) window.__scene = scene
    update()
    canvas.value.classList.add('ready')
  } catch (err) {
    console.warn('山景無法啟動，改用純版面', err)
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', update)
  window.removeEventListener('resize', onResize)
  observer?.disconnect()
  scene?.dispose()
})
</script>

<style scoped>
.proto {
  --paper: #f3f0e7;
  --sky: #d9e2df;
  --ink: #1e2822;
  --mute: rgb(30 40 34 / 0.74);
  --faint: rgb(30 40 34 / 0.5);
  --accent: #7a5f24;
  --line: rgb(30 40 34 / 0.2);
  --serif: 'Noto Serif TC', 'Songti TC', 'PMingLiU', serif;
  --latin: 'Cormorant Garamond', 'Noto Serif TC', serif;
  --sans: 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif;
  --pad: clamp(1.5rem, 6vw, 6.5rem);
  position: relative;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--sans);
  font-weight: 400;
  font-size: 0.95rem;
  line-height: 2;
  letter-spacing: 0.04em;
  overflow-x: clip;
  transition: color 0.8s ease;
}
.proto.dark {
  --ink: #efe9d9;
  --mute: rgb(239 233 217 / 0.76);
  --faint: rgb(239 233 217 / 0.5);
  --accent: #d2b97f;
  --line: rgb(239 233 217 / 0.24);
}

.stage {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  /* 高度由程式在載入時定下來，之後不隨 App 內建瀏覽器的工具列收合而變 */
  height: var(--vh-stage, 100vh);
  z-index: 0;
  pointer-events: none;
  opacity: 0;
  transition: opacity 1.8s ease;
}
.stage.ready { opacity: 1; }

/* ---------- 茶包線描 ---------- */
.bag { position: fixed; left: 0; top: 0; z-index: 1; pointer-events: none; opacity: 0; transition: opacity 0.9s ease; }
.bag.on { opacity: 1; transition-delay: 0.35s; }
.bag svg {
  --u: calc(var(--r, 100px) * 1.12 / 124);
  position: absolute;
  left: calc(-60 * var(--u));
  top: calc(-330 * var(--u));
  width: calc(120 * var(--u));
  height: calc(400 * var(--u));
  overflow: visible;
  transform-origin: 50% -300%;
  animation: sway 7s ease-in-out infinite alternate;
}
@keyframes sway { from { transform: rotate(-1.4deg); } to { transform: rotate(1.4deg); } }
main { position: relative; z-index: 2; }

/* 文字後面的一團霧，讓字在山前仍然好讀 */
.scrim { position: relative; isolation: isolate; }
.scrim::before {
  content: '';
  position: absolute;
  inset: -6rem -8rem;
  z-index: -1;
  background: radial-gradient(ellipse closest-side, color-mix(in srgb, var(--paper) 80%, transparent) 55%, transparent);
  pointer-events: none;
}

/* ---------- Nav ---------- */
.nav {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.6rem clamp(1.5rem, 4vw, 3.5rem) 1.2rem;
}
.nav::before {
  content: '';
  position: absolute;
  inset: 0 0 -1.5rem 0;
  z-index: -1;
  background: linear-gradient(color-mix(in srgb, var(--sky) 96%, transparent) 55%, transparent);
  pointer-events: none;
}
.brand {
  font-family: var(--serif);
  font-weight: 600;
  font-size: 1.05rem;
  letter-spacing: 0.32em;
  display: flex;
  align-items: baseline;
  gap: 0.9rem;
}
.brand .mark { height: 2.1rem; width: 2.1rem; border-radius: 50%; align-self: center; margin-right: -0.1rem; }
.brand span { font-family: var(--latin); font-style: italic; font-weight: 500; font-size: 1.02rem; letter-spacing: 0.06em; color: var(--accent); }
.nav nav { display: flex; align-items: center; gap: clamp(1.2rem, 2.6vw, 2.6rem); font-size: 0.8rem; letter-spacing: 0.32em; }
.nav nav a { color: var(--mute); transition: color 0.3s; }
.nav nav a:hover { color: var(--ink); }
.nav nav .nav-cta { color: var(--ink); border: 1px solid var(--line); padding: 0.3rem 1.1rem 0.3rem 1.4rem; transition: background 0.3s, color 0.3s; }
.nav nav .nav-cta:hover { color: var(--paper); background: var(--ink); }

/* ---------- Tea dots ---------- */
.dots {
  position: fixed;
  right: clamp(1.2rem, 2.4vw, 2.4rem);
  top: 50%;
  transform: translateY(-50%);
  z-index: 15;
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.6s ease;
}
.dots.show { opacity: 1; pointer-events: auto; }
.dots a { display: flex; align-items: center; justify-content: flex-end; gap: 0.8rem; height: 10px; }
.dots a::after {
  content: '';
  width: 7px; height: 7px;
  border-radius: 50%;
  background: var(--dot);
  box-shadow: 0 0 0 1px var(--line);
  transition: transform 0.4s, box-shadow 0.4s;
}
.dots a.on::after { transform: scale(1.3); box-shadow: 0 0 0 3px var(--paper), 0 0 0 4px var(--ink); }
.dots span {
  font-family: var(--serif);
  font-size: 0.72rem;
  letter-spacing: 0.24em;
  color: var(--mute);
  opacity: 0;
  transform: translateX(6px);
  transition: opacity 0.3s, transform 0.3s;
  white-space: nowrap;
}
.dots a:hover span, .dots a.on span { opacity: 1; transform: none; }

/* ---------- Shared ---------- */
.stop {
  min-height: var(--vh, 100vh);
  display: flex;
  padding: 8rem var(--pad) 6rem;
}
h1, h2, h3 { font-family: var(--serif); font-weight: 600; line-height: 1.4; letter-spacing: 0.14em; text-wrap: balance; }
.eyebrow {
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 0.76rem;
  letter-spacing: 0.5em;
  color: var(--accent);
  margin-bottom: 2rem;
}
.eyebrow::before { content: ''; width: 2.6rem; height: 1px; background: currentColor; opacity: 0.6; }
.wrap { width: 100%; max-width: 66rem; margin: auto; }
.sec-lede { max-width: 34rem; color: var(--mute); margin-bottom: 4.5rem; }
.m-only { display: none; }

.btn {
  display: inline-flex;
  align-items: center;
  gap: 1.2rem;
  border: 1px solid var(--ink);
  padding: 0.8rem 1.6rem 0.8rem 1.9rem;
  font-size: 0.82rem;
  letter-spacing: 0.34em;
  color: var(--ink);
  transition: background 0.35s, color 0.35s;
}
.btn i { font-style: normal; transition: transform 0.35s; }
.btn:hover { background: var(--ink); color: var(--paper); }
.btn:hover i { transform: translateX(5px); }
.btn.solid { background: var(--ink); color: var(--paper); }
.btn.solid:hover { opacity: 0.85; }
.asks { display: flex; flex-wrap: wrap; gap: 0.6rem; }
.asks .btn { padding: 0.75rem 1.2rem 0.75rem 1.5rem; letter-spacing: 0.24em; gap: 0.8rem; }
.asks p { flex-basis: 100%; margin-top: 0.3rem; font-size: 0.76rem; line-height: 1.7; letter-spacing: 0.06em; color: var(--faint); }
.toast {
  position: fixed;
  left: 50%;
  bottom: 2rem;
  z-index: 30;
  transform: translate(-50%, 1rem);
  max-width: calc(100vw - 2rem);
  padding: 0.7rem 1.4rem;
  background: var(--ink);
  color: var(--paper);
  font-size: 0.82rem;
  letter-spacing: 0.14em;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.4s ease, transform 0.4s ease;
}
.toast.on { opacity: 1; transform: translate(-50%, 0); }
a:focus-visible, button:focus-visible { outline: 1px solid var(--ink); outline-offset: 5px; }

.rv { opacity: 0; transform: translateY(18px); transition: opacity 1.1s ease var(--d, 0ms), transform 1.1s cubic-bezier(0.2, 0.7, 0.2, 1) var(--d, 0ms); }
.rv.in { opacity: 1; transform: none; }

/* ---------- Hero ---------- */
.hero { align-items: flex-start; position: relative; padding-top: calc(var(--vh, 100vh) * 0.22); }
.hero-copy { max-width: 34rem; }
.hero h1 { font-size: clamp(2.2rem, 4.6vw, 4.3rem); letter-spacing: 0.18em; margin-bottom: 2rem; }
.lede { color: var(--mute); margin-bottom: 2.8rem; }
.cue { display: inline-flex; align-items: center; gap: 1.2rem; font-size: 0.78rem; letter-spacing: 0.4em; color: var(--mute); transition: color 0.3s; }
.cue:hover { color: var(--ink); }
.cue i { position: relative; width: 1px; height: 3rem; background: var(--line); overflow: hidden; }
.cue i::after { content: ''; position: absolute; inset: 0; background: var(--ink); animation: drip 2.4s cubic-bezier(0.6, 0, 0.3, 1) infinite; }
@keyframes drip { 0% { transform: translateY(-100%); } 60%, 100% { transform: translateY(100%); } }
.verse {
  position: absolute;
  right: clamp(4rem, 7vw, 7rem);
  top: 8.5rem;
  writing-mode: vertical-rl;
  font-family: var(--serif);
  font-size: 0.88rem;
  letter-spacing: 0.7em;
  color: var(--accent);
}
.verse small { display: block; margin-right: 0.8rem; font-size: 0.68rem; letter-spacing: 0.4em; color: var(--faint); padding-top: 8em; }

/* 落款的朱印 */
.seal {
  position: absolute;
  right: clamp(4rem, 7vw, 7rem);
  top: 25.5rem;
  width: 2.1rem;
  padding: 0.3rem 0 0.25rem;
  background: #a8392b;
  color: #f6efe2;
  font-family: var(--serif);
  font-weight: 700;
  font-size: 0.86rem;
  line-height: 1.25;
  letter-spacing: 0;
  text-align: center;
  writing-mode: vertical-rl;
  text-orientation: upright;
  border-radius: 2px;
  opacity: 0.92;
}

/* ---------- Intro ---------- */
.intro { justify-content: center; align-items: center; text-align: center; }
.intro .eyebrow { justify-content: center; }
.intro .eyebrow::after { content: ''; width: 2.6rem; height: 1px; background: currentColor; opacity: 0.6; }
.intro h2 { font-size: clamp(1.5rem, 2.8vw, 2.5rem); line-height: 1.8; margin-bottom: 1.6rem; }
.intro p:last-child { color: var(--mute); font-size: 0.92rem; letter-spacing: 0.2em; line-height: 2.3; }

/* ---------- Tea chapters ---------- */
.tea { align-items: center; }
.tea.is-right { justify-content: flex-end; padding-right: clamp(5rem, 13vw, 13rem); }
.tea.is-left { padding-left: clamp(1.5rem, 10vw, 10rem); }
.tea-card { width: min(100%, 25rem); }
.count { display: flex; align-items: center; gap: 1rem; color: var(--accent); margin-bottom: 1.4rem; }
.count em { font-family: var(--serif); font-style: normal; font-size: 0.95rem; }
.count i { width: 3rem; height: 1px; background: currentColor; opacity: 0.6; }
.count span { font-size: 0.72rem; letter-spacing: 0.4em; border: 1px solid currentColor; padding: 0 0.5rem 0 0.8rem; line-height: 1.7; }
.tea h2 { font-size: clamp(2.3rem, 4.4vw, 3.9rem); line-height: 1.2; letter-spacing: 0.2em; white-space: nowrap; }
.roman { font-family: var(--latin); font-style: italic; font-weight: 500; font-size: 1.2rem; letter-spacing: 0.08em; color: var(--accent); margin: 0.7rem 0 2rem; }
.hook { font-family: var(--serif); font-weight: 600; font-size: 1.1rem; letter-spacing: 0.12em; margin-bottom: 0.7rem; }
.desc { color: var(--mute); margin-bottom: 1.8rem; }

.forms { display: flex; flex-wrap: wrap; align-items: center; margin-bottom: 1.6rem; }
.forms button {
  font: inherit;
  font-size: 0.8rem;
  letter-spacing: 0.4em;
  color: var(--mute);
  background: none;
  border: 1px solid var(--ink);
  padding: 0.25rem 1rem 0.25rem 1.4rem;
  cursor: pointer;
  transition: background 0.3s, color 0.3s;
}
.forms button + button { border-left: 0; }
.forms button.on { background: var(--ink); color: var(--paper); }
.forms p { flex-basis: 100%; margin-top: 0.8rem; font-size: 0.86rem; color: var(--mute); }

.spec { border-top: 1px solid var(--line); margin-bottom: 2.2rem; }
.spec > div { display: grid; grid-template-columns: 5.6rem 1fr; align-items: center; padding: 0.55rem 0; border-bottom: 1px solid var(--line); }
.spec dt { font-size: 0.74rem; letter-spacing: 0.24em; color: var(--accent); }
.spec dd { font-family: var(--serif); font-weight: 500; font-size: 0.94rem; letter-spacing: 0.14em; }
.packs { display: flex; align-items: flex-end; justify-content: space-between; gap: 1rem; padding: 0.35rem 0.6rem 0.2rem 0; }
.pk { display: grid; justify-items: center; text-align: center; gap: 0.1rem; color: var(--faint); }
.pk:only-child { justify-items: start; text-align: left; }
.pk.on { color: var(--ink); }
.pk .ic { display: flex; align-items: flex-end; gap: 3px; height: 1.7rem; margin-bottom: 0.25rem; }
.pk svg { fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: round; stroke-linecap: round; }
.pk .pouch { width: 1.15rem; height: 1.58rem; }
.pk .box { width: 2.3rem; height: 1.7rem; }
.pk b { font-weight: 500; font-size: 0.82rem; letter-spacing: 0.16em; line-height: 1.5; }
.pk small { font-family: var(--latin); font-size: 0.8rem; letter-spacing: 0.04em; line-height: 1.2; }
.spec .price b { font-family: var(--latin); font-weight: 500; font-size: 1.35rem; letter-spacing: 0.04em; margin-right: 0.15rem; }

/* ---------- 茶單：一張手寫的紙 ---------- */
.story h2, .brew h2 { font-size: clamp(1.8rem, 3.4vw, 3rem); line-height: 1.6; margin-bottom: 1.8rem; }
.menu { align-items: center; justify-content: center; }
.sheet-wrap { width: min(100%, 48rem); }
.sheet {
  --red: rgb(168 57 43);
  position: relative;
  padding: clamp(0.9rem, 2vw, 1.6rem);
  background:
    linear-gradient(90deg, transparent 33.1%, rgb(0 0 0 / 0.05) 33.3%, rgb(255 255 255 / 0.55) 33.5%, transparent 33.8%,
      transparent 66.4%, rgb(0 0 0 / 0.05) 66.6%, rgb(255 255 255 / 0.55) 66.8%, transparent 67.1%),
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.45  0 0 0 0 0.36  0 0 0 0 0.24  0 0 0 0.11 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"),
    linear-gradient(160deg, #fdfaf1, #f4eddc);
  color: #2a2420;
  box-shadow: 0 1px 2px rgb(40 25 10 / 0.12), 0 28px 50px -24px rgb(40 25 10 / 0.42);
  transform: rotate(-0.7deg);
  font-family: 'LXGW WenKai TC', 'Kaiti TC', 'BiauKai', 'DFKai-SB', var(--serif);
}
.sheet-inner {
  writing-mode: vertical-rl;
  display: flex;
  flex-direction: column;          /* 直書：欄由右往左排 */
  width: 100%;
  height: clamp(24rem, calc(var(--vh, 100vh) * 0.62), 31rem);
  border: 1.5px solid var(--red);
  box-shadow: inset 0 0 0 3px #fbf7ec, inset 0 0 0 4px rgb(168 57 43 / 0.55);
  padding: 5px;
}
.col {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 1.1rem;
  padding: 1.5rem 0 1.2rem;
  border-inline: 0;
  border-block-end: 1px solid rgb(168 57 43 / 0.45);   /* 朱絲欄 */
}
.col:last-child { border-block-end: 0; }
.col.head { flex: 1.25; justify-content: center; gap: 1.4rem; }
.head .shop { font-size: 1.05rem; letter-spacing: 0.5em; color: #5a4a40; }
.head .ttl { font-size: clamp(2rem, 3.6vw, 2.9rem); font-weight: 700; letter-spacing: 0.4em; }
.item { transition: background 0.35s ease; }
.item:hover { background: rgb(168 57 43 / 0.07); }
.item .n { font-size: clamp(1.25rem, 2.1vw, 1.75rem); font-weight: 700; letter-spacing: 0.2em; }
.item .dose { display: flex; flex-direction: column; font-size: clamp(0.72rem, 1.05vw, 0.9rem); letter-spacing: 0.16em; line-height: 1.5; color: #5a4a40; }
.item .num { margin-inline-start: auto; font-family: var(--latin); font-size: 0.92rem; letter-spacing: 0.12em; color: var(--red); opacity: 0.85; }
.col.sign { flex: 1.4; align-items: flex-start; flex-wrap: wrap; align-content: center; gap: 0.5rem 1rem; font-size: clamp(0.8rem, 1.1vw, 0.98rem); letter-spacing: 0.22em; line-height: 1.9; padding-inline: 1.5rem 1.2rem; }
.sign .by { color: #5a4a40; margin-inline-start: 2.5em; }
.stamp {
  margin-inline-start: auto;
  align-self: center;
  font-style: normal;
  font-family: var(--serif);
  font-weight: 700;
  font-size: 0.95rem;
  letter-spacing: 0;
  line-height: 1.25;
  text-orientation: upright;
  background: var(--red);
  color: #f8f1e4;
  padding: 0.35rem 0.3rem 0.3rem;
  border-radius: 2px;
  transform: rotate(3deg);
  opacity: 0.9;
}
.sheet-note { margin-top: 2rem; text-align: center; font-size: 0.82rem; letter-spacing: 0.2em; color: var(--mute); }

/* ---------- 照片 ---------- */
.photos { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 4rem; }
.photos img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 2px; filter: saturate(0.92); }
.photos.wide img { aspect-ratio: 3 / 2; }
.photos.wide { margin-bottom: 3rem; }
.photos figcaption { grid-column: 1 / -1; font-size: 0.72rem; letter-spacing: 0.4em; color: var(--faint); }

/* ---------- Story ---------- */
.story { display: block; padding-bottom: 8rem; }
.story-grid { display: grid; grid-template-columns: minmax(0, 31rem) minmax(0, 1fr); gap: clamp(2rem, 6vw, 7rem); max-width: 74rem; margin: 0 auto; align-items: start; }
.story-text { grid-column: 1; grid-row: 1; }
.story .sec-lede { white-space: pre-line; margin-bottom: 3.5rem; }
.story .sec-lede p + p { margin-top: 1.2em; color: var(--ink); font-family: var(--serif); letter-spacing: 0.14em; }
.beats li { border-top: 1px solid var(--line); padding: 2.6rem 0 3.4rem; }
.beats em { font-family: var(--serif); font-style: normal; font-size: 0.85rem; color: var(--accent); }
.beats h3 { font-size: 1.45rem; margin: 0.6rem 0 1.2rem; }
.beats p { color: var(--mute); }
.beats p + p { margin-top: 1em; }
.closing { white-space: pre-line; padding-top: 3rem; border-top: 1px solid var(--line); font-family: var(--serif); font-size: 1.1rem; letter-spacing: 0.24em; line-height: 2.2; }

/* 圓窗：像月洞門，窗外是真的麒麟潭；下緣化進霧裡，和背景的山水接在一起 */
.lake { grid-column: 2; grid-row: 1; position: sticky; top: 0; height: var(--vh, 100vh); margin-top: -8rem; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1.6rem; }
.lake-window {
  --size: min(38vw, calc(var(--vh, 100vh) * 0.68));
  position: relative;
  width: var(--size);
  height: var(--size);
  /* 整扇窗的下緣沉進霧裡 */
  -webkit-mask-image: linear-gradient(#000 56%, transparent 96%);
  mask-image: linear-gradient(#000 56%, transparent 96%);
}
.lake-photo {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  overflow: hidden;
  /* 照片往外漸漸淡掉，不留硬邊 */
  -webkit-mask-image: radial-gradient(circle closest-side, #000 70%, transparent 93%);
  mask-image: radial-gradient(circle closest-side, #000 70%, transparent 93%);
}
.lake-lattice { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.lake-lattice pattern path, .lake-lattice pattern rect { fill: none; stroke: #efe9d9; stroke-width: 0.5; }
.lake-lattice .ring { opacity: 0.5; }
.lake-lattice circle { fill: none; stroke: #efe9d9; stroke-width: 0.7; opacity: 0.75; }
.lake-lattice circle.thin { stroke-width: 0.35; opacity: 0.5; }
.lake-window img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transform: scale(1.12);
  transition: opacity 1.8s ease, transform 9s ease-out;
}
.lake-window img.on { opacity: 1; transform: scale(1); }
.lake-cap { display: flex; align-items: baseline; gap: 1.1rem; font-size: 0.74rem; letter-spacing: 0.5em; color: var(--faint); }
.lake-cap span { color: var(--accent); }
.lake-cap b { font-family: var(--serif); font-weight: 500; transition: color 0.8s ease; }
.lake-cap b.on { color: var(--ink); }

/* ---------- Brew ---------- */
.brew h2 { margin-bottom: 2.6rem; }
.ways { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.ways li { padding: 2.4rem 2.2rem 2.6rem; border-left: 1px solid var(--line); }
.ways li:first-child { padding-left: 0; border-left: 0; }
.way-icon { display: block; width: 3.6rem; height: 3.6rem; margin-bottom: 1.4rem; fill: none; stroke: var(--ink); stroke-width: 1.3; stroke-linecap: round; stroke-linejoin: round; }
.way-icon .a { stroke: var(--accent); }
.ways h3 { font-size: 1.4rem; margin-bottom: 0.8rem; }
.spec-line { font-size: 0.78rem; letter-spacing: 0.12em; color: var(--accent); margin-bottom: 1rem; }
.ways p:last-child { color: var(--mute); font-size: 0.92rem; }

/* ---------- CTA ---------- */
.cta { flex-direction: column; align-items: center; text-align: center; padding-top: calc(var(--vh, 100vh) * 0.24); }
.cta h2 { font-size: clamp(1.9rem, 3.8vw, 3.3rem); margin-bottom: 1.4rem; }
.cta-copy > p { color: var(--mute); margin-bottom: 2.6rem; }
.cta-btns { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
.foot { position: relative; z-index: 2; display: flex; justify-content: space-between; gap: 1rem; padding: 1.4rem clamp(1.5rem, 4vw, 3.5rem) 2rem; font-size: 0.72rem; letter-spacing: 0.24em; color: var(--faint); }
.foot a:hover { color: var(--ink); }

/* ---------- 直排（平板、手機） ---------- */
@media (max-width: 760px) {
  .nav nav a:not(.nav-cta) { display: none; }
}
@media (max-width: 1023px) {
  .m-only { display: inline; }
  .nav { padding: 1.2rem 1.4rem 1rem; }
  .dots { right: 0.9rem; gap: 0.9rem; }
  .dots span { display: none; }
  .stop { padding: 6rem 1.5rem 3.5rem; }
  .eyebrow { margin-bottom: 1.2rem; }
  .scrim::before { inset: -4rem -3rem; }

  .hero { align-items: flex-end; padding-top: 6rem; }
  .hero h1 { font-size: clamp(2rem, 9vw, 3rem); margin-bottom: 1.3rem; }
  .lede { margin-bottom: 2rem; }
  .cue i { height: 2.2rem; }
  .verse { right: 1.3rem; top: 5.5rem; font-size: 0.74rem; letter-spacing: 0.5em; }
  .verse small { display: none; }
  .seal { right: 1.05rem; top: 17.5rem; width: 1.7rem; font-size: 0.72rem; }

  .tea, .tea.is-left, .tea.is-right { align-items: flex-end; justify-content: flex-start; padding: 6rem 2.4rem 2.4rem 1.5rem; }
  .tea-card { width: min(100%, 30rem); }
  .count { margin-bottom: 0.7rem; }
  .tea h2 { font-size: clamp(2rem, 10vw, 3rem); }
  .roman { font-size: 1.05rem; margin: 0.3rem 0 0.9rem; }
  .hook { font-size: 1rem; margin-bottom: 0.3rem; }
  .desc { font-size: 0.9rem; line-height: 1.8; margin-bottom: 1rem; }
  .forms { margin-bottom: 1rem; }
  .forms p { margin-top: 0.5rem; font-size: 0.82rem; line-height: 1.7; }
  .spec { margin-bottom: 1.3rem; }
  .spec > div { padding: 0.35rem 0; }
  .btn { padding: 0.6rem 1.2rem 0.6rem 1.5rem; }
  .asks .btn { padding: 0.6rem 0.9rem 0.6rem 1.1rem; letter-spacing: 0.16em; }
  .asks p { font-size: 0.72rem; }
  .toast { bottom: 1.2rem; letter-spacing: 0.06em; text-align: center; }

  .sec-lede { margin-bottom: 2.5rem; }
  .story { padding-bottom: 4rem; }
  .story-grid { display: block; }
  .lake { position: sticky; top: 0; z-index: 1; height: auto; margin: -6rem -1.5rem 1.5rem; padding: 4.6rem 0 3rem; gap: 0.8rem; background: linear-gradient(var(--paper) calc(100% - 2.2rem), transparent); }
  .lake-window { --size: min(60vw, calc(var(--vh, 100vh) * 0.31)); }
  .lake-cap { font-size: 0.68rem; gap: 0.8rem; letter-spacing: 0.4em; }
  .beats li { padding: 1.8rem 0 2.2rem; }
  .beats h3 { font-size: 1.2rem; margin-bottom: 0.8rem; }
  .closing { font-size: 1rem; letter-spacing: 0.16em; }
  .ways { grid-template-columns: 1fr; }
  .ways li { padding: 1.8rem 0; border-left: 0; border-top: 1px solid var(--line); }
  .ways li:first-child { border-top: 0; }
  .menu { padding-inline: 0.6rem; }
  .sheet { padding: 0.45rem; transform: rotate(-0.4deg); }
  .sheet-inner { height: 27rem; padding: 3px; }
  .col { gap: 0.6rem; padding: 1rem 0 0.8rem; min-block-size: 0; }
  .col.head { flex: 1.1; }
  .head .ttl { font-size: 1.7rem; }
  .item .n { font-size: 1.15rem; letter-spacing: 0.14em; }
  .item .dose { font-size: 0.66rem; line-height: 1.35; letter-spacing: 0.1em; }
  .col.sign { flex: 1.5; font-size: 0.7rem; line-height: 1.6; letter-spacing: 0.14em; }
  .sign .by { margin-inline-start: 1em; }
  .stamp { font-size: 0.74rem; padding: 0.25rem 0.2rem 0.2rem; }
  .col.head { gap: 0.9rem; }
  .head .shop { font-size: 0.8rem; }
  .item .num { font-size: 0.74rem; }
  .col.sign { padding-inline: 1rem 0.8rem; gap: 0.3rem 0.5rem; }
  .sheet-note { letter-spacing: 0.08em; }
  .photos { gap: 0.5rem; margin-bottom: 2.5rem; }
  .brand .mark { height: 1.8rem; width: 1.8rem; }
  .brew h2 { margin-bottom: 2rem; }
  .cta { padding-top: calc(var(--vh, 100vh) * 0.3); }
  .foot { flex-direction: column; align-items: center; gap: 0.2rem; padding: 1.2rem 1.4rem 1.6rem; }
}

@media (prefers-reduced-motion: reduce) {
  .rv { opacity: 1; transform: none; transition: none; }
  .cue i::after, .bag svg { animation: none; }
}
</style>
