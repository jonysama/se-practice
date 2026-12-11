# PaperDesk — flyer sheet estimate

No package installation required. Run from this directory with Python 3 and Node.js 22:

```sh
node --test checks/estimate.test.mjs
python3 serve.py
```

Open http://127.0.0.1:5173/ and use the form. Stop the server with Ctrl+C. The local server exposes only the six public asset paths; do not publish it as a production service. No printer connection, payment or persistence.
