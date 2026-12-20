// Google Maps "Share → Embed a map" for the boutique opposite Bharat Petroleum.
// The short share URL stored in Sanity redirects to a page that disallows framing.
const SHOP_ADDRESS = 'Padmavati Nagar, opposite Bharat Petroleum, Mansoorabad, Telangana 500068';
const SHOP_SHARE = 'https://share.google/p0Oxd0fpt0iWyglx3';
const SHOP_EMBED =
  'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3808.4103554267613!2d78.570309!3d17.3439762!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9fc3924a6b01%3A0xecf93d6e175ecb3c!2sHemaa%27s%20boutique!5e0!3m2!1sen!2sin!4v1797759309358!5m2!1sen!2sin';

export function getBoutiqueMap(address = SHOP_ADDRESS, mapUrl?: string) {
  const isShop = mapUrl === SHOP_SHARE || mapUrl === SHOP_EMBED || address === SHOP_ADDRESS;
  const query = encodeURIComponent(isShop ? "Hemaa's boutique, " + address : address);
  const destination = isShop ? '17.3439762%2C78.570309' : query;

  // Only frame actual Maps embeds. Other share links can be opened outside the page.
  const embed = isShop
    ? SHOP_EMBED
    : mapUrl && /^https:\/\/(?:www\.)?google\.com\/maps\/embed(?:\?|\/)/i.test(mapUrl)
      ? mapUrl
      : `https://www.google.com/maps?q=${query}&z=17&output=embed`;

  return {
    address,
    embed,
    open: `https://www.google.com/maps/search/?api=1&query=${query}`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${destination}`,
  };
}
