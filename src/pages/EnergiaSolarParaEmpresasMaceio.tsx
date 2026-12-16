import ContentPage, { type ArticleCopy } from '../components/ContentPage';
import Layout from '../components/Layout';

const copy: ArticleCopy = {
  "eyebrow": "Energia solar para empresas · Maceió",
  "h1": "Energia solar para empresas em Maceió",
  "subtitle": "O sistema tem que caber no seu consumo, não o contrário.",
  "lead": "Empresas em Maceió que consomem durante o dia têm uma vantagem própria: a geração solar acontece no mesmo horário da operação. A Quark parte da conta de luz da empresa, faz a análise elétrica antes do orçamento e dimensiona o sistema para o consumo real, com projeto e homologação na Equatorial no escopo.",
  "primaryCta": {
    "label": "Simular pela conta da empresa",
    "href": "/#fatura"
  },
  "sections": [
    {
      "id": "secao-1",
      "title": "O que a Quark olha na conta da empresa",
      "blocks": [
        {
          "kind": "p",
          "text": "Consumo em kWh, tipo de ligação (monofásica, bifásica ou trifásica), padrão de entrada e o peso de cada item da fatura. Em um comércio ou escritório que funciona de dia, a geração é consumida na hora em boa parte do tempo. Essa parcela não passa pela rede e, por isso, não entra na compensação nem na cobrança do Fio B."
        },
        {
          "kind": "p",
          "text": "Já um negócio que consome mais à noite depende mais dos créditos: a energia gerada vai para a rede e é abatida nas faturas seguintes. O perfil horário muda o dimensionamento — e é por isso que um kit fechado no chute não serve."
        }
      ]
    },
    {
      "id": "secao-2",
      "title": "Padrão de entrada e potência do inversor",
      "blocks": [
        {
          "kind": "p",
          "text": "O tipo de ligação (monofásica, bifásica ou trifásica) e o padrão de entrada seguem as normas técnicas da distribuidora e precisam ser avaliados junto com o porte do sistema. Para a empresa, isso significa que a potência do inversor, o padrão e as condições do local entram na mesma análise. A análise elétrica da Quark verifica esses pontos antes de definir o projeto."
        }
      ]
    },
    {
      "id": "secao-3",
      "title": "Como a economia aparece na fatura",
      "blocks": [
        {
          "kind": "p",
          "text": "Quando a empresa gera mais do que consome naquele momento, o excedente vai para a rede e vira crédito, abatido nas faturas seguintes. A conta não fica zerada: continuam nela o custo de disponibilidade (consumo mínimo de 30 kWh no monofásico, 50 kWh no bifásico e 100 kWh no trifásico), a contribuição de iluminação pública (CIP) e o Fio B sobre a energia compensada."
        },
        {
          "kind": "p",
          "text": "O Fio B é a parcela da tarifa que remunera o uso da rede de distribuição. Pela Lei 14.300/2022, ele é cobrado de forma crescente sobre a energia compensada de quem solicitou acesso à rede depois de janeiro de 2023: 60% em 2026, 75% em 2027 e 90% em 2028. A partir de 2029, aplicam-se as regras tarifárias da ANEEL, considerada a valoração de custos e benefícios da geração distribuída (art. 17). Quem já tinha o sistema ou protocolou a solicitação de acesso em até 12 meses da publicação da lei (janeiro de 2023) mantém a regra anterior, sem Fio B até 31/12/2045."
        },
        {
          "kind": "p",
          "text": "A redução na conta pode chegar a até 80% e depende do consumo da empresa, do horário de funcionamento e do peso do Fio B, da CIP e do custo de disponibilidade na tarifa. A simulação pela conta dá uma referência; o número do seu caso sai da análise elétrica."
        }
      ]
    },
    {
      "id": "secao-4",
      "title": "O que está no escopo",
      "blocks": [
        {
          "kind": "list",
          "items": [
            "**Análise elétrica antes do orçamento**, com a conta de luz da empresa como ponto de partida.",
            "**Peças Tier 1.**",
            "**Projeto e homologação na Equatorial.**",
            "**Instalação e comissionamento** com equipe equipada com EPI e obra limpa.",
            "**Pós-venda e acompanhamento de geração** pelo [Portal](/portal)."
          ]
        }
      ]
    },
    {
      "id": "secao-5",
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
      "id": "secao-6",
      "title": "Formas de pagamento",
      "blocks": [
        {
          "kind": "p",
          "text": "À vista no PIX, financiamento solar ou cartão em até 18x. A condição final é definida no orçamento, depois da análise elétrica do caso."
        }
      ]
    }
  ],
  "faq": [
    {
      "q": "A conta da empresa fica zerada com energia solar?",
      "a": "Não. Continuam na fatura o custo de disponibilidade, a contribuição de iluminação pública (CIP) e o Fio B sobre a energia compensada. O sistema abate o consumo em kWh por meio dos créditos gerados."
    },
    {
      "q": "Qual é a diferença entre o sistema residencial e o empresarial?",
      "a": "O princípio é o mesmo: gerar, consumir na hora e compensar o excedente. O que muda é o porte, o padrão de entrada e o perfil de consumo."
    },
    {
      "q": "O que define o tipo de ligação (monofásica, bifásica ou trifásica)?",
      "a": "O padrão de entrada e o porte do sistema, conforme as normas técnicas da distribuidora. Na análise elétrica a Quark verifica a potência do inversor, o padrão e as condições do local antes de definir o projeto."
    },
    {
      "q": "Como é feito o dimensionamento?",
      "a": "A simulação pela conta dá uma primeira referência. O dimensionamento final considera a análise elétrica, o perfil horário de consumo e a potência do inversor."
    },
    {
      "q": "O que acontece depois da instalação?",
      "a": "O pós-venda e o acompanhamento de geração fazem parte do escopo, com acompanhamento pelo [Portal](/portal)."
    }
  ],
  "faqTitle": "Perguntas objetivas",
  "cta": {
    "title": "Simule pela conta de luz da empresa",
    "text": "Envie a foto ou o PDF da fatura, ou digite o consumo em kWh, e veja o sistema indicado e a economia estimada.",
    "primaryLabel": "Simular pela conta da empresa",
    "primaryHref": "/#fatura",
    "whatsappLabel": "Falar com um especialista no WhatsApp"
  },
  "related": "Veja também: [energia solar residencial em Maceió](/energia-solar-residencial-maceio) e [Lei 14.300/2022 em Alagoas](/lei-14300-alagoas).",
  "sourcesNote": null
};

export default function EnergiaSolarParaEmpresasMaceio() {
  return (
    <Layout page="empresas">
      <ContentPage copy={copy} />
    </Layout>
  );
}
