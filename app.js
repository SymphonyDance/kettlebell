/* ---------- PROGRAM DATA ---------- */
const YT = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);

const KETTLEBELL = [
  {name:"Swing au kettlebell",sets:4,reps:"15 répétitions",muscle:"Fessiers / ischio-jambiers",perSide:false,kg:16,
   video:"https://www.youtube.com/watch?v=1Qi0NQW89Oc",
   cues:["Pliage aux hanches — ce n’est pas un squat.","Claque les hanches fort; les bras ne font que guider.","Le kettlebell flotte à la hauteur de la poitrine, pas plus haut."],
   pose:{dur:1.5,ghost:{neck:[52,62],hip:[72,86],sh:[54,64],head:[44,52],legs:[[[66,110],[62,131]],[[84,108],[88,131]]],arms:[[[62,82],[66,98]]],bell:[66,104]},solid:{neck:[64,44],hip:[66,86],sh:[66,48],head:[62,30],legs:[[[58,108],[56,131]],[[74,108],[78,131]]],arms:[[[80,52],[96,56]]],bell:[102,58]},arc:"M74 104 A 48 48 0 0 1 106 62",arrow:"M100 67 L108 61 L103 53"}},
  {name:"Squat goblet",sets:3,reps:"12 répétitions",muscle:"Quadriceps",perSide:false,kg:16,
   video:"https://www.youtube.com/watch?v=sIX71MwChNg",
   cues:["Tiens le kettlebell à la poitrine par les cornes.","Les coudes glissent à l’intérieur des genoux en bas.","Pousse dans tout le pied, poitrine haute."],
   pose:{dur:2.2,ghost:{neck:[64,44],hip:[66,82],sh:[64,48],head:[62,30],legs:[[[62,106],[58,131]],[[76,106],[80,131]]],arms:[[[54,60],[64,56]],[[76,60],[68,56]]],bell:[66,58]},solid:{neck:[62,66],hip:[66,98],sh:[62,70],head:[58,52],legs:[[[46,104],[54,131]],[[86,104],[80,131]]],arms:[[[52,82],[62,78]],[[76,82],[68,78]]],bell:[65,80]},arc:"M110 54 L110 90",arrow:"M104 84 L110 93 L116 84"}},
  {name:"Rowing à un bras",sets:3,reps:"10 / côté",muscle:"Dos / grands dorsaux",perSide:true,kg:16,
   video:"https://www.youtube.com/watch?v=uQZZdGF16KQ",
   cues:["Dos plat, penché vers l’avant, l’autre main en appui.","Tire le coude droit vers l’arrière, serre l’omoplate.","Contrôle la descente — ne lâche pas le poids."],
   pose:{dur:1.5,extra:'<rect x="14" y="88" width="28" height="6" fill="var(--n300)"/>',ghost:{neck:[48,60],hip:[80,84],sh:[50,62],head:[38,48],legs:[[[78,106],[74,131]],[[90,104],[94,131]]],arms:[[[36,74],[26,86]],[[52,80],[52,98]]],bell:[52,104]},solid:{neck:[48,60],hip:[80,84],sh:[50,62],head:[38,48],legs:[[[78,106],[74,131]],[[90,104],[94,131]]],arms:[[[36,74],[26,86]],[[68,72],[58,74]]],bell:[58,82]},arc:"M66 102 L66 80",arrow:"M60 86 L66 77 L72 86"}},
  {name:"Développé épaulé",sets:3,reps:"8 / côté",muscle:"Épaules",perSide:true,kg:12,
   video:"https://www.youtube.com/watch?v=gjr-QAdsq4o",
   cues:["Départ au rack, à l’épaule, coude devant.","Pousse droit vers le haut, côtes basses, sans te pencher.","Verrouille avec le biceps près de l’oreille."],
   pose:{dur:2,ghost:{neck:[64,44],hip:[64,84],sh:[66,48],head:[62,30],legs:[[[58,106],[56,131]],[[72,106],[76,131]]],arms:[[[78,60],[64,50]],[[52,60],[50,76]]],bell:[64,42]},solid:{neck:[64,44],hip:[64,84],sh:[66,48],head:[62,30],legs:[[[58,106],[56,131]],[[72,106],[76,131]]],arms:[[[74,34],[74,20]],[[52,60],[50,76]]],bell:[74,12]},arc:"M98 52 L98 20",arrow:"M92 26 L98 17 L104 26"}},
  {name:"Levé turc",sets:3,reps:"2–3 / côté",muscle:"Gainage complet",perSide:true,kg:12,
   video:"https://www.youtube.com/watch?v=lpltjWHd0ek",
   cues:["Lent et technique — c’est le but, pas une course.","Les yeux sur le kettlebell pendant toute la répétition.","Tiens-toi grand, puis redescends avec le même soin."],
   pose:{dur:3.2,ghost:{neck:[50,118],hip:[86,120],sh:[52,116],head:[38,116],legs:[[[100,112],[112,126]],[[98,124],[112,130]]],arms:[[[54,96],[54,76]],[[46,126],[36,128]]],bell:[54,68]},solid:{neck:[62,66],hip:[64,100],sh:[62,70],head:[58,52],legs:[[[44,100],[40,130]],[[86,116],[104,126]]],arms:[[[70,52],[72,34]],[[50,86],[36,120]]],bell:[72,26]},arc:"M42 124 A 46 46 0 0 1 76 98",arrow:"M69 94 L78 98 L71 105"}},
  {name:"Moulin, finisher",sets:2,reps:"10 / côté",muscle:"Obliques",perSide:true,kg:8,
   video:"https://www.youtube.com/watch?v=1N1Qs9FO4GU",
   cues:["Kettlebell verrouillé au-dessus, plie vers le pied opposé.","Garde le bras chargé à la verticale jusqu’en bas.","Optionnel — les cinq premiers mouvements comptent plus."],
   pose:{dur:1.9,ghost:{neck:[70,46],hip:[70,86],sh:[70,50],head:[68,32],legs:[[[60,108],[56,131]],[[82,108],[86,131]]],arms:[[[84,36],[94,22]],[[58,66],[56,84]]],bell:[96,14]},solid:{neck:[56,64],hip:[72,84],sh:[58,66],head:[46,52],legs:[[[58,108],[52,131]],[[92,106],[98,131]]],arms:[[[76,48],[92,32]],[[46,86],[44,110]]],bell:[96,24]},arc:"M86 44 A 46 46 0 0 0 54 84",arrow:"M47 77 L52 86 L61 82"}}
];

const RIG_BENCH_FLAT = '<rect x="18" y="96" width="88" height="7" fill="var(--n300)"/><rect x="26" y="103" width="6" height="26" fill="var(--n300)"/><rect x="94" y="103" width="6" height="26" fill="var(--n300)"/>';
const RIG_BENCH_STEP = '<rect x="86" y="98" width="34" height="7" fill="var(--n300)"/><rect x="96" y="105" width="6" height="26" fill="var(--n300)"/>';
const RIG_PULLDOWN = '<rect x="108" y="6" width="8" height="122" fill="var(--n200)"/><rect x="50" y="6" width="66" height="6" fill="var(--n300)"/><rect x="52" y="102" width="38" height="6" fill="var(--n300)"/>';
const RIG_ROW = '<rect x="8" y="92" width="12" height="30" fill="var(--n200)"/><rect x="8" y="92" width="12" height="6" fill="var(--n300)"/><rect x="56" y="106" width="40" height="6" fill="var(--n300)"/>';

const GYM = [
  {name:"Soulevé roumain",sets:3,reps:"8–10 répétitions",muscle:"Ischio-jambiers / fessiers",perSide:false,kg:40,
   video:YT("romanian deadlift proper form tutorial"),
   cues:["Pousse les hanches vers l’arrière — la barre glisse le long des cuisses.","Arrête quand les ischio-jambiers n’ont plus de longueur, pas quand le dos s’arrondit.","Serre les fessiers pour te relever; ne tire pas avec les bras."],
   pose:{dur:2.4,
     ghost:{neck:[66,44],hip:[66,86],sh:[66,48],head:[62,30],legs:[[[60,108],[58,131]],[[74,108],[78,131]]],arms:[[[72,66],[74,84]]],bar:[74,88]},
     solid:{neck:[46,62],hip:[68,86],sh:[46,64],head:[36,52],legs:[[[62,108],[58,131]],[[78,108],[82,131]]],arms:[[[50,84],[52,102]]],bar:[52,106]},
     arc:"M104 86 L104 110",arrow:"M98 104 L104 113 L110 104"}},
  {name:"Développé couché aux haltères",sets:3,reps:"8–10 répétitions",muscle:"Pectoraux / triceps",perSide:false,kg:20,
   video:YT("dumbbell bench press proper form tutorial"),
   cues:["Omoplates plaquées vers le bas et l’arrière sur le banc.","Coudes autour de 45°, pas ouverts tout droit.","Descends au niveau de la poitrine, pousse jusqu’à bras longs."],
   pose:{dur:2,extra:RIG_BENCH_FLAT,
     ghost:{neck:[42,90],hip:[76,90],sh:[44,90],head:[28,88],legs:[[[92,98],[98,126]],[[96,102],[106,126]]],arms:[[[32,78],[44,76]]],dbs:[[44,72]]},
     solid:{neck:[42,90],hip:[76,90],sh:[44,90],head:[28,88],legs:[[[92,98],[98,126]],[[96,102],[106,126]]],arms:[[[44,72],[46,56]]],dbs:[[46,52]]},
     arc:"M16 76 L16 54",arrow:"M10 60 L16 51 L22 60"}},
  {name:"Fente bulgare",sets:3,reps:"8–10 / côté",muscle:"Fessiers / quadriceps",perSide:true,kg:12,
   video:YT("bulgarian split squat proper form tutorial"),
   cues:["Le pied avant assez loin pour que le tibia reste presque vertical.","Descends droit — un ascenseur, pas une fente vers l’avant.","La jambe arrière ne fait qu’équilibrer; l’avant travaille."],
   pose:{dur:2.4,extra:RIG_BENCH_STEP,
     ghost:{neck:[54,40],hip:[54,80],sh:[54,44],head:[52,26],legs:[[[50,104],[48,131]],[[76,94],[96,100]]],arms:[[[60,60],[60,78]]],dbs:[[60,82]]},
     solid:{neck:[54,58],hip:[54,98],sh:[54,62],head:[52,44],legs:[[[46,112],[48,131]],[[72,116],[96,100]]],arms:[[[60,78],[60,96]]],dbs:[[60,100]]},
     arc:"M26 76 L26 100",arrow:"M20 94 L26 103 L32 94"}},
  {name:"Tirage vertical",sets:3,reps:"8–10 répétitions",muscle:"Dorsaux / haut du dos",perSide:false,kg:40,
   video:YT("lat pulldown proper form tutorial"),
   cues:["Poitrine haute, léger penché arrière — puis garde l’angle.","Amène les coudes vers les côtes, pas les mains.","Laisse la barre remonter jusqu’à un étirement complet."],
   pose:{dur:2.2,extra:RIG_PULLDOWN,
     ghost:{neck:[70,58],hip:[70,96],sh:[70,62],head:[68,44],legs:[[[48,100],[44,124]],[[52,104],[40,128]]],arms:[[[62,42],[60,26]]],grip:[60,22],cable:[[60,22],[60,13]]},
     solid:{neck:[70,58],hip:[70,96],sh:[70,62],head:[68,44],legs:[[[48,100],[44,124]],[[52,104],[40,128]]],arms:[[[56,64],[60,50]]],grip:[60,46],cable:[[60,46],[60,13]]},
     arc:"M28 26 L28 48",arrow:"M22 42 L28 51 L34 42"}},
  {name:"Rowing assis à la poulie",sets:3,reps:"8–10 répétitions",muscle:"Milieu du dos / deltoïdes postérieurs",perSide:false,kg:40,
   video:YT("seated cable row proper form tutorial"),
   cues:["Assis grand — le tronc bouge de quelques degrés, pas un mouvement d’aviron.","Tire vers le ventre, coudes qui frôlent les côtes.","Garde la contraction un instant avant de laisser revenir."],
   pose:{dur:2,extra:RIG_ROW,
     ghost:{neck:[68,64],hip:[76,100],sh:[68,68],head:[64,50],legs:[[[46,98],[24,102]],[[50,104],[26,110]]],arms:[[[54,80],[38,90]]],grip:[36,90],cable:[[36,90],[18,96]]},
     solid:{neck:[76,60],hip:[76,100],sh:[76,64],head:[74,46],legs:[[[46,98],[24,102]],[[50,104],[26,110]]],arms:[[[84,74],[66,84]]],grip:[64,84],cable:[[64,84],[18,96]]},
     arc:"M38 124 L76 124",arrow:"M70 118 L79 124 L70 130"}},
  {name:"Développé haltères",sets:3,reps:"8–10 répétitions",muscle:"Épaules",perSide:false,kg:12,
   video:YT("standing dumbbell overhead press proper form"),
   cues:["Côtes basses, fessiers serrés — ne te penche pas pour tricher.","Pousse un peu vers l’arrière pour finir les haltères au-dessus des oreilles.","Redescends sous contrôle jusqu’aux épaules, puis recommence."],
   pose:{dur:2,
     ghost:{neck:[64,44],hip:[64,86],sh:[66,48],head:[62,30],legs:[[[58,108],[56,131]],[[72,108],[76,131]]],arms:[[[80,58],[78,44]]],dbs:[[78,40]]},
     solid:{neck:[64,44],hip:[64,86],sh:[66,48],head:[62,30],legs:[[[58,108],[56,131]],[[72,108],[76,131]]],arms:[[[78,34],[78,18]]],dbs:[[78,14]]},
     arc:"M102 50 L102 20",arrow:"M96 26 L102 17 L108 26"}}
];

const PROGRAMS = {
  kettlebell: {
    id:'kettlebell', name:'Kettlebell', short:'Kettlebell', sub:'6 mouvements · 45 min',
    eyebrow:'Une fois par semaine / sans machine',
    ex:KETTLEBELL, pairs:null, scheme:'Séries droites',
    rests:{side:30, set:60, lift:90},
    restNote:'Repos de 30 s entre les côtés, 60 s entre les séries, 90 s entre les mouvements. Touche un mouvement pour y aller — la séance finit quand chacun est fait ou passé.',
    restCue:'Respire par le nez. Dépose le kettlebell — ne le garde pas pendant le repos.',
    step:2,
    warmup:{mins:4, items:[
      {name:'Pliage de hanches, sans poids', dose:'15 répétitions', note:'Mains dans le pli, pousse les hanches vers l’arrière jusqu’à sentir les ischio-jambiers.'},
      {name:'Halo avec le kettlebell léger', dose:'5 de chaque sens', note:'Réveille les épaules avant le développé et le levé turc.'},
      {name:'Swings avec arrêt au sol, léger', dose:'2 × 8', note:'Même patron, la moitié de la charge — le vrai échauffement du premier mouvement.'}
    ]}
  },
  gym: {
    id:'gym', name:'Gym', short:'Gym', sub:'3 superséries · 45 min',
    eyebrow:'Une fois par semaine / gym complet',
    ex:GYM, pairs:[[0,1],[2,3],[4,5]], scheme:'3 × 8–10, en paires',
    rests:{within:30, between:120, side:0},
    restNote:'Trois superséries de deux. 30 s entre les mouvements d’une paire, 120 s après chaque tour. Six mouvements composés, pas d’isolation.',
    restCue:'Prépare le prochain poste pendant l’attente. La dernière série de chaque paire devrait finir proche de l’échec.',
    step:5, stepFrom:30,
    warmup:{mins:6, items:[
      {name:'Vélo, rameur ou marche rapide', dose:'3 min', note:'Assez pour une légère sueur. Ne saute pas celle-là.'},
      {name:'Écartés à l’élastique', dose:'2 × 15', note:'Prépare le milieu du dos pour le rowing, le tirage et le développé.'},
      {name:'Pliage de hanches, poids du corps', dose:'15 répétitions', note:'Puis une série de 10 à la barre vide avant le soulevé roumain.'},
      {name:'Flexion en fente', dose:'8 / côté', note:'Répète la fente bulgare sans les haltères.'}
    ]}
  }
};

const K_PROGRAM = 'kb.program';
let PROG = PROGRAMS[localStorage.getItem(K_PROGRAM)] ? PROGRAMS[localStorage.getItem(K_PROGRAM)] : PROGRAMS.kettlebell;
let EX = PROG.ex;
const taps = i => EX[i].sets * (EX[i].perSide ? 2 : 1);
let totalTaps = EX.reduce((a,_,i)=>a+taps(i),0);
const pairIndex = i => PROG.pairs ? PROG.pairs.findIndex(p => p.indexOf(i) >= 0) : -1;

/* ---------- ILLUSTRATION ---------- */
const PT = a => a[0]+' '+a[1];
const R2 = n => Math.round(n*10)/10;
function kettle(p){
  return '<g class="kb"><path class="bar" d="M'+R2(p[0]-7)+' '+R2(p[1]-7)+' q7 -11 14 0"/><circle cx="'+R2(p[0])+'" cy="'+R2(p[1]+3)+'" r="9"/></g>';
}
function barbell(p){
  const x = R2(p[0]), y = R2(p[1]);
  return '<g class="kb"><path class="bar" d="M'+R2(x-24)+' '+y+' L'+R2(x+24)+' '+y+'"/>'
    + '<rect x="'+R2(x-29)+'" y="'+R2(y-10)+'" width="6" height="20"/>'
    + '<rect x="'+R2(x+23)+'" y="'+R2(y-10)+'" width="6" height="20"/></g>';
}
function dumbbell(p){
  const x = R2(p[0]), y = R2(p[1]);
  return '<g class="kb"><path class="bar" d="M'+R2(x-8)+' '+y+' L'+R2(x+8)+' '+y+'"/>'
    + '<rect x="'+R2(x-12)+'" y="'+R2(y-7)+'" width="5" height="14"/>'
    + '<rect x="'+R2(x+7)+'" y="'+R2(y-7)+'" width="5" height="14"/></g>';
}
function gripbar(p){
  const x = R2(p[0]), y = R2(p[1]);
  return '<g class="kb"><path class="bar" d="M'+R2(x-16)+' '+y+' L'+R2(x+16)+' '+y+'"/></g>';
}
function limbs(j){
  let s = '';
  if(j.cable) s += '<path class="cbl" d="M'+PT([R2(j.cable[0][0]),R2(j.cable[0][1])])+' L'+PT([R2(j.cable[1][0]),R2(j.cable[1][1])])+'"/>';
  s += '<path class="trunk" d="M'+PT(j.neck)+' L'+PT(j.hip)+'"/>';
  (j.legs||[]).forEach(l => { s += '<path class="thigh" d="M'+PT(j.hip)+' L'+PT(l[0])+'"/><path class="shin" d="M'+PT(l[0])+' L'+PT(l[1])+'"/>'; });
  (j.arms||[]).forEach(a => { s += '<path class="uarm" d="M'+PT(j.sh)+' L'+PT(a[0])+'"/><path class="farm" d="M'+PT(a[0])+' L'+PT(a[1])+'"/>'; });
  s += '<circle cx="'+R2(j.head[0])+'" cy="'+R2(j.head[1])+'" r="10"/>';
  if(j.bell) s += kettle(j.bell);
  if(j.bar) s += barbell(j.bar);
  if(j.grip) s += gripbar(j.grip);
  (j.dbs||[]).forEach(d => { s += dumbbell(d); });
  return s;
}
const lerp = (a,b,t) => [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t];
function mix(g,s,t){
  const o = {neck:lerp(g.neck,s.neck,t), hip:lerp(g.hip,s.hip,t), sh:lerp(g.sh,s.sh,t), head:lerp(g.head,s.head,t)};
  o.legs = (s.legs||[]).map((l,i)=> l.map((pt,k)=> lerp((g.legs[i]||l)[k], pt, t)));
  o.arms = (s.arms||[]).map((a,i)=> a.map((pt,k)=> lerp((g.arms[i]||a)[k], pt, t)));
  if(s.bell) o.bell = lerp(g.bell||s.bell, s.bell, t);
  if(s.bar)  o.bar  = lerp(g.bar||s.bar, s.bar, t);
  if(s.grip) o.grip = lerp(g.grip||s.grip, s.grip, t);
  if(s.dbs)  o.dbs  = s.dbs.map((d,i)=> lerp((g.dbs||s.dbs)[i]||d, d, t));
  if(s.cable) o.cable = s.cable.map((pt,i)=> lerp(((g.cable||s.cable)[i])||pt, pt, t));
  return o;
}
const TS = [0,1/6,2/6,3/6,4/6,5/6,1,5/6,4/6,3/6,2/6,1/6];
function art(p, compact){
  const d = (p.dur || 1.7) * 2;
  const key = String(d).replace('.','');
  let frames = '';
  TS.forEach((t,i)=>{
    frames += '<g class="sil fr d'+key+'-'+i+'">'+limbs(mix(p.ghost,p.solid,t))+'</g>';
  });
  return '<line class="gnd" x1="16" y1="133" x2="114" y2="133"/>' + (p.extra||'')
    + (compact ? '' : '<g class="gh">'+limbs(p.ghost)+'</g>')
    + frames
    + (p.arc ? '<path class="arc" d="'+p.arc+'"/>' : '')
    + (p.arrow ? '<path class="arw" d="'+p.arrow+'"/>' : '');
}
const svgWrap = (inner, cls) => '<div class="ill '+(cls||'')+'"><svg viewBox="0 0 130 140" aria-hidden="true"><g>'+inner+'</g></svg></div>';

function el(tag, className, text){
  const node = document.createElement(tag);
  if(className) node.className = className;
  if(text != null) node.textContent = String(text);
  return node;
}
function setBar(node, prefix, ratio){
  if(!node) return;
  const n = Math.max(0, Math.min(100, Math.round(Number(ratio) || 0)));
  [...node.classList].forEach(c => { if(/^(w|h)-\d+$/.test(c)) node.classList.remove(c); });
  node.classList.add(prefix+'-'+n);
}
const textFills = [];
const nodeFills = [];
function fillText(id, value){ textFills.push([id, value]); }
function fillNodes(id, factory){ nodeFills.push([id, factory]); }
function flushFills(){
  textFills.splice(0).forEach(([id, value]) => {
    const node = document.getElementById(id);
    if(node) node.textContent = value == null ? '' : String(value);
  });
  nodeFills.splice(0).forEach(([id, factory]) => {
    const node = document.getElementById(id);
    if(!node) return;
    const kids = factory() || [];
    node.replaceChildren(...kids);
  });
}


/* ---------- STORAGE ---------- */
const K_A2HS = 'foundry.a2hs.dismissed';

let remote = { user:{ name:'' }, streak:0, programs:{}, backupWarning:false };
let saveState = 'wait';
let saveChain = Promise.resolve();

const pair = (v, fb) => Array.isArray(v) ? [v[0]||fb, v[1]||v[0]||fb] : (typeof v === 'number' ? [v,v] : [fb,fb]);
function normWeights(raw, list){
  list = list || EX;
  return list.map((e,i)=> pair(raw && raw[i], e.kg));
}
let weights = normWeights(null);
let history = [];
const state = {
  program: PROG.id,
  view:'overview', ex:0,
  logged: EX.map(()=>0),
  status: EX.map(()=>'pending'),
  effort: EX.map(()=>null),
  accum:0, runningSince:null,
  restEndsAt:null, restTotal:0, restNext:'', restKind:'',
  lastPoppedDot:-1, savedAt:0
};

function programPack(id){
  return (remote.programs && remote.programs[id]) || { weights:null, history:[], draft:null, sessionCount:0, repsTotal:0 };
}
function repsEach(e){
  const m = String(e.reps).match(/\d+/);
  return m ? Number(m[0]) : 0;
}
function sessionReps(){
  return EX.reduce((a,e,i)=> a + (state.logged[i]||0) * repsEach(e), 0);
}
function todayISO(){
  const d = new Date();
  return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
}
function formatDay(h){
  if(h && h.localDate){
    const p = h.localDate.split('-').map(Number);
    return new Date(p[0], p[1]-1, p[2]).toLocaleDateString('fr-CA',{weekday:'short',day:'numeric',month:'short'});
  }
  return h ? new Date(h.date).toLocaleDateString('fr-CA',{weekday:'short',day:'numeric',month:'short'}) : '';
}
function streakUnit(n){ return Number(n) > 1 ? 'jours' : 'jour'; }
function sessionTotal(){
  const pack = programPack(state.program);
  return pack.sessionCount != null ? pack.sessionCount : history.length;
}

async function api(path, options){
  const res = await fetch(path, {
    method: (options && options.method) || 'GET',
    headers: { 'content-type':'application/json', 'accept':'application/json' },
    body: options && options.body ? JSON.stringify(options.body) : undefined
  });
  if(!res.ok) throw new Error('api');
  const type = res.headers.get('content-type') || '';
  if(type.indexOf('application/json') === -1) return null;
  return res.json();
}
function setSaveState(st){
  saveState = st;
  const el = document.getElementById('syncLine');
  if(!el) return;
  const text = st==='ok' ? 'Enregistré' : st==='error' ? 'Pas enregistré — réessaie' : 'Enregistrement…';
  el.className = 'sync-line '+(st==='ok'?'ok':st==='wait'?'wait':'');
  el.replaceChildren(el_dot(), el_label(text));
}
function el_dot(){ const s = document.createElement('span'); s.className = 'sync-dot'; return s; }
function el_label(text){ const s = document.createElement('span'); s.textContent = text; return s; }
function draftBody(){
  const live = state.logged.some(n=>n>0) && state.view !== 'finished';
  if(!live) return null;
  return {
    ex:state.ex, logged:state.logged, status:state.status, effort:state.effort,
    accum:elapsed(), restEndsAt:state.restEndsAt, restTotal:state.restTotal,
    restNext:state.restNext, restKind:state.restKind, savedAt:Date.now()
  };
}
function persist(){
  const program = state.program;
  const payload = draftBody();
  saveChain = saveChain.then(async () => {
    setSaveState('wait');
    await api('/api/draft', { method:'PUT', body:{ program, payload } });
    if(remote.programs[program]) remote.programs[program].draft = payload;
    setSaveState('ok');
  }).catch(() => setSaveState('error'));
}
function saveWeights(){
  const program = state.program;
  const snapshot = weights.map(w => w.slice());
  saveChain = saveChain.then(async () => {
    setSaveState('wait');
    await api('/api/weights', { method:'PUT', body:{ program, weights: snapshot } });
    if(remote.programs[program]) remote.programs[program].weights = snapshot;
    setSaveState('ok');
  }).catch(() => setSaveState('error'));
}
const kgText = i => (EX[i].perSide && weights[i][0] !== weights[i][1]) ? weights[i][0]+'/'+weights[i][1]+' kg' : weights[i][0]+' kg';
function tonnage(logged, w, list){
  list = list || EX; w = w || weights;
  return Math.round(list.reduce((a,e,i)=>{
    const n = logged[i] || 0; if(!n) return a;
    if(!e.perSide) return a + n * pair(w[i], e.kg)[0];
    const p = pair(w[i], e.kg);
    return a + (Math.ceil(n/2)*p[0] + Math.floor(n/2)*p[1]) / 2;
  },0));
}
function applySaved(s){
  if(!s) return;
  state.ex = s.ex||0;
  state.logged = EX.map((_,i)=> (s.logged && s.logged[i]) || 0);
  state.status = EX.map((_,i)=> (s.status && s.status[i]) || 'pending');
  state.effort = EX.map((_,i)=> (s.effort && s.effort[i]) || null);
  state.accum = s.accum||0;
  if(s.restEndsAt && s.restEndsAt > Date.now()){
    state.restEndsAt = s.restEndsAt; state.restTotal = s.restTotal;
    state.restNext = s.restNext; state.restKind = s.restKind;
  }
}
function applyPack(id){
  const pack = programPack(id);
  weights = normWeights(pack.weights);
  history = Array.isArray(pack.history) ? pack.history : [];
  state.ex = 0; state.logged = EX.map(()=>0); state.status = EX.map(()=>'pending'); state.effort = EX.map(()=>null);
  state.accum = 0; state.runningSince = null; state.restEndsAt = null;
  const draft = pack.draft;
  if(draft && Date.now() - (draft.savedAt||0) <= 8*3600*1000) applySaved(draft);
}
async function hydrate(){
  const data = await api('/api/state?today='+todayISO());
  remote = data;
  applyPack(state.program);
  paintHeader();
  setSaveState('ok');
  render();
}
function switchProgram(id){
  if(!PROGRAMS[id] || id === state.program) return;
  persist();
  pauseStopwatch(); releaseWakeLock();
  localStorage.setItem(K_PROGRAM, id);
  PROG = PROGRAMS[id]; EX = PROG.ex;
  totalTaps = EX.reduce((a,_,i)=>a+taps(i),0);
  state.program = id; state.view = 'overview';
  applyPack(id);
  paintHeader();
  render('fwd');
}
function paintHeader(){
  document.getElementById('progName').textContent = PROG.name;
  document.getElementById('progEyebrow').textContent = PROG.eyebrow;
  const line = document.getElementById('viewerLine');
  if(line){
    const name = remote.user && remote.user.name;
    line.textContent = name ? name : 'Ta progression';
  }
}
function warningHtml(){
  if(!remote.backupWarning) return '';
  return '<div class="backup-warn"><p><strong>Pas de sauvegarde automatique.</strong> La plateforme ne documente pas de sauvegarde. Exporte tes données régulièrement.</p>'
    + '<button class="btn btn-dark btn-sm" id="warnOk" type="button">Compris</button></div>';
}
function exportHtml(){
  return '<div class="export-row">'
    + '<a class="btn btn-outline btn-sm" href="/api/export.json">Exporter JSON</a>'
    + '<a class="btn btn-outline btn-sm" href="/api/export.csv">Exporter CSV</a></div>';
}
function sparkNodes(series){
  const max = Math.max.apply(null, series.map(h=>h.tonnage||0).concat([1]));
  return series.map(h => {
    const col = el('div', 'spark-col');
    const bar = el('div', 'spark-bar'+(h.tonnage?'':' dim'));
    bar.classList.add('h-'+Math.max(4, Math.round(((h.tonnage||0)/max)*100)));
    col.append(bar);
    return col;
  });
}
function railHtml(){
  const series = history.slice(0,10).reverse();
  const recent = history.slice(0,5);
  fillText('railStreak', remote.streak);
  fillText('railStreakUnit', ' '+streakUnit(remote.streak));
  if(series.length) fillNodes('railSpark', () => sparkNodes(series));
  if(recent.length) fillNodes('railRecent', () => recent.map(h => {
    const row = el('div', 'hist-row');
    row.append(el('span', '', formatDay(h)), el('span', '', (h.reps||0)+' rép. · '+(h.tonnage||0)+' kg'));
    return row;
  }));
  return '<p class="section-label">Ta série</p>'
    + '<p class="rail-streak"><span id="railStreak"></span><small id="railStreakUnit"></small></p>'
    + (series.length
      ? '<p class="section-label">Tonnage</p><div class="spark" id="railSpark" role="img" aria-label="Graphique du tonnage des dernières séances"></div>'
      : '<p class="footnote">Aucune séance notée. La première lance la série.</p>')
    + (recent ? '<p class="section-label">Récent</p><div id="railRecent"></div>' : '')
    + (history.length ? '<button class="howto-link" id="histLink"><span>▤</span><span>Historique complet</span></button>' : '');
}
function bindWarn(){
  const b = document.getElementById('warnOk');
  if(!b) return;
  b.addEventListener('click', () => {
    api('/api/notices', { method:'POST', body:{ notice:'backup' } })
      .then(() => { remote.backupWarning = false; render(); })
      .catch(() => setSaveState('error'));
  });
}

/* ---------- CLOCKS ---------- */

const fmt = s => String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.max(0,Math.floor(s%60))).padStart(2,'0');
const elapsed = () => Math.floor(state.accum + (state.runningSince ? (Date.now()-state.runningSince)/1000 : 0));
const restLeft = () => state.restEndsAt ? Math.max(0, Math.ceil((state.restEndsAt - Date.now())/1000)) : 0;
const isResting = () => state.restEndsAt !== null && restLeft() > 0;

function startStopwatch(){ if(!state.runningSince) state.runningSince = Date.now(); }
function pauseStopwatch(){ if(state.runningSince){ state.accum = elapsed(); state.runningSince = null; } }

let restDone = false;
function tick(){
  if(state.view !== 'session') return;
  const topClock = document.getElementById('sessClockVal');
  if(topClock) topClock.textContent = fmt(elapsed());
  if(state.restEndsAt !== null){
    const left = restLeft();
    const c = document.getElementById('restClockVal');
    if(c) c.textContent = fmt(left);
    const f = document.getElementById('restFillVal');
    setBar(f, 'w', state.restTotal ? (1 - left/state.restTotal)*100 : 0);
    const b = document.getElementById('restBannerEl');
    if(b) b.classList.toggle('urgent', left <= 10 && left > 0);
    if(left <= 0 && !restDone){ restDone = true; endRest(true); }
  }
}
setInterval(tick, 500);
document.addEventListener('visibilitychange', ()=>{ if(!document.hidden){ tick(); requestWakeLock(); } });

/* ---------- ALERTS (Safari-friendly) ---------- */
let audioCtx = null;
function primeAudio(){
  try{
    if(!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if(audioCtx.state === 'suspended') audioCtx.resume();
  }catch(e){}
}
function beep(){
  primeAudio();
  if(!audioCtx) return;
  [0, 0.22].forEach(off => {
    const o = audioCtx.createOscillator(), g = audioCtx.createGain(), t = audioCtx.currentTime + off;
    o.type = 'square'; o.frequency.value = off ? 1046 : 784;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.22, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    o.connect(g); g.connect(audioCtx.destination); o.start(t); o.stop(t + 0.18);
  });
  if(navigator.vibrate) navigator.vibrate([120, 60, 120]);
}
let wakeLock = null;
async function requestWakeLock(){
  if(state.view !== 'session' || !('wakeLock' in navigator)) return;
  try{ wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', ()=>{ wakeLock = null; }); }catch(e){}
}
function releaseWakeLock(){ if(wakeLock){ try{ wakeLock.release(); }catch(e){} wakeLock = null; } }

/* ---------- SESSION LOGIC ---------- */
const openLift = i => state.status[i] === 'pending' && state.logged[i] < taps(i);
function nextPending(from){
  for(let i=from;i<EX.length;i++) if(state.status[i]==='pending' && state.logged[i]<taps(i)) return i;
  for(let i=0;i<from;i++) if(state.status[i]==='pending' && state.logged[i]<taps(i)) return i;
  return -1;
}
const sideLabel = (i, n) => EX[i].perSide ? (n % 2 === 0 ? 'Gauche' : 'Droite') : null;

function beginRest(sec, label, kind){
  if(!sec){ state.restEndsAt = null; render(); persist(); return; }
  state.restEndsAt = Date.now() + sec*1000; state.restTotal = sec; state.restNext = label; state.restKind = kind || '';
  restDone = false; render();
}
function endRest(auto){
  state.restEndsAt = null; state.restTotal = 0; restDone = false;
  if(auto) beep();
  render(); persist();
}
const setNo = i => Math.floor(state.logged[i]/(EX[i].perSide?2:1)) + 1;

function logSet(){
  primeAudio();
  const i = state.ex, ex = EX[i], n = state.logged[i] + 1;
  state.logged[i] = n; state.lastPoppedDot = n - 1;

  if(PROG.pairs){
    // Unilateral: switch sides with no rest, stay on the same lift.
    if(ex.perSide && n % 2 === 1){ render(); persist(); return; }
    if(n >= taps(i)) state.status[i] = 'done';
    const pr = PROG.pairs[pairIndex(i)];
    const partner = pr[0] === i ? pr[1] : pr[0];
    if(pr[0] === i && openLift(partner)){
      state.ex = partner;
      beginRest(PROG.rests.within, EX[partner].name + ' — série ' + setNo(partner), 'within');
      persist(); return;
    }
    const back = pr.filter(openLift)[0];
    if(back !== undefined){
      state.ex = back;
      beginRest(PROG.rests.between, EX[back].name + ' — série ' + setNo(back), 'round');
      persist(); return;
    }
    const nx = nextPending(0);
    if(nx === -1){ finish(); return; }
    state.ex = nx;
    beginRest(PROG.rests.between, EX[nx].name, 'pair');
    persist(); return;
  }

  if(n >= taps(i)){
    state.status[i] = 'done';
    const nx = nextPending(i+1);
    if(nx === -1){ finish(); return; }
    state.ex = nx;
    beginRest(PROG.rests.lift, EX[nx].name, 'lift');
    return;
  }
  if(ex.perSide && n % 2 === 1) beginRest(PROG.rests.side, ex.name + ' — côté droit', 'side');
  else beginRest(PROG.rests.set, ex.name + ' — série ' + setNo(i), 'set');
  persist();
}
function setLogged(i, n){
  state.logged[i] = n;
  state.status[i] = n >= taps(i) ? 'done' : (state.status[i]==='skipped' ? 'skipped' : 'pending');
  state.lastPoppedDot = n - 1;
  render(); persist();
}
function undo(){
  if(state.logged[state.ex] > 0) setLogged(state.ex, state.logged[state.ex]-1);
}
function skipLift(){
  state.status[state.ex] = 'skipped';
  const nx = nextPending(state.ex+1);
  state.restEndsAt = null;
  if(nx === -1){ finish(); return; }
  state.ex = nx; render('fwd'); persist();
}
function goLift(i, dir){
  state.ex = i; state.restEndsAt = null; state.view = 'session';
  startStopwatch(); requestWakeLock(); render(dir || 'fwd'); persist();
}
function finish(force){
  const pend = nextPending(0);
  if(pend !== -1 && !force){
    state.ex = pend;
    beginRest(PROG.pairs ? PROG.rests.between : PROG.rests.lift, EX[pend].name, 'pair');
    persist(); return;
  }
  pauseStopwatch(); releaseWakeLock();
  state.restEndsAt = null;
  const entry = {
    program: PROG.id,
    doneAt: new Date().toISOString(),
    localDate: todayISO(),
    secs: elapsed(),
    sets: state.logged.reduce((a,n,i)=> a + Math.floor(n/(EX[i].perSide?2:1)), 0),
    lifts: state.status.filter(s=>s==='done').length,
    reps: sessionReps(),
    tonnage: tonnage(state.logged),
    weights: weights.map(w=>w.slice()),
    effort: state.effort.slice(),
    logged: state.logged.slice()
  };
  api('/api/sessions', { method:'POST', body: entry }).then(saved => {
    history = saved.history;
    remote.streak = saved.streak;
    if(saved.program) remote.programs[PROG.id] = saved.program;
    state.view = 'finished';
    setSaveState('ok');
    render();
  }).catch(() => {
    setSaveState('error');
    alert("La séance est encore ici, mais elle n'a pas été enregistrée. Réessaie.");
    state.view = 'session';
    render();
  });
}
function resetAll(){
  state.ex = 0; state.logged = EX.map(()=>0); state.status = EX.map(()=>'pending'); state.effort = EX.map(()=>null);
  state.accum = 0; state.runningSince = null; state.restEndsAt = null; state.view = 'overview';
  persist();
  render('back');
}
function exitToOverview(){ pauseStopwatch(); releaseWakeLock(); state.view = 'overview'; render('back'); persist(); }
function startSession(){
  primeAudio();
  const i = nextPending(0);
  goLift(i === -1 ? 0 : i, 'fwd');
}
function loadStep(i){
  const base = PROG.step || 2;
  if(PROG.stepFrom && weights[i][0] < PROG.stepFrom) return base / 2;
  return base;
}
function bumpWeight(i, side, d){
  const step = loadStep(i);
  const v = Math.max(step, Math.round((weights[i][side] + (d > 0 ? step : -step)) * 2) / 2);
  if(EX[i].perSide) weights[i][side] = v; else weights[i] = [v,v];
  saveWeights(); render();
}
function rate(i, val){
  state.effort[i] = state.effort[i] === val ? null : val;
  if(history[0]) history[0].effort = state.effort.slice();
  render();
  if(history[0] && history[0].id){
    api('/api/sessions/'+history[0].id+'/effort', { method:'PUT', body:{ effort: history[0].effort } })
      .then(() => setSaveState('ok')).catch(() => setSaveState('error'));
  }
}

/* ---------- CTA BAR ---------- */
function setCta(html, handlers){
  const bar = document.getElementById('stickyCta'), inner = document.getElementById('ctaInner');
  if(!html){ bar.classList.add('hidden'); inner.replaceChildren(); return; }
  const tpl = document.createElement('template');
  tpl.innerHTML = html;
  inner.replaceChildren(tpl.content);
  bar.classList.remove('hidden');
  Object.keys(handlers||{}).forEach(id => {
    const el = document.getElementById(id); if(el) el.addEventListener('click', handlers[id]);
  });
}

/* ---------- VIEWS ---------- */
function programPicker(){
  return '<div class="prog-pick">' + Object.keys(PROGRAMS).map(id => {
    const p = PROGRAMS[id];
    return '<button class="prog-opt'+(id===state.program?' on':'')+'" data-prog="'+id+'">'
      + '<p class="prog-opt-name">'+p.short+'</p><p class="prog-opt-sub">'+p.sub+'</p></button>';
  }).join('') + '</div>';
}

function exRow(e, i, opts){
  const st = state.status[i];
  const setsDone = Math.floor(state.logged[i]/(e.perSide?2:1));
  const tone = st==='done' ? 'tone-accent' : 'tone-muted';
  const label = st==='done' ? 'Fait' : st==='skipped' ? 'Passé' : (state.logged[i]>0 ? setsDone+'/'+e.sets : '');
  fillText('exnum'+i, (opts&&opts.tag) ? opts.tag : String(i+1).padStart(2,'0'));
  fillText('exname'+i, e.name);
  fillText('exscheme'+i, e.sets+' × '+e.reps);
  fillText('exmuscle'+i, e.muscle);
  fillText('exkg'+i, kgText(i));
  fillText('exstate'+i, label);
  return '<button class="row row-d-'+Math.min(i,11)+'" data-jump="'+i+'" type="button">'
    + '<p class="row-num '+tone+'" id="exnum'+i+'"></p>'
    + '<div class="row-art">'+svgWrap(art(e.pose,true))+'</div>'
    + '<div><p class="row-name" id="exname'+i+'"></p><p class="row-scheme" id="exscheme'+i+'"></p>'
    + '<span class="row-tags"><span class="tag-outline" id="exmuscle'+i+'"></span><span class="tag-outline tag-load" id="exkg'+i+'"></span></span></div>'
    + '<p class="row-state '+tone+'" id="exstate'+i+'"></p></button>';
}

function renderOverview(){
  const done = state.status.filter(s=>s==='done').length;
  const loggedSets = state.logged.reduce((a,n,i)=> a + Math.floor(n/(EX[i].perSide?2:1)), 0);
  const inProgress = state.logged.some(n=>n>0);

  let rows = '';
  if(PROG.pairs){
    rows = PROG.pairs.map((pr, pi) =>
      '<p class="pair-label"><span>Supersérie '+(pi+1)+'</span><span>'
      + (pi < PROG.pairs.length-1 ? PROG.rests.within+' s entre · '+PROG.rests.between+' s après' : PROG.rests.within+' s entre')
      + '</span></p>'
      + pr.map((i,k)=> exRow(EX[i], i, {tag:(pi+1)+String.fromCharCode(65+k)})).join('')
    ).join('');
  } else {
    rows = '<p class="section-label">L\'ordre</p>' + EX.map((e,i)=>exRow(e,i)).join('');
  }

  const resume = inProgress
    ? '<div class="resume-note"><p id="resumeText"></p><button class="text-btn" id="discardBtn" type="button">Jeter</button></div>'
    : '';
  if(inProgress) fillText('resumeText', 'Séance en cours. '+loggedSets+' série'+(loggedSets===1?'':'s')+' notée'+(loggedSets===1?'':'s')+', '+fmt(elapsed())+' au chrono.');
  fillText('restNote', PROG.restNote);
  fillText('statDone', done);
  fillText('statOf', '/'+EX.length);
  fillText('statSessions', sessionTotal());
  fillText('statStreak', remote.streak);
  fillText('statStreakUnit', ' '+streakUnit(remote.streak));

  const standalone = window.navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
  const a2hs = (!standalone && !localStorage.getItem(K_A2HS))
    ? '<div class="a2hs"><p><strong>Ajoute-le à ton écran d\'accueil.</strong> Partage → Sur l\'écran d\'accueil, pour l\'ouvrir comme une app.</p><button class="text-btn" id="a2hsBtn">Compris</button></div>'
    : '';

  const wu = PROG.warmup;
  const wuOpen = localStorage.getItem('kb.warm.'+PROG.id+'.open') === '1';
  const warmup = wu ? '<div class="warm">'
    + '<button class="warm-head" id="warmToggle"><div>'
    + '<p class="warm-title">Échauffement · '+wu.mins+' min</p>'
    + '<p class="warm-sub">'+wu.items.length+' mouvements avant le premier</p></div>'
    + '<span class="warm-chev">'+(wuOpen?'−':'+')+'</span></button>'
    + '<div class="warm-body" id="warmBody"'+(wuOpen?'':' hidden')+'>'
    + wu.items.map((w,k)=>{
      fillText('wun'+k, String(k+1));
      fillText('wuname'+k, w.name);
      fillText('wunote'+k, w.note);
      fillText('wudose'+k, w.dose);
      return '<div class="warm-item"><p class="warm-n" id="wun'+k+'"></p>'
      + '<div><p class="warm-name" id="wuname'+k+'"></p><p class="warm-note" id="wunote'+k+'"></p></div>'
      + '<p class="warm-dose" id="wudose'+k+'"></p></div>';
    }).join('')
    + '<p class="warm-foot">Une fois par semaine, tu arrives froid. '+wu.mins+' minutes ici, c\'est l\'assurance la moins chère de la séance.</p>'
    + '</div></div>' : '';

  document.getElementById('main').innerHTML = programPicker()
    + warningHtml()
    + '<div class="desk"><div class="desk-main">'
    + '<div class="stat-row">'
    + '<div class="stat"><p class="stat-label">Faits</p><p class="stat-val"><span id="statDone"></span><small id="statOf"></small></p></div>'
    + '<div class="stat"><p class="stat-label">Séances</p><p class="stat-val" id="statSessions"></p></div>'
    + '<div class="stat"><p class="stat-label">Série</p><p class="stat-val"><span id="statStreak"></span><small id="statStreakUnit"></small></p></div>'
    + '</div>' + exportHtml() + a2hs + resume + warmup + rows
    + '<p class="footnote" id="restNote"></p>'
    + '<button class="howto-link" id="howtoLink"><span>▶</span><span>Comment les faire — guide vidéo</span></button>'
    + '<p class="sync-line" id="syncLine"></p>'
    + '</div><aside class="desk-side">'+railHtml()+'</aside></div>';

  const wt = document.getElementById('warmToggle');
  if(wt) wt.addEventListener('click', ()=>{
    const b = document.getElementById('warmBody');
    b.hidden = !b.hidden;
    wt.querySelector('.warm-chev').textContent = b.hidden ? '+' : '−';
    localStorage.setItem('kb.warm.'+PROG.id+'.open', b.hidden ? '0' : '1');
  });
  document.querySelectorAll('[data-prog]').forEach(el => el.addEventListener('click', ()=> switchProgram(el.dataset.prog)));
  document.querySelectorAll('[data-jump]').forEach(el => el.addEventListener('click', ()=> goLift(+el.dataset.jump, 'fwd')));
  document.getElementById('howtoLink').addEventListener('click', ()=>{ state.view='howto'; render('fwd'); });
  const d = document.getElementById('discardBtn'); if(d) d.addEventListener('click', resetAll);
  const h = document.getElementById('histLink'); if(h) h.addEventListener('click', ()=>{ state.view='history'; render('fwd'); });
  const ab = document.getElementById('a2hsBtn');
  if(ab) ab.addEventListener('click', ()=>{ localStorage.setItem(K_A2HS,'1'); render(); });
  bindWarn();
  setSaveState(saveState);
  fillText('startLabel', inProgress ? 'Reprendre la séance' : 'Commencer la séance');
  setCta('<button class="btn btn-primary" id="startBtn" type="button"><span id="startLabel"></span><span>→</span></button>', {startBtn:startSession});
}

function sessionTop(){
  const loggedTaps = state.logged.reduce((a,b)=>a+b,0);
  fillText('sessCount', loggedTaps+'/'+totalTaps+' notées');
  fillText('sessClockVal', fmt(elapsed()));
  fillNodes('sessFill', () => {
    const bar = el('div', 'progress-fill');
    bar.classList.add('w-'+Math.max(0, Math.min(100, Math.round(loggedTaps/totalTaps*100))));
    return [bar];
  });
  return '<div class="sess-top">'
    + '<button class="exit-link" id="exitBtn" type="button">← Aperçu</button>'
    + '<div class="sess-meta"><p class="sess-label" id="sessCount"></p>'
    + '<p class="sess-clock" id="sessClockVal"></p></div></div>'
    + '<div class="progress-track" id="sessFill"></div>';
}

function partnerBlock(i){
  const pi = pairIndex(i);
  if(pi < 0) return '';
  const pr = PROG.pairs[pi];
  const other = pr[0] === i ? pr[1] : pr[0];
  const e = EX[other], per = e.perSide ? 2 : 1;
  const setsDone = Math.floor(state.logged[other]/per);
  let dots = '';
  for(let s=0;s<e.sets;s++) dots += '<span class="partner-dot'+(s<setsDone?' filled':'')+'"></span>';
  return '<button class="partner" data-jump="'+other+'">'
    + '<div class="partner-art">'+svgWrap(art(e.pose,true))+'</div>'
    + '<div><p class="partner-label">'+(pr[0]===other?'En paire — premier':'En paire — deuxième')+'</p>'
    + '<p class="partner-name" id="partnerName"></p></div>'
    + '<span class="partner-dots">'+dots+'</span></button>';
}

function renderLifting(trans){
  const i = state.ex, ex = EX[i], per = ex.perSide ? 2 : 1, n = state.logged[i];
  fillNodes('cueGrid', () => ex.cues.map((c,k) => {
    const row = el('div', 'cue');
    row.append(el('p', 'cue-n', String(k+1)), el('p', 'cue-text', c));
    return row;
  }));
  let dots = '';
  for(let s=0; s<ex.sets; s++){
    let grp = '';
    for(let k=0; k<per; k++){
      const idx = s*per + k;
      const cls = 'set-dot' + (idx<n?' filled':'') + (idx===n?' current':'') + (idx===state.lastPoppedDot?' pop':'');
      grp += '<button class="'+cls+'" data-dot="'+idx+'">'+(idx<n ? '✓' : (ex.perSide ? (k?'D':'G') : (s+1)))+'</button>';
    }
    dots += '<div class="set-pair">'+grp+'</div>';
  }
  const nextSide = sideLabel(i, n);
  const setsDone = Math.floor(n/per);
  const prev = history.find(h => h.weights && h.weights[i]);
  const prevW = prev ? pair(prev.weights[i], ex.kg) : null;
  const prevEffort = prev && prev.effort ? prev.effort[i] : null;
  const prevTxt = prevW ? (prevW[0] === prevW[1] ? prevW[0]+' kg' : prevW[0]+'/'+prevW[1]+' kg') : null;
  const bump = loadStep(i) + ' kg';
  const suggest = !prevTxt ? null
    : prevEffort === 'easy'  ? 'Dernière séance '+prevTxt+' · trop facile — monte de '+bump
    : prevEffort === 'hard'  ? 'Dernière séance '+prevTxt+' · trop dur — garde ou descends de '+bump
    : prevEffort === 'right' ? 'Dernière séance '+prevTxt+' · c’était correct'
    : 'Dernière séance '+prevTxt;
  const stepTxt = loadStep(i) + ' kg à la fois';
  const loadCtl = k => {
    fillText('load'+k, weights[i][k]);
    return '<div class="load-ctl">'
    + '<span class="load-side">'+(ex.perSide ? (k?'D':'G') : '')+'</span>'
    + '<button class="step-btn" data-kg="'+k+'|-1" aria-label="Diminuer le poids" type="button">−</button>'
    + '<p class="load-val"><span id="load'+k+'"></span><span> kg</span></p>'
    + '<button class="step-btn" data-kg="'+k+'|1" aria-label="Augmenter le poids" type="button">+</button></div>';
  };

  const pi = pairIndex(i);
  const eyebrowText = pi >= 0
    ? 'Supersérie '+(pi+1)+' de '+PROG.pairs.length+' · '+(PROG.pairs[pi][0]===i ? 'premier mouvement' : 'deuxième mouvement')
    : 'Mouvement '+(i+1)+' de '+EX.length;
  fillText('stepTxt', stepTxt);
  fillText('stageName', ex.name);
  fillText('stageScheme', ex.sets+' × '+ex.reps);
  fillText('stageEye', eyebrowText);
  fillText('suggestLine', suggest || 'Choisis le poids que tu utilises');
  fillText('muscleName', ex.muscle);
  fillText('setsLine', setsDone+' sur '+ex.sets+' séries'+(nextSide?' · '+nextSide+' ensuite':''));
  if(nextSide) fillText('nextSideName', nextSide);
  if(pi >= 0){
    const other = PROG.pairs[pi][0] === i ? PROG.pairs[pi][1] : PROG.pairs[pi][0];
    fillText('partnerName', EX[other].name);
  }

  document.getElementById('main').innerHTML = sessionTop()
    + '<div class="stage '+(trans==='fwd'?'slide-fwd':trans==='back'?'slide-back':'')+'">'
    + '<div class="stage-head"><div><p class="stage-eyebrow">'
    + '<button class="step-btn" id="prevLift" '+(i===0?'disabled':'')+' aria-label="Mouvement précédent" type="button">‹</button>'
    + '<span id="stageEye"></span>'
    + '<button class="step-btn" id="nextLift" '+(i===EX.length-1?'disabled':'')+' aria-label="Mouvement suivant" type="button">›</button>'
    + '</p><h2 class="stage-name" id="stageName"></h2></div>'
    + '<p class="stage-scheme" id="stageScheme"></p></div>'
    + '<div class="stage-visual"><div class="stage-art">'+svgWrap(art(ex.pose,false))+'</div>'
    + '<div class="stage-side"><div><p class="mlabel">Principal</p><p class="mname" id="muscleName"></p></div>'
    + (nextSide ? '<div><p class="mlabel">Prochain</p><p class="mname" id="nextSideName"></p></div>' : '')
    + '<a class="text-btn" href="'+ex.video+'" target="_blank" rel="noopener noreferrer">▶ Voir la technique ↗</a></div></div>'
    + '<div class="load-row"><div><p class="mlabel">Charge</p>'
    + '<p class="load-last" id="suggestLine"></p>'
    + '<p class="load-last tone-soft" id="stepTxt"></p>'
    + '</div><div class="load-steppers">'+(ex.perSide ? loadCtl(0)+loadCtl(1) : loadCtl(0))+'</div></div>'
    + partnerBlock(i)
    + '<div class="cue-grid" id="cueGrid"></div>'
    + '<div class="set-row"><div class="set-dots">'+dots+'</div>'
    + '<p class="sets-line" id="setsLine"></p></div>'
    + '<p class="dots-hint">Touche une case pour corriger le compte.</p>'
    + '<div class="stage-foot"><button class="text-btn'+(n===0?' is-dim':'')+'" id="undoBtn" type="button">↺ Annuler la dernière</button>'
    + '<span class="stage-actions"><button class="text-btn" id="skipBtn" type="button">Passer ce mouvement →</button>'
    + '<button class="text-btn tone-accent" id="endBtn" type="button">Terminer</button></span></div>'
    + '</div>';

  document.getElementById('exitBtn').addEventListener('click', exitToOverview);
  document.getElementById('skipBtn').addEventListener('click', skipLift);
  document.getElementById('endBtn').addEventListener('click', ()=>{
    const pend = state.status.filter((s,k)=> s==='pending' && state.logged[k]<taps(k)).length;
    if(!pend || confirm('Il reste '+pend+' mouvement'+(pend>1?'s':'')+'. Tu termines la séance quand même?')) finish(true);
  });
  document.getElementById('undoBtn').addEventListener('click', undo);
  document.querySelectorAll('[data-kg]').forEach(el => el.addEventListener('click', ()=>{
    const p = el.dataset.kg.split('|'); bumpWeight(i, +p[0], +p[1]);
  }));
  const p = document.getElementById('prevLift'), nx = document.getElementById('nextLift');
  if(!p.disabled) p.addEventListener('click', ()=>goLift(i-1,'back'));
  if(!nx.disabled) nx.addEventListener('click', ()=>goLift(i+1,'fwd'));
  document.querySelectorAll('[data-jump]').forEach(el => el.addEventListener('click', ()=> goLift(+el.dataset.jump,'fwd')));
  document.querySelectorAll('[data-dot]').forEach(el => el.addEventListener('click', ()=>{
    const idx = +el.dataset.dot;
    setLogged(i, idx + 1 === state.logged[i] ? idx : idx + 1);
  }));
  state.lastPoppedDot = -1;

  const label = ex.perSide ? 'Noter le côté '+(nextSide||'Gauche').toLowerCase() : 'Noter la série '+(setsDone+1);
  fillText('logSetLabel', label);
  setCta('<button class="btn btn-primary" id="logSetBtn" type="button"><span id="logSetLabel"></span><span>✓</span></button>', {logSetBtn:logSet});
}

function renderResting(){
  const left = restLeft(), ex = EX[state.ex];
  const kindText = {
    side:'Change de côté', lift:'Prochain mouvement', set:'Entre les séries',
    within:'Change de poste', round:'Prochain tour', pair:'Prochaine supersérie'
  }[state.restKind] || 'Repos';
  document.getElementById('main').innerHTML = sessionTop()
    + '<div class="rest"><div class="rest-banner'+(left<=10?' urgent':'')+'" id="restBannerEl">'
    + '<p class="rest-eyebrow"><span>Repos</span><span>'+kindText+'</span></p>'
    + '<p class="rest-clock" id="restClockVal">'+fmt(left)+'</p>'
    + '<div class="rest-track"><div class="rest-fill" id="restFillVal"></div></div></div>'
    + '<div class="rest-next"><div><p class="mlabel">Ensuite</p><p class="rest-next-name" id="restNextName"></p></div>'
    + '<p class="sess-clock" id="restKg"></p></div>'
    + '<div class="rest-preview"><div class="rest-preview-art">'+svgWrap(art(ex.pose,true))+'</div>'
    + '<p class="rest-cue" id="restCue"></p></div>'
    + '<p class="footnote">'+PROG.restCue+'</p></div>';
  fillText('restNextName', state.restNext || '');
  fillText('restKg', kgText(state.ex));
  fillText('restCue', ex.cues[0] || '');
  setBar(document.getElementById('restFillVal'), 'w', state.restTotal ? (1-left/state.restTotal)*100 : 0);
  document.getElementById('exitBtn').addEventListener('click', exitToOverview);
  setCta('<p class="cta-hint" id="restHint"></p>'
    + '<div class="rest-actions">'
    + '<button class="btn btn-outline btn-sm" id="addRestBtn">+15 s</button>'
    + '<button class="btn btn-dark" id="skipRestBtn"><span>Passer le repos</span><span>→</span></button></div>',
    {addRestBtn: ()=>{ state.restEndsAt += 15000; state.restTotal += 15; tick(); persist(); fillText('restHint', 'Repos — '+fmt(restLeft())+' restantes'); flushFills(); },
     skipRestBtn: ()=> endRest(false)});
}

function renderFinished(){
  const done = state.status.filter(s=>s==='done').length;
  const skipped = state.status.filter(s=>s==='skipped').length;
  const sets = state.logged.reduce((a,n,i)=> a + Math.floor(n/(EX[i].perSide?2:1)), 0);
  const volume = tonnage(state.logged);
  const prevSession = history[1] || null;
  const delta = prevSession ? sets - prevSession.sets : null;
  const rated = EX.map((e,i)=>{
    if(!state.logged[i]) return '';
    const opts = ['easy','right','hard'].map(v =>
      '<button class="rate-opt'+(state.effort[i]===v?' on':'')+'" data-rate="'+i+'|'+v+'" type="button" id="rate'+i+v+'"></button>').join('');
    fillText('rateName'+i, e.name);
    ['easy','right','hard'].forEach(v => fillText('rate'+i+v, v==='easy'?'facile':v==='right'?'correct':'dur'));
    return '<div class="rate-row"><p class="rate-name" id="rateName'+i+'"></p><span class="rate-opts">'+opts+'</span></div>';
  }).join('');
  const log = EX.map((e,i)=>{
    const s = Math.floor(state.logged[i]/(e.perSide?2:1));
    const st = state.status[i]==='skipped' ? 'Passé' : (s===0 ? 'Pas fait' : s+'/'+e.sets+' séries · '+kgText(i));
    fillText('logName'+i, e.name);
    fillText('logState'+i, st);
    return '<tr><td id="logName'+i+'"></td><td id="logState'+i+'"></td></tr>';
  }).join('');

  document.getElementById('main').innerHTML =
    '<div class="finished"><div class="fin-banner"><p class="fin-eyebrow" id="finEye"></p>'
    + '<h2 class="fin-title">C\'est<br>noté.</h2>'
    + '<p class="fin-sub" id="finSub"></p></div>'
    + '<div class="fin-stats">'
    + '<div class="fin-stat"><p class="fin-stat-label">Durée</p><p class="fin-stat-val" id="finTime"></p></div>'
    + '<div class="fin-stat"><p class="fin-stat-label">Mouvements</p><p class="fin-stat-val"><span id="finLifts"></span><small id="finSkip"></small></p></div>'
    + '<div class="fin-stat"><p class="fin-stat-label">Tonnage</p><p class="fin-stat-val"><span id="finTon"></span><small> kg·série</small></p></div>'
    + '</div><p class="section-label">Le registre</p><table class="fin-log">'+log+'</table>'
    + (rated.length ? '<p class="section-label">Comment ça s’est senti?</p>' + rated : '')
    + '<p class="fin-copy">La prochaine dans sept jours, même ordre. Ce que tu marques <em>facile</em> revient avec une note pour monter.</p>'
    + '<button class="btn btn-outline btn-ink" id="restartBtn" type="button"><span>Retour à l’aperçu</span><span>→</span></button></div>';
  fillText('finEye', PROG.name+' · séance '+history.length+' terminée');
  fillText('finSub', delta===null ? 'La première est au tableau.' : delta > 0 ? '+'+delta+' séries de plus que la dernière.' : delta === 0 ? 'Même nombre de séries que la dernière.' : Math.abs(delta)+' séries de moins que la dernière — c’est quand même noté.');
  fillText('finTime', fmt(elapsed()));
  fillText('finLifts', done);
  fillText('finSkip', skipped ? ' · '+skipped+' passés' : '');
  fillText('finTon', volume);
  document.getElementById('restartBtn').addEventListener('click', resetAll);
  document.querySelectorAll('[data-rate]').forEach(el => el.addEventListener('click', ()=>{
    const p = el.dataset.rate.split('|'); rate(+p[0], p[1]);
  }));
  setCta(null);
}

function renderHistory(){
  const series = history.slice(0,10).reverse();
  const best = history.reduce((a,h)=> Math.max(a, h.tonnage||0), 0);
  fillText('histCount', sessionTotal());
  fillText('histBest', best);
  fillText('histStreak', remote.streak);
  fillText('histStreakUnit', ' '+streakUnit(remote.streak));
  fillText('histProg', PROG.name);
  fillText('histSparkLabel', 'Tonnage, '+series.length+' dernières');
  fillNodes('histSpark', () => sparkNodes(series));
  fillNodes('histRows', () => history.map(h => {
    const row = el('div', 'hist-row');
    const t = h.tonnage ? h.tonnage+' kg·série' : '—';
    row.append(el('span', '', formatDay(h)), el('span', '', fmt(h.secs)+' · '+h.sets+' séries · '+(h.reps||0)+' rép. · '+t));
    return row;
  }));
  document.getElementById('main').innerHTML = warningHtml()
    + '<div class="sess-top"><button class="exit-link" id="histBackBtn" type="button">← Aperçu</button>'
    + '<p class="sess-label" id="histProg"></p></div>'
    + '<div class="hist-layout">'
    + '<div><div class="stat-row stat-row-flat">'
    + '<div class="stat"><p class="stat-label">Séances</p><p class="stat-val" id="histCount"></p></div>'
    + '<div class="stat"><p class="stat-label">Meilleur</p><p class="stat-val"><span id="histBest"></span><small> kg</small></p></div>'
    + '<div class="stat"><p class="stat-label">Série</p><p class="stat-val"><span id="histStreak"></span><small id="histStreakUnit"></small></p></div>'
    + '</div>'
    + '<p class="section-label" id="histSparkLabel"></p>'
    + '<div class="spark" id="histSpark" role="img" aria-label="Graphique du tonnage"></div>'
    + exportHtml()
    + '</div><div>'
    + '<p class="section-label">Le registre</p><div id="histRows"></div>'
    + '<p class="footnote">Chaque programme garde son registre. Le tonnage compte chaque série notée au poids utilisé. La série de jours compte le kettlebell et le gym.</p>'
    + '<p class="sync-line" id="syncLine"></p>'
    + '</div></div>';
  document.getElementById('histBackBtn').addEventListener('click', ()=>{ state.view='overview'; render('back'); });
  bindWarn();
  setSaveState(saveState);
  setCta(null);
}

function renderHowTo(){
  const rows = EX.map((e,i)=>
    '<a class="video-row row-d-'+Math.min(i,11)+'" href="'+e.video+'" target="_blank" rel="noopener noreferrer">'
    + '<p class="row-num">'+String(i+1).padStart(2,'0')+'</p>'
    + '<div class="video-row-art">'+svgWrap(art(e.pose,true))+'</div>'
    + '<div><p class="video-row-name" id="vid'+i+'"></p><p class="video-row-sub">Tutoriel sur YouTube ↗</p></div>'
    + '<div class="video-row-play">▶</div></a>').join('');
  document.getElementById('main').innerHTML =
    '<div class="sess-top"><button class="exit-link" id="howtoBackBtn">← Aperçu</button>'
    + '<p class="sess-label">'+PROG.name+'</p></div>'
    + '<p class="section-label section-gap">Guide vidéo</p>' + rows + '<hr class="hr">'
    + '<p class="footnote">Un tutoriel par mouvement — les liens s’ouvrent sur YouTube. La technique compte plus que la charge, pour les six.</p>';
  EX.forEach((e,i)=> fillText('vid'+i, e.name));
  document.getElementById('howtoBackBtn').addEventListener('click', ()=>{ state.view='overview'; render('back'); });
  setCta(null);
}

function render(trans){
  if(state.view === 'overview') renderOverview();
  else if(state.view === 'howto') renderHowTo();
  else if(state.view === 'history') renderHistory();
  else if(state.view === 'finished') renderFinished();
  else if(isResting()) renderResting();
  else { if(state.restEndsAt !== null) state.restEndsAt = null; renderLifting(trans); }
  flushFills();
  const hint = document.getElementById('restHint');
  if(hint && !hint.textContent) hint.textContent = 'Repos — '+fmt(restLeft())+' restantes';
  window.scrollTo(0,0);
}

/* ---------- BOOT ---------- */
document.getElementById('dateStamp').textContent = new Date().toLocaleDateString('fr-CA',{weekday:'long',month:'short',day:'numeric'});
paintHeader();
const bootMain = document.getElementById('main');
bootMain.append(el('p', 'section-label', 'Chargement'), el('p', 'footnote', 'On récupère ta progression…'));
hydrate().catch(() => {
  bootMain.replaceChildren(el('p', 'section-label', 'Connexion'), el('p', 'footnote', 'Impossible de joindre ta progression. Recharge la page.'));
  const reload = el('button', 'btn btn-primary', '');
  reload.id = 'reloadBtn';
  reload.type = 'button';
  reload.append(el('span', '', 'Recharger'), el('span', '', '→'));
  reload.addEventListener('click', () => location.reload());
  const bar = document.getElementById('stickyCta');
  const inner = document.getElementById('ctaInner');
  inner.replaceChildren(reload);
  bar.classList.remove('hidden');
});
window.addEventListener('pagehide', () => {
  const body = JSON.stringify({ program: state.program, payload: draftBody() });
  if(navigator.sendBeacon) navigator.sendBeacon('/api/draft', new Blob([body], { type:'application/json' }));
  else persist();
});
window.addEventListener('beforeunload', persist);
document.addEventListener('pointerdown', primeAudio, {once:true});

/* ---------- UPDATE PROMPT ---------- */
function showUpdateToast(worker){
  if(document.getElementById('updateToast')) return;
  const toast = document.createElement('div');
  toast.className = 'update-toast'; toast.id = 'updateToast';
  const box = el('div', 'update-toast-inner');
  box.append(el('p', '', 'Une nouvelle version de Kettlebell est prête.'));
  const later = el('button', 'later', 'Plus tard');
  later.id = 'updateLater';
  later.type = 'button';
  const now = el('button', 'go', 'Recharger');
  now.id = 'updateNow';
  now.type = 'button';
  box.append(later, now);
  toast.append(box);
  document.body.appendChild(toast);
  document.getElementById('updateLater').addEventListener('click', ()=> toast.remove());
  document.getElementById('updateNow').addEventListener('click', ()=>{
    persist();
    if(worker) worker.postMessage({type:'SKIP_WAITING'});
    setTimeout(()=> location.reload(), 250);
  });
}
if('serviceWorker' in navigator){
  window.addEventListener('load', ()=>{
    navigator.serviceWorker.register('sw.js').then(reg => {
      if(reg.waiting && navigator.serviceWorker.controller) showUpdateToast(reg.waiting);
      reg.addEventListener('updatefound', ()=>{
        const w = reg.installing;
        if(!w) return;
        w.addEventListener('statechange', ()=>{
          if(w.state === 'installed' && navigator.serviceWorker.controller) showUpdateToast(w);
        });
      });
      // Safari never fires updatefound on its own for a backgrounded app — poke it on return.
      document.addEventListener('visibilitychange', ()=>{ if(!document.hidden) reg.update().catch(()=>{}); });
    }).catch(()=>{});
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', ()=>{
      if(reloaded) return; reloaded = true; location.reload();
    });
  });
}
