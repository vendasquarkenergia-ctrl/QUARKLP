export type FaqItem = { q: string; a: string };

// Texto aprovado: conteudo/rodada-lp-2026-12-11/09-faq-issue-4.md (issue #4).
// Perguntas sem resposta confirmada (garantias, região, 18x sem juros, até 80%, manutenção) ficam de fora.

export const FAQ_HOME: FaqItem[] = [
  {
    q: 'Quanto tempo leva do contrato à instalação?',
    a: 'Compra do kit em até 5 dias úteis após a assinatura, entrega em até 20 dias úteis e instalação 15 dias após a entrega, salvo condições de clima. A documentação sai em até 5 dias úteis após a vistoria e a liberação da Equatorial.',
  },
  {
    q: 'Quais são as formas de pagamento?',
    a: 'PIX, financiamento solar ou cartão em até 18x. A condição final é fechada no orçamento, depois da análise do seu caso.',
  },
  {
    q: 'Como vocês calculam quanto eu vou economizar?',
    a: 'A análise elétrica do seu consumo vem antes do orçamento, e o número que vale é o do seu caso — não uma média de mercado. O valor final é fechado depois do diagnóstico técnico.',
  },
  {
    q: 'A Quark cuida da homologação na Equatorial?',
    a: 'Sim. Projeto e homologação na Equatorial fazem parte do escopo, junto com a instalação e o comissionamento.',
  },
  {
    q: 'Que equipamento vocês instalam?',
    a: 'Somente peças Tier 1, escolhidas depois da análise elétrica do seu consumo — não de um kit de prateleira.',
  },
  {
    q: 'Meu telhado serve?',
    a: 'A análise elétrica do consumo e a visita técnica vêm antes do orçamento. É nesse momento que se confirma a viabilidade do telhado e do quadro elétrico.',
  },
  {
    q: 'Como funciona o orçamento?',
    a: 'O orçamento sai do seu consumo, com simulação de fluxo de caixa e as opções de pagamento. O valor final só é fechado depois do diagnóstico técnico.',
  },
  {
    q: 'E depois da instalação?',
    a: 'Pós-venda e acompanhamento de geração pelo Portal do Cliente, para você ver o que o sistema está produzindo.',
  },
];

export const FAQ_MANUTENCAO: FaqItem[] = [
  {
    q: 'O que a manutenção inclui?',
    a: 'Limpeza dos módulos, análise termográfica, revisão elétrica e verificação do inversor. O objetivo é devolver ao sistema a geração do primeiro dia — ou chegar perto dela.',
  },
  {
    q: 'Como peço o diagnóstico?',
    a: 'Você responde quatro perguntas rápidas — última limpeza, se houve queda de geração, equipamento e tipo de imóvel — e deixa seu WhatsApp. A equipe fala com você por lá para combinar a visita e a data.',
  },
  {
    q: 'Meu sistema perdeu geração. A manutenção resolve?',
    a: 'Queda de geração é um dos motivos de chamado. A análise termográfica e a revisão elétrica mostram se é sujeira, ponto quente ou falha no inversor.',
  },
  {
    q: 'Que tipo de imóvel vocês atendem?',
    a: 'Residência, comércio/indústria e usina de solo — as três opções do formulário de manutenção.',
  },
];

/** FAQPage com o mesmo texto visível (sem resposta escondida só no schema). */
export function faqSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}
