const form = document.querySelector('#order-form');
const dish = document.querySelector('#dish');
const quantity = document.querySelector('#quantity');
const deliveryAddress = document.querySelector('#delivery-address');
const addressWrap = document.querySelector('#delivery-address-wrap');
const grainChoice = document.querySelector('#grain-choice');
const grainChoiceWrap = document.querySelector('#grain-choice-wrap');
const ugx = (amount) => `UGX ${amount.toLocaleString('en-US')}`;

function updateOrderSummary() {
  const selected = dish.selectedOptions[0];
  const price = Number(selected.dataset.price);
  const count = Number(quantity.value);
  const isDelivery = form.elements.service.value === 'delivery';
  const delivery = isDelivery ? 6000 : 0;
  const isGrainChoice = dish.value === 'rice-or-kalo-stew';
  addressWrap.classList.toggle('hidden-field', !isDelivery);
  grainChoiceWrap.classList.toggle('hidden-field', !isGrainChoice);
  deliveryAddress.required = isDelivery;
  const itemName = isGrainChoice ? `${grainChoice.value} with stew` : selected.textContent.split(' — ')[0];
  document.querySelector('#summary-dish').textContent = itemName;
  document.querySelector('#summary-food').textContent = ugx(price);
  const unit = dish.value.startsWith('bottled-drink') ? 'drink' : 'plate';
  document.querySelector('#summary-quantity').textContent = `${count} ${count === 1 ? unit : `${unit}s`}`;
  document.querySelector('#summary-subtotal').textContent = ugx(price * count);
  document.querySelector('#summary-delivery').textContent = ugx(delivery);
  document.querySelector('#summary-total').textContent = ugx(price * count + delivery);
}

dish.addEventListener('change', updateOrderSummary);
quantity.addEventListener('change', updateOrderSummary);
grainChoice.addEventListener('change', updateOrderSummary);
form.querySelectorAll('input[name="service"]').forEach((option) => option.addEventListener('change', updateOrderSummary));

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const selected = dish.selectedOptions[0];
  const count = Number(quantity.value);
  const isDelivery = form.elements.service.value === 'delivery';
  const isGrainChoice = dish.value === 'rice-or-kalo-stew';
  const subtotal = Number(selected.dataset.price) * count;
  const fee = isDelivery ? 6000 : 0;
  const itemName = isGrainChoice ? `${grainChoice.value} with stew` : selected.textContent.split(' — ')[0];
  const details = [
    'Hello Charles Decent Restaurant, I would like to place an order:',
    `Name: ${form.elements.name.value}`,
    `Order: ${itemName} x ${count}`,
    `Service: ${isDelivery ? 'Delivery within 3 km' : 'Pickup'}`,
    ...(isDelivery ? [`Delivery location: ${deliveryAddress.value}`] : []),
    `Subtotal: ${ugx(subtotal)}`,
    `Delivery: ${ugx(fee)}`,
    `Estimated total: ${ugx(subtotal + fee)}`,
    ...(form.elements.notes.value.trim() ? [`Instructions: ${form.elements.notes.value.trim()}`] : []),
  ].join('\n');
  window.open(`https://wa.me/256791320186?text=${encodeURIComponent(details)}`, '_blank', 'noopener');
});

updateOrderSummary();
