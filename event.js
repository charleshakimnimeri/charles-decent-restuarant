const eventForm = document.querySelector('#event-form');

eventForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!eventForm.reportValidity()) return;
  const details = [
    'Hello Charles Decent Restaurant, I would like to apply for event catering.',
    `Full name: ${eventForm.elements.fullName.value.trim()}`,
    `Type of event: ${eventForm.elements.eventType.value.trim()}`,
    `Telephone number: ${eventForm.elements.telephone.value.trim()}`,
    `Event address: ${eventForm.elements.address.value.trim()}`,
  ].join('\n');
  window.open(`https://wa.me/256791320186?text=${encodeURIComponent(details)}`, '_blank', 'noopener');
});
