# UAT Application

This application is for UAT (User Acceptance Testing) purposes only.

## Purpose
Provides a minimal web interface for validating deployment, connectivity, and uptime during UAT cycles.

## Requirements
- Node.js 20+

## How to Run
Start the application using:
```bash
npm start
```

### Environment Variables
- `PORT`: The port on which the server will listen.
- `HOST`: The hostname/IP the server will bind to.
  - **Default**: `127.0.0.1`
  - **Note**: For UAT environments, this **must** be set (e.g., `0.0.0.0`) by the person setting up the environment to allow external access.

## How to Test
Run the automated test suite using:
```bash
npm test
```

## UAT Checklist
The following manual steps correspond to the PRD acceptance criteria (1-11) and environment validation:

| ID | PRD Criterion | Manual Test Step |
|---|---|---|
| 1 | [Criterion 1] | Verify page loads successfully with HTTP 200. |
| 2 | [Criterion 2] | Confirm page content is served with `text/html` content type. |
| 3 | [Criterion 3] | Verify `Cache-Control: no-store` is present in headers. |
| 4 | [Criterion 4] | Confirm no `X-Powered-By` header is present. |
| 5 | [Criterion 5] | Compare page uptime with `uptime -p` on the host within one minute. |
| 6 | [Criterion 6] | Reload after 2+ minutes and confirm the increase in uptime. |
| 7 | [Criterion 7] | Verify the page renders the correct Perth-time formatted date. |
| 8 | [Criterion 8] | Confirm the page renders the formatted uptime string correctly. |
| 9 | [Criterion 9] | Check display/layout at 375px width in browser dev tools. |
| 10 | [Criterion 10] | Confirm no hostname, IP, file paths, or versions appear in the page content or headers. |
| 11 | [Criterion 11] | Verify that unknown paths return a 404 status. |
| -- | Container Uptime | **Note**: In a container, `os.uptime()` reports the kernel (VM or host) uptime. The tester should confirm this against the expected host uptime. |

*Note: Please replace these steps with the specific manual actions required for each criterion as per the official PRD if they differ.*
