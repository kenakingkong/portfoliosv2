export interface ArtistEntry {
  key: string;
  fullName: string;
  years: string;
  work: string;
  date: string;
  collection: string;
  /** Direct image link (Wikimedia Commons Special:FilePath). Empty if no reusable image was verified. */
  imageUrl: string;
  /** Commons file page, to confirm the license tag. Empty for copyrighted works. */
  commonsFilePage: string;
  /** Museum or reference page for the work. Empty when imageUrl is set. */
  pageUrl: string;
  linkType: string;
  /** What to know about imageUrl (or why it is empty). */
  imageNote: string;
  rightsStatus:
    | "Public domain"
    | "CC0 (public domain dedication)"
    | "Copyrighted";
  rightsSource: string;
  /** Suggested credit line. Not legal advice; confirm with the rights holder. */
  credit: string;
  beforeYouUse: string;
  blurb: string;
}

// NOTE: imageUrl links are untested. Confirm each Commons license tag before use.
export const ARTISTS: Record<string, ArtistEntry> = {
  BACON: {
    key: "BACON",
    fullName: "Francis Bacon",
    years: "1909–1992",
    work: "Three Studies for Figures at the Base of a Crucifixion",
    date: "1944",
    collection: "Tate Britain, London",
    imageUrl: "https://media.tate.org.uk/art/images/work/N/N06/N06171_10.jpg",
    commonsFilePage: "",
    pageUrl:
      "https://www.tate.org.uk/art/artworks/bacon-three-studies-for-figures-at-the-base-of-a-crucifixion-n06171",
    linkType: "Museum page",
    rightsStatus: "Copyrighted",
    rightsSource:
      "Tate's shop credits the image: © Estate of Francis Bacon. All Rights Reserved, DACS.",
    credit:
      "Francis Bacon, Three Studies for Figures at the Base of a Crucifixion, 1944. Tate. Presented by Eric Hall 1953. © Estate of Francis Bacon. All rights reserved, DACS.",
    beforeYouUse: "License the image from Tate / DACS before publishing it.",
    blurb:
      "This artist from Ireland from the 20th century was most famous for their raw, distorted expressionist-style oil paintings, especially triptychs.",
    imageNote:
      "Tate-hosted image, supplied by the user from the Tate page. Copyrighted (c) Estate of Francis Bacon / DACS; needs permission from Tate / DACS for hotlinking or republishing.",
  },
  BOSCH: {
    key: "BOSCH",
    fullName: "Hieronymus Bosch",
    years: "c. 1450–1516",
    work: "The Garden of Earthly Delights",
    date: "c. 1480–1505",
    collection: "Museo del Prado, Madrid",
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/The_Garden_of_Earthly_Delights_by_Bosch_High_Resolution.jpg?width=1000",
    commonsFilePage:
      "https://commons.wikimedia.org/wiki/File:The_Garden_of_Earthly_Delights_by_Bosch_High_Resolution.jpg",
    pageUrl: "",
    linkType: "Direct image (Commons)",
    rightsStatus: "Public domain",
    rightsSource:
      "Commons file 'The Garden of Earthly Delights by Bosch High Resolution.jpg' (7,793 x 4,409 px); the artwork is centuries out of copyright.",
    credit:
      "Hieronymus Bosch, The Garden of Earthly Delights (c. 1480–1505), Museo del Prado, Madrid. Image: Wikimedia Commons, public domain.",
    beforeYouUse:
      "Open the Commons file page and confirm the license tag. Link tested? No.",
    blurb:
      "This artist from the Netherlands from the 15th and 16th centuries was most famous for their fantastical, nightmarish Early Netherlandish-style oil paintings.",
    imageNote:
      "Reusable image link (Commons). Untested; confirm the license tag.",
  },
  DEGAS: {
    key: "DEGAS",
    fullName: "Edgar Degas",
    years: "1834–1917",
    work: "The Dance Class",
    date: "c. 1873",
    collection: "National Gallery of Art, Washington",
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/The_Dance_Class_A33234.jpg?width=1000",
    commonsFilePage:
      "https://commons.wikimedia.org/wiki/File:The_Dance_Class_A33234.jpg",
    pageUrl: "",
    linkType: "Direct image (Commons)",
    rightsStatus: "Public domain",
    rightsSource:
      "Commons file 'The Dance Class A33234.jpg', described as courtesy of the National Gallery of Art. The artwork is public domain; I did not read the photo's own license tag.",
    credit:
      "Edgar Degas, The Dance Class (c. 1873), National Gallery of Art, Washington. Image: courtesy National Gallery of Art via Wikimedia Commons.",
    beforeYouUse:
      "Check the Commons license tag on the photo. Degas painted several Dance Class versions; this is the Washington one.",
    blurb:
      "This artist from France from the 19th century was most famous for their impressionist-style paintings and pastels of ballet dancers.",
    imageNote:
      "Reusable image link (Commons). Untested; confirm the license tag.",
  },
  ERNST: {
    key: "ERNST",
    fullName: "Max Ernst",
    years: "1891–1976",
    work: "Europe After the Rain II",
    date: "1940–42",
    collection: "Wadsworth Atheneum Museum of Art, Hartford",
    imageUrl:
      "https://thewadsworth.org/wp-content/gallery/euroart/max-ernst_1942.281_top25_web.jpg",
    commonsFilePage: "",
    pageUrl: "https://www.thewadsworth.org/explore/collection/european-art",
    linkType: "Museum page",
    rightsStatus: "Copyrighted",
    rightsSource:
      "Wadsworth's own press credit: © Artists Rights Society (ARS), New York / ADAGP, Paris. Press images are for publicity only.",
    credit:
      "Max Ernst, Europe After the Rain II, 1940–42. Wadsworth Atheneum Museum of Art, Hartford, CT: The Ella Gallup Sumner and Mary Catlin Sumner Collection Fund (1942.281). © Artists Rights Society (ARS), New York / ADAGP, Paris.",
    beforeYouUse:
      "Get permission from media@wadsworthatheneum.org and ARS. Image file on the museum page (https://thewadsworth.org/wp-content/gallery/euroart/max-ernst_1942.281_top25_web.jpg) not tested. The 1933 'Europe After the Rain' is a different painting.",
    blurb:
      "This artist from Germany from the 20th century was most famous for their surrealist-style paintings and Dada collages.",
    imageNote:
      "Museum-hosted image from the Wadsworth page (not tested). Copyrighted (c) ARS/ADAGP; hotlinking or republishing needs permission from media@wadsworthatheneum.org.",
  },
  FREUD: {
    key: "FREUD",
    fullName: "Lucian Freud",
    years: "1922–2011",
    work: "Benefits Supervisor Sleeping",
    date: "1995",
    collection: "Private collection",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/9/95/Benefits_Supervisor_Sleeping.jpg",
    commonsFilePage: "",
    pageUrl: "https://en.wikipedia.org/wiki/Benefits_Supervisor_Sleeping",
    linkType: "Wikipedia article",
    rightsStatus: "Copyrighted",
    rightsSource:
      "Wikipedia shows only a 404 x 250 px fair-use thumbnail. Image credit used by publishers: © The Lucian Freud Archive / Bridgeman Images.",
    credit:
      "Lucian Freud, Benefits Supervisor Sleeping, 1995. © The Lucian Freud Archive / Bridgeman Images.",
    beforeYouUse:
      "License through Bridgeman Images. Do not reuse Wikipedia's fair-use thumbnail. Christie's lot page: https://www.christies.com.cn/en/lot/lot-5074074",
    blurb:
      "This artist from Germany from the 20th century was most famous for their realist-style oil portraits and nudes in thick, heavy paint.",
    imageNote:
      "Wikipedia fair-use image (404 x 250 px), supplied by the user. The /wikipedia/en/ path means it is a local English Wikipedia file, not a free Commons file. Fair use covers the Wikipedia article only, not your app. License through Bridgeman Images for other uses.",
  },
  GORKY: {
    key: "GORKY",
    fullName: "Arshile Gorky",
    years: "c. 1904–1948",
    work: "The Liver Is the Cock's Comb",
    date: "1944",
    collection: "Buffalo AKG Art Museum, Buffalo, NY",
    imageUrl:
      "https://buffaloakg.org/sites/default/files/styles/fixed_height_medium/public/artwork/K1956_004_o2.jpg?itok=XJ-2rAgb",
    commonsFilePage: "",
    pageUrl: "https://buffaloakg.org/node/13663",
    linkType: "Museum page",
    rightsStatus: "Copyrighted",
    rightsSource:
      "Museum page credits: © The Arshile Gorky Foundation / Artists Rights Society (ARS), New York. Says image downloads are for educational use only.",
    credit:
      "Arshile Gorky, The Liver Is the Cock's Comb, 1944. Buffalo AKG Art Museum, gift of Seymour H. Knox, Jr., 1956. © The Arshile Gorky Foundation / Artists Rights Society (ARS), New York.",
    beforeYouUse:
      "Educational use only unless you get a license from the museum / ARS. Alternate page: https://buffaloakg.org/artworks/k19564-liver-cocks-comb",
    blurb:
      "This artist from Armenia from the 20th century was most famous for their abstract expressionist-style oil paintings with fluid, surrealist-influenced shapes.",
    imageNote:
      "Buffalo AKG-hosted image (medium size), supplied by the user from the museum page. Copyrighted (c) The Arshile Gorky Foundation / ARS; the museum says downloads are for educational use only. Needs permission for anything else.",
  },
  KAHLO: {
    key: "KAHLO",
    fullName: "Frida Kahlo",
    years: "1907–1954",
    work: "The Two Fridas (Las dos Fridas)",
    date: "1939",
    collection: "Museo de Arte Moderno, Mexico City",
    imageUrl: "",
    commonsFilePage: "",
    pageUrl:
      "https://artsandculture.google.com/asset/the-two-fridas-frida-kahlo/zAHG4EZ1WrwVYg",
    linkType: "Google Arts & Culture page",
    rightsStatus: "Copyrighted",
    rightsSource:
      "Rights status varies by country (Mexico uses life + 100 years). I did not find the rights-holder credit on the page.",
    credit:
      "Frida Kahlo, The Two Fridas, 1939. Museo de Arte Moderno, Mexico City. Image: Google Arts & Culture. (Add the rights-holder credit once confirmed.)",
    beforeYouUse:
      "Confirm the rights holder and get a license. No verified Commons file for this painting.",
    blurb:
      "This artist from Mexico from the 20th century was most famous for their surrealist-influenced, folk-style self-portraits.",
    imageNote:
      "No reusable image link found. Use a licensed image from the museum or rights holder.",
  },
  KLIMT: {
    key: "KLIMT",
    fullName: "Gustav Klimt",
    years: "1862–1918",
    work: "The Kiss (Der Kuss)",
    date: "1907–08",
    collection: "Österreichische Galerie Belvedere, Vienna",
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg?width=1000",
    commonsFilePage:
      "https://commons.wikimedia.org/wiki/File:The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg",
    pageUrl: "",
    linkType: "Direct image (Commons)",
    rightsStatus: "Public domain",
    rightsSource:
      "Commons file 'The Kiss - Gustav Klimt - Google Cultural Institute.jpg' (7,376 x 7,401 px), cited by several sources as public domain.",
    credit:
      "Gustav Klimt, The Kiss (1907–08), Österreichische Galerie Belvedere, Vienna. Image: Google Cultural Institute via Wikimedia Commons, public domain.",
    beforeYouUse:
      "Open the Commons file page and confirm the license tag. Link tested? No.",
    blurb:
      "This artist from Austria from the late 19th and early 20th centuries was most famous for their Symbolist, Art Nouveau-style paintings decorated with gold leaf.",
    imageNote:
      "Reusable image link (Commons). Untested; confirm the license tag.",
  },
  KLINE: {
    key: "KLINE",
    fullName: "Franz Kline",
    years: "1910–1962",
    work: "Chief",
    date: "1950",
    collection: "Museum of Modern Art, New York",
    imageUrl:
      "https://www.moma.org/media/W1siZiIsIjIwMzQyOCJdLFsicCIsImNvbnZlcnQiLCItcXVhbGl0eSA5MCAtcmVzaXplIDIwMDB4MjAwMFx1MDAzZSJdXQ.jpg?sha=d8a419f8b0410a8b",
    commonsFilePage: "",
    pageUrl: "https://www.moma.org/collection/works/78319",
    linkType: "Museum page",
    rightsStatus: "Copyrighted",
    rightsSource:
      "MoMA lists Gift of Mr. and Mrs. David M. Solinger, object number 2.1952. I did not read the copyright-holder line.",
    credit:
      "Franz Kline, Chief, 1950. The Museum of Modern Art, New York. Gift of Mr. and Mrs. David M. Solinger (2.1952). (Add the copyright line shown on MoMA's page.)",
    beforeYouUse:
      "Check MoMA's image terms and the estate's copyright line; license before use. Listed as not on view.",
    blurb:
      "This artist from the United States from the 20th century was most famous for their abstract expressionist-style black-and-white gestural paintings.",
    imageNote:
      "MoMA-hosted image (2000 px), copied from MoMA's collection page markup. Still copyrighted; hotlinking or republishing needs MoMA / rights-holder permission. MoMA's markup also lists 128, 256, 512, 1024 and 1536 px versions, each with its own URL.",
  },
  LEGER: {
    key: "LEGER",
    fullName: "Fernand Léger",
    years: "1881–1955",
    work: "The City (La Ville)",
    date: "1919",
    collection: "Philadelphia Museum of Art",
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Fernand_Léger,_1919,_The_City_(La_Ville),_oil_on_canvas,_231.1_x_298.4_cm,_Philadelphia_Museum_of_Art.jpg?width=1000",
    commonsFilePage:
      "https://commons.wikimedia.org/wiki/File:Fernand_Léger,_1919,_The_City_(La_Ville),_oil_on_canvas,_231.1_x_298.4_cm,_Philadelphia_Museum_of_Art.jpg",
    pageUrl: "https://www.philamuseum.org/objects/53928",
    linkType: "Museum page",
    rightsStatus: "Copyrighted",
    rightsSource:
      "Museum credits: © Artists Rights Society (ARS), New York / ADAGP, Paris. A Commons file exists (1,604 x 1,238 px) titled 'Fernand Léger, 1919, The City (La Ville), oil on canvas, 231.1 x 298.4 cm, Philadelphia Museum of Art.jpg'; I did not verify its license tag.",
    credit:
      "Fernand Léger, The City, 1919. Philadelphia Museum of Art: A. E. Gallatin Collection, 1952-61-58. © Artists Rights Society (ARS), New York / ADAGP, Paris.",
    beforeYouUse:
      "Check the Commons license tag, or license through the museum / ARS.",
    blurb:
      "This artist from France from the 20th century was most famous for their cubist-style paintings of machines and modern city life.",
    imageNote:
      "Commons file (1,604 x 1,238 px). The PMA credits (c) ARS/ADAGP. Léger died in 1955, so his life+70 term ended after 2025 in much of Europe, but US status depends on publication history. Check the Commons license tag before use.",
  },
  MONET: {
    key: "MONET",
    fullName: "Claude Monet",
    years: "1840–1926",
    work: "Impression, Sunrise",
    date: "1872",
    collection: "Musée Marmottan Monet, Paris",
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Monet_-_Impression,_Sunrise.jpg?width=1000",
    commonsFilePage:
      "https://commons.wikimedia.org/wiki/File:Monet_-_Impression,_Sunrise.jpg",
    pageUrl: "",
    linkType: "Direct image (Commons)",
    rightsStatus: "Public domain",
    rightsSource:
      "Commons file 'Monet - Impression, Sunrise.jpg' (5,773 x 4,478 px); a university library guide and a textbook list it as public domain.",
    credit:
      "Claude Monet, Impression, Sunrise (1872), Musée Marmottan Monet, Paris. Image: Wikimedia Commons, public domain.",
    beforeYouUse:
      "Open the Commons file page and confirm the license tag. Link tested? No.",
    blurb:
      "This artist from France from the 19th century was most famous for their impressionist-style oil paintings of landscapes, harbors and water lilies.",
    imageNote:
      "Reusable image link (Commons). Untested; confirm the license tag.",
  },
  MUNCH: {
    key: "MUNCH",
    fullName: "Edvard Munch",
    years: "1863–1944",
    work: "The Scream (Skrik)",
    date: "1893",
    collection: "National Museum, Oslo (NG.M.00939)",
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Edvard_Munch,_1893,_The_Scream,_oil,_tempera_and_pastel_on_cardboard,_91_x_73_cm,_National_Gallery_of_Norway.jpg?width=1000",
    commonsFilePage:
      "https://commons.wikimedia.org/wiki/File:Edvard_Munch,_1893,_The_Scream,_oil,_tempera_and_pastel_on_cardboard,_91_x_73_cm,_National_Gallery_of_Norway.jpg",
    pageUrl: "",
    linkType: "Direct image (Commons)",
    rightsStatus: "Public domain",
    rightsSource:
      "Commons file named in the link. Smithsonian credits The Scream as public domain via Wikimedia Commons. This is one of four versions; the 1893 National Gallery version.",
    credit:
      "Edvard Munch, The Scream (1893), National Museum, Oslo. Image: Wikimedia Commons, public domain.",
    beforeYouUse:
      "Confirm the license tag. An older file 'The Scream.jpg' has been superseded by this one.",
    blurb:
      "This artist from Norway from the late 19th century was most famous for their expressionist-style paintings of anxiety and emotion.",
    imageNote:
      "Reusable image link (Commons). Untested; confirm the license tag.",
  },
  RODIN: {
    key: "RODIN",
    fullName: "Auguste Rodin",
    years: "1840–1917",
    work: "The Thinker (Le Penseur)",
    date: "modeled 1880–81; cast by Alexis Rudier",
    collection: "The Metropolitan Museum of Art, New York",
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/The_Thinker_MET_131257.jpg?width=1000",
    commonsFilePage:
      "https://commons.wikimedia.org/wiki/File:The_Thinker_MET_131257.jpg",
    pageUrl: "",
    linkType: "Direct image (Commons)",
    rightsStatus: "CC0 (public domain dedication)",
    rightsSource:
      "Commons file 'The Thinker MET 131257.jpg' (2,673 x 3,722 px), released under Creative Commons CC0 1.0 (Met Open Access).",
    credit:
      "Auguste Rodin, The Thinker, cast by Alexis Rudier. The Metropolitan Museum of Art, New York. Image: Open Access (CC0) via Wikimedia Commons.",
    beforeYouUse:
      "CC0 does not require a credit, but the line is good practice. Link tested? No.",
    blurb:
      "This artist from France from the 19th century was most famous for their expressive, modern-style bronze sculptures.",
    imageNote:
      "Reusable image link (Commons). Untested; confirm the license tag.",
  },
};
