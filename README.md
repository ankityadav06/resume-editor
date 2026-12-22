# Resume Studio

Build a resume in your browser, preview the A4 pages and save a PDF. The editor runs offline from one HTML file. No account, backend, build step or API key is needed.

## Get started

1. [Download the project](https://github.com/ankityadav06/resume-editor/archive/refs/heads/main.zip) and extract the ZIP.
2. Open `index.html` in a recent version of Chrome or Edge.
3. Fill in **Personal details** and expand sections in **Content**. Empty sections stay out of the preview.
4. Open **Design** to choose Classic, Modern, Professional or Minimal. Adjust the margins, fonts, colours, spacing and bullet style.
5. Select **Save as PDF**. In the print dialog choose Save as PDF, A4, 100% scale, no extra margins and no headers or footers. Check the preview before saving.

## Editing tips

- Use **+** beside the resume name to start a blank draft. Use **File → Duplicate resume** to tailor an independent copy for a specific job. Changes in a copy do not update the original.
- Drag a grip or use the arrows to reorder sections and entries. The eye hides content without deleting it. Hidden content is included in JSON backups.
- Add project links, custom sections or manual page breaks. Each section has separate typography settings for headings, entry titles and descriptions where applicable.
- Select text and use **B**, **I**, **U** or **Link**. The text box shows formatting marks and the preview shows the result. Turn on bullet points to make each line a separate item.
- Use **Fit to one page** to try tighter spacing, smaller margins and a smaller body font. If the content still needs more space, your settings stay unchanged. Undo also restores a successful fit.
- **Review** checks basic contact information, dates, links and repeated lines. Paste a job description for a simple English word comparison. The comparison cannot predict selection by hiring software.
- Use Ctrl/Cmd+Z to undo and Ctrl/Cmd+Shift+Z to redo. Undo history is limited to the current session. Ctrl/Cmd+S exports the active draft as JSON.

## Your data

Drafts autosave in local browser storage. Moving the HTML file, using private browsing, clearing browser data, or switching devices can make drafts unavailable. Keep a backup using **File → Back up all resumes**. **Import JSON** adds new copies and preserves existing drafts.

The app makes no network requests to process your resume. Job descriptions stay in memory until the tab is reloaded. Local storage and JSON backups are plain text. Keep them private and avoid shared computers. Never commit a real resume, PDF or backup to this public repository.

## Testing

The editor itself has no dependencies. For the optional browser tests, install Node.js and Google Chrome and run the following from the repository root.

```sh
npm install --no-save --ignore-scripts playwright-core@1.56.1
node tests/editor.cjs
```
