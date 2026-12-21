# Portfolio

The source of my personal website: https://polarispolestar.github.io

It is a single page. There is nothing to install or build, except for the 3D city.

| Path | Contents |
| --- | --- |
| `index.html` | All the text, including the stories |
| `style.css` | Colors and layout |
| `intro.js` | The opening, where the name lights up |
| `stories.js` | Opens a story on top of the page |
| `blog/` | The blog. `blog.js` runs the steps of a post, and each post has its own script |
| `blog/train.py` | Trains the small network of the image post and writes `net.js` |
| `src/` | Source of the globe, the figures (`people.js`), the music (`music.js`) and the 3D city |
| `city.js` | Built version of the globe and the city |
| `papers/`, `images/` | PDFs and pictures |

## After a change

Browsers keep saved copies of the scripts and styles. After editing one, change the `?v=` value next to its name in `index.html`, so that visitors get the new file.

## Add a blog post

Copy a folder in `blog/` and its script. A script calls `stage()` with a list of steps. Each step has a `title`, a `text` and, if a click should do something, a button name in `act` and a function in `run`. `draw` paints the scene.

## Add a story

1. Copy a `<dialog class="story">` block in `index.html` and give it a new `id`, such as `story-my-topic`.
2. Link to it with `<a href="#story-my-topic">Learn more</a>`.

## Change the 3D city

The city uses [three.js](https://threejs.org) (MIT licence). After a change in `src/`, build it again. The map is from [Natural Earth](https://www.naturalearthdata.com) (public domain).

```bash
npm install three esbuild
npx esbuild src/city.js --bundle --minify --outfile=city.js
```
