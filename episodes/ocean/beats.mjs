export default function ({ say, L, M }) {
  let e = say('hook', .15); e = say('ten', e + .15); M.dive = e + .15; e = say('dive', M.dive + .1); M.dark = e + .3; e = say('dark', M.dark + .1); M.light = e + .15; e = say('light', M.light + .35);
  M.teeth = e + .3; e = say('teeth', M.teeth + .75); M.titanic = e + .45; e = say('titanic', M.titanic + .1); M.fish = e + .3; e = say('fish', M.fish + .1);
  M.bottom = e + .35; M.land = M.bottom + .7; e = say('bottom', M.bottom + .1); M.bag = e + .1; e = say('bag', M.bag + .1); M.wrap = e + .15; e = say('end', e + .75); M.total = e + .8;
}
