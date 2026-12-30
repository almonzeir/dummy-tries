// say(id, at) places a line and returns when it ends. M holds every story beat, in seconds; M.total is the length.
export default function ({ say, L, M, F }) {
  say('hook', .12); let e = say('earth', L.hook.end + .1); M.earth = { a: 0, hit: L.earth.at + .75 };
  M.mercury = { a: e + .25 }; e = say('mercury', M.mercury.a + .1); M.mercury.hit = e + 1.25; e = say('mercury2', M.mercury.hit + .28);
  M.mars = { a: e + .3 }; e = say('mars', M.mars.a + .05); M.mars.hit = e - .35;
  M.jupiter = { a: e + .75 }; say('jupiter', M.jupiter.a + .1); M.jupiter.hit = M.jupiter.a + F.jupiter.t; e = say('jupiter2', Math.max(L.jupiter.end + .12, M.jupiter.hit + .15)); M.crush = e - .45;
  M.giants = { a: e + .55 }; e = say('giants', M.giants.a + .05);
  M.venus = { a: e + .2 }; e = say('venus', M.venus.a + .1); M.venus.hit = e + .2; e = say('venus2', M.venus.hit + .25); say('melt', e + .15); M.melt = L.melt.at + 1.0; e = say('end', L.melt.end + .3); M.end = L.end.at; M.total = e + .7;
}
