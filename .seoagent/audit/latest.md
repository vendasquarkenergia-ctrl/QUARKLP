# Auditoria SEO + conversão · quarkenergia.com.br · 2026-12-22

Base: branch `feat/marca-v5-lima`. Itens com PR/branch do time indicam onde já está resolvido.

## Técnico
- [x] critical · Indexação: robots.txt libera tudo menos /api/; canonical próprio nas 3 páginas
- [x] high · Títulos ≤ 60 e descrições 140–160 em / e /manutencao
- [x] high · Um h1 por página; HTML pré-renderizado (scripts/prerender.mjs)
- [x] high · JSON-LD LocalBusiness (/) e Service (/manutencao)
- [ ] high · FAQPage na home e /manutencao — PR #9
- [x] medium · /portal (área do cliente) com noindex e fora do sitemap — 2026-12-22
- [x] medium · OpenGraph + twitter:card; alt nas imagens; LCP pré-carregada
- [ ] medium · Google Fonts bloqueia renderização e envia IP ao Google — decisão do Arthur (item D)
- [ ] medium · Sem páginas por intenção de busca — branch feat/8-paginas-intencao
- [ ] low · `telephone` no LocalBusiness — esperar o WhatsApp oficial

## Conversão (checklist de LP)
- [x] Título com proposta de valor e CTA único acima da dobra
- [x] Simulação na hora pela conta de luz (oferta concreta)
- [x] WhatsApp com mensagem pronta no pós-lead e botão fixo em todas as páginas — 2026-12-22
- [x] high · Promessas sem fonte — PR #10 mesclado localmente; hero e seção de prazos de contrato (FICHA_OFERTA) — 2026-12-23
- [x] high · Prova social: 4 fotos de obra + vídeo de depoimentos do Drive da Quark — 2026-12-23
- [ ] high · Garantias — FICHA_OFERTA em branco
- [ ] high · Três entradas concorrentes na home (simulador, calculadora, wizard) — decisão do Arthur
- [ ] high · Medição (GA4/Meta/UTM) — branch feat/6-cookies-medicao
- [ ] medium · Antirrobô nos formulários — branch fix/5-protecao-robo-v2
- [ ] medium · /privacidade e link nos formulários — dados do Arthur
