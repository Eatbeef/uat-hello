export function escapeHtml(str) {
  if (typeof str !== 'string') return str;
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function renderPage({ date, uptime }) {
  const escapedDate = escapeHtml(String(date));
  const escapedUptime = uptime === null ? 'Uptime unavailable' : escapeHtml(String(uptime));

  return `<!DOCTYPE html>
<html lang="en-AU">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Server status</title>
  <style>
    body {
      font-family: system-ui, -apple-system, sans-serif;
      margin: 0;
    }
    main {
      max-width: 32rem;
      margin: 0 auto;
      padding: 1rem;
      overflow-wrap: anywhere;
    }
  </style>
</head>
<body>
  <main>
    <h1>Server status</h1>
    <dl>
      <dt>Date</dt>
      <dd>${escapedDate}</dd>
      <dt>Uptime</dt>
      <dd>${escapedUptime}</dd>
    </dl>
  </main>
</body>
</html>`;
}
