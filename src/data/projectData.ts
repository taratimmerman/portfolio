export type ImageMedia = { type: "image"; src: string; alt: string };
export type VideoMedia = {
  type: "video";
  src: string;
  alt: string;
  poster?: string;
};
export type MediaItem = ImageMedia | VideoMedia;
export type ProjectLogoData = { src: string; alt: string };
export type ProjectData = {
  id: string;
  title: string;
  description: string;
  releaseDate: string;
  logo?: ProjectLogoData;
  media: MediaItem[];
  tags: string[];
};

export const ALLOWED_EXTENSIONS = {
  image: ["jpg", "jpeg", "png", "gif", "webp", "avif", "svg"],
  video: ["mp4", "webm", "mov"],
} as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasNonEmptyTrimmedString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function hasAllowedExtension(
  src: unknown,
  extensions: readonly string[],
): src is string {
  if (typeof src !== "string" || src.trim().length === 0) {
    return false;
  }

  const path = src.split(/[?#]/, 1)[0] ?? "";
  const extension = path.match(/\.([^./]+)$/)?.[1]?.toLowerCase();
  return extension !== undefined && extensions.includes(extension);
}

function isRealDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function parseProjectData(input: unknown): ProjectData {
  const problems: string[] = [];

  if (!isRecord(input)) {
    throw new Error("project: expected an object");
  }

  if (
    typeof input.id !== "string" ||
    !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(input.id)
  ) {
    problems.push("id: expected a non-empty lowercase slug");
  }
  if (!hasNonEmptyTrimmedString(input.title)) {
    problems.push("title: expected a non-empty string");
  }
  if (!hasNonEmptyTrimmedString(input.description)) {
    problems.push("description: expected a non-empty string");
  }
  if (!isRealDate(input.releaseDate)) {
    problems.push("releaseDate: expected a real date in YYYY-MM-DD format");
  }

  if (!Array.isArray(input.tags)) {
    problems.push("tags: expected an array of non-empty strings");
  } else {
    const seenTags = new Set<string>();
    input.tags.forEach((tag: unknown, index: number) => {
      const path = `tags[${index}]`;
      if (!hasNonEmptyTrimmedString(tag)) {
        problems.push(`${path}: expected a non-empty string`);
        return;
      }

      const normalizedTag = tag.trim().toLowerCase();
      if (seenTags.has(normalizedTag)) {
        problems.push(`${path}: duplicate tag`);
      } else {
        seenTags.add(normalizedTag);
      }
    });
  }

  if (!Array.isArray(input.media)) {
    problems.push("media: expected an array");
  } else {
    input.media.forEach((item: unknown, index: number) => {
      const path = `media[${index}]`;
      if (!isRecord(item)) {
        problems.push(`${path}: expected an object`);
        return;
      }

      if (item.type !== "image" && item.type !== "video") {
        problems.push(`${path}.type: expected "image" or "video"`);
      }
      if (!hasNonEmptyTrimmedString(item.alt)) {
        problems.push(`${path}.alt: expected a non-empty string`);
      }
      if (item.type === "image" && !hasAllowedExtension(
        item.src,
        ALLOWED_EXTENSIONS.image,
      )) {
        problems.push(`${path}.src: expected an image file extension`);
      } else if (item.type === "video" && !hasAllowedExtension(
        item.src,
        ALLOWED_EXTENSIONS.video,
      )) {
        problems.push(`${path}.src: expected a video file extension`);
      }

      if (item.type === "video" && "poster" in item &&
          !hasAllowedExtension(item.poster, ALLOWED_EXTENSIONS.image)) {
        problems.push(`${path}.poster: expected an image file extension`);
      } else if (item.type !== "video" && "poster" in item) {
        problems.push(`${path}.poster: only allowed for video media`);
      }
    });
  }

  if ("logo" in input) {
    if (!isRecord(input.logo)) {
      problems.push("logo: expected an object");
    } else {
      if (!hasAllowedExtension(input.logo.src, ALLOWED_EXTENSIONS.image)) {
        problems.push("logo.src: expected an image file extension");
      }
      if (!hasNonEmptyTrimmedString(input.logo.alt)) {
        problems.push("logo.alt: expected a non-empty string");
      }
    }
  }

  if (problems.length > 0) {
    throw new Error(`Invalid project data:\n${problems.join("\n")}`);
  }

  return input as unknown as ProjectData;
}
