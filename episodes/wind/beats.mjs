export default function ({ say, L, M }) {
  let e = say('hook', .15); e = say('six', e + .2); M.flip = e - .55; M.gone = e + .35;
  M.beach = e + .95; e = say('hur', M.beach + .1); M.flam = e + .3; e = say('flam', M.flam + .4);
  M.tunnel = e + .45; e = say('fly', M.tunnel + .1); M.clean = e + .1; e = say('plug', M.clean + .1); M.off = e - .1; M.drop = M.off + .75; M.net = M.drop + .3;
  M.peak = M.net + .75; e = say('peak', M.peak + .1); e = say('chain', e + .15); M.snap = e + .15;
  M.twist = M.snap + .45; e = say('twist', M.twist + .1); M.cow = e + .1; e = say('cow', M.cow + .3);
  M.neptune = e + .6; e = say('nep', M.neptune + .1); M.back = e + .1; e = say('umb', M.back + .45); e = say('end', e + .3); M.total = e + .85;
}
