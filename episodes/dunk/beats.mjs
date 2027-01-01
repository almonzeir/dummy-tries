// One take-off speed everywhere: 3.13 m/s, a 0.5 m jump on Earth. Height = v² / 2g, time in the air = 2v / g.
export default function ({ say, L, M }) {
  let e = say('hook', .15); M.j2 = e - .75; M.bonk = M.j2 + .84; e = say('miss', Math.max(e + .2, M.bonk + .3)); e = say('plan', e + .25);
  M.moon = e + .3; M.up = M.moon + .3; M.stuck = M.up + 3.14; e = say('moon', M.moon + .1); e = say('stuck', Math.max(e + .15, M.stuck + .2));
  M.io = e + .5; M.hop = M.io + .1; e = say('io', M.io + .1); M.erupt = Math.min(e + .1, M.hop + 3.0); e = say('lift', Math.max(e + .25, M.erupt + .25)); M.char = e + .15; e = say('mallow', M.char + .55);
  M.enc = e + .5; e = say('enc', M.enc + .1); e = say('knit', e + .25);
  M.mir = e + .55; e = say('mir', M.mir + .1); M.fall = M.mir + .1 + (e - M.mir - .1) * .56; M.mat = e + .2; e = say('mat', M.mat + .1); M.hit = M.mat + .1 + (e - M.mat - .1) * .5; M.ball = M.hit + .5;
  M.dim = Math.max(e + .5, M.ball + 1.1); e = say('dim', M.dim + .1); M.leap = M.dim + .1 + (e - M.dim - .1) * .62; M.orb = e + .2; e = say('dunk', M.orb + .45); M.slam = e - .1; e = say('end', e + .75); M.total = e + .9;
}
