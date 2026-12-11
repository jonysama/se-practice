# PaperDesk — flyer sheet estimate

No package installation required. Run from this directory with Python 3 and Node.js 22:

```sh
node --test checks/estimate.test.mjs
python3 -m http.server 5173 --bind 127.0.0.1
```

Open http://127.0.0.1:5173/ and use the form. Stop the server with Ctrl+C. This is a local development server only. No printer connection, payment or persistence.
