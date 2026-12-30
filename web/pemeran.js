const SK = '#d99a6c', CL = '#c98a5e', TR_ = '#e2a878';
const O = (o) => ({ skin: SK, hat: 'none', shoe: '#2b2140', pant: '#2c2a38', expr: 'ramah', L: 'down', R: 'down', ...o });
const rmb = (rb, hair = '#2a2230') => ({ h1: 'rambut', hb: 'rambutB', rb, hair });
const hij = (c) => ({ hat: 'hijab', scarf: c });
const peci = (c = '#26232f') => ({ h1: 'peci', hb: 'peci', peci: c });
const topi = (c) => ({ h1: 'topiBis', hb: 'topiBisB', topi: c });
// Andy: tokoh utama
export const ANDY = O({ cloth: SK, bx: 'kutangW', pant: '#2c3558', ...rmb('A') });
export const PAKRT = O({ cloth: '#7a3f1d', bx: 'batikBulat', ...peci(), specs: 1, stache: '#2a1d18' });
