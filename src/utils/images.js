/**
 * Image helpers. Every component goes through these helpers, so a photo ID can be
 *  - a Pexels photo:   'px:3601425'  or  'px:52526/sign-places-travel-information-52526.jpeg'
 *  - an Unsplash photo: 'photo-1561359313-0639aad49ca6'
 * Both CDNs resize on the edge and serve WebP/AVIF automatically (Pexels: auto=compress,
 * Unsplash: auto=format). All photos are free to use (Pexels Licence / Unsplash Licence).
 */
const WIDTHS = [400, 640, 960, 1280, 1600, 1920];

const isPexels = (id) => typeof id === 'string' && id.startsWith('px:');

export const pexels = (id, w = 1200, h) => {
  const [num, file] = id.slice(3).split('/');
  const name = file || `pexels-photo-${num}.jpeg`;
  return `https://images.pexels.com/photos/${num}/${name}?auto=compress&cs=tinysrgb&w=${w}${h ? `&h=${h}&fit=crop` : ''}&dpr=1`;
};

/** Resolve any photo ID to a CDN URL at the requested width (and optional crop height). */
export const imgUrl = (id, w = 1200, q = 70, h) =>
  isPexels(id)
    ? pexels(id, w, h)
    : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=${q}`;

/** Kept for existing imports (OG images, schema): resolves Pexels and Unsplash IDs alike. */
export const unsplash = imgUrl;

export const srcSetFor = (id, maxW = 1920, q = 70, ratio) =>
  WIDTHS.filter((w) => w <= maxW)
    .map((w) => `${imgUrl(id, w, q, ratio ? Math.round(w * ratio) : undefined)} ${w}w`)
    .join(', ');

export const flagUrl = (iso, w = 80) => `https://flagcdn.com/w${w}/${iso.toLowerCase()}.png`;
export const flagSrcSet = (iso) => `${flagUrl(iso, 40)} 40w, ${flagUrl(iso, 80)} 80w, ${flagUrl(iso, 160)} 160w`;

/** Curated, verified photo IDs (all Unsplash). */
export const PHOTOS = {
  heroAirplane: 'px:14482714', // Pexels — airplane wing at sunset above the clouds
  heroMaldives: 'px:3601425', // Pexels (asadphoto) — aerial view of an island resort, Maldives
  maldivesDock: 'px:247447', // Pexels — wooden dock leading to a tropical resort
  singapore: 'px:15480459', // Pexels — Marina Bay Sands lit up at sunset, Singapore
  greece: 'px:13650553', // Pexels (Oliver Lok) — Santorini sunset from a patio
  greeceOia: 'photo-1580502304784-8985b7eb7260',
  bhutan: 'photo-1578556881786-851d4b79cb73',
  india: 'photo-1564507592333-c60657eea523',
  malaysia: 'photo-1596422846543-75c6fc197f07',
  serbia: 'photo-1608816747977-4d303f476571',
  mahabaleshwar: 'photo-1579609424835-16beba97e3c2',
  mahabaleshwarHills: 'photo-1600251869898-96138e5e3ad4',
  mahabaleshwarLake: 'photo-1579609838707-12cd362e2597',
  sahyadriFalls: 'photo-1625911735930-751d496a00b4',
  lonavalaValley: 'photo-1689172324767-f180880ccdec',
  lonavalaRoad: 'photo-1618805714320-f8825019c1be',
  lonavalaGreen: 'photo-1589286875480-743411b84f53',
  lonavalaCliff: 'photo-1557919671-63a025c95782',
  passportStamps: 'px:4922086', // Pexels — hand holding an open passport full of stamps
  passportHands: 'px:9523357', // Pexels — passport and boarding passes in hand
  passportPaper: 'px:4922356', // Pexels — open passport with travel stamps at an airport
  cruise: 'px:2852124', // Pexels — luxury cruise ship at sea, pool deck and ocean
  cruiseDay: 'photo-1599640842225-85d111c60e6b',
  airplaneWindow: 'px:3374249', // Pexels — airplane window view of the wing above the clouds
  airplaneSky: 'px:14482714', // Pexels — airplane wing at sunset above the clouds
  hotelPool: 'px:258154', // Pexels — tropical resort pool with palms at dusk
  hotelPalms: 'photo-1549294413-26f195200c16',
  businessAirport: 'photo-1504150558240-0b4fd8946624',
  businessTerminal: 'photo-1532968899863-5b52ef155913',
  travellerLuggage: 'photo-1530521954074-e64f6810b32d',
  dubai: 'px:34025535', // Pexels — Burj Khalifa and the Dubai skyline at sunrise
  dubaiBurjAlArab: 'px:26838202', // Pexels — Burj Al Arab framed by city streets
  europe: 'photo-1467269204594-9661b134dd2b',
  venice: 'photo-1523906834658-6e24ef2386f9',
  mapPlanning: 'px:34104803', // Pexels — trip planning with a globe, tablet and passports
  bucketList: 'photo-1484480974693-6ca0a78fb36b',
  roadTrip: 'photo-1469854523086-cc02fe5d8800',
  roadCar: 'photo-1572401611152-cf63d874b019',
  mapHands: 'photo-1504598318550-17eba1008a68',
  friendsGroup: 'photo-1539635278303-d4002c07eae3',
  sunsetFriends: 'photo-1511632765486-a01980e01a18',
  mountainGroup: 'photo-1506869640319-fe1a24fd76dc',
  cappadocia: 'photo-1530789253388-582c481c54b0',
  officeTeam: 'photo-1758518730083-4c12527b6742', // business team meeting at a conference table (Vitaly Gariev, Unsplash License)
  boardMeeting: 'photo-1758518731457-5ef826b75b3b', // business professionals in a meeting (Vitaly Gariev, Unsplash License)
  // HD picks (Dec 2026, all free Unsplash License)
  honeymoonGlow: 'photo-1591969851586-adbbd4accf81', // couple embracing against golden light over water
  familyShore: 'photo-1475503572774-15a45e5d60b9', // man, woman and child holding hands on the seashore
  groupSummit: 'photo-1506869640319-fe1a24fd76dc', // silhouette of six friends on a mountain top
  conferenceStage: 'photo-1587825140708-dfaf72ae4b04', // speaker addressing a large conference audience
  schoolGroup: 'photo-1569173675610-42c361a86e37', // group of boys in blue school uniforms
  udaipurPalace: 'photo-1695956353120-54ce5e91632b', // City Palace on Lake Pichola, Udaipur, golden hour
  indianCouple: 'photo-1630526720753-aa4e71acf67d', // couple in traditional Indian attire by a river
  goaBeachHuts: 'photo-1614082242765-7c98ca0f3df3', // colourful beach huts and palms, Goa
  ladakhRide: 'photo-1581793745862-99fde7fa73d2', // motorcycle on a mountain road, Ladakh
  mumbaiSeaLink: 'photo-1569758267239-d08deb78bb1a', // Bandra–Worli Sea Link and Mumbai skyline
  redFort: 'photo-1519955266818-0231b63402bc', // arched pavilion at the Red Fort, Delhi
  hawaMahal: 'photo-1477587458883-47145ed94245', // horses passing Hawa Mahal, Jaipur
  tajMahal: 'photo-1564507592333-c60657eea523', // Taj Mahal, Agra
  keralaHouseboat: 'photo-1593693411515-c20261bcad6e', // houseboat on Alappuzha backwaters
  lakeBraies: 'photo-1476514525535-07fb3b4ae5f1',
  tropicalBeach: 'px:5007437', // Pexels (Jess Vide) — tropical beach with palms and clear water
  mountainLake: 'photo-1501785888041-af3ef285b470',
  planeSky: 'px:34885871', // Pexels — passenger jet in flight over Pune
  luxuryResort: 'px:3011575', // Pexels — modern resort with a pool surrounded by palms
  trainJourney: 'photo-1474487548417-781cb71495f3',
  carRoad: 'photo-1449965408869-eaa3f722e40d',
  friendsFun: 'photo-1539635278303-d4002c07eae3',
  friendsWall: 'photo-1529156069898-49953e39b3ac',
  familyBeach: 'photo-1597524678053-5e6fef52d8a3',
  coupleSunset: 'photo-1615966650071-855b15f29ad1',
  airportTraveller: 'photo-1504150558240-0b4fd8946624',
  studentGroup: 'photo-1594608661623-aa0bd3a69d98',
  gangesLamps: 'photo-1705952484283-19c31e37e0e4',
  ghatBoats: 'px:31660221', // Pexels — travellers on a boat on the Ganges with the ghats behind
  varanasiGhats: 'px:18435639', // Pexels — colourful boats docked by the ancient ghats, Varanasi
  varanasiAarti: 'photo-1627894483216-2138af692e32',
  varanasiNight: 'photo-1599831069477-b2acdc0bcb91',
  // Pexels HD picks (Dec 2026, free Pexels Licence) — https://www.pexels.com/search/vacation%20destination/
  islandAerial: 'px:3601425', // aerial view of a beautiful island resort
  overwaterVillas: 'px:6356286', // beach with overwater bungalows
  maldivesBeach: 'px:9080955', // tropical beach, North Province, Maldives
  boardwalkBeach: 'px:9482122', // wooden boardwalk to a sandy beach
  resortPier: 'px:33672684', // scenic wooden pier leading to a beach resort
  resortAerial: 'px:11227590', // aerial view of a tropical beach with umbrellas
  palmLoungers: 'px:33705115', // paradise beach with palms and sun loungers
  poolPinkHouse: 'px:297984', // tropical resort poolside
  parthenon: 'px:14198945', // Parthenon columns, Athens
  santoriniSunset: 'px:13650553', // Santorini sunset from a patio
  lakesidePier: 'px:35465873', // couple at a lakeside pier at sunset
  mapTraveller: 'px:346814', // traveller pointing at a map
  signpost: 'px:52526/sign-places-travel-information-52526.jpeg', // wooden destination signpost
  dubaiMarina: 'px:19612315', // yachts in Dubai Marina in morning light
  singaporeNight: 'px:18662417', // Marina Bay Sands skyline at night
  gardensByTheBay: 'px:19149724', // Supertrees at night, Singapore
  passportSuitcase: 'px:14555268', // passport and suitcase
  passportTickets: 'px:4452530', // passport, camera, phone and tickets
  wingSunset: 'px:14482714', // airplane wing at sunset over clouds
  resortPoolDusk: 'px:258154', // resort pool with palms at dusk
  heritageHotel: 'px:33803734', // heritage hotel corridor, Bikaner
  varanasiSunset: 'px:8112519', // Varanasi ghats at sunset
  varanasiTemple: 'px:16747088', // temple on the Ganges bank at sunrise
  varanasiWaterfront: 'px:12112985', // waterfront ghats along the Ganges
};