# Rajat & Riya · Wedding Invitation

A digital wedding invitation for WhatsApp sharing. It opens from a sealed envelope and has an English / हिंदी toggle, a live countdown, a separate screen for each ceremony with directions and add-to-calendar, the kids' special note and WhatsApp RSVP.

## Two links

| Link | For | Shows |
|---|---|---|
| `…/rajat-weds-riya/` | **Friends** | The Reception only (3 Feb, 8 PM, Braham Laxmi). Midnight-blue and gold design with fun, warm wording; the countdown runs to the Reception. |
| `…/rajat-weds-riya/family/` | **Family** | All seven ceremonies, from Satsang to Reception. Maroon and gold design; the countdown runs to the Barat (31 Jan, 7 PM). |

On the friends' link the pages turn by themselves once the envelope is opened, with a thin gold bar at the bottom showing the time left. Any touch or scroll pauses it, and it carries on a few seconds after the guest stops. The timings are under `autoAdvance` in `config.js`; set `autoAdvance: true` under `links.family` to turn it on for the family link too. Guests whose phones are set to reduce motion are not scrolled automatically.

Both links keep the Ganesh blessing, the families, the kids' note, the R.S.V.P. list and the contact numbers. An event appears on the friends' link only when it has `forFriends: true` in `config.js`. The friends' wording is `STR_FRIENDS` in `script.js`; each link's title, preview text, cover date and countdown are under `links` in `config.js`.

## Changing details

Everything (names, dates, venues, phone numbers, wording) is in **`config.js`**. A field ending in `Hi` is its Hindi version.

After any edit, run:

```sh
node tools/build.mjs
```

This regenerates `family/index.html`, the calendar files in `assets/calendar/` and each link's title and preview tags. Never edit `family/index.html` by hand.

### Still to fill in

1. **Google Maps pins**: paste each link into `mapsUrl` under `PLACES` in `config.js`. While a link is empty, "Directions" searches Google Maps by name and address.
2. **Background song**: save it as `assets/music/song.mp3` (both links use it). It starts when the guest taps the envelope, since phones only allow sound after a tap. The music button appears by itself once the file exists, and stays hidden until then.
3. **`SITE_URL`** in `config.js`: set it to the published address, then run `node tools/build.mjs` again so WhatsApp shows the preview card.

## Preview on this computer

```sh
python3 -m http.server 8765
```

Open <http://127.0.0.1:8765/> for friends or <http://127.0.0.1:8765/family/> for family.

Handy for testing:

- `?open` skips the envelope.
- `?fireworks` plays the celebration that starts when the countdown reaches zero.

## Link-preview images

WhatsApp shows `assets/images/og-friends.jpg` for the friends' link and `assets/images/og-family.jpg` for the family link. Both are rendered from `tools/og.html`. To re-render them after a design change, run this while the preview server is running:

```sh
node tools/og-image.mjs
```

## Publishing on GitHub Pages

1. Sign in to your personal GitHub account: `gh auth login`
2. From this folder, create the repository and push it:
   `git init && git add . && git commit -m "Wedding invitation" && gh repo create rajat-weds-riya --public --source . --push`
3. Turn on Pages: `gh api repos/<username>/rajat-weds-riya/pages -X POST -f "source[branch]=main" -f "source[path]=/"`
4. The site goes live at `https://<username>.github.io/rajat-weds-riya/` within a minute or two.

## Credits

The Ganesh artwork is by Ameya Narvankar (Noun Project), licensed [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Keep the credit line in the footer. All other illustrations are original to this invitation.
