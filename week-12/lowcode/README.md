# Low-code implementation — Node-RED

Free open-source self-hosted runtime, not a paid cloud service. Node-RED is a visual flow builder; this lab uses core HTTP In, Change, Template and HTTP Response nodes only. No custom JavaScript Function node, third-party connector, credentials, database or external API. A cloud account was not used; the editor and application are restricted to loopback.

## Run locally

```sh
npm install --prefix /tmp/week12-nodered node-red@4.0.9 --no-audit --no-fund
/tmp/week12-nodered/node_modules/.bin/node-red --userDir "$PWD" --settings "$PWD/settings.js" "$PWD/flows.json"
```

Open http://127.0.0.1:1880/availability for the form or http://127.0.0.1:1880/red/ for the visual editor. The application must stay on localhost; do not expose the unauthenticated editor publicly. Stop with Ctrl+C.

## Configuration and export

`flows.json` is a Node-RED flow export in the import format; import it in the editor or load it as above. GET and POST HTTP nodes feed the same fixed bookings node and JSONata calculation. Only the Template node uses HTML/CSS, with escaped Mustache fields; the business logic is a declarative expression, not JavaScript. Every POST creates a new message with the same B1/B2 fixtures; no storage write occurs. `settings.js` binds the runtime locally.

References: https://nodered.org/docs/user-guide/nodes and https://nodered.org/docs/user-guide/runtime/securing-node-red. The local self-hosted operator is responsible for updating Node-RED and its dependencies. The public-sharing and cloud-account requirements cannot be evaluated on a private local instance.
