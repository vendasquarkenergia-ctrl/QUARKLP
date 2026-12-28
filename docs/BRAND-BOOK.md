# Quark Energia — Brand Book (Marca v5 · Lima Quark)

> **Fonte oficial:** artifact "Quark Energia — Identidade Visual" no Claude
> (https://claude.ai/artifact/UzMDCdv8UaMnAS6s86J4aU), seções *Direção v4 — Apple / Vale* e *Marca v5 — Lima*.
> Este arquivo é a transcrição para o código. Se divergir do artifact, o artifact vence.
> O "Manual v3" (Archivo + Outfit, fundo carbono #05080B, verde claro #6FBE8E) está **superado**.

---

## 1. Princípios (v4 — "Menos. Melhor.")

Seis regras para a Quark parecer uma empresa de tecnologia, e não uma loja de placas:

1. **Uma ideia por peça.** Título, uma imagem, uma ação.
2. **Título em dois tons.** A afirmação em branco, a consequência em cinza `#86868B`. Caixa normal, letras juntas.
3. **Um acento só.** Lima Quark em tudo que é da marca. O gradiente fica só no símbolo.
4. **O produto é o herói.** Grande, bem iluminado, sem moldura. Nada de grade, piso em perspectiva ou brilho forte.
5. **Mostre o software.** O portal/app de monitoramento é o que separa a Quark de quem só instala.
6. **Espaço é luxo.** Se sobrou espaço, está certo.

Mote do sistema: **"Quem vê lima e preto, pensa Quark."**

---

## 2. Cores

| Nome | Hex | Papel |
|---|---|---|
| **Lima Quark** | `#D1E151` (RGB 209 225 81) | A cor da marca. Grande, sempre. Acento único, botão, número, rótulo. |
| **Preto** | `#000000` | Par da lima. Fundo do digital. |
| **Branco** | `#FFFFFF` / `#F5F5F7` | Texto sobre preto (títulos em `#F5F5F7`). |
| **Cinza** | `#86868B` | Segunda linha dos títulos. |
| **Gradiente solar** | `#F2EA28 → #00C692` (135°) | **Só no símbolo.** Nunca como fundo ou botão. |
| **Noite** | `#1C1234` | Wordmark "Quark" no fundo claro; fundo do ícone/avatar. |

Neutros de apoio (escala Apple, usada nas peças v4/v5):

| Uso | Hex |
|---|---|
| Superfície / card escuro | `#0B0B0C`, `#111113`, `#1C1C1E` |
| Borda / divisória | `#2C2C2E`, `#3A3A3C` |
| Texto secundário | `#A1A1A6`, `#C7C7CC` |
| Texto terciário | `#6E6E73` |
| Texto no modo claro | `#1D1D1F` |
| Erro / alerta | `#FF6961` |

### Regras de aplicação
- **Digital** (posts, portal, **site**): preto é o fundo, lima é o destaque.
- **Físico** (uniforme, carro, placa): lima é o fundo, preto é o texto.
- **Nunca** lima como texto sobre branco. No claro, o verde sai de cena (lima só como fundo de botão com texto preto).
- Botão: fundo lima, texto preto.

---

## 3. Tipografia

| Papel | Família | Pesos |
|---|---|---|
| Títulos e texto | **Inter Tight** | 400 · 500 · 600 · 700 |
| Rótulos técnicos, dados, contato | **JetBrains Mono** | 500 · 700 |

| Nível | Spec (referência das peças) |
|---|---|
| Título | Inter Tight **600**, tracking **−0.04 a −0.055em**, entrelinha **0.88–1.0**, caixa normal, dois tons (branco + cinza) |
| Item / subtítulo | Inter Tight 600, tracking −0.02em |
| Texto | Inter Tight 400, cor `#A1A1A6`, entrelinha 1.4–1.45 |
| Rótulo / eyebrow | JetBrains Mono 500–700, **CAIXA ALTA**, tracking +0.06em, cor lima |
| Botão | Inter Tight 600, verbo + objeto ("Agendar limpeza", "Falar agora") |

---

## 4. Logo (aprovado em 18/11/2026)

- Composição atual: **símbolo + "Quark"**. **Sem "energia" e sem o triângulo ▶** — não voltar com eles.
- Símbolo: raio + placa solar dentro do Q, **sempre com o gradiente**. Versão chapada só em 1 cor (bordado, carimbo) — ex.: preto sobre lima.
- "Quark" em **branco no escuro** e em **noite `#1C1234` no claro**.
- Área de proteção: metade da altura do símbolo, nos quatro lados.
- Mínimo: 24 px de altura na tela, 8 mm impresso.
- Não esticar, girar, contornar nem pôr sombra. Não aplicar sobre foto sem escurecer o fundo antes.

Assets no artifact: logo fundo escuro `c9eab6fe…`, fundo claro `ba655a41…`, preto (sobre lima) `2bbd1b51…`, símbolo `4a64298e…`, ícone de app `5be146e7…`.

---

## 5. Componentes (digital)

| Componente | Spec |
|---|---|
| Botão primário | Fundo `#D1E151`, texto `#000`, **pílula** (`999px`), Inter Tight 600 |
| Botão secundário | Borda `#3A3A3C`, texto `#F5F5F7`, pílula |
| Card | Fundo `#0B0B0C`/`#111113`, borda `#2C2C2E`, raio 22–28 px |
| Card claro (bento) | Fundo `#FFFFFF`/`#F5F5F7`, texto `#1D1D1F`, raio 36 px |
| Eyebrow | JetBrains Mono, caixa alta, lima |
| Divisória | 1 px `#2C2C2E` |

---

## 6. Voz

Curta, concreta, com humor seco. Duas frases que se completam.
- "Placa suja gera menos." / "Seu telhado gera. A gente instala." / "A instalação acaba. A Quark, não." / "Sua usina. Em tempo real."
- Contato padrão: (82) 99183-1476 · Maceió/AL.

---

## 7. Tokens CSS (Tailwind v4) — implementado em `src/index.css`

```css
@theme {
  --font-sans: "Inter Tight", ui-sans-serif, system-ui, sans-serif;
  --font-heading: "Inter Tight", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

  --color-quark-lima: #D1E151;   /* acento único */
  --color-quark-gray: #86868B;   /* segunda linha dos títulos */
  --color-quark-noite: #1C1234;
  --color-quark-alert: #FF6961;
  --color-quark-darker: #000000; /* fundo */
  --color-quark-dark: #0B0B0C;   /* superfície */
  --color-ink-50 … --color-ink-900 /* neutros Apple: F5F5F7 → 2C2C2E */
}
```

Padrões no código: botão primário `rounded-full bg-quark-lima text-black font-semibold`;
título `font-semibold tracking-[-0.04em]` com a consequência em `<span className="text-quark-gray">`.
