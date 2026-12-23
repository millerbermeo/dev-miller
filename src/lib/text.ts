/**
 * Baja la primera letra para seguir una frase («App móvil» pasa a «app móvil»).
 * Las siglas y marcas se quedan como están: «SaaS de domicilios», «IA para…».
 */
export const lowerFirst = (text: string) =>
  /^\S+\p{Lu}/u.test(text) ? text : text.charAt(0).toLocaleLowerCase("es") + text.slice(1);
