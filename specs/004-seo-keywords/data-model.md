# Data Model

| Entity         | Fields                                       | Rules                                                     |
| -------------- | -------------------------------------------- | --------------------------------------------------------- |
| Page meta      | path, title, description, topic, invitation  | title ≤ 60, description ≤ 155, unique; topic is the line  |
| Keyword set    | path, main term, terms with accepted forms   | every term appears in that page's title or visible text   |
| Person profile | job title, location, university, knows about | only owner-confirmed values; HTTPS addresses              |
| Project work   | slug, headline, topic, description, about    | headline is the project title; author is the owner        |
| Share card     | file, name, heading, invitation              | heading is the narrative one; invitation is approved text |
