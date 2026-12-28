import ContentPage, { type ArticleCopy } from '../components/ContentPage';
import Layout from '../components/Layout';

const copy: ArticleCopy = {
  "eyebrow": "Lei 14.300/2022 · Alagoas",
  "h1": "Lei 14.300/2022 em Alagoas: entenda o Fio B e a compensação",
  "subtitle": "A regra da microgeração e minigeração distribuída explicada sem atalho.",
  "lead": "A Lei nº 14.300/2022 é o Marco Legal da Microgeração e Minigeração Distribuída no Brasil. Ela não acabou com a compensação de energia: criou uma transição para quem conecta sistemas à rede a partir de 2023. Em Alagoas, os sistemas são conectados à rede da Equatorial, e a conta de quem gera segue a mesma lógica da lei — parte do consumo é abatida pelos créditos, parte continua sendo cobrada. Entender o que muda em cada linha da fatura é o que permite avaliar se o solar vale a pena no seu caso.",
  "primaryCta": {
    "label": "Simular pela minha conta",
    "href": "/#fatura"
  },
  "sections": [
    {
      "id": "secao-1",
      "title": "O que a lei mudou",
      "blocks": [
        {
          "kind": "p",
          "text": "Até 2022, quem instalava um sistema solar compensava a energia injetada na rede pela tarifa cheia. A Lei 14.300/2022 manteve a compensação, mas criou uma cobrança progressiva do Fio B sobre a energia compensada para quem solicitou acesso à rede depois de 7 de janeiro de 2023, ou seja, após o prazo de 12 meses contado da publicação da lei. O Fio B é a parte da tarifa que remunera o uso dos fios da distribuidora."
        },
        {
          "kind": "p",
          "text": "Na prática, a energia que o seu sistema injeta na rede e depois é compensada continua abatendo o consumo, mas passa a pagar um percentual crescente do Fio B. A geração consumida na hora, no próprio imóvel, não passa por essa cobrança."
        }
      ]
    },
    {
      "id": "secao-2",
      "title": "Cronograma do Fio B sobre a energia compensada",
      "blocks": [
        {
          "kind": "table",
          "head": [
            "Ano",
            "Percentual do Fio B cobrado"
          ],
          "rows": [
            [
              "2023",
              "15%"
            ],
            [
              "2024",
              "30%"
            ],
            [
              "2025",
              "45%"
            ],
            [
              "2026",
              "60%"
            ],
            [
              "2027",
              "75%"
            ],
            [
              "2028",
              "90%"
            ],
            [
              "2029 em diante",
              "Regras tarifárias da ANEEL (art. 17). Para pedidos feitos de 8/1 a 7/7/2023, só a partir de 2031"
            ]
          ],
          "footnote": "Percentuais do Art. 27 da Lei 14.300/2022 para unidades enquadradas como GD II (solicitação de acesso protocolada depois de 7 de janeiro de 2023). Usinas acima de 500 kW em autoconsumo remoto ou geração compartilhada podem ter regra própria."
        }
      ]
    },
    {
      "id": "secao-3",
      "title": "Quem já tinha o sistema ou solicitou acesso até 7 de janeiro de 2023",
      "blocks": [
        {
          "kind": "p",
          "text": "Quem já tinha o sistema em 7 de janeiro de 2022, ou pediu o acesso até 7 de janeiro de 2023 e ligou o sistema no prazo da lei, mantém as regras anteriores: compensação pela tarifa cheia, sem cobrança do Fio B, até 31/12/2045. O benefício não vale para potência aumentada depois dessa data e pode ser perdido, por exemplo, com o encerramento do contrato. É o chamado direito adquirido. Se o seu sistema é anterior a essa data, o parecer de acesso é o documento que mostra o enquadramento."
        }
      ]
    },
    {
      "id": "secao-4",
      "title": "O que continua na conta depois do solar",
      "blocks": [
        {
          "kind": "p",
          "text": "Mesmo com o sistema gerando, a conta não fica zerada. Estes são os itens que a lei e a regulação mantêm na baixa tensão (Grupo B):"
        },
        {
          "kind": "list",
          "items": [
            "**Energia não compensada.** O consumo que os créditos não cobriram.",
            "**Fio B sobre a energia compensada.** O percentual do ano, conforme a tabela acima.",
            "**Custo de disponibilidade.** É o valor mínimo da conta (30 kWh no monofásico, 50 kWh no bifásico e 100 kWh no trifásico). Ele não é somado à energia e ao Fio B: vale o que for maior.",
            "**Contribuição de iluminação pública (CIP).** Continua na fatura."
          ]
        },
        {
          "kind": "p",
          "text": "A redução na conta depende do peso desses itens no seu consumo, do horário em que você consome e do porte do sistema."
        }
      ]
    },
    {
      "id": "secao-5",
      "title": "O que acontece com os créditos que sobram",
      "blocks": [
        {
          "kind": "p",
          "text": "Quando o sistema gera mais do que o imóvel consome, o excedente vira crédito. Os créditos são usados para abater o consumo das faturas seguintes, conforme a regulação vigente. É por isso que o dimensionamento pelo perfil de consumo importa mais do que a potência máxima que cabe no telhado."
        }
      ]
    },
    {
      "id": "secao-6",
      "title": "Como a Quark aplica isso em Alagoas",
      "blocks": [
        {
          "kind": "p",
          "text": "A Quark trabalha com sistemas conectados à rede da Equatorial. A análise elétrica antes do orçamento parte da sua conta de luz, e o projeto e a homologação na Equatorial fazem parte do escopo. O padrão de entrada e a potência do inversor seguem as normas técnicas da distribuidora e são avaliados na análise elétrica. A sua conta de luz e o seu perfil de consumo definem o dimensionamento."
        }
      ]
    }
  ],
  "faq": [
    {
      "q": "A Lei 14.300/2022 acabou com a compensação de energia?",
      "a": "Não. A compensação continua existindo. O que a lei criou foi uma cobrança progressiva do Fio B sobre a energia compensada para quem solicitou acesso à rede depois de 7 de janeiro de 2023."
    },
    {
      "q": "Quem instalou antes de 2023 paga Fio B?",
      "a": "Quem já tinha o sistema em 7 de janeiro de 2022, ou pediu o acesso até 7 de janeiro de 2023 e ligou o sistema no prazo da lei, mantém a regra anterior, sem Fio B, até 31/12/2045. Quem pediu o acesso depois disso paga."
    },
    {
      "q": "A conta de luz fica zerada?",
      "a": "Não. Na baixa tensão, continuam na fatura a CIP e a energia: o que os créditos não cobriram mais o Fio B sobre a energia compensada, ou o custo de disponibilidade, o que for maior."
    },
    {
      "q": "O que é o Fio B?",
      "a": "É a parcela da tarifa de energia que remunera o uso do sistema de distribuição da concessionária: os fios e a infraestrutura que levam a energia até você."
    },
    {
      "q": "Vale a pena instalar solar em 2026 em Alagoas?",
      "a": "Depende do seu consumo e do seu perfil horário. Quem consome durante o dia usa a geração na hora e reduz a base do Fio B. Quem consome à noite depende dos créditos. A simulação pela conta de luz dá uma primeira referência; a análise elétrica fecha o número do seu caso."
    },
    {
      "q": "A Quark cuida da homologação na Equatorial?",
      "a": "Sim. Projeto e homologação na Equatorial fazem parte do escopo, junto com instalação e comissionamento."
    }
  ],
  "faqTitle": "Perguntas objetivas",
  "cta": {
    "title": "Coloque a lei na sua conta",
    "text": "Envie sua fatura no simulador e veja o sistema indicado para o seu consumo e a economia estimada.",
    "primaryLabel": "Simular pela minha conta",
    "primaryHref": "/#fatura",
    "whatsappLabel": "Falar com um especialista no WhatsApp"
  },
  "related": "Veja também: [energia solar residencial em Maceió](/energia-solar-residencial-maceio) e [energia solar para empresas em Maceió](/energia-solar-para-empresas-maceio).",
  "sourcesNote": "Fontes: Lei nº 14.300/2022 e Resolução Normativa ANEEL nº 1.000/2021, atualizada pela nº 1.059/2023."
};

export default function Lei14300Alagoas() {
  return (
    <Layout page="lei14300">
      <ContentPage copy={copy} />
    </Layout>
  );
}
