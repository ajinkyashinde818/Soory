import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { preview } from 'vite'
import { chromium, webkit } from 'playwright-core'

const server = await preview({ preview: { port: 4181, host: '127.0.0.1' } })
const root = server.resolvedUrls.local[0]
const engines = { chrome: () => chromium.launch({ channel: 'chrome' }), webkit: () => webkit.launch() }
const engine = process.env.BROWSER || 'chrome'
const routes = ['welcome', 'apology', 'gifts', 'bracelet', 'diary', 'friendship', 'fresh-start', 'final-letter']
const titles = ['Hey Aarya', 'First of all', 'Little Things', 'A Little Something', 'Something About',
  'Some Things', 'Can We Make', 'One Last Thing']
let browser

async function checkScreen(width, height, reducedMotion) {
  const mobile = width < 800
  const page = await browser.newPage({
    viewport: { width, height }, isMobile: mobile, hasTouch: mobile, reducedMotion,
  })
  page.setDefaultTimeout(10000)
  const problems = []
  const requests = []
  page.on('pageerror', error => problems.push(error.message))
  page.on('console', message => { if (message.type() === 'error') problems.push(message.text()) })
  page.on('request', req => {
    requests.push(req.url())
    if (!req.url().startsWith(root) && !req.url().startsWith('data:')) problems.push(req.url())
  })
  page.on('response', response => { if (response.status() >= 400) problems.push(response.url()) })
  const element = selector => page.locator(selector)
  const click = selector => element(selector).click()
  const button = name => page.getByRole('button', { name, exact: true }).click()

  async function checkPage(i) {
    await page.getByRole('heading', { level: 1, name: new RegExp(titles[i]) }).waitFor()
    await page.evaluate(() => document.fonts.ready)
    await page.waitForFunction(() => Number(getComputedStyle(document.querySelector('main')).opacity) === 1)
    assert.equal(await element('[role=progressbar]').getAttribute('aria-valuenow'), String(i + 1))
    assert.equal(await element('#journal').getAttribute('data-page'), routes[i])
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
    assert.ok(await page.evaluate(() => Array.from(document.querySelectorAll('main h1,main p,main button,main a')).every(el => {
      const box = el.getBoundingClientRect()
      return box.left >= -2 && box.right <= window.innerWidth + 2
    })), 'Content overflow on ' + routes[i])
    if (i === 1 || i === 7) {
      await page.waitForFunction(() => [...document.querySelectorAll('.handwriting > div')].every(p =>
        p.getAnimations().every(a => a.playState === 'finished')))
      const paragraphs = await element('.handwriting > div').evaluateAll(items => items.filter(el => {
        const css = getComputedStyle(el)
        return css.opacity === '1' && !css.clipPath.includes('100%') && el.getBoundingClientRect().height > 0
      }).length)
      assert.equal(paragraphs, 9, 'Some text stayed hidden')
    }
    await element('main img').evaluateAll(images => Promise.all(images.map(img => img.decode())))
  }

  async function verifyPhoto(filename) {
    const photo = element('.photo-expand img')
    await photo.evaluate(img => img.decode())
    assert.deepEqual(await photo.evaluate(img => [img.naturalWidth, img.naturalHeight]), [1200, 1600])
    const url = await photo.evaluate(img => img.currentSrc)
    const bytes = await (await page.request.get(url)).body()
    assert.ok(bytes.equals(await readFile(filename)), 'The served photo differs from ' + filename)
  }

  try {
    await page.goto(root)
    await checkPage(0)
    assert.ok(await element('audio').evaluate(a => a.paused && !a.autoplay))
    if (reducedMotion === 'reduce') {
      assert.equal(await element('#journal').getAttribute('class'), 'still')
      assert.equal(await page.evaluate(() => document.getAnimations().filter(a => a.playState === 'running').length), 0)
    } else {
      await button('Disable animations')
      await button('Enable animations')
    }
    await button('Play music')
    await page.waitForFunction(() => document.querySelector('audio').currentTime > 0.05 ||
      document.querySelector('.audio-error'))
    if (engine === 'webkit' && await element('.audio-error').isVisible()) {
      const track = await element('.audio-error a').evaluate(a => a.href)
      const bytes = await (await page.request.get(track)).body()
      assert.ok(bytes.equals(await readFile('src/assets/piano.mp3')))
      await button('Dismiss audio notice')
      console.log('WebKit audio playback unavailable, verified fallback download')
    } else {
      await page.waitForFunction(() => document.querySelector('audio').currentTime > 0.05)
      await button('Mute music')
      assert.ok(await element('audio').evaluate(a => a.muted && a.volume < .5))
      await button('Unmute music')
      await button('Pause music')
      assert.ok(await element('audio').evaluate(a => !a.muted && a.paused))
    }
    await click('.open-letter')
    if (reducedMotion !== 'reduce') await element('.opening .insert').waitFor()
    await checkPage(1)
    await click('.page-turns a:last-child')
    await checkPage(2)
    await click('.print:first-child')
    await checkPage(3)
    await verifyPhoto('bracelet.jpeg')
    if (mobile) {
      await element('.photo-frame').evaluate(frame => {
        const start = { clientX: 210, clientY: 300 }
        const end = { clientX: 80, clientY: 305 }
        frame.dispatchEvent(Object.assign(new Event('touchstart', { bubbles: true }), { touches: [start] }))
        frame.dispatchEvent(Object.assign(new Event('touchend', { bubbles: true }), { changedTouches: [end] }))
      })
      await element('.gallery > .gallery-controls span').filter({ hasText: '2 / 2' }).waitFor()
    } else {
      await button('Next photo')
    }
    await verifyPhoto('bracelett.jpeg')
    await click('.photo-expand')
    await element('dialog[open]').waitFor()
    await page.keyboard.press('ArrowLeft')
    await verifyPhoto('bracelet.jpeg')
    await page.keyboard.press('Escape')
    await element('dialog').waitFor({ state: 'hidden' })
    await click('.page-turns a:last-child')
    await checkPage(4)
    await verifyPhoto('diary.jpeg')
    await click('.photo-expand')
    await button('Close photo')
    await click('.page-turns a:last-child')
    await checkPage(5)
    assert.equal(await element('.note').count(), 4)
    await click('.page-turns a:last-child')
    await checkPage(6)
    const state = () => page.evaluate(() => [location.href, JSON.stringify(localStorage),
      JSON.stringify(sessionStorage), document.cookie, JSON.stringify(history.state)])
    const before = await state()
    const count = requests.length
    await click('.choices button:first-child')
    assert.equal(await element('.confirmation').textContent(), "Thank you for being open to talking. Let's take things slowly. ❤️")
    await click('.choices button:last-child')
    assert.equal(await element('.confirmation').textContent(), "That's completely okay. Take all the time you need. I respect your decision. 🌸")
    assert.deepEqual(await state(), before)
    assert.deepEqual(requests.slice(count), [])
    await click('.page-turns a:last-child')
    await checkPage(7)
    assert.equal(await element('[lang=mr]').textContent(), 'मनापासून')
    await click('.page-turns a:first-child')
    await checkPage(6)
    assert.equal(await element('.confirmation').textContent(), '')
    if (await element('.menu-trigger').isVisible()) await button('Open menu')
    await click('#chapter-menu a:first-child')
    await checkPage(0)
    assert.deepEqual(problems, [])
    console.log(`Passed ${engine}, ${width} × ${height}, motion ${reducedMotion}`)
  } catch (error) {
    console.error(width, page.url(), problems)
    await page.screenshot({ path: 'test-results/failure-' + width + '.png' })
    throw error
  } finally {
    await page.close()
  }
}

try {
  browser = await engines[engine]()
  const checks = await Promise.allSettled([
    checkScreen(1366, 768, 'no-preference'),
    checkScreen(390, 844, 'no-preference'),
    checkScreen(768, 1024, 'reduce'),
    checkScreen(320, 568, 'reduce'),
  ])
  for (const result of checks) if (result.status === 'rejected') throw result.reason
} finally {
  await browser?.close()
  await server.close()
}
