# Asset inspection report

## Vuforia database

- Archive: `ARProject.zip`
- Entries: `ARProject.dat` (825,289 bytes), `ARProject.xml` (683 bytes)
- Target names read from the XML: `01`–`10` (all ten expected IDs are present)
- The Vuforia `.dat` / `.xml` database is not used as a MindAR target file. The app's scanner expects a `.mind` file compiled from the original Tag Card images.

## Selected image folders

Only the two folders selected by the user were inspected:

- The Tag Card source folder selected by the user
- The In-card source folder selected by the user

| Set | Files | Extensions | Dimensions | Integrity |
| --- | ---: | --- | --- | --- |
| Tag Card | 10 (`01`–`10`) | `.jpg` | 2344 × 3281 each | All readable |
| In-card | 10 (`01`–`10`) | `.png` | 2344 × 3281 each | All readable |

The numbers are complete in both selected folders and the folder names distinguish the two image roles. The source filenames do not include `tag_` / `in_`; the user confirmed pairing by the same number and approved copying canonical filenames into the app. Original source files remain unchanged.

## App copies

- `assets/cards/tag_01.jpg`–`tag_10.jpg` are full-resolution copies of the ten Tag Cards (2344 × 3281).
- `assets/cards/in_01.jpg`–`in_10.jpg` are optimized copies of the In-card images (1600 × 2240, about 0.64–0.69 MB each). The source PNG files remain unchanged in the selected folder.
- `assets/targets.mind` is present (11,819,660 bytes; 11.3 MB), compiled from `tag_01.jpg`–`tag_10.jpg` using the MindAR Image Targets Compiler. The browser compiler processed the selected image files locally and exported the compiled target file; no source images were uploaded. The app maps the compiler's target order to card IDs `01`–`10` through `data/cards.json`.
