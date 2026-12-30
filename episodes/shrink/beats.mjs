export default function ({ say, L, M }) {
  let e = say('hook', .15); e = say('ten', e + .15); M.swat = e + .1;
  M.ant = M.swat + .5; e = say('ant', M.ant + .15); M.chef = e; e = say('food', e + .2);
  M.bed = e + .3; e = say('bed', M.bed + .1); M.mite = e + .1; e = say('mite', M.mite + .55); M.hug = e + .05; e = say('night', M.hug + .3);
  M.blood = e + .35; e = say('blood', M.blood + .1); M.guard = e + .05; e = say('guard', M.guard + .4);
  M.virus = e + .5; e = say('virus', M.virus + .1); M.paint = e + .1; e = say('paint', M.paint + .35);
  M.atom = e + 1.05; e = say('atom', M.atom + .1); e = say('lost', e + .3); M.remote = e + .1; e = say('grow', M.remote + .1); M.press = e + .1;
  M.space = M.press + .75; e = say('big', M.space + .35); M.moon = e + .2; e = say('end', M.moon + .5); M.moon2 = e + .35; M.total = e + 1.05;
}
