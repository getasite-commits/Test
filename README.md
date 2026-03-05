# SOMP Homepage Preview

If you see `ERR_CONNECTION_REFUSED` on `http://127.0.0.1:4173`, it means no local server is currently running.

## Quick start (recommended)

From this folder, run:

```bash
python3 -m http.server 4173
```

Then open:

- http://127.0.0.1:4173

> Keep the terminal open while reviewing. If you close the terminal, the server stops and the browser will show connection refused.

## Optional npm command

You can also run:

```bash
npm run serve
```

This starts the same local preview server on port `4173`.
