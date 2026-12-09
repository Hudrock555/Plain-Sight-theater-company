# Plain Sight Theatre Co. website

A static website for Plain Sight Theatre Co., a fictional immersive theater company (Theater Management final project, Hudson Witrock).

## Pages
| File | What it is |
| --- | --- |
| `index.html` | Home: hero, how it works, next show countdown, season, mission, audience promise, partner, sign-up |
| `about.html` | Story, mission, vision, audience, org chart, board of directors + committee |
| `season.html` | 2027 season (5 shows with dates) and full calendar |
| `programs.html` | Revenue streams: improv workshop, fundraiser, private bookings, merch |
| `partners.html` | Strategic partnership with Common Ground Brewing Co. + venue partner info |
| `spaces.html` | Facilities overview and Back Room rental rates |
| `staff.html` | Internal (not in the menu): budget, production calendar, meeting agenda, protocol, chart of accounts |

## Put it on GitHub Pages
1. Create a new **public** repository on github.com (for example `plain-sight`).
2. Click **Add file → Upload files**, drag in everything inside this folder (keep the `assets` folder), and click **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment*, set Source to **Deploy from a branch**, Branch to **main**, folder **/ (root)**, then **Save**.
4. Wait a minute or two. Your site appears at `https://YOUR-USERNAME.github.io/plain-sight/`.
5. The staff page is at `https://YOUR-USERNAME.github.io/plain-sight/staff.html` (also linked in tiny text in the footer).

## Editing
Everything is plain HTML and one stylesheet (`assets/css/style.css`). Colors and fonts are set at the top of the stylesheet. Fonts are bundled in `assets/fonts`, so nothing loads from outside sites. The images in `assets/img` are original generated artwork.
