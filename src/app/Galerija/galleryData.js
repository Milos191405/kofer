const repeatImages = (folder) => {
  const images = [
    "mobilni.jpg",
    "1.jpg",
    "IMG_8305.JPG",
    "kofer_home_page.jpg",
  ];

  return Array.from({ length: 20 }, (_, index) => {
    return `/images/galerija/${folder}/${images[index % images.length]}`;
  });
};

export const galleryAlbums = [
  {
    slug: "deciji-rodjendani",
    title: "Dečiji rođendani",
    description:
      "Fotografije sa rođendanskih proslava u igraonici Kofer.",
    cover: "/images/galerija/rodjendani/mobilni.jpg",
    images: repeatImages("rodjendani"),
  },
  {
    slug: "tematske-proslave",
    title: "Tematske proslave",
    description:
      "Zavirite u naše tematske proslave i otkrijte posebne detalje.",
    cover: "/images/galerija/tematske/mobilni.jpg",
    images: repeatImages("tematske"),
  },
  {
    slug: "igraonica",
    title: "Naša igraonica",
    description:
      "Prostor za igru i druženje dece od 6+ godina.",
    cover: "/images/galerija/igraonica/mobilni.jpg",
    images: repeatImages("igraonica"),
  },
  {
    slug: "dekoracija-i-detalji",
    title: "Dekoracija i detalji",
    description:
      "Dekoracija prostora i detalji sa tematskih rođendana.",
    cover: "/images/galerija/dekoracija/mobilni.jpg",
    images: repeatImages("dekoracija"),
  },
];
