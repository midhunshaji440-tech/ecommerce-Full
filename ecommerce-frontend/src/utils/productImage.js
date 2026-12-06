const storedImageAliases = {
  'gaming-laptop.jpg': '/products/rog-strix-g615lw.webp',
  'headphones.jpg': '/products/anc-headphones.jpg',
};

export function getProductImage(product) {
  const storedImage = String(product?.image || '').trim();
  if (storedImage) {
    return storedImageAliases[storedImage.toLowerCase()] || storedImage;
  }
  const name = String(product?.name || '').toLowerCase();
  const category = String(product?.category || '').toLowerCase();
  if (name.includes('laptop')) return '/products/rog-strix-g615lw.webp';
  if (name.includes('headphone') || name.includes('audio') || category.includes('electronics')) {
    return '/products/anc-headphones.jpg';
  }
  return '/products/product-placeholder.svg';
}
