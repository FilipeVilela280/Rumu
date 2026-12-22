// src/data/galleryConfig.ts

const R2_DOMAIN = "https://pub-950e208fb23d4df39b95328c7edb4264.r2.dev";

export const TOTAL_IMAGENS = 67;
const IMAGENS_ANTIGAS = 58;

// Imagens retiradas do site (os ficheiros foram apagados da pasta public).
const IMAGENS_REMOVIDAS = [55, 56, 58];

// Imagens novas (59 a 67): aparecem primeiro na grelha.
const altNovas: { [id: number]: string } = {
  59: "Render 3D de exterior: terraço com vista para a ria",
  60: "Render 3D de exterior: cobertura com zona lounge",
  61: "Render 3D de interior: sala de um T4",
  62: "Render 3D de interior: sala com vista, T4",
  63: "Render 3D de interior: sala de estar, T4",
  64: "Render 3D de interior: sala de jantar, T4",
  65: "Render 3D de interior: cozinha, T4",
  66: "Render 3D de interior: quarto, T4",
  67: "Render 3D de interior: segundo quarto, T4",
};

// Vídeos novos guardados na pasta public (aparecem logo a seguir às imagens novas).
const videosNovos = [
  { n: 8, alt: "Vídeo 3D: sala" },
  { n: 9, alt: "Vídeo 3D: quarto" },
  { n: 10, alt: "Vídeo 3D: fachada de esquina" },
];

export interface MediaItem {
  id: string | number;
  type: "image" | "video";
  src: string;
  alt: string;
  href?: string;
  paramKey: string;
  width?: number;
  height?: number;
}

// Definição da posição dos vídeos na galeria
export const videoPlacements: { [afterIndex: number]: { src: string; alt: string; videoNumber: number } } = {
  7:  { src: `${R2_DOMAIN}/video1.mp4`, alt: "Video Project 1", videoNumber: 1 },  // Após img 10 (index 9)
  22: { src: `${R2_DOMAIN}/video2.mp4`, alt: "Video Project 2", videoNumber: 2 },  // Após img 23 (index 22)
  36: { src: `${R2_DOMAIN}/video3.mp4`, alt: "Video Project 3", videoNumber: 3 },  // Após img 37 (index 36)
  49: { src: `${R2_DOMAIN}/video4.mp4`, alt: "Video Project 4", videoNumber: 4 },  // Após img 50 (index 49)
  53: { src: `${R2_DOMAIN}/video5.mp4`, alt: "Video Project 5", videoNumber: 5 },  // Após img 54 (index 53)
  2:  { src: `${R2_DOMAIN}/video6.mp4`, alt: "Video Project 6", videoNumber: 6 },  // Após img 6
3:  { src: `${R2_DOMAIN}/video7.mp4`, alt: "Video Project 7", videoNumber: 7 },  // Após img 5
};

// Função que gera a lista combinada de imagens e vídeos
export const getGalleryItems = (): MediaItem[] => {
  const images = Array.from({ length: TOTAL_IMAGENS }, (_, i) => ({
    id: i + 1,
    type: "image" as const,
    src: `/img${i + 1}.jpg`,
    alt: altNovas[i + 1] ?? `Render 3D de arquitetura e interiores, projeto ${i + 1} | Rumu Studio`,
    href: `/gallery?img=${i + 1}`,
    paramKey: `img=${i + 1}`,
    width: 800,
    height: Math.random() > 0.5 ? 1200 : 600,
  })).filter((im) => !IMAGENS_REMOVIDAS.includes(im.id));

  const combined: MediaItem[] = [];

  // As imagens novas ficam espalhadas pela grelha (depois das 8 primeiras, com os interiores um pouco afastados); a ordem das antigas não muda.
  const novas = images.filter((im) => (im.id as number) > IMAGENS_ANTIGAS);
  const antigas = images.filter((im) => (im.id as number) <= IMAGENS_ANTIGAS);

  // Depois de que imagem antiga entra cada imagem nova (59 a 67).
  const depoisDeAntiga = [7, 10, 12, 15, 18, 21, 25, 29, 33];
  // Depois de que imagem antiga entra cada vídeo novo (8 a 10).
  const videosDepoisDe = [30, 46, 54]; // 54 = depois da última imagem antiga (img57)

  const extras: { [index: number]: MediaItem[] } = {};
  const juntar = (index: number, item: MediaItem) => {
    (extras[index] = extras[index] || []).push(item);
  };
  novas.forEach((im, k) => juntar(depoisDeAntiga[k] ?? 57, im));
  videosNovos.forEach((v, k) =>
    juntar(videosDepoisDe[k], {
      id: `video-${v.n}`,
      type: "video",
      src: `/video${v.n}.mp4`,
      alt: v.alt,
      href: `/gallery?video=${v.n}`,
      paramKey: `video=${v.n}`,
      width: 800,
      height: 600,
    })
  );

  antigas.forEach((image, index) => {
    combined.push(image);

    // Insere o vídeo correspondente se houver um posicionado após esta imagem
    const videoData = videoPlacements[index];
    if (videoData) {
      combined.push({
        id: `video-${videoData.videoNumber}`,
        type: "video",
        src: videoData.src,
        alt: videoData.alt,
        href: `/gallery?video=${videoData.videoNumber}`,
        paramKey: `video=${videoData.videoNumber}`,
        width: 800,
        height: 600,
      });
    }

    (extras[index] || []).forEach((item) => combined.push(item));
  });

  return combined;
};
