const yearInTours = new Intl.DateTimeFormat('fr-FR', {
  year: 'numeric',
  timeZone: 'Europe/Paris'
}).format(new Date());
document.getElementById('copyright-year').textContent = ' – ' + yearInTours;
