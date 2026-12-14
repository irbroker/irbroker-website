# irbroker — Seguros corporativos

React / Express / tRPC / Drizzle starter, adapted from the Sandbox web-db-user template.

- `pnpm dev`: development server; honors `PORT` (default 3000).
- `pnpm build` / `pnpm start`: build and serve `dist/index.js` and `dist/public/`.
- `pnpm db:migrate`: apply checked-in migrations. `pnpm db:push`: generate and apply new schema changes.
- `pnpm check` / `pnpm test`: types and application tests.

Start with the Webdev skill's default-template guide. Platform login, storage, payments and service contracts live in its shared references; read the relevant capability before extending its helper.

`server/_core/publicConfig.ts` exposes only named public runtime values. Private keys stay server-side. The platform serves managed `/manus-storage/` assets; the application does not register a second proxy.

Platform configuration is readable and editable through `webdev.config`. Default settings are initial values, not enforced constraints. The agent may modify the files, commands and configuration or follow the flexible guide for another stack.


## Fluxo de deploy

**Produção:** para enviar uma alteração para produção, abra um Pull Request apontando para a branch `main`. A `main` é protegida: o merge exige a aprovação dos code owners (`.github/CODEOWNERS`).

**Staging:** a branch `staging` está liberada para push direto. As atualizações podem ser vistas em:
https://irbroker-website-git-staging-irb-roker.vercel.app/

**Bypass:** as contas `irbroker` e `rribeiro97` podem fazer bypass da regra de proteção da `main` (merge sem a aprovação de code owners). Use apenas em emergências.
