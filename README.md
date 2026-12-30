# Song Roadmap

A one-page guide from a song idea to its release, written for one independent singer.

Open it: https://imdhirajchouhan001.github.io/song-roadmap/

## Tabs

| Tab | What it holds |
|---|---|
| Path | 93 steps in 19 stages. 19 are done once, 74 repeat for every song. |
| 5 songs | Five lanes for 2027, one song each, with the recipe, practice, gate and dates. |
| Top 100 | What the 100 most-streamed songs on Spotify have in common, and how each was made. |
| Makers | 28 profiles of artists and producers: sound and process, each with its source. |
| Mind | 40 findings on listeners and platform rules. |
| Big goal | A Billboard and Grammy plan from the official rules. |

## Good to know

- Ticks are saved in the browser you use. They do not move between a phone and a laptop.
- The page needs internet, because it loads the Tailwind script.
- This repository holds the page only. The research and build files are not here.

## How it was made

The page was written by Claude, an AI model. "I" and "My view" on the page mean Claude. "You" and "Your data" mean
the singer. The footer of the page lists what was checked and what was not.

## Sources

Song credits and many story facts come from Wikipedia, licensed
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The list of songs is as of 22 December 2026.
Every other fact links to its source on the page. Nothing here promises a chart place or an award.

## My songs

The **My songs** tab shows each song being made: its stage, next steps, arrangement map, lyrics and brief.
Addresses: `#songs` for the list, `#songs/<slug>` for one song, `#songs/<slug>/sec-map` for a part of its page.

The data is `data/my-songs.js`. Do not edit it by hand. It is written from the song folders in the
`music-mentor` repo:

```bash
# in the music-mentor repo, with this repo cloned next to it
uv run skills/music-mentor/scripts/arrangement_map.py songs/<song>/production/arrangement.json --site ../song-roadmap
```

That adds the song, or updates it if its `slug` is already there, and keeps the other songs. Then commit and
push this repo. When `app.js` or a data file changes, raise the `?v=` number on its script tag in `index.html`
so browsers load the new file.

### Song types

`data/genres.js` is a general genre library (families, genres, typical tempo, two example songs, and one sound
for each part). The **Song type** dropdown in a song's arrangement map reads it, and My songs lists it. It is kept
by hand: add a genre by adding one entry with a sound for each part id (`picked`, `strum`, `answer`, `pad`,
`bass`, `perc`, `harmony`; `null` leaves the part out). A song's tracks must use those ids to follow a type.
