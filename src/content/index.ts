/** Every text of the site, by language. */
import type { Locale } from '../lib/routes';
import { demos as enDemos } from './en/demos';
import { homeSections as enHome } from './en/home';
import { keywords as enKeywords } from './en/keywords';
import { profile as enProfile } from './en/profile';
import { projects as enProjects } from './en/projects';
import { pages as enPages, ui as enUi } from './en/ui';
import { demos as esDemos } from './es/demos';
import { homeSections as esHome } from './es/home';
import { keywords as esKeywords } from './es/keywords';
import { profile as esProfile } from './es/profile';
import { projects as esProjects } from './es/projects';
import { pages as esPages, ui as esUi } from './es/ui';
import type {
  Demos,
  HomeSection,
  Keywords,
  Pages,
  Profile,
  Project,
  UiTexts,
} from './types';

export interface Content {
  demos: Demos;
  homeSections: HomeSection[];
  keywords: Keywords;
  profile: Profile;
  projects: Project[];
  pages: Pages;
  ui: UiTexts;
}

export const content: Record<Locale, Content> = {
  en: {
    demos: enDemos,
    homeSections: enHome,
    keywords: enKeywords,
    profile: enProfile,
    projects: enProjects,
    pages: enPages,
    ui: enUi,
  },
  es: {
    demos: esDemos,
    homeSections: esHome,
    keywords: esKeywords,
    profile: esProfile,
    projects: esProjects,
    pages: esPages,
    ui: esUi,
  },
};

/** The technologies as the home page writes them, without the closing period. */
export const technologyLine = (project: Project): string =>
  technologyList(project).replace(/\.$/, '');

/** The technologies of a project without their label. */
export const technologyList = (project: Project): string =>
  project.technologies.slice(project.technologies.indexOf(': ') + 2);
