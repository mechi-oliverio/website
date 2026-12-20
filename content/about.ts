/** The About section. Texts allow *italic* and **bold**. */
export const about = {
  /** Always visible. */
  intro: [
    "Soy Mechi Oliverio, actriz argentina viviendo en España desde el 2018 – 3 años en Barcelona y desde entonces en Madrid.",
    "Trabajé 10 años en publicidad, liderando proyectos y equipos de trabajo tanto en agencia creativa como en agencia de producción. Desde mi llegada a España me estoy formando como actriz en distintas escuelas y talleres de interpretación, voz, cuerpo, investigación y producción teatral.",
    "En 2021 y 2022 formé parte de la compañía de teatro *La Piconera* como actriz y ayudante de dirección de la obra *Me lo dijeron mil veces* programada en el Teatro Lara. Desde el 2023 y al día de hoy formo parte como actriz de la obra de teatro *MADRES*, actualmente en cartel en el Teatro Lara.",
  ],

  /** Shown after "Ver más". */
  experiencia: [
    { obra: "Madres", fechas: "Junio 2023 – actualmente", lugar: "Teatro Lara", rol: "Actriz" },
    { obra: "Amor a Primera Call", fechas: "Marzo 2024", lugar: "", rol: "Actriz & Creadora" },
    {
      obra: "Me lo dijeron mil veces",
      fechas: "Mayo 2022 – Julio 2023",
      lugar: "Teatro Lara",
      rol: "Actriz & Ayudante de dirección",
    },
    { obra: "Stand Up Comedy", fechas: "2010 – 2012", lugar: "Paseo la Plaza", rol: "Comediante" },
  ],

  formacion: [
    { donde: "Institut Integratiu", que: "Ciclo Formativo de Teatro – Catalina Lladó", lugar: "Barcelona" },
    { donde: "CDA 2023", que: "Taller Lorca en el S.XXI – Consuelo Trujillo", lugar: "Madrid" },
    {
      donde: "CDA 2022-2023",
      que: "Taller Mensual Avanzado II – Cristina Segovia & Francisco Olmo",
      lugar: "Madrid",
    },
    { donde: "CDA 2022", que: "Taller Instinto y Momento Íntimo – Francisco Olmo", lugar: "Madrid" },
    { donde: "CDA 2021", que: "Taller de Producción Teatral – Gonzalo Santiago", lugar: "Madrid" },
    { donde: "CDA 2020-2021", que: "Taller de Investigación Teatral – Catalina Lladó", lugar: "Madrid" },
    {
      donde: "EOLIA 2018-2021",
      que: "Interpretación: iniciación, I, II & II formato lliure. Voz I & II",
      lugar: "Barcelona",
    },
    { donde: "Paseo la Plaza 2010", que: "Stand Up", lugar: "Buenos Aires, Argentina" },
    {
      donde: "Jesús María 1999 – 2007",
      que: "Teatro extracurricular en castellano e inglés",
      lugar: "Buenos Aires, Argentina",
    },
  ],

  idiomas: [
    { idioma: "Castellano", nivel: "nativo (Buenos Aires)" },
    { idioma: "Inglés", nivel: "avanzado" },
    { idioma: "Francés", nivel: "básico" },
  ],

  video: {
    src: "/video/about.mp4",
    poster: "/video/about-poster.webp",
    width: 404,
    height: 720,
    label: "Retrato en vídeo de Mechi Oliverio, en blanco y negro",
  },
};
