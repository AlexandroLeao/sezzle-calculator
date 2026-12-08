import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE_DIR || 'playwright-core');
const origin = process.argv[2] || 'http://127.0.0.1:18088';
const browser = await chromium.launch({
  executablePath: process.env.CHROME_BIN || undefined,
  headless: true,
  args: ['--no-sandbox'],
});

try {
  for (const [width, height] of [
    [1366, 617],
    [1280, 600],
    [1280, 900],
    [360, 740],
    [320, 640],
    [360, 400],
  ]) {
    const page = await browser.newPage({ viewport: { width, height } });
    try {
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.goto(origin, { waitUntil: 'networkidle' });
      assert.equal(await page.locator('main > p, main kbd').count(), 0);
      const favicon = await page.locator('link[rel="icon"]').getAttribute('href');
      assert.equal(favicon, '/assets/favicon.png');
      const icon = await page.request.get(origin + favicon);
      assert.equal(icon.status(), 200);
      assert.match(icon.headers()['content-type'], /^image\/png/);
      assert.equal((await icon.body()).readUInt32BE(16), 32);
      assert.equal((await icon.body()).readUInt32BE(20), 32);
      await page.keyboard.type('2+3');
      await page.keyboard.press('Enter');
      await page.getByLabel('Display').getByText('5', { exact: true }).waitFor({ timeout: 15000 });
      await page.keyboard.press('Escape');
      await page.getByLabel('Display').getByText('0', { exact: true }).waitFor({ timeout: 15000 });
      const press = async (name) => page.getByRole('button', { name, exact: true }).click();
      const inspect = async (state) => {
        const layout = await page.evaluate(() => {
          const root = document.scrollingElement;
          const keys = [...document.querySelectorAll('button')].map((key) => key.getBoundingClientRect());
          const device = document.querySelector('main > section').getBoundingClientRect();
          return {
            scrollHeight: root.scrollHeight,
            scrollWidth: root.scrollWidth,
            viewportHeight: window.innerHeight,
            viewportWidth: window.innerWidth,
            keyCount: keys.length,
            minKeyHeight: Math.min(...keys.map((r) => r.height)),
            minKeyWidth: Math.min(...keys.map((r) => r.width)),
            bottom: Math.max(device.bottom, ...keys.map((r) => r.bottom)) + window.scrollY,
          };
        });
        assert.equal(layout.keyCount, 22);
        assert.ok(layout.minKeyHeight >= 44 && layout.minKeyWidth >= 44, JSON.stringify(layout));
        assert.ok(layout.scrollWidth <= layout.viewportWidth + 1, JSON.stringify(layout));
        if (height >= 600) {
          assert.ok(layout.scrollHeight <= layout.viewportHeight + 1, JSON.stringify(layout));
          assert.ok(layout.bottom <= layout.viewportHeight + 1, JSON.stringify(layout));
        } else {
          // Short/zoomed viewports must retain access to every key.
          assert.ok(layout.bottom <= layout.scrollHeight + 1, JSON.stringify(layout));
        }
        console.log(width + 'x' + height, state, JSON.stringify(layout));
      };
      await inspect('initial');
      await press('2');
      await press('Add');
      await press('3');
      await press('Equals');
      await page.getByLabel('Display').getByText('5', { exact: true }).waitFor({ timeout: 15000 });
      await inspect('result');
      await press('AC (Clear)');
      for (const digit of '123456789012345') await press(digit);
      await press('Toggle sign');
      await inspect('long signed input');
      await press('AC (Clear)');
      await press('8');
      await press('Divide');
      await press('0');
      await press('Equals');
      await page.getByRole('alert').filter({ hasText: 'Cannot divide by zero.' }).waitFor({ timeout: 15000 });
      await inspect('error');
      await press('AC (Clear)');
      assert.deepEqual(errors, []);
    } finally {
      await page.close();
    }
  }
  console.log('Layout smoke passed in all viewports and states.');
} finally {
  await browser.close();
}
