export type ImageMedia = { type: "image"; src: string; alt: string };
export type VideoMedia = {
  type: "video";
  src: string;
  alt: string;
  poster?: string;
};
export type MediaItem = ImageMedia | VideoMedia;
export type ImageFigureItem = {
  type: "image";
  src: string;
  alt: string;
  caption: string;
};
export type VideoFigureItem = {
  type: "video";
  src: string;
  alt: string;
  caption: string;
  poster?: string;
};
export type FigureItem = ImageFigureItem | VideoFigureItem;
export type ProjectLogoData = { src: string; alt: string };
export type StatItem = { value: string; label: string };
export type LinkData = { label: string; href: string };
export type DiagramNodeVariant = "default" | "emphasis" | "interface";
export type DiagramNode = {
  label: string;
  description?: string;
  variant?: DiagramNodeVariant;
};
export type DecisionItem = {
  title: string;
  description: string;
  link?: LinkData;
};
export type ArchitectureData = {
  eyebrow?: string;
  title: string;
  intro?: string;
  columns: DiagramNode[][];
  caption?: string;
  decisions?: DecisionItem[];
  readMore?: { label: string; links: LinkData[] };
};
export type FiguresData = {
  eyebrow?: string;
  title: string;
  items: FigureItem[];
};
export type CallToActionVariant = "primary" | "secondary" | "tertiary";
export type CallToActionLink = LinkData & { variant: CallToActionVariant };
export type CallToActionData = {
  title: string;
  text: string;
  links: CallToActionLink[];
};
export type ProjectData = {
  id: string;
  title: string;
  description: string;
  releaseDate: string;
  logo?: ProjectLogoData;
  media: MediaItem[];
  tags: string[];
  stats?: StatItem[];
  architecture?: ArchitectureData;
  figures?: FiguresData;
  callToAction?: CallToActionData;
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

function hasHttpsUrl(value: unknown): value is string {
  if (typeof value !== "string" || value.trim() !== value) {
    return false;
  }

  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

function validateLinkData(
  value: unknown,
  path: string,
  problems: string[],
): void {
  if (!isRecord(value)) {
    problems.push(`${path}: expected an object`);
    return;
  }

  if (!hasNonEmptyTrimmedString(value.label)) {
    problems.push(`${path}.label: expected a non-empty string`);
  }
  if (!hasHttpsUrl(value.href)) {
    problems.push(
      `${path}.href: expected an absolute HTTPS URL without surrounding whitespace`,
    );
  }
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

function validateMediaFields(
  item: Record<string, unknown>,
  path: string,
  problems: string[],
  posterRole: string,
): void {
  if (item.type !== "image" && item.type !== "video") {
    problems.push(`${path}.type: expected "image" or "video"`);
  }
  if (!hasNonEmptyTrimmedString(item.alt)) {
    problems.push(`${path}.alt: expected a non-empty string`);
  }
  if (
    item.type === "image" &&
    !hasAllowedExtension(item.src, ALLOWED_EXTENSIONS.image)
  ) {
    problems.push(`${path}.src: expected an image file extension`);
  } else if (
    item.type === "video" &&
    !hasAllowedExtension(item.src, ALLOWED_EXTENSIONS.video)
  ) {
    problems.push(`${path}.src: expected a video file extension`);
  }

  if (
    item.type === "video" &&
    "poster" in item &&
    !hasAllowedExtension(item.poster, ALLOWED_EXTENSIONS.image)
  ) {
    problems.push(`${path}.poster: expected an image file extension`);
  } else if (item.type !== "video" && "poster" in item) {
    problems.push(`${path}.poster: ${posterRole}`);
  }
}

function isRealDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);
  return (
    !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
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

      validateMediaFields(item, path, problems, "only allowed for video media");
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

  if ("stats" in input) {
    if (!Array.isArray(input.stats)) {
      problems.push("stats: expected an array");
    } else {
      input.stats.forEach((item: unknown, index: number) => {
        const path = `stats[${index}]`;
        if (!isRecord(item)) {
          problems.push(`${path}: expected an object`);
          return;
        }
        if (!hasNonEmptyTrimmedString(item.value)) {
          problems.push(`${path}.value: expected a non-empty string`);
        }
        if (!hasNonEmptyTrimmedString(item.label)) {
          problems.push(`${path}.label: expected a non-empty string`);
        }
      });
    }
  }

  if ("architecture" in input) {
    if (!isRecord(input.architecture)) {
      problems.push("architecture: expected an object");
    } else {
      const architecture = input.architecture;
      for (const field of ["eyebrow", "intro", "caption"] as const) {
        if (
          field in architecture &&
          !hasNonEmptyTrimmedString(architecture[field])
        ) {
          problems.push(`architecture.${field}: expected a non-empty string`);
        }
      }
      if (!hasNonEmptyTrimmedString(architecture.title)) {
        problems.push("architecture.title: expected a non-empty string");
      }

      if (!Array.isArray(architecture.columns)) {
        problems.push("architecture.columns: expected an array");
      } else {
        architecture.columns.forEach((column: unknown, columnIndex: number) => {
          const columnPath = `architecture.columns[${columnIndex}]`;
          if (!Array.isArray(column) || column.length === 0) {
            problems.push(`${columnPath}: expected a non-empty array`);
            return;
          }
          column.forEach((node: unknown, nodeIndex: number) => {
            const nodePath = `${columnPath}[${nodeIndex}]`;
            if (!isRecord(node)) {
              problems.push(`${nodePath}: expected an object`);
              return;
            }
            if (!hasNonEmptyTrimmedString(node.label)) {
              problems.push(`${nodePath}.label: expected a non-empty string`);
            }
            if (
              "description" in node &&
              !hasNonEmptyTrimmedString(node.description)
            ) {
              problems.push(
                `${nodePath}.description: expected a non-empty string`,
              );
            }
            if (
              "variant" in node &&
              node.variant !== "default" &&
              node.variant !== "emphasis" &&
              node.variant !== "interface"
            ) {
              problems.push(
                `${nodePath}.variant: expected "default", "emphasis", or "interface"`,
              );
            }
          });
        });
      }

      if ("decisions" in architecture) {
        if (!Array.isArray(architecture.decisions)) {
          problems.push("architecture.decisions: expected an array");
        } else {
          architecture.decisions.forEach((decision: unknown, index: number) => {
            const path = `architecture.decisions[${index}]`;
            if (!isRecord(decision)) {
              problems.push(`${path}: expected an object`);
              return;
            }
            if (!hasNonEmptyTrimmedString(decision.title)) {
              problems.push(`${path}.title: expected a non-empty string`);
            }
            if (!hasNonEmptyTrimmedString(decision.description)) {
              problems.push(`${path}.description: expected a non-empty string`);
            }
            if ("link" in decision) {
              validateLinkData(decision.link, `${path}.link`, problems);
            }
          });
        }
      }

      if ("readMore" in architecture) {
        if (!isRecord(architecture.readMore)) {
          problems.push("architecture.readMore: expected an object");
        } else {
          const readMore = architecture.readMore;
          if (!hasNonEmptyTrimmedString(readMore.label)) {
            problems.push(
              "architecture.readMore.label: expected a non-empty string",
            );
          }
          if (!Array.isArray(readMore.links) || readMore.links.length === 0) {
            problems.push(
              "architecture.readMore.links: expected a non-empty array",
            );
          } else {
            readMore.links.forEach((link: unknown, index: number) => {
              validateLinkData(
                link,
                `architecture.readMore.links[${index}]`,
                problems,
              );
            });
          }
        }
      }
    }
  }

  if ("figures" in input) {
    if (!isRecord(input.figures)) {
      problems.push("figures: expected an object");
    } else {
      const figures = input.figures;
      if ("eyebrow" in figures && !hasNonEmptyTrimmedString(figures.eyebrow)) {
        problems.push("figures.eyebrow: expected a non-empty string");
      }
      if (!hasNonEmptyTrimmedString(figures.title)) {
        problems.push("figures.title: expected a non-empty string");
      }
      if (!Array.isArray(figures.items)) {
        problems.push("figures.items: expected an array");
      } else {
        figures.items.forEach((item: unknown, index: number) => {
          const path = `figures.items[${index}]`;
          if (!isRecord(item)) {
            problems.push(`${path}: expected an object`);
            return;
          }
          validateMediaFields(
            item,
            path,
            problems,
            "only allowed for video figures",
          );
          if (!hasNonEmptyTrimmedString(item.caption)) {
            problems.push(`${path}.caption: expected a non-empty string`);
          }
        });
      }
    }
  }

  if ("callToAction" in input) {
    if (!isRecord(input.callToAction)) {
      problems.push("callToAction: expected an object");
    } else {
      const callToAction = input.callToAction;
      if (!hasNonEmptyTrimmedString(callToAction.title)) {
        problems.push("callToAction.title: expected a non-empty string");
      }
      if (!hasNonEmptyTrimmedString(callToAction.text)) {
        problems.push("callToAction.text: expected a non-empty string");
      }
      if (
        !Array.isArray(callToAction.links) ||
        callToAction.links.length === 0
      ) {
        problems.push("callToAction.links: expected a non-empty array");
      } else {
        callToAction.links.forEach((link: unknown, index: number) => {
          const path = `callToAction.links[${index}]`;
          validateLinkData(link, path, problems);
          if (
            isRecord(link) &&
            link.variant !== "primary" &&
            link.variant !== "secondary" &&
            link.variant !== "tertiary"
          ) {
            problems.push(
              `${path}.variant: expected "primary", "secondary", or "tertiary"`,
            );
          }
        });
      }
    }
  }

  if (problems.length > 0) {
    throw new Error(`Invalid project data:\n${problems.join("\n")}`);
  }

  return input as unknown as ProjectData;
}
