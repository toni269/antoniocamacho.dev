/** The shape the texts of both languages share. Type imports only, so scripts can load them. */
import type { PageId, ProjectId } from '../lib/routes';

export type Block =
  | { type: 'paragraph'; text: string }
  | {
      type: 'subsection';
      heading: string;
      paragraphs: string[];
      /** A fact repeated from the paragraphs, shown in the margin. */
      note?: { figure?: string; text: string };
    }
  | { type: 'shortcuts'; parts: { text: string; href?: string }[] }
  | { type: 'list'; heading: string; items: string[] };

export interface HomeSection {
  id: 'cover' | 'story' | 'projects' | 'work' | 'outside' | 'contact';
  heading: string;
  blocks: Block[];
}

export interface ProjectPart {
  /**
   * `team` and `own` separate the team's work from the owner's; `challenge` opens the page;
   * the rest is `context`.
   */
  kind: 'challenge' | 'team' | 'own' | 'context';
  label: string;
  text: string;
  list?: string[];
}

export interface Project {
  id: ProjectId;
  title: string;
  /** The technical subject, shown under the headline. */
  topic: string;
  /** Tools the topic names, listed on their own in the structured data. */
  topicTools?: string[];
  summary: string;
  parts: ProjectPart[];
  technologies: string;
  deadline?: string;
}

export interface PageTexts {
  title: string;
  description: string;
  /** Sharing description, also drawn in the share image. */
  invitation: string;
}

export type Pages = Record<PageId, PageTexts>;

export interface UiTexts {
  backHome: string;
  goContact: string;
  skipToContent: string;
  /** The label of the not-found text, used as its heading and title. */
  notFoundHeading: string;
  notFoundMessage: string;
  portraitAlt: string;
  email: string;
  deadline: string;
  technologies: string;
  /** The home page's name in the breadcrumb. */
  home: string;
  /** Words written in the other language, marked as such where they appear. */
  foreign: string[];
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
