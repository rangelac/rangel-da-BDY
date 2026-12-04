/**
 * CONFIGURAÇÃO DE OFERTA DO MÊS (ATUALIZAÇÃO RÁPIDA)
 * -------------------------------------------------
 * Rangel: para atualizar uma campanha mensal, basta editar os textos abaixo
 * (ou desativar colocando `enabled: false`).
 * O botão já abre seu WhatsApp com a mensagem configurada em `whatsappMessage`.
 */
export interface MonthlyOfferConfig {
  enabled: boolean;
  badge: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  whatsappMessage: string;
  validUntilText: string;
}

export const MONTHLY_OFFER: MonthlyOfferConfig = {
  enabled: true,
  badge: 'CONDIÇÕES DO MÊS • RAVIERA BYD ACRE',
  headline: 'Bônus especial na troca, taxa diferenciada e consulta de pronta entrega para todo o Acre',
  subheadline: 'Fale direto com o Rangel da BDY e receba a tabela atualizada do mês na hora.',
  ctaLabel: 'Consultar Oferta do Mês',
  whatsappMessage:
    'Olá Rangel! Vi a chamada de Condições do Mês no seu site e quero receber as ofertas atualizadas da Raviera BYD Rio Branco.',
  validUntilText: 'Condições válidas conforme estoque e campanha vigente na Raviera BYD Rio Branco.',
};
