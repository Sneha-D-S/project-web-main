---
name: material-design-colors
description: Use this skill whenever choosing, adding, or changing colors in this project's UI. Keep all UI colors within the Material Design palette and the project's Material UI theme.
---

# Material Design colors

- Use only colors provided by Material Design through this project's Material UI theme and palette.
- Prefer semantic theme tokens such as `primary.main`, `text.secondary`, `background.paper`, and `divider`. In components, use Material UI palette-aware props or reference theme palette values.
- Do not add arbitrary hex, RGB, HSL, or named CSS colors for UI elements. Do not introduce a separate color system or one-off color constants.
- If a needed color is missing, extend or adjust the Material UI theme using a Material Design palette color, then reference it by its semantic theme token.
- Preserve accessible contrast between foregrounds and backgrounds using the theme's contrast-aware colors.
