/**
 * Banner art for journal posts that had no wide image of their own.
 * All public domain, via Wikimedia Commons. Credited on the article page.
 * Kyle can swap any of these by changing the src here.
 */
export type BannerArt = {
  src: string;
  title: string;
  artist: string;
  date: string;
  license: string;
  source: string;
};

export const BANNER_ART: Record<string, BannerArt> = {
  "weekend-work-nov-27-29-2026": { src: "/images/banners/weekend-work-nov-27-29-2026.jpg", title: "The Art of Painting", artist: "Johannes Vermeer", date: "c. 1667", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Jan_Vermeer_-_The_Art_of_Painting_-_Google_Art_Project.jpg" },
  "weekend-work-sample-posts": { src: "/images/banners/weekend-work-sample-posts.jpg", title: "Caf\u00e9 Terrace at Night", artist: "Vincent van Gogh", date: "1888", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Vincent-van-gogh-cafe-terrace-on-the-place-du-forum-arles-at-night-the.jpg" },
  "weekend-work-trinity-look": { src: "/images/banners/weekend-work-trinity-look.jpg", title: "Plum Park in Kameido", artist: "Utagawa Hiroshige", date: "1857", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Plum_garden_at_Kameido_(Kameido_umeyashiki)_(CBL_J_2693).jpg" },
  "weekend-work-cardinal": { src: "/images/collectibles/cardinal-oil.jpg", title: "Northern Cardinal (original oil-style painting for this site)", artist: "KSM", date: "2026", license: "Original", source: "" },
  "the-economics-of-finally-making-a-video": { src: "/images/banners/the-economics-of-finally-making-a-video.jpg", title: "The Tower of Babel", artist: "Pieter Bruegel the Elder", date: "1563", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Pieter_Bruegel_the_Elder_-_The_Tower_of_Babel_(Vienna)_-_Google_Art_Project_-_edited.jpg" },
  "moodboard-2025-01": { src: "/images/banners/moodboard-2025-01.jpg", title: "Hunters in the Snow", artist: "Pieter Bruegel the Elder", date: "1565", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Pieter_Bruegel_the_Elder_-_Hunters_in_the_Snow_(Winter)_-_Google_Art_Project.jpg" },
  "moodboard-2025-04": { src: "/images/banners/moodboard-2025-04.jpg", title: "Almond Blossom", artist: "Vincent van Gogh", date: "1890", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Vincent_van_Gogh_-_Almond_blossom_-_Google_Art_Project.jpg" },
  "moodboard-2025-05": { src: "/images/banners/moodboard-2025-05.jpg", title: "Poppy Field", artist: "Claude Monet", date: "1873", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Claude_Monet_-_Poppy_Field_-_Google_Art_Project.jpg" },
  "moodboard-2025-07": { src: "/images/banners/moodboard-2025-07.jpg", title: "Wheat Field with Cypresses", artist: "Vincent van Gogh", date: "1889", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Wheat-Field-with-Cypresses-(1889)-Vincent-van-Gogh-Met.jpg" },
  "moodboard-2025-08": { src: "/images/banners/moodboard-2025-08.jpg", title: "The Fighting Temeraire", artist: "J. M. W. Turner", date: "1839", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:The_Fighting_Temeraire,_JMW_Turner,_National_Gallery.jpg" },
  "moodboard-2025-12": { src: "/images/banners/moodboard-2025-12.jpg", title: "The Magpie", artist: "Claude Monet", date: "1869", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Claude_Monet_-_The_Magpie_-_Google_Art_Project.jpg" },
  "search-idle-1": { src: "/images/search-idle/search-idle-1.jpg", title: "The Great Wave off Kanagawa", artist: "Katsushika Hokusai", date: "c. 1831", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Tsunami_by_hokusai_19th_century.jpg" },
  "search-idle-2": { src: "/images/search-idle/search-idle-2.jpg", title: "Composition VIII", artist: "Wassily Kandinsky", date: "1923", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Kandinsky_-_Composition_8,_July_1923.jpg" },
  "search-idle-3": { src: "/images/search-idle/search-idle-3.jpg", title: "The Ten Largest, No. 2, Childhood", artist: "Hilma af Klint", date: "1907", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Hilma_af_Klint_-_The_Ten_Largest_No._2_-_Childhood_-_1907.jpg" },
};

/** Text-free banner art for project cards and heroes (screenshots stay inside the project pages). */
export const PROJECT_BANNERS: Record<string, BannerArt> = {
  "hoops": { src: "/images/banners/projects/hoops.jpg", title: "Fine Wind, Clear Morning (Red Fuji)", artist: "Katsushika Hokusai", date: "c. 1830", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Katsushika_Hokusai,_published_by_Nishimuraya_Yohachi_(Eijud%C5%8D)_-_Fine_Wind,_Clear_Weather_(Gaif%C5%AB_kaisei),_also_known_as_Red_Fuji,_from_the_series_Thirty-six_Views_o..._-_Google_Art_Project_-_Cropped.jpg" },
  "twilda": { src: "/images/banners/projects/twilda.jpg", title: "Saint Jerome in His Study", artist: "Antonello da Messina", date: "c. 1475", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Antonello_da_Messina_-_St_Jerome_in_his_study_-_National_Gallery_London.jpg" },
  "artometrics": { src: "/images/banners/projects/artometrics.jpg", title: "A Sunday on La Grande Jatte", artist: "Georges Seurat", date: "1884", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:A_Sunday_on_La_Grande_Jatte,_Georges_Seurat,_1884.jpg" },
  "games": { src: "/images/banners/projects/games.jpg", title: "The Chess Game", artist: "Sofonisba Anguissola", date: "1555", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:The_Chess_Game_(Sofonisba_Anguissola)_1555_(4096x3236px).jpg" },
  "lab-log": { src: "/images/banners/projects/lab-log.jpg", title: "The Alchemist Discovering Phosphorus", artist: "Joseph Wright of Derby", date: "1771", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Joseph_Wright_of_Derby_The_Alchemist.jpg" },
  "academy": { src: "/images/banners/projects/academy.jpg", title: "The School of Athens", artist: "Raphael", date: "1511", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg" },
  "glossary": { src: "/images/banners/projects/glossary.jpg", title: "Netherlandish Proverbs", artist: "Pieter Bruegel the Elder", date: "1559", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Pieter_Brueghel_the_Elder_-_The_Dutch_Proverbs_-_Google_Art_Project.jpg" },
  "dwts": { src: "/images/banners/projects/dwts.jpg", title: "The Dance Class", artist: "Edgar Degas", date: "1874", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Edgar_Degas_The_Dance_Class.jpg" },
  "ballpark": { src: "/images/banners/projects/ballpark.jpg", title: "Snap the Whip", artist: "Winslow Homer", date: "1872", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Winslow_Homer_-_Snap_the_Whip_(1872).jpg" },
  "osv": { src: "/images/banners/projects/osv.jpg", title: "Isle of the Dead", artist: "Arnold B\u00f6cklin", date: "1883", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Arnold_Boecklin_-_Island_of_the_Dead,_Third_Version.JPG" },
  "fernbound": { src: "/images/banners/projects/fernbound.jpg", title: "Kindred Spirits", artist: "Asher Brown Durand", date: "1849", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Asher_Durand_Kindred_Spirits.jpg" },
  "hum-to-suno": { src: "/images/banners/projects/hum-to-suno.jpg", title: "The Music Lesson", artist: "Johannes Vermeer", date: "c. 1662", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Johannes_Vermeer_-_Lady_at_the_Virginal_with_a_Gentleman,_%27The_Music_Lesson%27_-_Google_Art_Project.jpg" },
  "intern-to-impact": { src: "/images/banners/projects/intern-to-impact.jpg", title: "The Gleaners", artist: "Jean-Fran\u00e7ois Millet", date: "1857", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Jean-Fran%C3%A7ois_Millet_-_Gleaners_-_Google_Art_Project_2.jpg" },
  "ksm": { src: "/images/banners/projects/ksm.jpg", title: "Wanderer above the Sea of Fog", artist: "Caspar David Friedrich", date: "c. 1818", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Caspar_David_Friedrich_-_Wanderer_above_the_sea_of_fog.jpg" },
  "pantheon": { src: "/images/banners/projects/pantheon.jpg", title: "Interior of the Pantheon, Rome", artist: "Giovanni Paolo Panini", date: "c. 1734", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Giovanni_Paolo_Panini_-_Interior_of_the_Pantheon,_Rome_-_Google_Art_Project.jpg" },
  "cardinal": { src: "/images/collectibles/cardinal-oil.jpg", title: "Northern Cardinal (original oil-style painting for this site)", artist: "KSM", date: "2026", license: "Original", source: "" },
  "gotha": { src: "/images/collectibles/gotha-hall.jpg", title: "Genealogical hall (original oil-style painting for this site)", artist: "KSM", date: "2026", license: "Original", source: "" },
  "books": { src: "/images/collectibles/books-still-life.jpg", title: "Books still life (original oil-style painting for this site)", artist: "KSM", date: "2026", license: "Original", source: "" },
  "dawn": { src: "/images/collectibles/dawn-landscape.jpg", title: "Dawn landscape (original oil-style painting for this site)", artist: "KSM", date: "2026", license: "Original", source: "" },
};

export function bannerFor(slug: string): BannerArt | undefined {
  return BANNER_ART[slug];
}
