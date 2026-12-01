export const WHATSAPP_PHONE = '9943893668';

export function getWhatsAppUrl(
  message: string = 'Hello Hap Serv, I would like to book a doorstep appliance service.'
): string {
  return `https://wa.me/91${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}
