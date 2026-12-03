const ms = require('ms');
const durate = [500, 45000, 120000, 7200000, 172800000];
console.log('--- Conversione durate ---');
durate.forEach((tempo) => {
  const formatoBreve = ms(tempo);
  const formatoEsteso = ms(tempo, { long: true });
  console.log(`${tempo} ms -> ${formatoBreve} (${formatoEsteso})`);
});