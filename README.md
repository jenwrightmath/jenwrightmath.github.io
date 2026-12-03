# Academic website setup

Unzip the files into one folder and open `index.html` in your browser. The site uses plain HTML and a shared stylesheet, so you can edit it in any text editor and preview it by refreshing the browser.

## Edit your content

| File | What to edit |
| --- | --- |
| `index.html` | Biography, email, and CV |
| `research.html` | Papers, coauthors, links, and optional summaries |
| `talks.html` | Talks, venues, dates, and slides |
| `teaching.html` | Courses, terms, institutions, and course materials |
| `assets/styles.css` | Appearance and optional profile photo |
| `.nojekyll` | Keep this empty file at the repository root for GitHub Pages |

### Update your profile and contact details

Replace `[Your institution]` in the four HTML files. In `index.html`, edit the paragraph below your name and add any additional paragraphs within `<main>`. You can show your current position, past appointments, education, or research interests there.

Replace the two sample lines in the Contact section with the examples below. Use your real address in both parts of the email link, and put your CV in `assets/` as `cv.pdf`.

```html
<dd><a href="mailto:you@example.edu">you@example.edu</a></dd>
<dd><a href="assets/cv.pdf">CV (PDF)</a></dd>
```

### Add an optional photo

Save a square headshot as `assets/portrait.jpg`. Near the top of `assets/styles.css`, change `--profile-photo: none;` to `--profile-photo: url("portrait.jpg");`. That replaces the initials with your photo on all four pages. The browser crops the photo to a circle.

### Add papers, talks, and courses

Duplicate a complete `<li class="entry">…</li>` block in the appropriate page. Edit the heading and details inside that block. This is a paper entry you can adapt.

```html
<li class="entry">
  <h3>Paper title</h3>
  <p>With Collaborator Name · Journal or preprint status</p>
  <p><a href="https://arxiv.org/abs/2504.17369">arXiv</a></p>
  <details>
    <summary>Summary</summary>
    <p>A short description of the paper.</p>
  </details>
</li>
```

Replace the example arXiv URL with your own. Add another linked paragraph for a journal version or PDF. Remove the `<details>` block if you want to omit the summary.

For slides and course notes, copy the PDF into `assets/` and remove the HTML comment markers around the example link. Change its `href` to match the filename. Content in a public GitHub repository can be downloaded by anyone.

## Publish on GitHub Pages

1. Create a public GitHub repository named `YOUR-USERNAME.github.io`, using your GitHub username. If you already have that repository, review the files there before replacing them.
2. In the repository, select **uploading an existing file** if it is empty, or **Add file → Upload files** otherwise. Upload the contents of the ZIP to the repository root, including the `assets` folder. Commit to your publishing branch, usually `main`.
3. Check that `index.html` and `.nojekyll` are both at the repository root. If your file manager hid `.nojekyll`, use **Add file → Create new file** and create it with blank contents.
4. In **Settings → Pages**, set **Source** to **Deploy from a branch**. Select your publishing branch and `/(root)`, then save.
5. Open the address shown in **Settings → Pages**. Publication can take up to 10 minutes. Check the navigation and any PDF links on the live site.

See the [GitHub Pages quickstart](https://docs.github.com/en/pages/quickstart) and [publishing-source instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

For later updates, edit the relevant HTML file on GitHub and commit to the same branch. If you change a PDF, upload its replacement under the same filename to preserve its link.
