import type { Site, Page, Links, Socials } from "@types"

// Global
export const SITE: Site = {
  TITLE: "Albert Alarcón",
  DESCRIPTION: "Full-stack software engineer in Alicante. I find the work people still do by hand, then build the tool that takes it over.",
  AUTHOR: "Albert Alarcón",
}

// Work Page
export const WORK: Page = {
  TITLE: "Work",
  DESCRIPTION: "Places I have worked.",
}

// Blog Page
export const BLOG: Page = {
  TITLE: "Blog",
  DESCRIPTION: "Writing on topics I am passionate about.",
}

// Projects Page 
export const PROJECTS: Page = {
  TITLE: "Projects",
  DESCRIPTION: "Recent projects I have worked on.",
}

// Search Page
export const SEARCH: Page = {
  TITLE: "Search",
  DESCRIPTION: "Search all posts and projects by keyword.",
}

// Links
export const LINKS: Links = [
  { TEXT: "Work", HREF: "/#work" },
  { TEXT: "Tools", HREF: "/#tools" },
  { TEXT: "Writing", HREF: "/#writing" },
  { TEXT: "About", HREF: "/#about" },
]

export const CV_URL = "https://albertalarcon-cv-deck.netlify.app/"

// Socials
export const SOCIALS: Socials = [
  { 
    NAME: "Email",
    ICON: "email", 
    TEXT: "albert9063@gmail.com",
    HREF: "mailto:albert9063@gmail.com",
  },
  { 
    NAME: "LinkedIn",
    ICON: "linkedin",
    TEXT: "Albert Alarcón Martínez",
    HREF: "https://www.linkedin.com/in/albertalarcon-software-developer/",
  },
  { 
    NAME: "GitHub",
    ICON: "github",
    TEXT: "aam9063",
    HREF: "https://github.com/aam9063"
  },
  { 
    NAME: "X",
    ICON: "twitter-x",
    TEXT: "@albertalarcon10",
    HREF: "https://x.com/albertalarcon10"
  }
]

