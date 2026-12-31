export default function ({ say, L, M }) {
  let e = say('hook', .15);
  M.ant = e + .3; e = say('ant', M.ant + .1); M.peng = e - .9; e = say('peng', e + .2); M.wave = e - .15; M.topple = e + .35; M.tok = M.topple + .5;
  M.titan = M.tok + .7; e = say('titan', M.titan + .1); M.stall = e; e = say('lake', e + .2); M.splash = e - .55;
  M.moon = e + .7; e = say('moon', M.moon + .1); M.click = e + .05; e = say('solar', e + .25); M.dark = e + .05;
  M.helium = M.dark + 1.05; e = say('helium', M.helium + .1); M.hat = e + .15;
  M.neb = M.hat + .75; M.throw = M.neb + 1.1; e = say('neb', M.neb + .1); e = say('back', e + .25); M.bonk = e + .1;
  M.rec = M.bonk + .75; e = say('rec', M.rec + .1); e = say('warm', e + .25); M.dryer = e - .5; M.free = M.dryer + 1.25;
  e = say('melt', Math.max(e + .3, M.free + .1)); M.puddle = e - .3; e = say('end', e + .35); M.total = e + .9;
}
