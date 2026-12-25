export type Project = {
  id: string;
  number: string;
  name: string;
  category: string;
  description?: string;
  cover_image: string;
  thumbnail_image?: string;
  secondary_image: string;
  gallery: string[];
  hero_image?: string;
  video_url?: string;
  video_poster?: string;
  live_url?: string;
  published: boolean;
  featured?: boolean;
  created_at?: string;
  updated_at?: string;
};


/*
 * -------------------------------------------------------
 * LOCAL PORTFOLIO PROJECTS
 * -------------------------------------------------------
 *
 * Individual project images:
 *
 *   src/assets/projects/image.webp
 *
 * Multi-image projects:
 *
 *   src/assets/projects/Brand Identity/image1.webp
 *   src/assets/projects/Brand Identity/image2.webp
 *
 * Each folder represents ONE project.
 */

const files = import.meta.glob(
  [
    "../assets/projects/**/*.webp",
    "../assets/projects/**/*.png",
    "../assets/projects/**/*.jpg",
    "../assets/projects/**/*.jpeg",
  ],
  {
    eager: true,
    query: "?url",
    import: "default",
  },
) as Record<string, string>;

const thumbnails = import.meta.glob(
  [
    "../assets/project-thumbnails/**/*.webp",
    "../assets/project-thumbnails/**/*.png",
    "../assets/project-thumbnails/**/*.jpg",
    "../assets/project-thumbnails/**/*.jpeg",
  ],
  {
    eager: true,
    query: "?url",
    import: "default",
  },
) as Record<string, string>;

const thumbnailFor = (projectAssetPath: string, fallback: string) => {
  const thumbnailPath = projectAssetPath
    .replace("../assets/projects/", "../assets/project-thumbnails/")
    .replace(/\.[^/.]+$/, ".webp");
  return thumbnails[thumbnailPath] ?? fallback;
};


/* -------------------------------------------------------
   CATEGORY LIST
------------------------------------------------------- */

const CATEGORIES = [
  "Graphic Design",
  "Video Editing",
  "UI/UX",
  "Branding",
  "Web Design",
  "Illustration",
  "Motion",
  "Creative Direction",
  "Social Media",
];


/* -------------------------------------------------------
   FILENAME CATEGORY RULES
------------------------------------------------------- */

const categoryRules: Array<[string, string[]]> = [
  [
    "Video Editing",
    [
      "podcast",
      "reel",
      "short",
      "video",
      "edit",
      "editing",
    ],
  ],

  [
    "UI/UX",
    [
      "ui",
      "ux",
      "interface",
      "app",
      "dashboard",
      "mobile",
      "game",
    ],
  ],

  [
    "Web Design",
    [
      "website",
      "web",
      "landing",
      "homepage",
      "hero",
    ],
  ],

  [
    "Branding",
    [
      "brand",
      "branding",
      "identity",
      "logo",
      "commission",
      "fund",
    ],
  ],

  [
    "Illustration",
    [
      "illustration",
      "illustrations",
      "illustrator",
      "digital art",
      "character art",
    ],
  ],

  [
    "Motion",
    [
      "motion",
      "animation",
      "animated",
      "kinetic",
    ],
  ],

  [
    "Social Media",
    [
      "social",
      "instagram",
      "facebook",
      "campaign",
      "post",
      "story",
    ],
  ],

  [
    "Creative Direction",
    [
      "creative",
      "direction",
      "art",
      "concept",
    ],
  ],
];


/* -------------------------------------------------------
   GET CATEGORY FROM FILENAME
------------------------------------------------------- */

function getCategory(path: string): string {
  const filename =
    path
      .split("/")
      .pop()
      ?.replace(/\.[^/.]+$/, "")
      .toLowerCase() ?? "";

  for (const [category, keywords] of categoryRules) {
    if (
      keywords.some((keyword) =>
        filename.includes(keyword.toLowerCase()),
      )
    ) {
      return category;
    }
  }

  return "Graphic Design";
}


/* -------------------------------------------------------
   PROJECT FOLDER CONFIGURATION
------------------------------------------------------- */

const projectConfig: Record<
  string,
  {
    name: string;
    category: string;
    description: string;
  }
> = {

  /* -----------------------------------------------------
     ILLUSTRATION
  ----------------------------------------------------- */

  "Illustration": {
    name: "Illustration Collection",
    category: "Illustration",
    description:
      "A curated collection of original digital illustrations, visual experiments and character or editorial artwork.",
  },

  // Also accept the plural folder name used in the local project directory.
  "Illustrations": {
    name: "Illustration Collection",
    category: "Illustration",
    description:
      "A curated collection of original digital illustrations, visual experiments and character or editorial artwork.",
  },

  /* -----------------------------------------------------
     BRANDING
  ----------------------------------------------------- */

  "Brand Identity": {
    name: "Brand Identity Pitch Deck",
    category: "Branding",
    description:
      "A cohesive brand identity system developed across visual direction, colour, typography, presentation and real-world applications.",
  },

  "REFORM Performance Wear": {
    name: "RE:FORM — Performance Wear",
    category: "Branding",
    description:
      "A self-initiated concept project: a performance sportswear identity, from logo and campaign posters to the FLOW running shoe, packaging system and apparel collection.",
  },

    /* -----------------------------------------------------
    THE AFTER REP
  ----------------------------------------------------- */

  "THE AFTER REP": {
  name: "THE AFTER REP",
  category: "Graphic Design",
  description:
    "A complete campaign design system developed across promotional posters, visual direction, digital applications, gym screens and point-of-sale advertising.",
},


  /* -----------------------------------------------------
     UI/UX
  ----------------------------------------------------- */

  "GameBazaar": {
    name: "GameBazaar — Marketplace App",
    category: "UI/UX",
    description:
      "An in-development marketplace app for gaming products, with a discovery feed, buyer and seller modes, a seller dashboard and in-app chat. Screens show sample data.",
  },

  "LinkedIn Launch": {
    name: "LinkedIn Launch Asset",
    category: "UI/UX",
    description:
      "A polished digital launch asset designed with a strong visual hierarchy and clear communication.",
  },

  "Analytics Dashboard": {
    name: "Analytics Dashboard",
    category: "UI/UX",
    description:
      "Dashboard interface concept focused on clear information hierarchy, usability, and visual organization.",
  },

  "Website Hero": {
    name: "Website Hero Section",
    category: "Web Design",
    description:
      "Website hero design concept focused on strong visual hierarchy, clear messaging and an engaging first impression.",
  },
};


/* -------------------------------------------------------
   READABLE TITLES FOR SINGLE-IMAGE PROJECTS
------------------------------------------------------- */

const titleOverrides: Record<string, string> = {
  "DROP THE OIL LOGO_2.webp": "Drop the Oil Challenge — Logo",
  "Navratri_2.webp": "Navratri — Navadurga Poster",
  "Poster 6_2.webp": "Shree Ayurveda — Wellness Poster",
  "Supra X Zenitsu X DemonSlayer_2.webp": "Supra × Demon Slayer — Fan Art",
  "URBAN CHALLENGE FUND_2.webp": "Urban Challenge Fund — Logo",
  "national dental commision logo_2.webp": "National Dental Commission — Logo Options",
  "poster 3_2.webp": "BikeTrend — Promotional Poster",
  "poster new 9_2.webp": "Yuva Business — Workshop Poster",
  "zg's hand 1_2.webp": "Zubeen Garg Tribute — Hand & Mic",
  "zubeendaa 2_2.webp": "Zubeen Garg Tribute — Portrait",
};


/* -------------------------------------------------------
   TITLE FROM FILENAME
------------------------------------------------------- */

const titleFromFilename = (path: string) => {
  const filename =
    path.split("/").pop() ?? "Untitled Project";

  const withoutExtension =
    filename.replace(/\.[^/.]+$/, "");

  return withoutExtension
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
};


/* -------------------------------------------------------
   GET PARENT FOLDER
------------------------------------------------------- */

const getProjectFolderKey = (path: string) => {
  const projectsPrefix = "../assets/projects/";
  const relativePath = path.startsWith(projectsPrefix)
    ? path.slice(projectsPrefix.length)
    : "";

  const parts = relativePath.split("/");

  // A root-level image has no project folder.
  if (parts.length < 2) return null;

  // Illustration subfolders are separate portfolio projects:
  // Illustrations/3d/render.png -> Illustrations/3d
  if (parts[0].toLowerCase() === "illustrations") {
    return parts.length > 2
      ? `Illustrations/${parts[1]}`
      : "Illustrations/General";
  }

  // Other project folders remain grouped at their first folder level.
  return parts[0];
};

const illustrationFolderTitles: Record<string, string> = {
  "3d": "3D Product Illustration",
  abstract: "Abstract & Line Art",
  car: "Automotive Illustration",
  character: "Character Illustration",
  cutout: "Paper Cutout Illustration",
  "exterior and interior": "Interior & Exterior Illustration",
  poster: "Illustration Posters",
};

const getIllustrationProjectConfig = (projectFolder: string) => {
  if (!projectFolder.startsWith("Illustrations/")) return undefined;

  const folderName = projectFolder.slice("Illustrations/".length);
  const title =
    illustrationFolderTitles[folderName.toLowerCase()] ??
    `${folderName
      .replace(/[_-]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/\b\w/g, (letter) => letter.toUpperCase())} Illustrations`;

  return {
    name: title,
    category: "Illustration",
    description: `A curated collection of ${title.toLowerCase()} artwork by Saptaraj.`,
  };
};


/* -------------------------------------------------------
   BUILD ROOT-LEVEL PROJECTS
------------------------------------------------------- */

const rootProjects: Project[] = [];


/* -------------------------------------------------------
   BUILD FOLDER PROJECTS
------------------------------------------------------- */

const groupedProjects = new Map<
  string,
  {
    name: string;
    category: string;
    description: string;
    images: string[];
    thumbnail: string;
  }
>();


Object.entries(files)
  .sort(([a], [b]) => {
    const aIsCover = /(?:^|\/)cover(?:[-_ ]?\d*)?\.(?:webp|png|jpe?g)$/i.test(a);
    const bIsCover = /(?:^|\/)cover(?:[-_ ]?\d*)?\.(?:webp|png|jpe?g)$/i.test(b);
    const aProjectFolder = getProjectFolderKey(a);
    const bProjectFolder = getProjectFolderKey(b);

    // Put a project's cover first, even when its other images are nested.
    if (
      aProjectFolder &&
      aProjectFolder === bProjectFolder &&
      aIsCover !== bIsCover
    ) {
      return aIsCover ? -1 : 1;
    }

    return a.localeCompare(b, undefined, { numeric: true });
  })
  .forEach(([path, url]) => {

    const projectFolder =
      getProjectFolderKey(path);


    /* ---------------------------------------------------
       ROOT-LEVEL IMAGE

       Example:

       projects/Navratri_2.webp

       This remains an individual project.
    --------------------------------------------------- */

    if (!projectFolder) {

      const name =
        titleOverrides[path.split("/").pop() ?? ""] ??
        titleFromFilename(path);

      const category =
        getCategory(path);

      rootProjects.push({
        id:
          `local-project-${rootProjects.length + 1}`,

        number:
          String(
            rootProjects.length + 1,
          ).padStart(2, "0"),

        name,

        category,

        description:
          `Selected ${category.toLowerCase()} work by Saptaraj.`,

        cover_image: url,

        thumbnail_image: thumbnailFor(path, url),

        secondary_image: "",

        gallery: [url],

        published: true,

        featured:
          rootProjects.length < 3,
      });

      return;
    }


    /* ---------------------------------------------------
       PROJECT FOLDER

       Every image inside the folder belongs to
       ONE project.
    --------------------------------------------------- */

    const config =
      projectConfig[projectFolder] ??
      getIllustrationProjectConfig(projectFolder);


    /*
     * Ignore folders that aren't configured.
     */

    if (!config) {
      return;
    }


    const existing =
      groupedProjects.get(projectFolder);


    if (existing) {

      existing.images.push(url);

    } else {

      groupedProjects.set(
        projectFolder,
        {
          name:
            config.name,

          category:
            config.category,

          description:
            config.description,

          images: [url],
          thumbnail: thumbnailFor(path, url),
        },
      );
    }
  });


/* -------------------------------------------------------
   CONVERT FOLDER PROJECTS
------------------------------------------------------- */

const folderProjects: Project[] =
  Array.from(
    groupedProjects.entries(),
  ).map(
    ([folderName, project]) => {

      const images =
        project.images;

      return {
        id:
          `folder-project-${folderName
            .toLowerCase()
            .replace(
              /[^a-z0-9]+/g,
              "-",
            )}`,

        number: "",

        name:
          project.name,

        category:
          project.category,

        description:
          project.description,

        cover_image:
          images[0],

        thumbnail_image:
          project.thumbnail,

        secondary_image:
          images[1] ?? "",

        gallery:
          images,

        published: true,

        featured: false,
      };
    },
  );


/* -------------------------------------------------------
   FINAL PROJECT LIST
------------------------------------------------------- */

export const PROJECTS: Project[] = [
  ...rootProjects,
  ...folderProjects,
];


/* -------------------------------------------------------
   EXPORT CATEGORIES
------------------------------------------------------- */

export { CATEGORIES };