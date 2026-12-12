const whatsappNumber = '923367776781';

for (const link of document.querySelectorAll('[data-wa-message], [data-wa-product]')) {
  const product = link.dataset.waProduct;
  const message = product
    ? `Hi LumZeva, I'm interested in the ${product}. Could you share the details and availability?`
    : link.dataset.waMessage;
  link.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

document.querySelector('#year').textContent = new Date().getFullYear();
