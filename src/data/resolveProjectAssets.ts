import { resolveMediaSrc } from "../utils/resolveMediaSrc";

type ProjectMedia = {
  src: string;
  poster?: string;
};

export type ProjectData = {
  logo?: { src: string } | null;
  media?: ProjectMedia[];
};

export function resolveProjectAssets<T extends ProjectData>(
  project: T,
  baseUrl: string,
) {
  return {
    ...project,
    ...(project.logo
      ? {
          logo: {
            ...project.logo,
            src: resolveMediaSrc(project.logo.src, baseUrl),
          },
        }
      : {}),
    ...(project.media
      ? {
          media: project.media.map((media) => ({
            ...media,
            src: resolveMediaSrc(media.src, baseUrl),
            ...(typeof media.poster === "string"
              ? { poster: resolveMediaSrc(media.poster, baseUrl) }
              : {}),
          })),
        }
      : {}),
  };
}
