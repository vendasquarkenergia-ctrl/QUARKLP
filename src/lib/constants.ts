// ⚠️  Substitua pelo número real da Quark Energia (com código do país, sem espaços ou traços)
// Exemplo: 5511987654321 => +55 (11) 98765-4321
export const WHATSAPP_NUMBER = '5582994241835';

export const INSTAGRAM_URL = 'https://instagram.com/quarkenergia';

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

/** Link do WhatsApp com a primeira mensagem já escrita: o cliente só toca em enviar e o SDR já sabe de onde ele veio. */
export const whatsappUrl = (text: string) => `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
