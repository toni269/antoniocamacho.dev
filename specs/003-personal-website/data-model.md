# Data Model: Personal Website

All data is static and read at build time.

| Entity       | Fields                                                                        | Rules                                                 |
| ------------ | ----------------------------------------------------------------------------- | ----------------------------------------------------- |
| Site         | name, address, owner, LinkedIn, GitHub, email (optional)                      | HTTPS addresses                                       |
| Home section | id, heading, blocks (paragraph, shortcuts, subsection, list)                  | Order: cover, projects, story, work, outside, contact |
| Project      | slug, title, summary, parts (label, paragraphs, list), technologies, deadline | Slug is `mapas`, `galeria` or `tienda`                |
| Contact link | label, address                                                                | Omitted when there is no address                      |
| Page meta    | path, title, description, share image                                         | Unique per page; texts from `contenido.md`            |
| Portrait     | file, alternative text, caption (optional)                                    | Optional; no metadata in the file                     |

Each project part is marked `team`, `own` or `context`; every project has at least one `team`
and one `own` part (FR-003). No entity has state changes.
