# AI_NOTES.md

## Agents used

- **Claude / Opus 5.5**
- **Claude Code**

## AI tasks

| Task                    | Prompt                                                                                                                                                                                                                                                                                                     | Response                                                                                      |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Generate desing mockup  | I've received test task for my job application, please draw design mockup for this web application. All app details can be found inside attached file under third headline "3. Вебзастосунок"                                                                                                              | `./docs/design/*`                                                                             |
| Generate CLAUDE.md file | Generate short CLAUDE.md file for this project. I write most of the code, if i ask you to write, for non trivial tasks make plan first then i'll approve it. I will also check all code you write + `Тестове завдання_v1.1 (1)`                                                                            | `./CLAUDE.md`                                                                                 |
| _Following previous_    | Ok, give me all design variables: fonts, colors                                                                                                                                                                                                                                                            | Css variables for styling saved inside `index.css` under `:root` selector                     |
| Create `reset.css` file | Create reset.css file for styles reset. Put it inside ./src/css                                                                                                                                                                                                                                            | Created `./src/style/css/reset.css` file                                                      |
| Create base table       | Task: Add Data Table. Details: Reference design can be found inside `.\docs\design\desktop.png`. - For now do design only; dont add items; - Start inside `index.html` - tag table; - For styling use css variables setted inside `index.css`; - Create table styling css files inside `components` folder | Claude created `table.css` file and table markup inside `index.html`. Next step will be items |
| Create tabel items      |

## Mistakes
