import http from 'node:http';
import os from 'node:os';
import { formatPerthDate, formatUptime } from './format.js';
import { renderPage } from './page.js';

export function createServer({ now = () => new Date(), readUptime = () => os.uptime() } = {}) {
  return http.createServer((req, res) => {
    try {
      const url = new URL(req.url, `http://${req.headers.host}`);
      
      if (url.pathname === '/') {
        if (req.method !== 'GET') {
          res.writeHead(405, { 'Content-Type': 'text/plain' });
          res.end('Method not allowed');
          return;
        }

        let uptimeDisplay;
        try {
          uptimeDisplay = formatUptime(readUptime());
        } catch (err) {
          uptimeDisplay = null;
        }

        const dateStr = formatPerthDate(now());
        const html = renderPage({ date: dateStr, uptime: uptimeDisplay });

        res.writeHead(200, {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store'
        });
        res.end(html);
      } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not found');
      }
    } catch (err) {
      console.error(err);
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Something went wrong');
    }
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const port = process.env.PORT || 3000;
  const host = process.env.HOST || '127.0.0.1';
  const server = createServer();
  server.listen(port, host, () => {
    console.log(`Listening on port ${port}`);
  });
}
