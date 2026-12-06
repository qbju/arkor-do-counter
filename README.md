# arkor-do-counter

Next.js 16.4 + Cloudflare Durable Objects (SQLite) のカウンター。[Arkor](https://www.arkor.dev) でホスティング、ローカルは OSS の [Upwind](https://github.com/arkorlab/upwind)。

- DO クラス: `src/objects/counter.ts` (`Counter`)
- Arkor の Bindings で `COUNTERS` = Durable Object namespace / module `src/objects/counter.ts` / class `Counter`
- ローカル: `npm run dev` (Node 24.10+)
