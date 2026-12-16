import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'

const origin = new URL(process.env.TEMPLE_ORIGIN || 'http://127.0.0.1:18989')
assert.ok(['http:', 'https:'].includes(origin.protocol))
const local = ['127.0.0.1', 'localhost', '[::1]'].includes(origin.hostname)
const dir = '.wrangler/accept-walk/' + origin.hostname
const totals = new URL('/api/engagement', origin).href
const tileKey = 'watcher-tile-name'
const tileText = '雪里听钟'
const errors = []
let likesSent = 0
const offerings = []
await mkdir(dir, {recursive: true})

const browser = await chromium.launch({channel: 'chrome', args: ['--mute-audio', '--enable-unsafe-swiftshader']})

async function check(mobile) {
  const context = await browser.newContext({
    viewport: mobile ? {width: 390, height: 844} : {width: 1440, height: 900},
    isMobile: mobile, hasTouch: mobile, deviceScaleFactor: 1, serviceWorkers: 'block',
  })
  const page = await context.newPage()
  page.setDefaultTimeout(50000)
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', e => { if (e.type() === 'error') errors.push(e.text().slice(0, 240)) })
  const mode = mobile ? 'mobile' : 'desktop'
  const locator = selector => page.locator(selector).first()
  const visible = selector => locator(selector).waitFor({state: 'visible'})
  const hidden = selector => locator(selector).waitFor({state: 'hidden'})
  const click = selector => mobile ? locator(selector).tap() : locator(selector).click()
  const interact = id => click('#monastery.walking [data-interact="' + id + '"]:visible')
  const place = id => visible('#monastery.walking[data-place="' + id + '"]')
  const arrived = id => visible('#monastery.walking[data-arrived="' + id + '"]')
  async function walk(id) {
    await click('#monastery.walking [data-walk="' + id + '"]:visible')
    await arrived(id)
    console.log(mode, 'arrived', id)
  }
  async function shot(name) {
    await page.screenshot({path: dir + '/' + mode + '-' + name + '.jpg', quality: 92})
  }

  // Never forward a write to a deployment. Reply to the automatic visit ping
  // with the site's read-only totals. Even local POSTs are allowlisted.
  await context.route('**/*', async route => {
    const req = route.request()
    const url = new URL(req.url())
    const payload = req.url() + (req.postData() || '')
    if (payload.includes(tileText) || payload.toLowerCase().includes(encodeURIComponent(tileText).toLowerCase())) {
      errors.push('Tile inscription left the browser')
      return route.abort()
    }
    if (req.method() === 'GET') return route.continue()
    if (req.method() === 'POST' && url.origin === origin.origin) {
      const visit = url.pathname === '/api/engagement/visit'
      const strike = url.pathname === '/api/engagement/like'
      if (visit && !local) {
        return route.fulfill({response: await context.request.get(totals, {maxRedirects: 0})})
      }
      if (local && (visit || strike)) {
        if (strike) likesSent++
        const response = await route.fetch({maxRedirects: 0})
        if (strike && req.postDataJSON().ritual === 'incense') {
          offerings.push(req.postDataJSON().event_id)
          // Persist in real local D1 but lose the receipt twice. Automatic and
          // explicit retries must reuse the first key and report precisely +10.
          if (offerings.length < 3) return route.fulfill({status: 200, contentType:'application/json', body: '{'})
        }
        return route.fulfill({response})
      }
    }
    errors.push('Blocked unexpected ' + req.method() + ' ' + url.pathname)
    return route.abort()
  })

  async function count() {
    const response = await context.request.get(totals, {maxRedirects: 0})
    assert.equal(response.status(), 200)
    const {likes} = await response.json()
    assert.ok(Number.isSafeInteger(likes))
    return likes
  }

  async function hall() {
    await click('.pins [data-open=wish]')
    await visible('#monastery.walking')
    await arrived('hall')
    await place('hall')
    await visible('#monastery.walking [data-interact]')
    assert.equal(await page.locator('dialog[open]').count(), 0, '3D entry should not open the legacy fish dialog')
    await shot('hall')
    if (!local) return
    const before = await count()
    const [response] = await Promise.all([
      page.waitForResponse(r => r.url() === totals + '/like' && r.request().method() === 'POST'),
      interact('hall'),
    ])
    assert.equal(response.status(), 200)
    assert.equal(await count(), before + 1, 'one strike must increment local D1 exactly once')
    assert.equal(await locator('#whip-audio').evaluate(a => a.currentTime), 0, 'wooden fish must not play the cat sound')
    console.log('Local D1 confirmed +1')
  }

  async function offer() {
    await visible('[data-interact="incense"]')
    assert.match(await locator('[data-interact="incense"]').textContent(), /10/)
    if (!local) return
    const before = await count()
    await interact('incense')
    await visible('#monastery.walking[data-burning]')
    await page.waitForFunction(() => /重试|Retry/.test(document.querySelector('[data-interact]').textContent))
    assert.equal(await count(), before + 10)
    await interact('incense')
    await page.waitForFunction(() => /\+10/.test(document.querySelector('.walk-message').textContent))
    assert.equal(offerings.length, 3)
    assert.equal(new Set(offerings).size, 1)
    assert.equal(await count(), before + 10)
    await interact('incense')
    await page.waitForFunction(() => !document.querySelector('[data-interact]').disabled)
    assert.equal(offerings.length, 4)
    assert.notEqual(offerings[0], offerings[3])
    assert.equal(await count(), before + 20)
    console.log('Incense +10, lost receipts and retries +0, second offering +10')
  }

  async function tile() {
    await walk('tile')
    await interact('tile')
    await visible('dialog#temple-tile[open] #tile-name')
    const input = locator('#tile-name')
    const saved = () => page.evaluate(key => localStorage.getItem(key), tileKey)
    const close = async () => {
      await click('[data-tile-close]')
      await hidden('#temple-tile')
      await visible('#monastery.walking')
    }
    if (local) {
      assert.equal(await saved(), null)
      await input.fill(tileText)
      await click('[data-tile-save]')
      assert.equal(await saved(), tileText)
      await page.waitForTimeout(900) // let the carved face finish turning
      await shot('tile')
      await close()
      await interact('tile')
      await visible('#temple-tile[open]')
      assert.equal(await input.inputValue(), tileText)
      await click('[data-tile-clear]')
      assert.equal(await saved(), null)
      assert.equal(await input.inputValue(), '')
    }
    await close()
  }

  async function room(id) {
    await walk(id)
    await place(id)
    await shot(id)
    await interact(id)
    const dialog = 'dialog[open][data-room="' + id + '"]'
    await visible(dialog + ' #room-body > :visible')
    await visible(dialog + (id === 'subscribe' ? ' #join-dingtalk summary' : ' #history .section-heading h2'))
    await click(dialog + ' [data-act=close]')
    await hidden(dialog)
    await place(id)
  }

  async function joystick() {
    await place('bridge')
    const stick = locator('.walk-stick')
    await stick.waitFor({state: 'visible'})
    const box = await stick.boundingBox()
    const {width, height} = page.viewportSize()
    assert.ok(box && box.x >= 0 && box.y >= 0 && box.x + box.width <= width && box.y + box.height <= height,
      'touch controls must be on screen')
    const x = box.x + box.width / 2, y = box.y + box.height / 2
    await page.waitForTimeout(520) // fade from the static fallback to the live scene
    await shot('bridge')
    // Send a real touch stream so pointer capture, movement and release run
    // through Chromium's input system. Do not use automatic destination taps.
    const session = await context.newCDPSession(page)
    const send = (type, dy = 0) => session.send('Input.dispatchTouchEvent', {
      type, touchPoints: type === 'touchEnd' ? [] : [{x, y: y - dy, id: 1}],
    })
    await send('touchStart')
    try {
      await send('touchMove', box.height * .23)
      await send('touchMove', box.height * .47)
      await place('court')
    } finally {
      await send('touchEnd')
      await session.detach()
    }
    await page.waitForFunction(() => document.querySelector('.walk-stick i')?.style.transform === '')
    await place('court')
    await shot('court')
    console.log('Touch joystick reached courtyard')
  }

  try {
    const url = new URL(origin)
    url.searchParams.set('view','temple')
    url.hash = mobile ? 'walk' : ''
    await page.goto(url.href, {waitUntil: 'domcontentloaded'})
    await visible('#monastery.live')
    if (mobile) {
      await visible('#monastery[data-view="third-person"] [data-greet]')
      assert.ok(Number(await locator('#monastery').getAttribute('data-pilgrims')) >= 30)
      await click('[data-greet]')
      await visible('.pilgrim-chat [data-lead]')
      assert.match(await locator('.pilgrim-chat strong').textContent(), /知客僧|Greeter/)
      await shot('conversation')
      await click('[data-bye]')
      await hidden('.pilgrim-chat')
      await joystick()
      await walk('hall')
      await place('hall')
      await shot('hall')
      await room('history')
      await click('#monastery.walking [data-overview]')
    } else {
      await click('[data-act="roof"]')
      await visible('#monastery.roof-view')
      await page.waitForTimeout(1250)
      await shot('roof')
      await click('[data-act="roof"]')
      await hidden('#monastery.roof-view')
      await page.waitForTimeout(920)
      await hall()
      await tile()
      await walk('tablets')
      await interact('tablets')
      await visible('#monastery.walking .walk-message')
      assert.match(await locator('.walk-message').textContent(), /所愿皆成|Peace in every season/)
      await shot('tablets')
      await walk('incense')
      await offer()
      await shot('incense')
      await room('subscribe')
      await room('history')
      await walk('gate')
      await place('bridge')
      await page.keyboard.down('w')
      try {
        await place('court')
        await place('hall')
        await visible('[data-interact="hall"]')
      } finally {
        await page.keyboard.up('w')
      }
      console.log('Keyboard walked from the bridge through the hall doors')
      await page.keyboard.press('Escape')
    }
    await visible('#monastery.live:not(.walking) .pins [data-open=wish]')
    await hidden('dialog[open]')
    await shot('overview')
    console.log(mode, 'overview restored')
  } catch (error) {
    await shot('failure').catch(() => {})
    throw error
  } finally {
    await context.close()
  }
}

try {
  console.log('Walk test', origin.hostname, local ? 'local D1 enabled' : 'GET only')
  await check(false)
  await check(true)
  assert.equal(likesSent, local ? 5 : 0)
  assert.deepEqual(errors, [])
  console.log('Walk checks passed. Screenshots in', dir)
} finally {
  if (errors.length) console.error(errors)
  await browser.close()
}
