import { madresImages, meLoDijeronImages, meLoDijeronPoster, type SiteImage } from "./images";

/** One line of video credits: a role and who did it. `fullRow` gives it its own line. */
export type Credit = { role: string; names: string; fullRow?: boolean };

/** A titled list of people, e.g. the cast or the crew of a play. */
export type CreditGroup = { title: string; items: string[] };

/** A video: the reel or a short film. Texts allow *italic* and **bold**. */
export type Video = {
  id: string;
  title: string;
  youtubeId: string;
  credits: Credit[];
};

/** A play in the Teatro section. */
export type Play = {
  id: string;
  title: string;
  synopsis: string[];
  instagram: { handle: string; url: string };
  creditGroups: CreditGroup[];
  poster: SiteImage;
  photos: SiteImage[];
};

const productoras = "TNA, Kingas, MadriC, Metele, Primos & Co., Mechi Oliverio";

export const reel: Video = {
  id: "reel",
  title: "Reel",
  youtubeId: "RoEtCaiR0nY",
  credits: [
    { role: "Dirección & montaje", names: "Rosario Lamastra" },
    { role: "Producción ejecutiva", names: productoras },
    {
      role: "Textos",
      fullRow: true,
      names:
        "*Terapia de Pareja* de Mónica Portillo, *Madres* & *Me lo dijeron mil veces* de Elena Díaz Barrigón, *Escombros* de Carlos Bianchi & Elena Díaz Barrigón, *Amor a Primera Call* de Mechi Oliverio",
    },
  ],
};

export const amorAPrimeraCall: Video = {
  id: "amor-a-primera-call",
  title: "Amor a Primera Call",
  youtubeId: "5Vl8ChT0MaA",
  credits: [
    { role: "Dirección & montaje", names: "Rosario Lamastra" },
    { role: "Dirección de fotografía", names: "Andrea Morán" },
    { role: "Producción en set", names: "Valentina Damm" },
    { role: "Producción ejecutiva", names: productoras },
    { role: "Créditos & portada", names: "Manuela Pereira" },
    { role: "Color", names: "Irving Marin" },
  ],
};

const [madresPoster, ...madresPhotos] = madresImages;

export const plays: Play[] = [
  {
    id: "madres",
    title: "Madres",
    synopsis: [
      "**MADRES** es una comedia en la que cinco mujeres se quedan encerradas en la sala de espera de un colegio. El aislamiento desbordará en una terapia de límites insospechados, sacando a relucir las sombras y las luces de la maternidad. *¿Quién mantiene este sistema en silencio, invisible y dejándose la piel?*",
      "Está en el Teatro Lara desde el 2023. Actualmente está programada todos los viernes en la sala Cándido Lara.",
    ],
    instagram: { handle: "@madresteatro", url: "https://www.instagram.com/madresteatro/" },
    creditGroups: [
      {
        title: "Reparto",
        items: ["Cayetana Cabezas", "Elena Díaz", "Marta Eguía", "Mechi Oliverio", "Tamara Berbés"],
      },
      {
        title: "Equipo técnico",
        items: [
          "Texto y Dirección: Elena Díaz Barrigón",
          "Espacio Sonoro: Pepe Alacid",
          "Técnico de Iluminación y Sonido: Germán Prenta, Pepe Alacid",
          "Diseño de Luces: Rober Martín",
          "Prensa y Comunicación: María Díaz",
          "Producción: La Piconera",
        ],
      },
    ],
    poster: madresPoster,
    photos: madresPhotos,
  },
  {
    id: "me-lo-dijeron-mil-veces",
    title: "Me lo dijeron mil veces",
    synopsis: [
      "***Me lo dijeron mil veces*** es un homenaje a la liberación emocional. Es un baile, entre coplas y siglos, de una mujer que se enamora de un pianista. Es una coctelera de Lorca y Almodóvar y abuelas de luto y amigas que abrazan. Es un “SÍ” por todas las que no pudieron hacerlo. Es nuestra revolución.",
      "Ella celebra su cumpleaños con sus amigas en un piano bar de Madrid, cantando la copla favorita de su abuela, *Y sin embargo te quiero…*",
    ],
    instagram: {
      handle: "@melodijeronmilveces",
      url: "https://www.instagram.com/melodijeronmilveces/",
    },
    creditGroups: [
      {
        title: "Reparto",
        items: [
          "Amaia Vargas",
          "Elena Díaz",
          "Gloria Rodríguez",
          "Mechi Oliverio",
          "Pepe Alacid",
          "Miguel Ramiro",
        ],
      },
      {
        title: "Equipo técnico",
        items: [
          "Texto y Dirección: Elena Díaz Barrigón",
          "Ayudante de Dirección: Mechi Oliverio",
          "Iluminación: Amaia Vargas",
          "Espacio Sonoro: Pepe Alacid, César Pop",
          "Técnico de Iluminación y Sonido: Ainhoa Blanco",
          "Diseño Gráfico: Alberto Cuenca",
          "Producción: La Piconera",
        ],
      },
    ],
    poster: meLoDijeronPoster,
    photos: meLoDijeronImages,
  },
];
