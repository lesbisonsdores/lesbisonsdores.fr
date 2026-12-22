(() => {
  'use strict';
  /* Example data from the supplied v2. These are not rates for April 2027. */
  const TARIFS = {"1":360,"2":700,"3":1020,"4":1320,"5":1600};
  const CMG = {"couple":{"m3":[992.12,855.25,718.41],"p3":[496.06,427.63,359.21]},"isole":{"m3":[1289.77,1111.82,933.94],"p3":[644.88,555.92,466.98]}};
  const SEUILS = {"couple":{"1":[24333,54075],"2":[27786,61751],"3":[31239,69427],"4":[34692,77103]},"isole":{"1":[34066,75705],"2":[38900,86451],"3":[43734,97197],"4":[48568,107943]}};
  const SUPP = {"couple":[3453,7676],"isole":[4834,10746]};
  const TAUX_MAX_CAF = 0.85;
  const CI_TAUX = 0.5;
  const CI_PLAFOND = 3500;
  const money = new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'});
  const whole = new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR',maximumFractionDigits:0});
  const incomeFormat = new Intl.NumberFormat('fr-FR');
  const get = id=>document.getElementById(id);
  const put = (id, value)=>get(id).textContent=value;
  const layout = document.querySelector('.fee-layout');
  const form = get('calculator');
  const count = get('nb');
  const income = get('rev');
  const options = [...document.querySelectorAll('.fee-grid [data-days]')];
  const price = (sit,people,revenue,age,days)=>{
    const limits = SEUILS[sit][Math.min(people,4)].map((v,i)=>v+Math.max(people-4,0)*SUPP[sit][i]);
    const bracket = revenue<=limits[0]?0:revenue<=limits[1]?1:2;
    const tariff = TARIFS[days];
    const cmg = Math.min(tariff*TAUX_MAX_CAF, CMG[sit][age][bracket]);
    const before = tariff-cmg;
    const annual = CI_TAUX*Math.min(before*12,CI_PLAFOND);
    const credit = annual/12;
    const net = before-credit;
    return {tariff,bracket,cmg,before,annual,credit,net,day:net*12/(days*52)};
  };
  function render(){
    const children=parseInt(count.value,10);
    const days=Number(form.elements.days.value);
    const digits=income.value.replace(/\D/g,'');
    const chosen=price(form.elements.sit.value, children, Number(digits), form.elements.age.value,days);
    get('subtract').disabled=children===1;
    get('add').disabled=children===5;
    options.forEach(b=>b.setAttribute('aria-pressed', Number(b.dataset.days)===days?'true':'false'));
    put('tariff-label','Tarif pour '+days+(days===1?' jour':' jours')+' par semaine');
    put('tariff', money.format(chosen.tariff));
    layout.toggleAttribute('data-empty', !digits);
    if(!digits) {
      ['monthly','aid','before','credit','after'].forEach(id=>put(id,'—'));
      put('daily','Indiquez les revenus du foyer.');
      put('bracket','');
      put('tax-info','Saisissez vos revenus annuels pour connaître le montant estimé des aides.');
      return;
    }
    put('monthly',whole.format(chosen.net));
    put('daily','Soit '+money.format(chosen.day)+' par jour d’accueil');
    put('aid','− '+money.format(chosen.cmg));
    put('before',money.format(chosen.before));
    put('credit','− '+money.format(chosen.credit));
    put('after',money.format(chosen.net));
    put('bracket','Votre simulation correspond à la tranche '+(chosen.bracket+1)+'.');
    put('tax-info','Le crédit d’impôt potentiel de '+whole.format(chosen.annual)+' par an est réparti sur 12 mois dans ce calcul. Il ne réduit pas la facture de la crèche.');
    get('bar-cmg').style.flexGrow=chosen.cmg;
    get('bar-credit').style.flexGrow=chosen.credit;
    get('bar-cost').style.flexGrow=chosen.net;
  }
  function changeCount(step) {
    const n=Math.max(1,Math.min(5,parseInt(count.value,10)+step));
    count.value=n===5?'5+':String(n);
    count.setAttribute('aria-label',n===5?'5 enfants à charge ou plus':'Nombre d’enfants à charge');
    render();
  }
  get('subtract').addEventListener('click',()=>changeCount(-1));
  get('add').addEventListener('click',()=>changeCount(1));
  income.addEventListener('input',()=>{
    const raw=income.value, pos=income.selectionStart??raw.length;
    const right=raw.slice(pos).replace(/\D/g,'').length;
    const digits=raw.replace(/\D/g,'').slice(0,7);
    income.value=digits?incomeFormat.format(Number(digits)):'';
    let cursor=income.value.length,n=0;
    while(cursor>0 && n<right){cursor--;if(/\d/.test(income.value[cursor]))n++}
    income.setSelectionRange(cursor,cursor);
    render();
  });
  form.addEventListener('change',render);
  form.addEventListener('submit',e=>e.preventDefault());
  form.addEventListener('reset',()=>requestAnimationFrame(()=>changeCount(0)));
  options.forEach(button => {
    const days = button.dataset.days;
    button.querySelector('strong').textContent = whole.format(TARIFS[days]);
    button.addEventListener('click', () => {
      const radio = get('days-' + days);
      radio.checked = true;
      render();
      radio.focus({preventScroll: true});
      get('tarifs').scrollIntoView({block: 'start'});
    });
  });
  render();
  layout.hidden = false;
  get('fee-plans').hidden = false;
})();
