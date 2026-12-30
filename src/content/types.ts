/** The shape the texts of both languages share. Type imports only, so scripts can load them. */
import type { PageId, ProjectId } from '../lib/routes';

export type Block =
  | { type: 'paragraph'; text: string }
  | { type: 'subsection'; heading: string; paragraphs: string[] }
  | { type: 'shortcuts'; parts: { text: string; href?: string }[] }
  | { type: 'list'; items: string[] }
  | {
      type: 'own-project';
      title: string;
      href: string;
      text: string;
      /** One plain line, written as it is shown. */
      technologies: string;
    }
  | { type: 'dates'; entries: { period: string; role: string }[] };

export interface HomeSection {
  /** The section's address fragment; the sections appear in this order. */
  id: 'cover' | 'projects' | 'more' | 'own' | 'work' | 'story' | 'contact';
  heading: string;
  blocks: Block[];
}

export interface Titled {
  heading: string;
  text: string;
}

export interface Project {
  id: ProjectId;
  title: string;
  /** The technical subject, shown under the headline. */
  topic: string;
  /** Tools the topic names, listed on their own in the structured data. */
  topicTools?: string[];
  /** The problem, shown on the home page. */
  summary: string;
  /** What the owner did, shown under it on the home page. */
  done: string;
  /** Opens the page. */
  intro: string;
  /** How it ended up, with a diagram in levels from what people see to the provider. */
  built?: {
    heading: string;
    paragraphs: string[];
    diagram: { label: string; levels: { heading: string; boxes: string[] }[] };
  };
  /** What the owner did or decided, one titled row each. */
  decisions: { heading: string; items: Titled[] };
  /** The two columns that close the page. */
  closing: Titled[];
  technologies: string;
}

export interface PageTexts {
  title: string;
  description: string;
  /** Sharing description, also drawn in the share image. */
  invitation: string;
}

export type Pages = Record<PageId, PageTexts>;

export interface UiTexts {
  skipToContent: string;
  /** The name of the button that opens the menu. */
  menu: string;
  /** The header links, by the section each leads to. */
  nav: {
    projects: string;
    own: string;
    work: string;
    story: string;
    contact: string;
  };
  copyEmail: string;
  copied: string;
  /** The label of the not-found text, used as its heading and title. */
  notFoundHeading: string;
  notFoundMessage: string;
  portraitAlt: string;
  email: string;
  /** Before the title of the project each page ends with. */
  nextProject: string;
  /** The home page's name in the breadcrumb. */
  home: string;
  /** Words written in the other language, marked as such where they appear. */
  foreign: string[];
}

/** The three small demonstrations of the home page. `{x}` marks a value filled in on the page. */
export interface Demos {
  intro: string;
  maps: {
    label: string;
    before: string;
    after: string;
    pages: string[];
    ownCode: string;
    service: string;
    beforeNote: string;
    afterNote: string;
  };
  gallery: {
    label: string;
    previous: string;
    next: string;
    /** The five pictures: three photos, then a video and a 360-degree view. */
    names: string[];
    kinds: string[];
    /* The rest is only on the gallery's page. */
    heading: string;
    intro: string;
    view: string;
    views: string[];
    open: string;
    note: string;
  };
  shop: {
    label: string;
    /** All, perfumes and fashion. */
    filters: string[];
    /** Six, alternating perfumes and fashion. */
    products: string[];
    brand: string;
    count: string;
    /* The rest is only on the shop's page. */
    play: string;
    pause: string;
    progress: string;
    heading: string;
    intro: string;
    filter: string;
    media: string[];
    language: string;
    note: string;
  };
}

export interface Profile {
  jobTitle: string;
  location: { locality: string; region: string; country: string };
  university: string;
  knowsAbout: readonly string[];
}

export interface Keyword {
  term: string;
  /** Other written forms that count as the term; every part of a form must appear. */
  forms?: string[][];
  /** Told only where the text already does; not part of the page's subject. */
  secondary?: boolean;
}

export type Keywords = Record<PageId, Keyword[]>;
