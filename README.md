# Portfolio

The source of my personal website: https://polarispolestar.github.io

It is a single page. There is nothing to install or build, except for the 3D city.

| Path | Contents |
| --- | --- |
| `index.html` | The text of the main page |
| `style.css` | Colors and layout |
| `intro.js` | The opening, where the name lights up, and the room for the scrolling |
| `stories.js` | Sends old story links to the new pages |
| `work/` | One interactive page for each paper and project |
| `blog/` | The blog. `blog.js` runs the steps of a post, and each post has its own script |
| `blog/train.py` | Trains the small network of the image post and writes `net.js` |
| `src/` | Source of the globe, the first slides (`story.js`) and the 3D city. `SLIDES` in `city.js` sets the slides and how long each one scrolls |
| `city.js` | Built version of the globe and the city |
| `papers/`, `images/` | PDFs and pictures |

## After a change

Browsers keep saved copies of the scripts and styles. After editing one, change the `?v=` value next to its name in `index.html`, so that visitors get the new file.

## Add a blog post

Copy a folder in `blog/` and its script. A script calls `stage()` with a list of steps. Each step has a `title`, a `text` and, if a click should do something, a button name in `act` and a function in `run`. `draw` paints the scene.

## Add a paper or a project

1. Copy a folder in `work/` and change its text.
2. Copy a script in `work/`, such as `agro.js`, and link it at the end of the new page. It calls `show()` with a list of steps, in the same way as a blog post. `work/kit.js` has the drawing helpers.
3. Add a card in `index.html` that links to `/work/my-topic/`.

## Change the 3D city

The city uses [three.js](https://threejs.org) (MIT licence). After a change in `src/`, build it again. The map is from [Natural Earth](https://www.naturalearthdata.com) (public domain).

```bash
npm install three esbuild
npx esbuild src/city.js --bundle --minify --outfile=city.js
```
