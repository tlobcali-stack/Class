/**
 * Her photographs. Only images her earlier site marks as her own uploads (its
 * gallery-data.js, source "upload") are used; the ones fetched from another
 * site and from Instagram are not. Alt text describes what is in each picture.
 *
 * Alt text follows what is in each picture and, where her earlier site names the
 * person in it, that site's own words. hero-premium.jpg (a wedding sangeet scene on
 * her wedding site) is deliberately not used here.
 *
 * Several show children. They stay off the public site until Toolieka confirms she has
 * the parents' permission to show them on the web — then, and only on her word, move
 * their files from photos-awaiting-permission/ back to public/images/ and set
 * childrenPhotosCleared to true. (Files under public/ are served to anyone who knows the
 * address, so leaving them there unreferenced would not keep them private.)
 */
import { tlobLibrary, type LibraryPhoto } from "./library.ts";

// 2026-11-20: switched on because the site owner said to add all images (as on the TLOB site, where
// student photos are shown at the owner's request). Parents' permission is still to be confirmed —
// set this back to false to hide every photo marked showsChildren in one step.
export const childrenPhotosCleared = true;

export interface Photo {
  src: string;
  alt: string;
  w: number;
  h: number;
  /** Young children are recognisable in it (needs the parents' permission). */
  showsChildren?: true;
}

/** "" normally; "/Class" in the GitHub Pages build, where next/image does not add the base path itself. */
// Written out in full so Next.js can inline it at build time.
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const p = (file: string, w: number, h: number, alt: string): Photo => ({ src: `${base}/images/${file}`, w, h, alt });
const child = (ph: Photo): Photo => ({ ...ph, showsChildren: true });
const fromLibrary = (l: LibraryPhoto): Photo => {
  const ph = p(`tlob/${l.file}`, l.w, l.h, l.alt);
  return l.showsChildren ? child(ph) : ph;
};

export const photos = {
  goldStage: child(p("kids-gold-stage.jpg", 1024, 858, "A large group of young dancers in matching gold, orange and blue costumes posing together on stage")),
  orangeStage: child(p("kids-orange-stage.jpg", 1024, 858, "Young dancers in orange and blue costumes posing on a stage")),
  stagePose: child(p("kids-stage-pose.jpg", 1024, 627, "A row of young dancers in orange and blue striking a pose on stage")),
  backstage: child(p("kids-bollywood-backstage.jpg", 576, 1024, "Young dancers in gold and magenta costumes gathered backstage with their teacher")),
  ganesha: p("bharatanatyam-ganesha.jpg", 1024, 860, "Four dancers in green and red classical costumes offering flowers at a small altar with a Ganesha figure"),
  magentaSarees: p("magenta-saree-team.jpg", 1024, 861, "A team of five women in magenta sarees with gold-yellow blouses posing together"),
  stageLights: p("stage-eye-costume.jpg", 1024, 858, "A team of dancers in matching grey and blue outfits performing on a stage lit in red and green"),
  whiteJackets: p("team-white-jackets.jpg", 1024, 861, "A performance team in white jackets posing in two rows"),
  outdoor: p("team-outdoor.jpg", 683, 1024, "Toolieka with her performance team in white and black, in an outdoor portrait"),
  trophies2024: child(p("trophies-2024.jpg", 1024, 859, "A crowd of students and parents in a school hallway, holding up their trophies")),
  trophiesGroup: child(p("trophies-group.jpg", 1024, 768, "Students holding trophies and smiling in a group")),
  trophiesHallway: child(p("trophies-hallway.jpg", 576, 1024, "Students and parents with trophies in a school hallway")),
  boys: child(p("boys-lunch.jpg", 576, 1024, "Four young children in matching blue tops and orange trousers")),
  saree: p("saree-duo.jpg", 1024, 861, "Toolieka with a dancer, both in traditional sarees"),
  natarajaStage: p("nataraja-hero.jpg", 853, 1280, "Toolieka dancing in front of a golden fiery Nataraja statue on stage"),
  // Her earlier site names these two as her: "Toolieka Prakash Nikam portrait" / "Toolieka portrait".
  instructorMagenta: p("instructor-magenta.jpg", 683, 1024, "Toolieka Prakash Nikam in a magenta dress, studio portrait"),
  instructor: p("instructor-portrait.jpg", 682, 1024, "Portrait of Toolieka"),
} as const;

const shown = (ph: Photo) => childrenPhotosCleared || !ph.showsChildren;

/** The home hero and the site's link-preview image. */
export const heroPhoto: Photo = photos.natarajaStage;

const newOnStagePhotos: readonly Photo[] = [
  p("on-stage/warriors-united-stage.jpg", 1024, 768, "Toolieka in white suit with classical dancers on stage in front of Warriors United backdrop"),
  p("on-stage/flags-grand-stage.jpg", 1024, 640, "Grand stage performance with colourful flags and The Legends of Bollywood backdrop"),
  p("on-stage/skyline-ruffles-four.jpg", 576, 1024, "Four dancers in black-and-white ruffled outfits posing in front of city skyline windows"),
  p("on-stage/best-teacher-trio.jpg", 893, 1024, "Toolieka smiling with two students"),
  p("on-stage/green-mic-kids-stage.jpg", 1024, 682, "Toolieka in emerald green speaking on stage with young dancers"),
  p("on-stage/lawn-black-gold.jpg", 1024, 576, "Young dancers in black tops and gold-orange dhotis with crowns posing outdoors"),
  p("on-stage/lawn-yellow-purple.jpg", 1024, 576, "Young dancers in yellow and purple traditional costumes posing outdoors"),
  p("on-stage/lawn-silver-blue.jpg", 1024, 576, "Dancers in silver and blue lehengas striking classical poses outdoors"),
  p("on-stage/team-black-rhinestone.jpg", 1024, 768, "Performance team in black rhinestone tops backstage"),
  p("on-stage/lawn-folk-blue.jpg", 1024, 576, "Dancers in blue and gold folk costumes posing outdoors"),
  p("on-stage/matrix-stage-solo.jpg", 1024, 682, "Toolieka performing on stage at The Matrix Club in a red lehenga"),
  p("on-stage/matrix-stage-hosts.jpg", 1024, 682, "Toolieka speaking on stage at The Matrix Club"),
  p("on-stage/melody-stage-group.jpg", 1024, 682, "Toolieka and performers on stage in front of Melody Production & Sound backdrop"),
  p("on-stage/djsunny-stage-group.jpg", 1024, 682, "Group performance team in colourful traditional outfits on stage"),
  p("on-stage/peacock-stage.jpg", 1024, 768, "Dancers in peacock-feather and colourful classical costumes performing on stage"),
  p("on-stage/green-stage-ensemble.jpg", 1024, 413, "Toolieka in emerald green outfit with dancers in green and white on stage"),
  p("on-stage/silver-kicks.jpg", 576, 1024, "Four dancers in silver sequined outfits striking high-kick poses in front of wooden doors"),
  p("on-stage/black-team-trophy.jpg", 1024, 768, "Toolieka and her performance team in black outfits with a trophy"),
  p("on-stage/studio-circle.jpg", 1024, 768, "Students in traditional costumes standing in a circle with Toolieka in the studio"),
  p("on-stage/silver-team-four.jpg", 576, 1024, "Toolieka with four young dancers in silver sequined costumes"),
  p("on-stage/silver-doors.jpg", 576, 1024, "Four dancers in silver sequined outfits posing in front of wooden doors"),
  ...["gallery-17.jpg", "gallery-42.jpg", "gallery-44.jpg", "gallery-56.jpg", "gallery-19.jpg", "extra-white-jackets-stairs.jpg"]
    .map((file) => tlobLibrary.find((l) => l.file === file))
    .filter((l): l is LibraryPhoto => Boolean(l))
    .map(fromLibrary),
];

/** The home page's "On stage" strip. The trophy line goes with the trophy photo. */
export const onStage: { photos: readonly Photo[]; heading: string; line: string } = childrenPhotosCleared
  ? {
      photos: [...newOnStagePhotos, photos.orangeStage, photos.trophies2024, photos.whiteJackets, photos.magentaSarees],
      heading: "Costumes, lights, and trophy days.",
      line: "Competition season — students bringing home trophies.",
    }
  : {
      photos: [photos.stageLights, photos.whiteJackets, photos.outdoor, photos.saree],
      heading: "Costumes, lights, and stage days.",
      line: "Performance teams on stage and in costume.",
    };

const excludedGalleryFiles = new Set([
  "extra-nataraja-stage.jpg",
  "extra-nataraja-stage-enhanced.jpg",
  "extra-solo-stage.jpg",
  "extra-portrait-lehenga-wide.jpg",
  "extra-portrait-lehenga.jpg",
  "extra-toolieka-white.jpg",
  // Near-duplicates of new On Stage uploads
  "gallery-34.jpg",
  "gallery-5.jpg",
  "gallery-11.jpg",
  // Removed per request
  "gallery-55.jpg",
]);

const onStageSrcs = new Set(onStage.photos.map((ph) => ph.src));

/** The gallery order: stage and costume first, trophies after (deduplicated against On Stage and solo portraits). */
export const gallery: readonly Photo[] = [
  photos.goldStage, photos.ganesha, photos.stageLights, photos.magentaSarees, photos.orangeStage, photos.whiteJackets,
  photos.backstage, photos.stagePose, photos.outdoor, photos.trophies2024, photos.trophiesGroup, photos.trophiesHallway,
  photos.boys, photos.saree,
  ...tlobLibrary.filter((l) => !l.section && !excludedGalleryFiles.has(l.file)).map(fromLibrary),
].filter((ph) => shown(ph) && !onStageSrcs.has(ph.src));

/** The gallery page's other sections, each in library order. */
export const librarySection = (section: NonNullable<LibraryPhoto["section"]>): Photo[] =>
  tlobLibrary.filter((l) => l.section === section).map(fromLibrary).filter(shown);

/** New celebrity & behind-the-scenes photos for the "On screen." section. */
export const onScreenPhotos: readonly Photo[] = [
  p("on-screen/madhuri-dixit-duo.jpg", 435, 1024, "Toolieka with Madhuri Dixit"),
  p("on-screen/madhuri-dixit-group.jpg", 1024, 869, "Toolieka and dancers with Madhuri Dixit at Golden Diva of Bollywood"),
  p("on-screen/zareen-khan.jpg", 435, 1024, "Toolieka with Zareen Khan"),
  p("on-screen/tamannaah-bhatia.jpg", 768, 1024, "Toolieka with Tamannaah Bhatia"),
  p("on-screen/sreeleela-wide.jpg", 1024, 682, "Toolieka with Sreeleela at Glam Evening"),
  p("on-screen/sreeleela-closeup.jpg", 1024, 642, "Toolieka with Sreeleela"),
  p("on-screen/punit-pathak.jpg", 768, 1024, "Toolieka with Punit Pathak"),
  p("on-screen/punit-pathak-closeup.jpg", 1024, 751, "Toolieka smiling with Punit Pathak"),
  p("on-screen/remo-dsouza.jpg", 960, 1024, "Toolieka with Remo D'Souza on set"),
  p("on-screen/huma-qureshi.jpg", 1200, 953, "Toolieka with Huma Qureshi on set"),
  p("on-screen/gandhi-portrait-saree.jpg", 1050, 1400, "Toolieka in a gold embroidered saree"),
  p("on-screen/zareen-khan-stage.jpg", 883, 1399, "Toolieka and dancers on stage with Zareen Khan at Mauj Entertainment"),
  p("on-screen/set-selfie-crew.jpg", 1200, 900, "Toolieka taking a selfie with cast and crew on set"),
  p("on-screen/set-purple-lights-cast.jpg", 1024, 576, "Full cast and crew on set under purple stage lighting"),
  p("on-screen/merchants-lead-pose.jpg", 1024, 717, "Toolieka performing as lead dancer in The Merchants of Bollywood"),
  p("on-screen/merchants-pink-lehenga.jpg", 739, 1024, "Toolieka dancing in a pink embroidered lehenga in The Merchants of Bollywood"),
  p("on-screen/merchants-banner.jpg", 596, 369, "The Merchants of Bollywood: In a World of Music & Dance"),
  p("on-screen/merchants-shanghai-poster.jpg", 300, 445, "The Merchants of Bollywood Shanghai tour poster"),
  p("on-screen/merchants-cast-group.jpg", 539, 435, "International tour cast of The Merchants of Bollywood"),
  p("on-screen/bharati-red-feathers.jpg", 800, 533, "International musical cast in black and red stage costumes"),
  p("on-screen/srk-award-stage.jpg", 212, 212, "Toolieka performing behind Shah Rukh Khan on an award-show stage"),
  p("on-screen/salman-sonakshi-song.jpg", 415, 297, "Toolieka dancing in a film song featuring Salman Khan and Sonakshi Sinha"),
  p("on-screen/shahid-sonakshi-stage.jpg", 418, 260, "Toolieka performing on stage with Shahid Kapoor and Sonakshi Sinha"),
  p("on-screen/tamil-film-kallappadam.jpg", 680, 319, "Film still from Tamil feature Kallappadam featuring Toolieka"),
  p("on-screen/outdoor-stage-dance.jpg", 1024, 682, "Toolieka performing in red boots and gold outfit on an outdoor stage"),
];
