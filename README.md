# n8n-custom-nodes

Custom [n8n](https://n8n.io) community nodes, packaged as one npm package (`n8n-nodes-rajendrabraut`).

It ships one working example, **HttpBin Example**, with an API-key credential. Copy it to build real nodes.

## Layout

```
credentials/                 one file per credential type
nodes/<NodeName>/            one folder per node: <NodeName>.node.ts and its icon
scripts/copy-assets.mjs      copies icons into dist/ after tsc
package.json  "n8n" field    registers every node and credential n8n should load
```

## Build

```bash
npm ci
npm run build        # compiles to dist/ and copies icons
```

## Try it in a local n8n

```bash
npm run build
npm link
cd ~/.n8n/custom && npm link n8n-nodes-rajendrabraut   # create ~/.n8n/custom first if it doesn't exist
n8n start
```

Or mount the folder into Docker:

```bash
docker run -it --rm -p 5678:5678 \
  -v "$PWD:/home/node/.n8n/custom/node_modules/n8n-nodes-rajendrabraut" \
  docker.n8n.io/n8nio/n8n
```

## Add a node

1. Copy `nodes/HttpBinExample` to `nodes/<YourNode>` and rename the class, `name` and `displayName`.
2. Add a credential under `credentials/` if the service needs one.
3. Register both in `package.json` under `n8n.nodes` and `n8n.credentials` (the `dist/...js` paths).
4. `npm run build`.

## Rules these nodes follow

- Credentials are only read through `httpRequestWithAuthentication`; secrets never go into node parameters or logs.
- Every item keeps `pairedItem`, so n8n can trace outputs back to inputs.
- Errors become `NodeApiError` and respect **Continue On Fail**.
