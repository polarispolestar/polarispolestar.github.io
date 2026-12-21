# Portfolio

The source of my personal website: https://polarispolestar.github.io

It is a single page. There is nothing to install or build, except for the 3D city.

| Path | Contents |
| --- | --- |
| `index.html` | All the text, including the stories |
| `style.css` | Colors and layout |
| `intro.js` | The opening, where the name lights up |
| `stories.js` | Opens a story on top of the page |
| `src/city.js` | Source of the 3D city |
| `city.js` | Built version of the 3D city |
| `papers/`, `images/` | PDFs and pictures |

## After a change

Browsers keep saved copies of the scripts and styles. After editing one, change the `?v=` value next to its name in `index.html`, so that visitors get the new file.

## Add a story

1. Copy a `<dialog class="story">` block in `index.html` and give it a new `id`, such as `story-my-topic`.
2. Link to it with `<a href="#story-my-topic">Read the story</a>`.

## Change the 3D city

The city uses [three.js](https://threejs.org) (MIT licence). After a change to `src/city.js`, build it again:

```bash
npm install three esbuild
npx esbuild src/city.js --bundle --minify --outfile=city.js
```
