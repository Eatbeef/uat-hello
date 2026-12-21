import { test, describe } from 'node:test';
import assert from 'node:assert';
import { renderPage, escapeHtml } from '../src/page.js';

describe('renderPage', async () => {
  await test('contains the viewport meta tag', async () => {
    const html = renderPage({ date: '2026-12-21', uptime: '1h' });
    assert.ok(html.includes('<meta name="viewport" content="width=device-width, initial-scale=1">'));
  });

  await test('contains <dt>Date</dt> and <dt>Uptime</dt>', async () => {
    const html = renderPage({ date: '2026-12-21', uptime: '1h' });
    assert.ok(html.includes('<dt>Date</dt>'));
    assert.ok(html.includes('<dt>Uptime</dt>'));
  });

  await test('renders the given date and uptime strings', async () => {
    const date = 'Monday, 21 Dec 2026';
    const uptime = '2 days, 3 hours';
    const html = renderPage({ date, uptime });
    assert.ok(html.includes(date));
    assert.ok(html.includes(uptime));
  });

  await test('uptime null renders "Uptime unavailable"', async () => {
    const html = renderPage({ date: '2026-12-21', uptime: null });
    assert.ok(html.includes('Uptime unavailable'));
  });

  await test('a value "<script>" is rendered as "&lt;script&gt;"', async () => {
    const html = renderPage({ date: '<script>', uptime: '1h' });
    assert.ok(html.includes('&lt;script&gt;'));
    assert.ok(!html.includes('<script>'));
  });

  await test('output contains no <script> tag', async () => {
    const html = renderPage({ date: '2026-12-21', uptime: '1h' });
    assert.ok(!/<script.*?>/i.test(html));
  });

  await test('output contains no fixed pixel widths', async () => {
    const html = renderPage({ date: '2026-12-21', uptime: '1h' });
    const styleMatch = html.match(/<style>([\s\S]*?)<\/style>/);
    if (styleMatch) {
      const styleContent = styleMatch[1];
      assert.ok(!/\d+px/.test(styleContent));
    }
  });
});
