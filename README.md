# SparkED website

The website for SparkED, a student-led program that teaches free weekly
science classes for kids ages 8 to 14 in Edison, NJ.

> **Not a registered nonprofit yet.** Until SparkED is officially registered,
> the site calls it a "student-led program" (学生主导的项目). After you register,
> switch it back to "nonprofit" (非营利组织) in two lines of each translation
> file, `messages/en.json` and `messages/zh.json`: `about.intro` and
> `footer.program`. Then update the first line of this README too.

The site works in English and Simplified Chinese. It is a fully static site,
so there is no database, no logins, and no server to pay for. You edit plain
text files, and Vercel rebuilds the site for free every time you push a change.

---

## Before you launch: checklist

- [ ] `config/site.ts`: Instagram handle (hidden on the site until you add one) and (later) logo
- [ ] `config/site.ts`: set up the contact form (see [Contact form](#7-set-up-the-contact-form))
- [ ] `config/site.ts`: make the chapter application form and paste its link (see [The chapter application form](#the-chapter-application-form))
- [ ] `data/impact.ts`: real numbers, then set `placeholder: false` (the results on the home page stay hidden until you do)
- [ ] `data/photos.ts`: add your class photos and the founder photos, 8 in all (see [Photos](#photos))
- [ ] `data/team.ts` and the "Our story" text in `messages/*.json`: rewrite the starter bios and story in your own words
- [ ] Get Involved page: check that the sign-up steps for parents match how the Chinese school really works
- [ ] `data/course.ts`: check the address and room details for Edison High School
- [ ] Ask a Chinese-speaking parent to read `messages/TRANSLATION_NOTES.md`
- [ ] After you connect your domain, update `url` in `config/site.ts`

Run `npm run check` at any time. It lists every placeholder that is still left.

---

## 1. Run the site on your computer

1. Install **Node.js** (the "LTS" version) from [nodejs.org](https://nodejs.org). You need version 20.9 or newer.
2. Open Terminal, go to this folder, and install the packages (only needed the first time):

   ```bash
   npm install
   ```

3. Start the site:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser. When you save a file, the page updates by itself. Press `Ctrl + C` in Terminal to stop.

Other commands:

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the site on your computer while you edit |
| `npm run check` | Checks all site text against our writing rules and lists leftover placeholders |
| `npm run build` | Builds the full site into the `out` folder, exactly like Vercel does. Use it to catch errors before you push. |
| `npm run lint` | Checks the code for common mistakes |

---

## 2. Where everything lives

You will almost never need to touch anything in `src/`. Everything you update
regularly is in these folders:

| What you want to change | File |
| --- | --- |
| Weekly recaps | `content/recaps/` (one Markdown file per week, per language) |
| Recap photos | `public/recaps/<recap name>/` |
| The four fact cards, the photo badge, and your results on the home page | `data/impact.ts` |
| Every other photo on the site, including the founders | `data/photos.ts` and `public/photos/` |
| Course outline, schedule, location, ages | `data/course.ts` |
| Founder bios | `data/team.ts` |
| Org name, tagline, logo, email, Instagram, contact form | `config/site.ts` |
| Every color on the site | `config/theme.ts` |
| Chapter application link | `config/site.ts` (`chapterApplicationUrl`) |
| Questions for the chapter application form | `CHAPTER_FORM_QUESTIONS.md` |
| Headline sizes and other text styles | the TYPE STYLES block in `src/app/globals.css` |
| Every other word on the site (buttons, headings, page text) | `messages/en.json` and `messages/zh.json` |
| Notes on the Chinese translation | `messages/TRANSLATION_NOTES.md` |

---

## 3. Add a weekly recap

Each class gets one short post. Adding a week means adding **one file**
(plus an optional Chinese file).

### Step 1: Create the English file

Copy `content/recaps/_template.en.md` and rename the copy using the class date
and a few words about the topic:

```
content/recaps/2026-11-22-flight-and-air-resistance.en.md
```

- Start with the date as year-month-day (`2026-11-22`). This is the date shown on the site.
- Then a few lowercase words joined by dashes.
- End with `.en.md`.

### Step 2: Fill it in

```markdown
---
title: Paper planes take flight
topic: Flight and air resistance
unit: physics
askAtHome: Ask your child which plane design flew the farthest, and why.
---

This week we learned about lift, drag, and gravity. Teams folded paper planes
and tested them for distance, then for accuracy at a target. The winning plane
flew 9 meters. Most of the best designs had wide, flat wings.
```

The part between the two `---` lines is called the front matter. Here is what each field means:

| Field | Required? | What to write |
| --- | --- | --- |
| `title` | Yes | A short, friendly headline |
| `topic` | Yes | What the class covered |
| `unit` | Yes | `physics`, `chemistry`, `biology`, or `general` |
| `askAtHome` | No | One question parents can ask their kids at home |
| `photos` | No | A list of photos (see below) |
| `draft` | No | `true` hides the post while you are still writing it |

Under the second `---`, write 3 to 4 sentences about the class.

### Step 3 (optional): Add the Chinese version

Create a file with the **same name** but ending in `.zh.md`:

```
content/recaps/2026-11-22-flight-and-air-resistance.zh.md
```

```markdown
---
title: 纸飞机起飞啦
topic: 飞行和空气阻力
askAtHome: 问问孩子：哪种纸飞机飞得最远？为什么？
---

这周我们学习了升力、阻力和重力。……
```

You only need `title`, `topic`, and the text. Anything you leave out (like
`unit` and `photos`) is copied from the English file.

**If you skip the Chinese file**, the Chinese site still shows the recap in
English, with a short note in Chinese saying a translation is coming.
You can add the Chinese file later.

### Step 4 (optional): Add photos

1. Make a folder named after the recap file, without `.en.md`:
   `public/recaps/2026-11-22-flight-and-air-resistance/`
2. Put the photos in it. Use lowercase file names with no spaces, like `plane-test.jpg`.
   Resize big phone photos to about 1600 pixels wide so the page loads fast.
3. List them in the English file's front matter:

   ```yaml
   photos:
     - src: plane-test.jpg
       alt: Two students measuring how far a paper plane flew with a tape measure.
   ```

   `alt` describes the photo for people who cannot see it. It is required.

> **Photo rules.** We only post photos of students when we have permission
> from their parents. We never post kids' full names, in the text, the alt
> text, or the file names. Skip any photo where a name tag or other personal
> details can be read. Photos are always optional.

### Step 5: Check and publish

```bash
npm run check
```

```bash
npm run build
```

If the build finds a problem in a recap, it stops and tells you the file and
the fix, for example:

```
Problem in content/recaps/2026-11-22-flight-and-air-resistance.en.md:
  - unit must be one of: physics, chemistry, biology, general
```

When everything passes, publish it (see [Deploy](#8-deploy-to-vercel-for-free)):

```bash
git add .
git commit -m "Add recap for Nov 22"
git push
```

Vercel rebuilds the site in about a minute. The new recap shows up first on
the Recaps page and on the home page.

---

## 4. Update other content

**Numbers on the home page.** All of them are in `data/impact.ts`:

- `heroBadge` is the small white badge on the big photo. It says "50 minutes"
  for now, which comes from the class time. Swap in a real number when you have one.
- `facts` is the four navy cards. To show a real number, change a card's
  `value` and `label`. The file lists the icons you can pick from.
- `impact` is your real results. It is hidden for now, because the numbers are
  only samples. Put in your real numbers (three or four fit best), then change
  `placeholder: true` to `placeholder: false`. They appear under the four cards.

<a id="photos"></a>
**Photos.** Until you add a photo, the site shows a frame that says "Photo
coming soon". There are 8 places for photos, and all of them are set in
`data/photos.ts`:

| Slot | Where it shows | Size in pixels |
| --- | --- | --- |
| `hero` | Home page, the big photo at the top | 1440 x 1200 |
| `sunday` | Home page, the dark section about Sundays | 1200 x 960 |
| `story` | About page, next to our story | 1200 x 960 |
| `classes` | Classes page | 1200 x 960 |
| `schools` | Get involved page, the part for schools | 1200 x 960 |
| `chapter` | Start a chapter page | 1200 x 960 |
| `bruce` and `pranav` | Founder photos on the About page | 1000 x 1000 |

To add one:

1. Put the photo in `public/photos/`, for example `public/photos/hero.jpg`.
2. Open `data/photos.ts` and find its slot. Change `src: null` to `src: "/photos/hero.jpg"`.
3. Write `alt`, a short description of the photo, in both languages. It is for
   people who cannot see the photo. (Founder photos already have one.)

A bigger photo is fine. A photo with a different shape is cropped to fit, so
keep faces and hands near the middle. When you run the site with `npm run dev`,
each empty frame shows the file name and size to use. Visitors never see that.
`npm run check` lists the empty slots. If a path is misspelled, the build stops
and tells you which one.

> Only use a photo of students if every parent gave permission, and never write
> a child's full name in the caption, the description, or the file name.

**Course outline.** Open `data/course.ts`. Each unit has a list of `lessons`.
Every piece of text has an English and a Chinese version side by side:

```ts
title: { en: "Forces and bridges", zh: "力和桥梁" },
```

**Founder bios.** Open `data/team.ts` and rewrite the text in your own words.

**Page text.** Every other word on the site is in `messages/en.json` and
`messages/zh.json`. Both files have the same structure, so find the same line
in each file and change both. Words in curly braces like `{name}`, `{school}`,
`{min}`, or `{email}` are filled in automatically from the config, so keep
them as they are.

**Headlines.** Words between *asterisks* in a headline are shown in color, like
`"Our *story*"`. Most sections use orange, and some use sky blue. Mark one key
phrase, not the whole line. This works in page titles, section titles, and
the tagline in `config/site.ts`.

If you add a new line to `en.json` and forget it in `zh.json`, the build will
show a TypeScript error pointing to `zh.json`. Add the missing line to fix it.

---

## 5. Change the name, logo, or colors

- **Name:** in `config/site.ts`, change `name.en` and `name.zh`. Use the same name twice if you do not have a Chinese name.
- **Tagline:** in `config/site.ts`, change `tagline.en` and `tagline.zh`. This is the big headline on the home page. Put `*asterisks*` around the key words.
- **Logo:** until you have a logo, the site shows the name next to a simple orange spark. To add one, put the file in `public/` (for example `public/logo.svg` or `public/logo.png`, square works best) and set `logo: { src: "/logo.svg" }` in `config/site.ts`. It replaces the spark.
- **Browser tab icon:** replace `src/app/icon.svg` with your own square SVG (keep the same file name).
- **Colors:** every color is in `config/theme.ts`, with a note about where it is used. Change a code there and the whole site updates, including the share image. The browser tab icon has its own colors in `src/app/icon.svg`.

> **Keep it readable.** Text on orange and on sky blue is always navy, because
> white is too hard to read there. On light sections, colored words use a deeper
> orange and a deeper blue for the same reason. If you change colors, check each pair at the
> [WebAIM contrast checker](https://webaim.org/resources/contrastchecker/).
> Text needs a ratio of at least 4.5 to 1, or 3 to 1 for big headlines.

The share image (what shows up when someone posts a link in iMessage or
Slack) is created automatically from the name, tagline, and colors when the site builds.

---

## 6. Writing rules

All site copy follows these rules:

- Clean and friendly, fun but not hype. No marketing buzzwords and no strings of exclamation points.
- No em dashes or en dashes anywhere, in English or Chinese.
- Never call our classes "lab" or "experiment" (or 实验). Use activity, challenge, demonstration, simulation, or build.
- Do not mention chemicals or safety rules. Chemistry is taught with online simulations.
- Short, literal sentences so they translate cleanly.
- In Chinese, "free body diagram" is always 受力图.

`npm run check` scans the recaps, translation files, data, and config for
dashes and banned words, and tells you the exact file and line to fix.

---

## 7. Set up the contact form

The form uses [Formspree](https://formspree.io), which forwards messages to
your email for free. No server is needed.

1. Sign up at formspree.io with the org email.
2. Create a new form. Formspree gives you a link like `https://formspree.io/f/abcdwxyz`.
3. Copy the part after `/f/` (here, `abcdwxyz`) into `config/site.ts`:

   ```ts
   formspreeId: "abcdwxyz",
   ```

4. Push the change, then send yourself a test message from the live site.

Until you do this, the form is shown but turned off, with a note asking people
to email you instead. The free plan has a monthly message limit, which is
plenty for a small group. A hidden "honeypot" field blocks most spam bots.

The form says clearly that it is for parents and adults only. Teen volunteers
are asked to email you instead.

### The chapter application form

High school students in other places can apply to start a SparkED chapter on
the **Start a chapter** page (`/en/chapters/` and `/zh/chapters/`). The page
links to it from the Get involved page, the footer, and the bottom of the
home page. It is not in the top menu.

The application itself is a Google Form that you make. We do not collect it
on our own site.

1. Make the form with the questions in `CHAPTER_FORM_QUESTIONS.md`.
2. Paste its link into `config/site.ts`:

   ```ts
   chapterApplicationUrl: "https://forms.gle/abc123",
   ```

3. The page promises a reply within one week. If that changes, edit the answer
   under "How long does it take to hear back?" in `messages/en.json` and
   `messages/zh.json`.

Until you paste the link, the **Apply to start a chapter** button shows
"Not open yet" and asks students to email you. `npm run check` reminds you
until the link is there.

---

## 8. Deploy to Vercel for free

You only do this once. After that, every `git push` updates the live site.

### Put the code on GitHub

1. Make a free account at [github.com](https://github.com) and create a new, empty repository (for example `sparked-site`).
2. In Terminal, in this folder, run these one at a time (replace `YOUR-NAME`):

   ```bash
   git init
   ```

   ```bash
   git add .
   ```

   ```bash
   git commit -m "First version of the site"
   ```

   ```bash
   git branch -M main
   ```

   ```bash
   git remote add origin https://github.com/YOUR-NAME/sparked-site.git
   ```

   ```bash
   git push -u origin main
   ```

   If you prefer buttons over commands, [GitHub Desktop](https://desktop.github.com) does the same thing.

### Connect Vercel

1. Go to [vercel.com](https://vercel.com) and sign up with your GitHub account.
2. Click **Add New**, then **Project**, and import your `sparked-site` repository.
3. Vercel detects Next.js automatically. You do not need to change any settings. Click **Deploy**.
4. In about a minute, your site is live at an address like `sparked-site.vercel.app`.

From now on, every push to `main` redeploys the site. If a build fails (for
example, a typo in a recap), the old version stays online and Vercel shows the
error on your project's **Deployments** page.

> Vercel's free Hobby plan is meant for personal, non-commercial projects. A
> student project with no ads or sales usually fits, but read their fair use
> rules. The built site is plain files in the `out` folder, so it also works on
> Netlify, Cloudflare Pages, or GitHub Pages if you ever need to move.

---

## 9. Use your own domain

1. Buy a domain from a registrar such as Cloudflare, Porkbun, or Namecheap. A `.org` costs around $10 to $15 a year.
2. In Vercel, open your project, go to **Settings**, then **Domains**, and add your domain (for example `sparked.org`). Add the `www` version too.
3. Vercel shows the exact DNS records to add. Copy them into your registrar's DNS settings.
4. Wait a few minutes (sometimes up to a few hours). Vercel sets up HTTPS for you.
5. Update `url` in `config/site.ts` to your new address (for example `https://sparked.org`, no slash at the end) and push. This keeps the sitemap and share previews correct.

---

## 10. Sharing links with parents

- Every page exists in both languages: `/en/...` and `/zh/...`.
- **In the WeChat group, share `/zh/` links** (for example `https://sparked.org/zh/`) so parents land on the Chinese version right away.
- The language button in the header switches to the same page in the other language and remembers the choice on that phone.
- The bare address (`https://sparked.org/`) sends people to the language they picked before, or to Chinese if their phone is set to Chinese.

---

## 11. Privacy and kids

- **We do not collect any data from children.** There are no accounts, no analytics, and no cookies.
- The contact form is for parents and adults only, and it says so on the page.
- **Photos:** we only post photos of students with parent permission, and we never post kids' full names. Recap photos are always optional.
- To take a recap photo down, delete the file and its lines in the recap, then push. For any other photo, delete the file, set its `src` back to `null` in `data/photos.ts`, then push.

---

## 12. Troubleshooting

| Problem | Fix |
| --- | --- |
| `Problem in content/recaps/...` | Read the lines under it. They name the file and what to fix. |
| A TypeScript error in `zh.json` or `en.json` | One file has a line the other is missing. Make both files match. |
| `npm run check` shows a ✗ | Fix the text on the line it points to. |
| The live site did not change | Check the **Deployments** page on Vercel for a failed build, then refresh the page. |
| `Port 3000 is in use` | Another copy of the site is running. Stop it with `Ctrl + C`, or use the address Terminal shows. |

---

## How it is built (for the curious)

- [Next.js 16](https://nextjs.org) (App Router) with TypeScript, exported as a fully static site (`output: "export"`)
- [Tailwind CSS 4](https://tailwindcss.com), with colors fed in from `config/theme.ts`
- Fonts through `next/font`, served from our own site: Plus Jakarta Sans (headlines) and Inter (body) in English, Noto Sans SC in Chinese. Phones only download the pieces of the Chinese font that a page needs.
- Icons from [Lucide](https://lucide.dev), picked in `src/lib/icons.ts` and in each page
- Two languages through a `[locale]` route (`/en`, `/zh`) and two translation files
- Recaps are Markdown files read with `gray-matter` and `remark`, with front matter checked by `zod`
- Share images made at build time with `next/og`, plus `sitemap.xml`, `robots.txt`, and language tags for search engines

Code map:

```
src/app/[locale]/          one folder per page (about, classes, recaps, ...)
src/app/(root)/            the bare address, which picks a language
src/app/global-not-found.tsx   the 404 page
src/components/            header, footer, page sections, photo frames, recap cards, contact form
src/components/ui.tsx      shared pieces: colored sections, curves, buttons, cards
src/lib/                   recap loader, language helpers, icons, page metadata
scripts/check-copy.mjs     the writing-rules checker
```
