// Digits only, no + or spaces — used with https://wa.me/
export const whatsappNumber = "989125353194";

export function whatsappUrl(message) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}