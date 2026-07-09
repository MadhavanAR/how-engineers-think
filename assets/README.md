# Assets

Static assets for documentation, branding, and the README.

## Purpose

| Asset          | Description                        | Status                          |
| -------------- | ---------------------------------- | ------------------------------- |
| `banner.png`   | README project banner              | Placeholder — add before launch |
| `screenshots/` | Application screenshots for README | Placeholder — add before launch |
| `logo.svg`     | Project logo                       | Placeholder — add before launch |

## Guidelines

- Use PNG or SVG for logos and banners
- Optimize images before committing (target < 500 KB per file)
- Use descriptive filenames (`home-page.png`, not `screenshot1.png`)
- Include alt text when referencing images in documentation

## Adding assets

1. Place files in the appropriate subdirectory
2. Reference them in `README.md` using relative paths:
   `![Home page](assets/screenshots/home-page.png)`
3. Keep binary assets out of unrelated directories
