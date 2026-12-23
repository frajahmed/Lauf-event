const events = [
  {id:"ber-neujahr",date:"2027-01-01",name:"Berliner Neujahrslauf",region:"Berlin",city:"Berlin-Mitte",type:"Lauf",distance:"4 km",status:"confirmed",url:"https://s3asonarc.com/rennen/berliner-neujahrslauf-berlin-2027-01-01-459c22df-4cd8-4f2a-b3f1-1825d9c85632"},
  {id:"ber-pfannkuchen",date:"2027-01-09",name:"Pankower Pfannkuchenlauf",region:"Berlin",city:"Berlin-Pankow",type:"Lauf",distance:"1,2 / 2,3 / 6,5 km",status:"confirmed",url:"https://s3asonarc.com/rennen/pankower-gesobau-pfannkuchenlauf-2027"},
  {id:"bsv-5",date:"2027-01-10",name:"BSV-Winterserie: 5 km",region:"Berlin",city:"Berlin-Wilmersdorf",type:"Lauf",distance:"5 km",status:"confirmed",url:"https://www.bsv1892-leichtathletik.de/winterserie.html"},
  {id:"bb-caputh",date:"2027-01-10",name:"Caputher Seelauf",region:"Brandenburg",city:"Caputh",type:"Lauf",distance:"5 / 10 km",status:"provisional",url:"https://sporteventmap.com/rennen/caputher-seelauf"},
  {id:"bsv-10",date:"2027-01-17",name:"BSV-Winterserie: 10 km",region:"Berlin",city:"Berlin-Wilmersdorf",type:"Lauf",distance:"10 km",status:"confirmed",url:"https://www.bsv1892-leichtathletik.de/winterserie.html"},
  {id:"frostwiese",date:"2027-01-23",endDate:"2027-01-24",name:"Frostwiesenlauf",region:"Brandenburg",city:"Burg (Spreewald)",type:"Trail",distance:"3,6 bis 30 km",status:"confirmed",url:"https://s3asonarc.com/rennen/frostwiesenlauf-2027"},
  {id:"bsv-hm",date:"2027-01-31",name:"BSV-Winterserie: Halbmarathon",region:"Berlin",city:"Berlin-Wilmersdorf",type:"Halbmarathon",distance:"21,1 km",status:"confirmed",url:"https://www.bsv1892-leichtathletik.de/winterserie.html"},
  {id:"bb-pfannkuchen",date:"2027-02-06",name:"Pfannkuchenlauf Cottbus",region:"Brandenburg",city:"Cottbus",type:"Lauf",distance:"0,8 / 4,2 / 8,4 km",status:"confirmed",url:"https://s3asonarc.com/rennen/pfannkuchenlauf-2027"},
  {id:"plaenterwald",date:"2027-02-14",name:"Plänterwaldlauf",region:"Berlin",city:"Berlin-Treptow",type:"Lauf",distance:"5 / 10 / 15 / 20 km",status:"confirmed",url:"https://www.abczb.de/plaenterwaldlauf/"},
  {id:"tafellauf",date:"2027-02-20",name:"Berliner Tafellauf",region:"Berlin",city:"Mehrere Startorte",type:"Lauf",distance:"Verschiedene Distanzen",status:"confirmed",url:"https://berliner-tafellauf.de/"},
  {id:"cross-goettin",date:"2027-02-27",name:"Crosslauf Göttin",region:"Brandenburg",city:"Brandenburg an der Havel",type:"Trail",distance:"4 / 8 km",status:"confirmed",url:"https://s3asonarc.com/rennen/crosslauf-goettin-2027"},
  {id:"sisu",date:"2027-02-27",name:"SISU-Winter-Duathlon",region:"Berlin",city:"Krumme Lanke",type:"Duathlon",distance:"10,5 / 29,5 km",status:"provisional",url:"https://s3asonarc.com/rennen/sisu-winter-duathlon-2027"},
  {id:"krausnick",date:"2027-02-28",name:"Krausnicker-Bergelauf",region:"Brandenburg",city:"Krausnick",type:"Trail",distance:"6 / 13 / 21 km",status:"confirmed",url:"https://s3asonarc.com/rennen/krausnicker-bergelauf-2027"},
  {id:"teufelsstein",date:"2027-03-07",name:"Teufelssteinlauf Gehren",region:"Brandenburg",city:"Heideblick",type:"Lauf",distance:"4,7 / 9,4 / 14,1 km",status:"confirmed",url:"https://s3asonarc.com/rennen/teufelssteinlauf-gehren-2027"},
  {id:"mountain",date:"2027-03-13",name:"Mountain Challenge",region:"Berlin",city:"Berlin",type:"Duathlon",distance:"Cross-Duathlon",status:"confirmed",url:"https://s3asonarc.com/rennen/mountain-challenge-2027"},
  {id:"sympathie",date:"2027-03-14",name:"Lauf der Sympathie",region:"Berlin",city:"Falkensee–Berlin-Spandau",type:"Lauf",distance:"5 / 10 km",status:"confirmed",url:"https://www.vfv-spandau.de/startseite/sportarten/leichtathletik/termine-veranstaltungen/lauf-der-sympathie/"},
  {id:"schneegloeckchen",date:"2027-03-19",endDate:"2027-03-21",name:"Schneeglöckchen-Lauf und Radeln",region:"Brandenburg",city:"Ortrand",type:"Lauf",distance:"Mehrere Distanzen",status:"confirmed",url:"https://s3asonarc.com/rennen/schneegloeckchen-lauf-und-radeln-2027"},
  {id:"branitz-frueh",date:"2027-03-20",name:"Branitzer Parklauf Frühjahr",region:"Brandenburg",city:"Cottbus",type:"Lauf",distance:"1 / 5 / 10 km",status:"provisional",url:"https://s3asonarc.com/rennen/branitzer-parklauf-fruehjahr-2027"},
  {id:"mueggelturm",date:"2027-03-21",name:"Rund um den Müggelturm",region:"Berlin",city:"Berlin-Köpenick",type:"Halbmarathon",distance:"5 / 10 / 21,1 km",status:"confirmed",url:"https://s3asonarc.com/rennen/rund-um-den-mueggelturm-2027"},
  {id:"eierlauf",date:"2027-03-27",name:"Eierlauf Cottbus",region:"Brandenburg",city:"Cottbus",type:"Lauf",distance:"0,8 / 4,2 / 8,4 km",status:"confirmed",url:"https://s3asonarc.com/rennen/eierlauf-2027"},
  {id:"ber-mile",date:"2027-04-03",name:"Berlin Mile",region:"Berlin",city:"Berlin-Mitte",type:"Lauf",distance:"1,6 km",status:"confirmed",url:"https://s3asonarc.com/rennen/berlin-mile-2027"},
  {id:"ber-hm",date:"2027-04-04",name:"Generali Berliner Halbmarathon",region:"Berlin",city:"Berlin-Mitte",type:"Halbmarathon",distance:"21,1 km",status:"confirmed",url:"https://www.generali-berliner-halbmarathon.de/"},
  {id:"fontane",date:"2027-04-10",name:"Fontane-Lauf",region:"Brandenburg",city:"Rauen",type:"Lauf",distance:"5 / 15 / 30 km",status:"confirmed",url:"https://s3asonarc.com/rennen/fontane-lauf-2027"},
  {id:"cross-duathlon",date:"2027-04-17",name:"Fürstenwalder Cross-Duathlon",region:"Brandenburg",city:"Rauen",type:"Duathlon",distance:"8 / 13 / 27 km",status:"confirmed",url:"https://s3asonarc.com/rennen/fuerstenwalder-cross-duathlon-2027"},
  {id:"s25",date:"2027-04-18",name:"S 25 Berlin",region:"Berlin",city:"Olympiastadion Berlin",type:"Halbmarathon",distance:"5 / 10 / 21,1 / 25 km",status:"confirmed",url:"https://s3asonarc.com/rennen/s-25-berlin-2027"},
  {id:"spreewald-marathon",date:"2027-04-22",endDate:"2027-04-25",name:"Spreewald-Marathon",region:"Brandenburg",city:"Burg / Lübbenau",type:"Marathon",distance:"10 / 21,1 / 42,2 km",status:"confirmed",url:"https://s3asonarc.com/rennen/spreewald-marathon-2027"},
  {id:"rbb",date:"2027-04-25",name:"rbb-Lauf",region:"Brandenburg",city:"Potsdam",type:"Lauf",distance:"10 / 14,1 km",status:"confirmed",url:"https://s3asonarc.com/rennen/rbb-lauf-2027"},
  {id:"baasee",date:"2027-05-01",name:"Baaseelauf",region:"Brandenburg",city:"Bad Freienwalde",type:"Trail",distance:"1 / 4,5 / 12,5 km",status:"confirmed",url:"https://s3asonarc.com/rennen/baaseelauf-2027"},
  {id:"spreewald-du",date:"2027-05-01",name:"Spreewald-Duathlon",region:"Brandenburg",city:"Briesensee",type:"Duathlon",distance:"22 / 57 / 108 km",status:"confirmed",url:"https://s3asonarc.com/rennen/spreewald-duathlon-2027"},
  {id:"ostsee-cross",date:"2027-05-02",name:"Ostsee-Crosslauf",region:"Brandenburg",city:"Teichland",type:"Trail",distance:"2,5 / 5 / 10 km",status:"confirmed",url:"https://s3asonarc.com/rennen/ostsee-crosslauf-teichland-2027"},
  {id:"wings",date:"2027-05-09",name:"Wings for Life World Run",region:"Berlin",city:"Tempelhofer Feld",type:"Lauf",distance:"Variable Distanz",status:"confirmed",url:"https://www.berlin.de/special/sport-und-fitness/laufkalender/9482206-36032-wings-for-life-world-run.html"},
  {id:"teamstaffel-bb",date:"2027-05-13",name:"STWB Team-Staffel Brandenburg",region:"Brandenburg",city:"Brandenburg an der Havel",type:"Lauf",distance:"Staffellauf",status:"confirmed",url:"https://s3asonarc.com/rennen/stwb-team-staffel-brandenburg-2027"},
  {id:"frauenlauf",date:"2027-05-22",name:"Berliner Frauenlauf",region:"Berlin",city:"Berlin-Tiergarten",type:"Lauf",distance:"5 / 10 km",status:"confirmed",url:"https://s3asonarc.com/rennen/berliner-frauenlauf-2027"},
  {id:"pyramiden",date:"2027-05-23",name:"Branitzer Pyramidenlauf",region:"Brandenburg",city:"Cottbus",type:"Lauf",distance:"4,4 / 6,7 / 8,9 km",status:"confirmed",url:"https://s3asonarc.com/rennen/branitzer-pyramidenlauf-2027"},
  {id:"firmenlauf",date:"2027-05-26",name:"Berliner Firmenlauf",region:"Berlin",city:"Berlin-Tiergarten",type:"Lauf",distance:"Firmenlauf",status:"confirmed",url:"https://s3asonarc.com/rennen/berliner-firmenlauf-2027"},
  {id:"forst-rose",date:"2027-05-28",name:"Forster Rosen-Pokal-Lauf",region:"Brandenburg",city:"Forst",type:"Lauf",distance:"5 / 10 km",status:"provisional",url:"https://sporteventmap.com/rennen/forster-rosen-pokal-lauf"},
  {id:"pace",date:"2027-06-05",name:"Pace Race Berlin",region:"Berlin",city:"Tempelhofer Feld",type:"Lauf",distance:"Rundenlauf",status:"confirmed",url:"https://s3asonarc.com/rennen/pace-race-berlin-2027"},
  {id:"schloesser27",date:"2027-06-06",name:"ProPotsdam Schlösserlauf",region:"Brandenburg",city:"Potsdam",type:"Halbmarathon",distance:"10 / 21,1 km",status:"confirmed",url:"https://s3asonarc.com/rennen/propotsdam-schloesserlauf-2027"},
  {id:"bestensee",date:"2027-06-20",name:"Bestenseer Seenlauf",region:"Brandenburg",city:"Bestensee",type:"Lauf",distance:"2 / 7,5 / 16 km",status:"provisional",url:"https://s3asonarc.com/rennen/bestenseer-seenlauf-2027"},
  {id:"last-light",date:"2027-06-25",name:"Last Light Backyard Ultra",region:"Brandenburg",city:"Frankfurt (Oder)",type:"Marathon",distance:"6,7-km-Runden",status:"provisional",url:"https://sporteventmap.com/rennen/the-last-light-backyard-ultra-frankfurt-oder"},
  {id:"campus",date:null,year:2027,month:6,name:"Campus Run FU Berlin",region:"Berlin",city:"Berlin-Dahlem",type:"Lauf",distance:"1 / 5 / 7,5 / 10 km",status:"open",url:"https://www.berlin.de/special/sport-und-fitness/laufkalender/7330724-36032-campus-run.html"},
  {id:"schueler-du",date:"2027-07-01",name:"Berliner Schüler-Duathlon",region:"Berlin",city:"Berlin",type:"Duathlon",distance:"2,8 / 5,4 / 8,3 km",status:"provisional",url:"https://s3asonarc.com/rennen/berliner-schueler-duathlon-2027"},
  {id:"seenland100",date:"2027-07-03",endDate:"2027-07-04",name:"Lausitzer Seenland 100",region:"Brandenburg",city:"Großräschen",type:"Marathon",distance:"Mehrere Distanzen",status:"confirmed",url:"https://seenland100.de/"},
  {id:"bln10k",date:"2027-07-24",name:"Saucony BLN 10K",region:"Berlin",city:"Tempelhofer Feld",type:"Lauf",distance:"10 km",status:"confirmed",url:"https://www.berlin.de/special/sport-und-fitness/laufkalender/10228909-36032-saucony-bln-10k.html"},
  {id:"citynight",date:"2027-07-31",name:"Adidas Runners City Night",region:"Berlin",city:"Kurfürstendamm",type:"Lauf",distance:"5 / 10 km",status:"confirmed",url:"https://s3asonarc.com/rennen/adidas-runners-city-night-2027"},
  {id:"mauerweg",date:"2027-08-14",endDate:"2027-08-15",name:"100 Meilen Berlin – Mauerweglauf",region:"Berlin",city:"Berliner Mauerweg",type:"Marathon",distance:"161 km",status:"confirmed",url:"https://s3asonarc.com/rennen/100-meilen-berlin-der-mauerweglauf-2027"},
  {id:"summer-half",date:"2027-08-29",name:"Berlin Summer Half",region:"Berlin",city:"Berlin-Charlottenburg",type:"Halbmarathon",distance:"21,1 km",status:"confirmed",url:"https://www.summerhalf.de/"},
  {id:"borsig",date:"2027-09-05",name:"Borsig Halbmarathon Reinickendorf",region:"Berlin",city:"Berlin-Reinickendorf",type:"Halbmarathon",distance:"5 / 10 / 21,1 km",status:"confirmed",url:"https://s3asonarc.com/rennen/borsig-halbmarathon-berlin-reinickendorf-2027"},
  {id:"wutzsee",date:"2027-09-11",name:"Wutzseelauf",region:"Brandenburg",city:"Lindow",type:"Lauf",distance:"0,6 bis 22 km",status:"confirmed",url:"https://sporteventmap.com/rennen/wutzseelauf"},
  {id:"scholle",date:"2027-09-11",name:"Scholle Natur Marathon",region:"Brandenburg",city:"Brandenburg an der Havel",type:"Marathon",distance:"21,1 / 31,7 / 42,2 km",status:"confirmed",url:"https://s3asonarc.com/rennen/scholle-natur-marathon-2027"},
  {id:"tierpark",date:"2027-09-11",endDate:"2027-09-12",name:"Volvo Tierparklauf",region:"Berlin",city:"Tierpark Berlin",type:"Lauf",distance:"Mehrere Distanzen",status:"confirmed",url:"https://www.berlin.de/special/sport-und-fitness/laufkalender/9414184-36032-volvo-tierparklauf.html"},
  {id:"eberswalde",date:"2027-09-12",name:"Eberswalder Stadtlauf",region:"Brandenburg",city:"Eberswalde",type:"Lauf",distance:"Mehrere Distanzen",status:"provisional",url:"https://s3asonarc.com/rennen/eberswalder-stadtlauf-2027"},
  {id:"b2run",date:null,year:2027,month:9,name:"B2Run Berlin",region:"Berlin",city:"Olympiastadion Berlin",type:"Lauf",distance:"Firmenlauf",status:"open",url:"https://s3asonarc.com/rennen/b2run-berlin-2027"},
  {id:"muddy",date:"2027-09-18",name:"Muddy Angel Run",region:"Berlin",city:"Berlin",type:"Hindernis",distance:"5 km",status:"confirmed",url:"https://www.berlin.de/special/sport-und-fitness/laufkalender/8309334-36032-muddy-angel-run.html"},
  {id:"obstacle",date:"2027-09-18",name:"Obstacle City Run",region:"Berlin",city:"Olympiapark Berlin",type:"Hindernis",distance:"Mehrere Distanzen",status:"confirmed",url:"https://www.berlin.de/special/sport-und-fitness/laufkalender/8309220-36032-obstacle-city-run.html"},
  {id:"zeuthen",date:"2027-09-19",name:"Zeuthener Jedermannslauf",region:"Brandenburg",city:"Eichwalde",type:"Lauf",distance:"0,4 bis 10 km",status:"confirmed",url:"https://sporteventmap.com/rennen/zeuthener-jedermannslauf-eichwalde"},
  {id:"werner",date:"2027-09-19",name:"Werner-Bünger-Gedenklauf",region:"Brandenburg",city:"Havelland",type:"Lauf",distance:"1 / 3 / 5,5 km",status:"confirmed",url:"https://sporteventmap.com/rennen/werner-bunger-gedenklauf-havelland"},
  {id:"kolberg",date:"2027-09-25",name:"Kolberger Berglauf",region:"Brandenburg",city:"Kolberg",type:"Trail",distance:"5 / 11,5 / 21,1 km",status:"provisional",url:"https://s3asonarc.com/rennen/kolberger-berglauf-2027"},
  {id:"marathon-5k",date:"2027-09-25",name:"5K und R5K Tour Finale",region:"Berlin",city:"Berlin-Mitte",type:"Lauf",distance:"5 km",status:"confirmed",url:"https://www.scc-events.com/kalender"},
  {id:"ber-marathon",date:"2027-09-26",name:"Generali Berlin-Marathon",region:"Berlin",city:"Berlin-Mitte",type:"Marathon",distance:"42,195 km",status:"confirmed",url:"https://www.generali-berlin-marathon.com/"},
  {id:"beetzsee",date:"2027-10-02",name:"Brandenburger Beetzseelauf",region:"Brandenburg",city:"Brandenburg an der Havel",type:"Halbmarathon",distance:"5 / 10 / 21,1 km",status:"provisional",url:"https://s3asonarc.com/rennen/brandenburger-beetzseelauf-2027"},
  {id:"great10k",date:"2027-10-10",name:"Berliner Morgenpost Great 10K",region:"Berlin",city:"Berlin",type:"Lauf",distance:"1,5 / 4,2 / 10 km",status:"provisional",url:"https://s3asonarc.com/rennen/berliner-morgenpost-great-10k-2027"},
  {id:"sportscheck",date:"2027-10-16",name:"SportScheck Run Berlin Night",region:"Berlin",city:"Tempelhofer Feld",type:"Halbmarathon",distance:"5 / 10 / 21,1 km",status:"confirmed",url:"https://www.berlin.de/special/sport-und-fitness/laufkalender/4532964-36032-stadtlauf-run-berlin.html"},
  {id:"branitz-herbst",date:"2027-10-23",name:"Branitzer Parklauf Herbst",region:"Brandenburg",city:"Cottbus",type:"Lauf",distance:"1 / 5 / 10 km",status:"provisional",url:"https://s3asonarc.com/rennen/branitzer-parklauf-herbst-2027"},
  {id:"mueggelsee",date:"2027-10-24",name:"Müggelsee-Halbmarathon",region:"Berlin",city:"Berlin-Köpenick",type:"Halbmarathon",distance:"5 / 10 / 21,1 km",status:"confirmed",url:"https://s3asonarc.com/rennen/mueggelsee-halbmarathon-2027"},
  {id:"lichterpaar",date:"2027-11-05",name:"Lichterpaarlauf",region:"Brandenburg",city:"Brandenburg an der Havel",type:"Lauf",distance:"Paarlauf",status:"provisional",url:"https://s3asonarc.com/rennen/lichterpaarlauf-2027"},
  {id:"scc-cross",date:"2027-11-06",name:"SCC Cross Country",region:"Berlin",city:"Berlin",type:"Trail",distance:"4 / 9 km",status:"provisional",url:"https://s3asonarc.com/rennen/scc-cross-country-2027"},
  {id:"bb-cross",date:"2027-11-13",name:"BBM/BM/BB Cross",region:"Berlin",city:"Berlin",type:"Trail",distance:"Crosslauf",status:"provisional",url:"https://s3asonarc.com/rennen/bbm-bm-bb-cross-2027"},
  {id:"polizei-nikolaus",date:"2027-12-03",name:"Nikolauscrosslauf der Polizei",region:"Berlin",city:"Berlin",type:"Trail",distance:"5 km",status:"provisional",url:"https://s3asonarc.com/rennen/nikolauscrosslauf-der-polizei-berlin-2027"},
  {id:"nikolaus",date:null,year:2027,month:12,name:"Berliner Nikolauslauf",region:"Berlin",city:"Schlachtensee",type:"Halbmarathon",distance:"Bis 21,1 km",status:"open",url:"https://www.berlin.de/special/sport-und-fitness/laufkalender/7779105-36032-berliner-nikolauslauf.html"},
  {id:"weissensee",date:"2027-12-05",name:"Weißenseer Cross",region:"Berlin",city:"Berlin-Weißensee",type:"Trail",distance:"1,6 / 3,2 / 12 km",status:"provisional",url:"https://s3asonarc.com/rennen/weissenseer-cross-2027"},
  {id:"bb-silvester",date:"2027-12-30",name:"Silvesterlauf Brandenburg",region:"Brandenburg",city:"Brandenburg an der Havel",type:"Lauf",distance:"2,5 / 5 / 10 km",status:"provisional",url:"https://s3asonarc.com/rennen/silvesterlauf-2027"},
  {id:"ber-silvester",date:"2027-12-31",name:"Berliner Silvesterlauf",region:"Berlin",city:"Berlin",type:"Lauf",distance:"4 / 6 / 10 km",status:"provisional",url:"https://s3asonarc.com/rennen/berliner-silvesterlauf-2027"},
  {id:"schloesser28",date:"2028-06-11",name:"ProPotsdam Schlösserlauf",region:"Brandenburg",city:"Potsdam",type:"Halbmarathon",distance:"10 / 21,1 km",status:"confirmed",url:"https://potsdam-schloesserlauf.de/details-zum-lauf/"}
];

const monthNames = ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
const monthShort = ["JAN","FEB","MÄR","APR","MAI","JUN","JUL","AUG","SEP","OKT","NOV","DEZ"];
const statusLabels = { confirmed:"Bestätigt", provisional:"Vorläufig", open:"Termin offen" };
const state = { query:"", year:"all", region:"all", type:"all", month:"all", status:"all", sort:"date", view:"cards", favoritesOnly:false };

const els = {
  grid: document.querySelector("#eventGrid"), tableWrap: document.querySelector("#eventListWrap"), tbody: document.querySelector("#eventTableBody"),
  empty: document.querySelector("#emptyState"), summary: document.querySelector("#resultSummary"), search: document.querySelector("#searchInput"),
  region: document.querySelector("#regionFilter"), type: document.querySelector("#typeFilter"), month: document.querySelector("#monthFilter"),
  status: document.querySelector("#statusFilter"), sort: document.querySelector("#sortSelect"), chips: document.querySelector("#activeFilters"),
  favNav: document.querySelector("#favoritesNav"), favCount: document.querySelector("#favoriteCount")
};

let favorites = new Set(JSON.parse(localStorage.getItem("pacefinder-favorites") || "[]"));

function parseLocalDate(value) {
  if (!value) return null;
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function eventYear(event) { return event.date ? parseLocalDate(event.date).getFullYear() : event.year; }
function eventMonth(event) { return event.date ? parseLocalDate(event.date).getMonth() + 1 : event.month; }
function dateLabel(event, compact = false) {
  if (!event.date) return "Termin offen";
  const start = parseLocalDate(event.date);
  const end = parseLocalDate(event.endDate);
  const format = new Intl.DateTimeFormat("de-DE", compact ? {day:"2-digit",month:"2-digit",year:"numeric"} : {day:"2-digit",month:"long",year:"numeric"});
  if (!end) return format.format(start);
  return `${format.format(start)} – ${format.format(end)}`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"})[char]);
}

function normalized(value) { return value.toLocaleLowerCase("de-DE").normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }

function filteredEvents() {
  const query = normalized(state.query.trim());
  return events.filter(event => {
    if (state.favoritesOnly && !favorites.has(event.id)) return false;
    if (state.year !== "all" && eventYear(event) !== Number(state.year)) return false;
    if (state.region !== "all" && event.region !== state.region) return false;
    if (state.type !== "all" && event.type !== state.type) return false;
    if (state.month !== "all" && eventMonth(event) !== Number(state.month)) return false;
    if (state.status !== "all" && event.status !== state.status) return false;
    if (query && !normalized(`${event.name} ${event.city} ${event.region} ${event.type} ${event.distance}`).includes(query)) return false;
    return true;
  }).sort((a,b) => {
    if (state.sort === "name") return a.name.localeCompare(b.name, "de");
    if (state.sort === "region") return a.region.localeCompare(b.region, "de") || a.name.localeCompare(b.name, "de");
    const aDate = a.date || `${a.year}-${String(a.month).padStart(2,"0")}-99`;
    const bDate = b.date || `${b.year}-${String(b.month).padStart(2,"0")}-99`;
    return aDate.localeCompare(bDate) || a.name.localeCompare(b.name, "de");
  });
}

function dateTile(event) {
  if (!event.date) return `<div class="date-tile open"><span class="month">${monthShort[event.month - 1]}</span><span class="day">OFFEN</span></div>`;
  const date = parseLocalDate(event.date);
  return `<div class="date-tile"><span class="month">${monthShort[date.getMonth()]}</span><span class="day">${String(date.getDate()).padStart(2,"0")}</span></div>`;
}

function favoriteButton(event, className = "favorite-button") {
  const active = favorites.has(event.id);
  return `<button class="${className}${active ? " active" : ""}" type="button" data-favorite="${event.id}" aria-pressed="${active}" aria-label="${active ? "Aus Favoriten entfernen" : "Zu Favoriten hinzufügen"}">♥</button>`;
}

function cardTemplate(event) {
  return `<article class="event-card" data-id="${event.id}">
    <div class="card-top">${dateTile(event)}${favoriteButton(event)}</div>
    <h3>${escapeHtml(event.name)}</h3>
    <p class="event-location">${escapeHtml(event.city)} · ${escapeHtml(event.region)}</p>
    <div class="event-tags"><span class="tag">${escapeHtml(event.type)}</span><span class="status ${event.status}">${statusLabels[event.status]}</span></div>
    <div class="card-footer"><a class="event-link" href="${event.url}" target="_blank" rel="noopener noreferrer">Event öffnen</a><span class="distance">${escapeHtml(event.distance)}</span></div>
  </article>`;
}

function rowTemplate(event) {
  return `<tr><td>${dateLabel(event, true)}</td><td class="table-event">${escapeHtml(event.name)}</td><td>${escapeHtml(event.city)}<br><small>${escapeHtml(event.region)}</small></td><td>${escapeHtml(event.type)}<br><small>${escapeHtml(event.distance)}</small></td><td><span class="status ${event.status}">${statusLabels[event.status]}</span></td><td><div class="table-actions">${favoriteButton(event,"mini-button")}<a class="mini-button" href="${event.url}" target="_blank" rel="noopener noreferrer" aria-label="Eventseite öffnen">↗</a></div></td></tr>`;
}

function render() {
  const list = filteredEvents();
  const before = cardPositions();
  els.grid.innerHTML = list.map(cardTemplate).join("");
  els.tbody.innerHTML = list.map(rowTemplate).join("");
  els.summary.textContent = `${list.length} von ${events.length} Veranstaltungen`;
  const noResults = list.length === 0;
  els.empty.hidden = !noResults;
  els.grid.hidden = noResults || state.view !== "cards";
  els.tableWrap.hidden = noResults || state.view !== "list";
  els.favCount.textContent = favorites.size;
  els.favNav.setAttribute("aria-pressed", String(state.favoritesOnly));
  renderChips();
  animateCards(before);
}

function renderChips() {
  const chips = [];
  if (state.query) chips.push(["query", `Suche: ${state.query}`]);
  if (state.year !== "all") chips.push(["year", state.year]);
  if (state.region !== "all") chips.push(["region", state.region]);
  if (state.type !== "all") chips.push(["type", state.type]);
  if (state.month !== "all") chips.push(["month", monthNames[Number(state.month)-1]]);
  if (state.status !== "all") chips.push(["status", statusLabels[state.status]]);
  if (state.favoritesOnly) chips.push(["favoritesOnly", "Nur Favoriten"]);
  els.chips.innerHTML = chips.map(([key,label]) => `<span class="filter-chip">${escapeHtml(label)}<button type="button" data-clear="${key}" aria-label="Filter ${escapeHtml(label)} entfernen">×</button></span>`).join("");
}

function setSelect(key, value) {
  state[key] = value;
  if (els[key]) els[key].value = value;
}

function clearFilter(key) {
  if (key === "query") { state.query = ""; els.search.value = ""; }
  else if (key === "favoritesOnly") state.favoritesOnly = false;
  else if (key === "year") { state.year = "all"; document.querySelectorAll(".year-button").forEach(button => button.classList.toggle("active", button.dataset.year === "all")); }
  else setSelect(key, "all");
  render();
}

function resetAll() {
  Object.assign(state,{query:"",year:"all",region:"all",type:"all",month:"all",status:"all",sort:"date",favoritesOnly:false});
  els.search.value = ""; els.region.value = els.type.value = els.month.value = els.status.value = "all"; els.sort.value = "date";
  document.querySelectorAll(".year-button").forEach(button => button.classList.toggle("active", button.dataset.year === "all"));
  render();
}

function toggleFavorite(id) {
  favorites.has(id) ? favorites.delete(id) : favorites.add(id);
  localStorage.setItem("pacefinder-favorites", JSON.stringify([...favorites]));
  const inTable = document.activeElement?.classList.contains("mini-button");
  render();
  // render() baut die Karten neu auf: Fokus zurückgeben und das Herz kurz aufspringen lassen
  const button = (inTable ? els.tbody : els.grid).querySelector(`[data-favorite="${id}"]`);
  if (button) { button.focus({preventScroll:true}); if (favorites.has(id)) button.classList.add("pop"); }
  updateCountdown();
  if (favorites.has(id)) cheerFavorite(events.find(event => event.id === id));
}

function renderFeatured() {
  const ids = ["ber-hm","ber-marathon","schloesser28"];
  const selected = ids.map(id => events.find(event => event.id === id));
  document.querySelector("#featuredGrid").innerHTML = selected.map((event,index) => `<a class="feature-card" data-reveal style="--delay:${index / 10}s" href="${event.url}" target="_blank" rel="noopener noreferrer"><span class="feature-ordinal">0${index+1} · ${event.region.toUpperCase()}</span><h3>${escapeHtml(event.name)}</h3><div class="feature-art"></div><div class="feature-meta"><span class="feature-date">${dateLabel(event)}</span><span class="feature-distance">${escapeHtml(event.distance.split("/").at(-1).trim())}</span></div></a>`).join("");
}

/* ---------- Persönliches für Caroline ---------- */

const quotes = [
  "Der schwerste Schritt ist der vor die Haustür. Den schaffst du, Caroline.",
  {lang:"ar", text:"خطوة بخطوة يا حفصة، ستصلين إلى هدفكِ."},
  "Du musst nicht schnell sein. Du musst nur losgehen.",
  "Jeder Kilometer heute macht den Renntag leichter.",
  "Langsam ist auch ein Tempo. Und es bringt dich ins Ziel.",
  "Caroline, du bist stärker als die Stimme, die umdrehen will.",
  "Ein ruhiger Lauf zählt genauso wie ein schneller.",
  {lang:"ar", text:"أنتِ أقوى مما تظنين يا حفصة."},
  "Atme. Lächle. Noch ein Kilometer.",
  "Die Ziellinie weiß noch nicht, dass du kommst. Überrasch sie.",
  "Pausen gehören zum Training. Aufgeben nicht.",
  "Lauf für das Gefühl danach, Caroline."
];

const byId = id => document.getElementById(id);
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const easeOut = "cubic-bezier(.2,.8,.2,1)";

const revealObserver = !reducedMotion && "IntersectionObserver" in window
  ? new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      revealObserver.unobserve(entry.target);
    }), {rootMargin:"0px 0px -6% 0px"})
  : null;

function revealOnScroll(element) {
  if (!revealObserver) return;
  element.classList.add("reveal");
  revealObserver.observe(element);
}

function cardPositions() {
  if (!revealObserver) return new Map();
  return new Map([...els.grid.children]
    .filter(card => !card.classList.contains("reveal") || card.classList.contains("in"))
    .map(card => [card.dataset.id, card.getBoundingClientRect()]));
}

// Karten, die schon zu sehen waren, gleiten an ihren neuen Platz. Neue Karten blenden beim Scrollen ein.
function animateCards(before) {
  if (!revealObserver || els.grid.hidden) return;
  const moves = [];
  [...els.grid.children].forEach((card, index) => {
    const old = before.get(card.dataset.id);
    if (!old || !old.width) {
      card.style.setProperty("--delay", `${index % 3 * .07}s`);
      revealOnScroll(card);
      return;
    }
    const now = card.getBoundingClientRect();
    const near = rect => rect.bottom > -200 && rect.top < innerHeight + 200;
    const x = old.left - now.left, y = old.top - now.top;
    if ((x || y) && near(now) && near(old)) moves.push([card, x, y]);
  });
  moves.forEach(([card, x, y]) => card.animate([{transform:`translate(${x}px, ${y}px)`},{transform:"none"}], {duration:380,easing:easeOut}));
}

function greetCaroline() {
  const hour = new Date().getHours();
  byId("helloTime").textContent = hour >= 5 && hour < 11 ? "Guten Morgen," : hour >= 11 && hour < 18 ? "Guten Tag," : hour >= 18 && hour < 23 ? "Guten Abend," : "Hallo,";
  if (localStorage.getItem("pacefinder-visited")) byId("helloVisit").textContent = "Schön, dass du wieder da bist.";
  localStorage.setItem("pacefinder-visited", "1");
}

function daysUntil(event) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((parseLocalDate(event.date) - today) / 86400000);
}

function nextEvent() {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const upcoming = events.filter(event => event.date && parseLocalDate(event.endDate || event.date) >= today).sort((a,b) => a.date.localeCompare(b.date));
  const favorite = upcoming.find(event => favorites.has(event.id));
  return { event: favorite || upcoming[0], isFavorite: Boolean(favorite) };
}

function countdownCheer(days, isFavorite) {
  if (!isFavorite) return "Tippe bei einem Lauf auf das Herz, dann zählt der Countdown für dein eigenes Ziel.";
  if (days <= 0) return "Heute ist dein Tag, Caroline. Genieß jeden Meter!";
  if (days === 1) return "Morgen geht es los, Caroline. Leg schon mal die Schuhe bereit!";
  if (days <= 7) return "Locker bleiben, gut schlafen, Vorfreude genießen.";
  if (days <= 21) return "Bald ist es so weit. Bleib dran, Caroline!";
  if (days <= 60) return "Jetzt zählt jeder ruhige Kilometer, Caroline.";
  return "Du hast genug Zeit, um in Ruhe aufzubauen. Ein Lauf nach dem anderen, Caroline.";
}

function setText(id, value) {
  const element = byId(id);
  if (element.textContent !== String(value)) element.textContent = value;
}

function updateCountdown() {
  const { event, isFavorite } = nextEvent();
  if (!event) {
    setText("countKicker", "Countdown");
    setText("countName", "Die nächste Saison kommt bestimmt.");
    setText("countMeta", "Im Kalender stehen gerade keine kommenden Termine.");
    byId("countDigits").hidden = byId("countLink").hidden = true;
    setText("countCheer", "");
    return;
  }
  const days = daysUntil(event);
  const left = Math.max(0, Math.floor((parseLocalDate(event.date) - new Date()) / 1000));
  const wholeDays = Math.floor(left / 86400);
  const pad = value => String(value).padStart(2, "0");
  setText("countKicker", isFavorite ? "Dein nächstes Ziel" : "Nächster Lauf im Kalender");
  setText("countName", days <= 0 ? `Heute: ${event.name}` : event.name);
  setText("countMeta", `${dateLabel(event)}${event.status === "provisional" ? " (vorläufig)" : ""} · ${event.city} · ${event.distance}`);
  byId("countDigits").hidden = days <= 0;
  setText("countDays", wholeDays);
  setText("countDaysLabel", wholeDays === 1 ? "Tag" : "Tage");
  setText("countHours", pad(Math.floor(left % 86400 / 3600)));
  setText("countMinutes", pad(Math.floor(left % 3600 / 60)));
  setText("countSeconds", pad(left % 60));
  setText("countCheer", countdownCheer(days, isFavorite));
  byId("countLink").href = event.url;
}

function startCountdown() {
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

function startQuotes() {
  const stack = byId("quoteStack"), pause = byId("quotePause");
  let index = Math.floor(Date.now() / 86400000) % quotes.length;
  let timer = null;
  stack.innerHTML = quotes.map(quote => quote.lang ? `<p lang="${quote.lang}" dir="rtl">${escapeHtml(quote.text)}</p>` : `<p>${escapeHtml(quote)}</p>`).join("");
  const show = next => {
    stack.children[index].classList.remove("active");
    index = next % quotes.length;
    stack.children[index].classList.add("active");
  };
  const setRunning = running => {
    clearInterval(timer);
    timer = running ? setInterval(() => { if (!document.hidden) show(index + 1); }, 9000) : null;
    stack.setAttribute("aria-live", running ? "off" : "polite");
    pause.textContent = running ? "Wechsel pausieren" : "Wechsel starten";
  };
  show(index);
  setRunning(!reducedMotion);
  pause.addEventListener("click", () => setRunning(timer === null));
  byId("quoteNext").addEventListener("click", () => { show(index + 1); if (timer !== null) setRunning(true); });
}

function countUpStats() {
  if (reducedMotion) return;
  document.querySelectorAll(".hero-stats dt").forEach(element => {
    const target = Number(element.textContent), start = performance.now() + 600;
    const step = now => {
      const progress = Math.min(1, Math.max(0, (now - start) / 900));
      element.textContent = Math.round(target * (1 - (1 - progress) ** 3));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

let toastTimer;
function cheerFavorite(event) {
  const days = event.date ? daysUntil(event) : null;
  const rest = days === null ? "Der Termin steht noch aus." : days > 1 ? `Noch ${days} Tage, Caroline!` : days === 1 ? "Morgen geht es los, Caroline!" : days === 0 ? "Heute ist es so weit, Caroline!" : "";
  const toast = byId("toast");
  toast.textContent = `${event.name} ist gemerkt. ${rest}`.trim();
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 4000);
}

function init() {
  monthNames.forEach((name,index) => els.month.insertAdjacentHTML("beforeend", `<option value="${index+1}">${name}</option>`));
  document.querySelector("#totalStat").textContent = events.length;
  document.querySelector("#halfStat").textContent = events.filter(event => event.type === "Halbmarathon").length;
  document.querySelector("#duathlonStat").textContent = events.filter(event => event.type === "Duathlon").length;
  renderFeatured();
  render();
  document.querySelectorAll("[data-reveal]").forEach(revealOnScroll);
  greetCaroline();
  startCountdown();
  startQuotes();
  countUpStats();

  els.search.addEventListener("input", event => { state.query = event.target.value; render(); });
  [[els.region,"region"],[els.type,"type"],[els.month,"month"],[els.status,"status"],[els.sort,"sort"]].forEach(([element,key]) => element.addEventListener("change", event => { state[key] = event.target.value; render(); }));
  document.querySelectorAll(".year-button").forEach(button => button.addEventListener("click", () => { state.year = button.dataset.year; document.querySelectorAll(".year-button").forEach(item => item.classList.toggle("active", item === button)); render(); }));
  document.querySelectorAll(".view-button").forEach(button => button.addEventListener("click", () => { state.view = button.dataset.view; document.querySelectorAll(".view-button").forEach(item => item.classList.toggle("active", item === button)); render(); }));
  document.addEventListener("click", event => {
    const fav = event.target.closest("[data-favorite]"); if (fav) toggleFavorite(fav.dataset.favorite);
    const chip = event.target.closest("[data-clear]"); if (chip) clearFilter(chip.dataset.clear);
  });
  els.favNav.addEventListener("click", () => { state.favoritesOnly = !state.favoritesOnly; document.querySelector("#events").scrollIntoView(); render(); });
  document.querySelector("#showConfirmed").addEventListener("click", () => { resetAll(); state.status = "confirmed"; els.status.value = "confirmed"; document.querySelector("#events").scrollIntoView(); render(); });
  document.querySelector("#resetFilters").addEventListener("click", resetAll);
}

init();
