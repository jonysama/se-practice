# PaperDesk — free Node-RED low-code flow

Free self-hosted Node-RED 4.0.9. No cloud account or paid plan. Core nodes only: HTTP In, Change (JSONata), Template (Mustache) and HTTP Response. HTML/CSS is presentation; the estimate uses the visual builder's expression engine, not a JavaScript Function node.

From this directory:

```sh
npm install --prefix /tmp/paperdesk-nodered node-red@4.0.9 --no-audit --no-fund
/tmp/paperdesk-nodered/node_modules/.bin/node-red --userDir "$PWD" --settings "$PWD/settings.js" "$PWD/flows.json"
```

Open http://127.0.0.1:1880/estimate (form) and http://127.0.0.1:1880/red/ (visual editor). Stop the server with Ctrl+C. Do not expose the unauthenticated editor. The native export flows.json contains the complete form and workflow; estimate.jsonata is the extracted expression. No print job or real printer connection.
