
/* Progressive enhancement: when JS is unavailable, the initial 40-guest figures remain visible. */
document.querySelectorAll('.cmw-pricing').forEach(section => {
 const input = section.querySelector('input[type="range"]');
 const out = section.querySelector('[data-guests]');
 const locale = section.lang === 'da' ? 'da-DK' : section.lang === 'de' ? 'de-DE' : 'en-GB';
 const format = n => {
   const num = new Intl.NumberFormat(locale,{maximumFractionDigits:0}).format(n);
   if(section.lang === 'da') return num+' kr.';
   if(section.lang === 'de') return num+' €';
   return (section.dataset.currency === 'DKK' ? 'DKK ' : '€') + num;
 };
 function update(){
   const count=Number(input.value);
   out.value=String(count);
   section.querySelectorAll('[data-rate]').forEach(el => {el.textContent=format(Number(el.dataset.rate)*count);});
 }
 input.addEventListener('input',update); update();
});
