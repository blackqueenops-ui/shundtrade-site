# Decisions Log

Fallback decisions made during the build where the brief did not specify:

- **Inter font source**: Downloaded `InterVariable.woff2` from the rsms/inter GitHub repository (the official source) rather than using fontsource or Google Fonts CDN. Self-hosted per GDPR requirements.
- **Placeholder PDF**: Created a minimal valid PDF with placeholder text rather than leaving the file missing, so all links work out of the box.
- **Select floating label**: Used a `.has-value` class toggled via JS `change` event since `<select>` elements don't support `:placeholder-shown`. The empty first option is disabled+selected to serve as the placeholder state.
- **Consent checkbox layout**: Placed outside the standard `.field` wrapper to use a horizontal flex layout with the checkbox and label side-by-side, as floating labels don't apply to checkboxes.
- **Footer logo min-width**: Set to 120px via inline style to ensure the logo is always at least 120px wide on every breakpoint per the checklist requirement.
- **Form error block placement**: Error block is prepended into `#form-status` div above the form rather than inside it, so it remains visible when scrolled.
- **Inline @font-face in head**: Added a critical inline `<style>` block in `<head>` with the @font-face declaration to prevent FOUC, in addition to the declaration in the Tailwind input CSS.
- **Font path**: Used relative path `assets/fonts/Inter-Variable.woff2` in the inline style and `/assets/fonts/Inter-Variable.woff2` in input.css to support both local file opening and server deployment.
