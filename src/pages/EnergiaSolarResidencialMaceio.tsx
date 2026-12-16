import ContentPage, { type ArticleCopy } from '../components/ContentPage';
import Layout from '../components/Layout';

const copy: ArticleCopy = {
  "eyebrow": "Energia solar residencial · Maceió",
  "h1": "Energia solar residencial em Maceió",
  "subtitle": "Dimensionada pela sua conta de luz, não por um kit de prateleira.",
  "lead": "Energia solar residencial em Maceió faz sentido quando o sistema é dimensionado pelo consumo real da casa. É isso que a Quark faz antes de falar em orçamento: lê a sua conta de luz, analisa a parte elétrica e só então indica o porte do sistema. O resultado é uma geração própria no seu telhado, conectada à rede da Equatorial, que abate o consumo dos meses seguintes por meio de créditos.",
  "primaryCta": {
    "label": "Simular pela minha conta",
    "href": "/#fatura"
  },
  "sections": [
    {
      "id": "secao-1",
      "title": "O que a sua conta de luz mostra",
      "blocks": [
        {
          "kind": "p",
          "text": "A conta de luz tem mais informação do que o valor em reais. O consumo em kWh, o padrão de entrada e o tipo de ligação (monofásica, bifásica ou trifásica) definem o que o sistema precisa gerar para caber no seu perfil de consumo. Por isso a análise elétrica vem antes do orçamento, e não depois."
        },
        {
          "kind": "p",
          "text": "O horário em que a casa consome muda o resultado. Se o maior consumo é à noite, a maior parte da geração vai para a rede e volta como crédito. Se a casa consome durante o dia, parte da geração é usada na hora, e essa parcela não passa pela compensação."
        }
      ]
    },
    {
      "id": "secao-2",
      "title": "Por que a economia não é a mesma para todo mundo",
      "blocks": [
        {
          "kind": "p",
          "text": "Quando o sistema gera mais do que a casa consome naquele momento, o excedente vai para a rede e vira crédito. Esses créditos abatem o consumo das faturas seguintes. A conta solar, porém, não fica zerada: três itens continuam nela."
        },
        {
          "kind": "list",
          "items": [
            "**Custo de disponibilidade.** É o valor mínimo para manter a conexão ativa, equivalente a um consumo de 30 kWh no monofásico, 50 kWh no bifásico e 100 kWh no trifásico.",
            "**Contribuição de iluminação pública (CIP).** Continua na fatura, porque não é energia consumida.",
            "**Fio B.** É a parcela da tarifa que remunera o uso da rede de distribuição. Pela Lei 14.300/2022, ele incide sobre a energia compensada de forma crescente para quem solicitou acesso à rede depois de janeiro de 2023: 60% em 2026, 75% em 2027 e 90% em 2028. A partir de 2029, aplicam-se as regras tarifárias da ANEEL, considerada a valoração de custos e benefícios da geração distribuída (art. 17). Quem já tinha o sistema ou protocolou a solicitação de acesso em até 12 meses da publicação da lei (janeiro de 2023) mantém a regra anterior, sem Fio B até 31/12/2045."
          ]
        },
        {
          "kind": "p",
          "text": "A redução na conta pode chegar a até 80%. O percentual do seu caso depende de quanto você consome, do horário em que consome e do peso desses itens na tarifa da sua ligação. A simulação pela conta de luz mostra uma referência; o número final sai da análise elétrica."
        }
      ]
    },
    {
      "id": "secao-3",
      "title": "O que a Quark faz na sua casa",
      "blocks": [
        {
          "kind": "list",
          "items": [
            "**Análise elétrica antes do orçamento.** Consumo, padrão de entrada e viabilidade do telhado — estrutura, orientação e sombreamento — entram na conta antes de qualquer número.",
            "**Peças Tier 1.** Módulos e inversores Tier 1, escolhidos para o porte do sistema.",
            "**Projeto e homologação na Equatorial.** A aprovação do acesso à rede faz parte do escopo, junto com a instalação e o comissionamento.",
            "**Equipe com EPI e obra limpa.**",
            "**Pós-venda e acompanhamento de geração.** Depois da instalação, o sistema continua acompanhado, e a geração fica disponível no [Portal](/portal)."
          ]
        }
      ]
    },
    {
      "id": "secao-4",
      "title": "Do contrato à documentação: os prazos de cada etapa",
      "blocks": [
        {
          "kind": "table",
          "head": [
            "Etapa",
            "Prazo"
          ],
          "rows": [
            [
              "Compra do kit",
              "até 5 dias úteis após a assinatura"
            ],
            [
              "Projeto",
              "até 5 dias úteis após a assinatura"
            ],
            [
              "Entrega do kit",
              "até 20 dias úteis após a confirmação do pedido"
            ],
            [
              "Instalação e comissionamento",
              "15 dias após a entrega do kit, salvo condições de clima"
            ],
            [
              "Documentação",
              "até 5 dias úteis após a vistoria e a liberação da Equatorial"
            ]
          ],
          "footnote": "Os prazos são os do contrato e contam a partir de cada marco indicado."
        }
      ]
    },
    {
      "id": "secao-5",
      "title": "Formas de pagamento",
      "blocks": [
        {
          "kind": "p",
          "text": "À vista no PIX, financiamento solar ou cartão em até 18x. A condição final é definida no orçamento, depois da análise elétrica do seu caso."
        }
      ]
    }
  ],
  "faq": [
    {
      "q": "A conta de luz fica zerada com energia solar?",
      "a": "Não. Continuam na fatura o custo de disponibilidade, a contribuição de iluminação pública (CIP) e o Fio B sobre a energia compensada. O que o sistema faz é abater o consumo em kWh com os créditos gerados."
    },
    {
      "q": "Como funciona a simulação pela conta de luz?",
      "a": "Você envia a foto ou o PDF da fatura, ou digita o consumo em kWh. O simulador indica o porte do sistema e uma economia estimada. É um primeiro dimensionamento, não o orçamento final."
    },
    {
      "q": "Quanto tempo leva do contrato à instalação?",
      "a": "A compra do kit sai em até 5 dias úteis após a assinatura, e o projeto em até 5 dias úteis. O kit é entregue em até 20 dias úteis após a confirmação do pedido. A instalação e o comissionamento ocorrem 15 dias após a entrega do kit, salvo condições de clima. A documentação sai em até 5 dias úteis após a vistoria e a liberação da Equatorial."
    },
    {
      "q": "Meu telhado serve?",
      "a": "A viabilidade é definida na análise elétrica e estrutural, que considera estrutura, orientação, sombreamento e área disponível. A Quark não fecha orçamento sem essa análise."
    },
    {
      "q": "O que acontece depois da instalação?",
      "a": "O pós-venda e o acompanhamento de geração fazem parte do escopo. O acompanhamento fica disponível no [Portal](/portal)."
    }
  ],
  "faqTitle": "Perguntas objetivas",
  "cta": {
    "title": "Comece pela sua conta de luz",
    "text": "Envie a fatura no simulador e veja o sistema indicado para o seu consumo e a economia estimada.",
    "primaryLabel": "Simular pela minha conta",
    "primaryHref": "/#fatura",
    "whatsappLabel": "Falar com um especialista no WhatsApp"
  },
  "related": "Veja também: [energia solar para empresas em Maceió](/energia-solar-para-empresas-maceio) e [Lei 14.300/2022 em Alagoas](/lei-14300-alagoas). Precisa de revisão ou manutenção? [Conheça o serviço de manutenção](/manutencao).",
  "sourcesNote": null
};

export default function EnergiaSolarResidencialMaceio() {
  return (
    <Layout page="residencial">
      <ContentPage copy={copy} />
    </Layout>
  );
}
