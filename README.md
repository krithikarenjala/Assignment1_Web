# Resume & Bio-Data Multi-Page Website

A responsive multi-page personal website featuring a **Home** overview, **Resume**, **Bio-Data**, and **Contact** page, built with semantic HTML5, CSS3, JavaScript, and jQuery.

## Project Structure

- `index.html` — Landing page with profile summary, section navigation cards, and core competencies.
- `resume.html` — Structured Curriculum Vitae / Resume with interactive jQuery skill filters, collapsible project summaries, and print-friendly layout.
- `biodata.html` — Formal Bio-Data with semantic definition lists, educational qualification table, and signed declaration.
- `contact.html` — Direct contact details with one-click email copy and a jQuery-validated inquiry form.
- `css/style.css` — Shared stylesheet with light/dark theme variables, responsive grid/flex layouts, and `@media print` rules.
- `js/script.js` — Theme persistence, mobile menu, skill filter tabs, collapsible project cards, smooth scrolling, and form validation.

## Hosting on GitHub Pages

1. Create a new public repository on GitHub (e.g., `resume-biodata-website`).
2. Push this local repository to GitHub:
   ```bash
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git branch -M main
   git push -u origin main
   ```
3. In your GitHub repository, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**, select **`main`** and folder **`/ (root)`**, then click **Save**.
5. After a minute, your site will be live at `https://<your-username>.github.io/<repo-name>/`.
