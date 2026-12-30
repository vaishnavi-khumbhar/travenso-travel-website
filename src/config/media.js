/**
 * Cinematic video library — all clips are free Pexels videos (Pexels Licence:
 * free for commercial use, no attribution required). Each entry links to its
 * Pexels page so the source is easy to verify or swap.
 *
 * `src`    direct MP4 from the Pexels CDN (exact file published by Pexels)
 * `poster` Pexels still of the same clip — shown instantly, and on its own when
 *          the visitor prefers reduced motion or has data-saver switched on.
 *
 * To self-host later: save the file as public/videos/<key>.mp4 and put
 * '/videos/<key>.mp4' first in `src` (an array is tried in order).
 */
const poster = (id, slug) => `https://images.pexels.com/videos/${id}/${slug}.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1`;

export const VIDEOS = {
  /* ---- handshake (About hero) — Pexels 6931109 "Handshake of business partners".
     Pexels names files by frame rate, so the common HD variants are listed; the browser plays the first that loads.
     Verify on the page below and keep only the working file (or self-host it as /videos/handshake.mp4). ---- */
  handshake: {
    src: [
      'https://videos.pexels.com/video-files/6931109/6931109-hd_1920_1080_25fps.mp4',
      'https://videos.pexels.com/video-files/6931109/6931109-hd_1920_1080_30fps.mp4',
      'https://videos.pexels.com/video-files/6931109/6931109-hd_1920_1080_24fps.mp4',
      'https://videos.pexels.com/video-files/6931109/6931109-uhd_2560_1440_25fps.mp4',
    ],
    poster: 'https://images.pexels.com/videos/6931109/pexels-photo-6931109.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1',
    label: 'Business partners shaking hands',
    page: 'https://www.pexels.com/video/handshake-of-business-partners-6931109/',
  },
  /* ---- landscape 16:9 ---- */
  islands: {
    src: 'https://videos.pexels.com/video-files/6983517/6983517-hd_1920_1080_24fps.mp4',
    poster: poster(6983517, 'beach-beach-background-beach-island-drone-6983517'),
    label: 'Aerial view of tropical islands with beach huts',
    page: 'https://www.pexels.com/video/tropical-islands-with-huts-6983517/',
  },
  santoriniOia: {
    src: 'https://videos.pexels.com/video-files/20591098/20591098-hd_1920_1080_30fps.mp4',
    poster: poster(20591098, 'caldera-drone-greece-oia-20591098'),
    label: 'Drone panorama of Oia above the Santorini caldera',
    page: 'https://www.pexels.com/video/panorama-view-oia-santorini-20591098/',
  },
  beachSunset: {
    src: 'https://videos.pexels.com/video-files/10432865/10432865-hd_1920_1080_24fps.mp4',
    poster: poster(10432865, 'beach-cuba-oceanshore-timelapse-sunset-10432865'),
    label: 'Hyperlapse along a tropical beach at sunset',
    page: 'https://www.pexels.com/video/hyperlapse-of-tropical-beach-10432865/',
  },
  santoriniFira: {
    src: 'https://videos.pexels.com/video-files/20398401/20398401-hd_1920_1080_30fps.mp4',
    poster: poster(20398401, 'fira-santorini-20398401'),
    label: 'Drone flight over Fira, Santorini',
    page: 'https://www.pexels.com/video/fira-drone-flight-20398401/',
  },
  resortAerial: {
    src: 'https://videos.pexels.com/video-files/9432066/9432066-uhd_2560_1440_24fps.mp4',
    poster: poster(9432066, 'aerial-aqua-beach-building-9432066'),
    label: 'Aerial footage of a beach resort',
    page: 'https://www.pexels.com/video/aerial-footage-of-a-beach-resort-9432066/',
  },
  paradiseBeach: {
    src: 'https://videos.pexels.com/video-files/16435104/16435104-uhd_2560_1440_30fps.mp4',
    poster: poster(16435104, 'air-travel-beach-beach-bar-beach-hut-16435104'),
    label: 'Drone view of a paradise beach',
    page: 'https://www.pexels.com/video/vista-de-um-drone-da-praia-paradisiaca-16435104/',
  },
  snowMountains: {
    src: 'https://videos.pexels.com/video-files/28638515/12438509_2560_1440_24fps.mp4',
    poster: 'https://images.pexels.com/videos/28638515/pexels-photo-28638515.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1',
    label: 'Aerial view of snowy mountains',
    page: 'https://www.pexels.com/video/stunning-aerial-view-of-snowy-mountains-28638515/',
  },
  cruise: {
    src: 'https://videos.pexels.com/video-files/15366242/15366242-uhd_2560_1440_24fps.mp4',
    poster: poster(15366242, 'cruising-drone-camera-puerto-rico-ship-15366242'),
    label: 'Drone video of a cruise ship near the coast',
    page: 'https://www.pexels.com/video/drone-video-of-a-cruise-ship-near-the-coast-of-puerto-rico-15366242/',
  },
  cruiseOpenSea: {
    src: 'https://videos.pexels.com/video-files/34917340/14791038_2560_1440_30fps.mp4',
    poster: poster(34917340, 'aerial-aerial-by-drone-cruising-ship-34917340'),
    label: 'Aerial view of a cruise ship at sea',
    page: 'https://www.pexels.com/video/stunning-aerial-view-of-cruise-ship-at-sea-34917340/',
  },
  flightSunset: {
    src: 'https://videos.pexels.com/video-files/3740041/3740041-uhd_2560_1440_24fps.mp4',
    poster: 'https://images.pexels.com/videos/3740041/pexels-photo-3740041.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1',
    label: 'Sunset seen from an airplane in flight',
    page: 'https://www.pexels.com/video/view-of-sunset-from-an-airplane-in-flight-3740041/',
  },

  /* ---- more landscape clips (one per page section, no repeats) ---- */
  planeLanding: {
    src: 'https://videos.pexels.com/video-files/32146531/13706085_2560_1440_30fps.mp4',
    poster: poster(32146531, 'airplanes-airports-china-southern-heathrow-airport-32146531'),
    label: 'Airplane landing at Heathrow airport',
    page: 'https://www.pexels.com/video/airplane-landing-at-heathrow-airport-32146531/',
  },
  airportTerminal: {
    src: 'https://videos.pexels.com/video-files/37130584/15730044_2560_1440_24fps.mp4',
    poster: poster(37130584, 'pexels-photo-37130584'),
    label: 'Busy airport terminal with travellers',
    page: 'https://www.pexels.com/video/busy-airport-terminal-with-people-traveling-37130584/',
  },
  planeTakeoff: {
    src: 'https://videos.pexels.com/video-files/3723453/3723453-uhd_2732_1440_24fps.mp4',
    poster: poster(3723453, 'pexels-photo-3723453'),
    label: 'A plane taking off',
    page: 'https://www.pexels.com/video/footage-of-the-plane-taking-off-3723453/',
  },
  oceanAerial: {
    src: 'https://videos.pexels.com/video-files/9806390/9806390-uhd_2560_1440_25fps.mp4',
    poster: poster(9806390, 'pexels-photo-9806390'),
    label: 'Aerial view of ocean waves',
    page: 'https://www.pexels.com/video/aerial-view-of-waves-9806390/',
  },
  oceanSunset: {
    src: 'https://videos.pexels.com/video-files/41277914/17685674_2560_1440_50fps.mp4',
    poster: poster(41277914, 'pexels-photo-41277914'),
    label: 'Ocean waves at sunset',
    page: 'https://www.pexels.com/video/serene-ocean-waves-at-sunset-41277914/',
  },
  desertDunes: {
    src: 'https://videos.pexels.com/video-files/14869897/14869897-uhd_2560_1440_24fps.mp4',
    poster: poster(14869897, 'pexels-photo-14869897'),
    label: 'Drone view of sand dunes',
    page: 'https://www.pexels.com/video/drone-video-of-sand-dunes-in-a-vast-arid-landscape-14869897/',
  },
  desertSunset: {
    src: 'https://videos.pexels.com/video-files/2055056/2055056-hd_1920_802_25fps.mp4',
    poster: 'https://images.pexels.com/videos/2055056/free-video-2055056.jpg?auto=compress&cs=tinysrgb&w=1920&dpr=1',
    label: 'Desert at sunset',
    page: 'https://www.pexels.com/video/a-desert-with-view-of-sunset-2055056/',
  },
  tajMahal: {
    src: 'https://videos.pexels.com/video-files/34379970/14564702_2560_1440_30fps.mp4',
    poster: poster(34379970, 'pexels-photo-34379970'),
    label: 'The Taj Mahal in Agra, India',
    page: 'https://www.pexels.com/video/majestic-view-of-the-taj-mahal-in-agra-india-34379970/',
  },
  riceTerraces: {
    src: 'https://videos.pexels.com/video-files/6989124/6989124-hd_1920_1080_25fps.mp4',
    poster: poster(6989124, 'pexels-photo-6989124'),
    label: 'Drone footage of rice terraces',
    page: 'https://www.pexels.com/video/drone-footage-of-rice-terraces-during-daytime-6989124/',
  },
  riceFields: {
    src: 'https://videos.pexels.com/video-files/6989017/6989017-hd_1920_1080_25fps.mp4',
    poster: poster(6989017, 'pexels-photo-6989017'),
    label: 'Drone footage of green rice fields',
    page: 'https://www.pexels.com/video/drone-footage-of-rice-fields-6989017/',
  },
  countryRoad: {
    src: 'https://videos.pexels.com/video-files/7142972/7142972-uhd_2560_1440_24fps.mp4',
    poster: poster(7142972, 'aerial-footage-desert-dji-mavic-mini-las-vegas-7142972'),
    label: 'Drone footage of an open road',
    page: 'https://www.pexels.com/video/drone-footage-of-a-country-road-7142972/',
  },
  waterfallCliff: {
    src: 'https://videos.pexels.com/video-files/3209859/3209859-uhd_2560_1440_25fps.mp4',
    poster: 'https://images.pexels.com/videos/3209859/free-video-3209859.jpg?auto=compress&cs=tinysrgb&w=1920&dpr=1',
    label: 'Waterfalls on the cliff of a mountain forest',
    page: 'https://www.pexels.com/video/waterfalls-on-the-cliff-of-a-mountain-forest-3209859/',
  },
  waterfallTimelapse: {
    src: 'https://videos.pexels.com/video-files/854334/854334-hd_1920_1080_30fps.mp4',
    poster: 'https://images.pexels.com/videos/854334/free-video-854334.jpg?auto=compress&cs=tinysrgb&w=1920&dpr=1',
    label: 'Time-lapse of waterfalls',
    page: 'https://www.pexels.com/video/time-lapse-video-of-waterfalls-854334/',
  },
  travellerLake: {
    src: 'https://videos.pexels.com/video-files/4513868/4513868-uhd_2560_1440_30fps.mp4',
    poster: '',
    label: 'Traveller photographing a mountain-and-lake view',
    page: 'https://www.pexels.com/video/4513868/',
  },

  /* ---- portrait 9:16 (phones and tall panels) ---- */
  keralaVertical: {
    src: 'https://videos.pexels.com/video-files/34501692/14618644_1080_1920_30fps.mp4',
    poster: poster(34501692, 'alappuzha-backwaters-cruise-ferry-boat-34501692'),
    label: 'Houseboat cruise on the Kerala backwaters',
    page: 'https://www.pexels.com/video/serene-houseboat-cruise-in-kerala-s-backwaters-34501692/',
  },
  tajVertical: {
    src: 'https://videos.pexels.com/video-files/16577288/16577288-uhd_1440_2560_30fps.mp4',
    poster: poster(16577288, 'india-taj-mahal-taj-mahal-agra-16577288'),
    label: 'The Taj Mahal, Agra',
    page: 'https://www.pexels.com/video/taj-mahal-india-the-white-marble-mausoleum-of-the-mughal-emperor-16577288/',
  },
  burjVertical: {
    src: 'https://videos.pexels.com/video-files/31257755/13348955_1440_2560_60fps.mp4',
    poster: poster(31257755, 'architectural-marvel-burj-khalifa-city-lights-cityscape-31257755'),
    label: 'Burj Khalifa in the Dubai skyline',
    page: 'https://www.pexels.com/video/iconic-burj-khalifa-tower-in-dubai-skyline-31257755/',
  },
  baliBeachVertical: {
    src: 'https://videos.pexels.com/video-files/41164043/17630780_1440_2560_30fps.mp4',
    poster: poster(41164043, 'pexels-photo-41164043'),
    label: 'Aerial view of Pantai Melasti beach, Bali',
    page: 'https://www.pexels.com/video/stunning-aerial-view-of-pantai-melasti-beach-41164043/',
  },
  waterfallVertical: {
    src: 'https://videos.pexels.com/video-files/28798096/12480266_1440_2560_30fps.mp4',
    poster: poster(28798096, 'pexels-photo-28798096'),
    label: 'Waterfalls in a lush green forest',
    page: 'https://www.pexels.com/video/majestic-waterfalls-in-lush-green-forest-28798096/',
  },

  maldivesVertical: {
    src: 'https://videos.pexels.com/video-files/28156618/12312367_1080_1920_50fps.mp4',
    poster: poster(28156618, 'adventure-travel-beach-resort-beautiful-sky-black-sky-28156618'),
    label: 'Maldives resort',
    page: 'https://www.pexels.com/video/maldives-resort-28156618/',
  },
  windowVertical: {
    src: 'https://videos.pexels.com/video-files/11292266/11292266-hd_1080_1920_30fps.mp4',
    poster: poster(11292266, 'aeroplane-airbus-airplane-airplane-engeen-11292266'),
    label: 'Window view from an airplane above the clouds',
    page: 'https://www.pexels.com/video/window-view-from-an-airplane-flying-above-the-clouds-11292266/',
  },
  alpsVertical: {
    src: 'https://videos.pexels.com/video-files/32200251/13732691_1080_1920_60fps.mp4',
    poster: poster(32200251, 'alpine-mountains-alps-beauty-of-nature-blue-sky-32200251'),
    label: 'Green alpine mountains',
    page: 'https://www.pexels.com/video/stunning-view-of-green-alpine-mountains-32200251/',
  },
};

/** Homepage hero playlists — cross-faded one after another. */
export const HERO_DESKTOP = [VIDEOS.islands, VIDEOS.santoriniOia, VIDEOS.beachSunset, VIDEOS.santoriniFira];
export const HERO_MOBILE = [VIDEOS.maldivesVertical, VIDEOS.windowVertical, VIDEOS.alpsVertical];