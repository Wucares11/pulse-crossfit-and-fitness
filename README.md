# Kinesis — standalone template

This ZIP is a self-contained version of the **kinesis** template from the
[free-react-templates](https://github.com/Free-Templates-cc/free-react-templates)
monorepo (Vite + React 19 + Tailwind CSS 4 + TypeScript).

## Run it

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Structure

- `apps/kinesis/` — the template app (same code as the monorepo)
- `packages/ui/` — the shared UI package (`@free-react-templates/ui`)
- Root `package.json` wires the two via npm workspaces, so relative paths
  (Vite config, Tailwind `@source`) work exactly as in the monorepo.

Live preview: https://free-react-templates-kinesis.surge.sh
