# Enterprise CMS Experience Demo

A small working editor that shows how shared components keep many pages consistent. Change the service notice once, and three pages update.

**This is a self-initiated demo.** Northbank Water is fictional. The editor isn't Adobe Experience Manager or a copy of any employer's system. It's a simplified model of ideas used in enterprise CMS work.

![The editor, with a list of pages and components, a page preview and editing fields](screenshot.png)

[Try it on my portfolio](https://alex-abainza-portfolio.netlify.app/work/enterprise-cms-experience/)

## What it does

- Stores each shared component once, so an edit reaches every page that uses it.
- Says how many pages a shared component affects before you edit it.
- Returns the affected pages to draft after an edit, then moves them through review and publishing.
- Stops a page from going to review while a field is empty.
- Keeps changes in the browser tab. Nothing is saved or sent.

## Run it

You need Node.js 24 and npm.

```
npm ci
npm run dev
```

Open the address it prints, usually `http://localhost:4321`.

## Where things are

| File | What it holds |
| --- | --- |
| `src/components/projects/CmsDemo.astro` | The editor's layout and styles |
| `src/components/projects/CmsPreview.astro` | The small preview used on my portfolio |
| `src/js/projects/cms.js` | The pages, the shared components and the editing steps |
| `src/pages/index.astro` | The page around the demo |
| `src/css/` | Colors, type sizes and base styles, shared with my portfolio |

The fonts are Inter and Space Grotesk, used under the [SIL Open Font License](src/assets/fonts/OFL.txt).
