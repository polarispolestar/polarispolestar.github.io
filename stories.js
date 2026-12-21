// A link to #story-name opens that story on top of the page. Back, Escape and Close return to the page.
// The white papers moved to the blog. Old links still work.
const moved = ["logic-and-neural-networks", "cleaning-noisy-images", "finding-hidden-groups"].find((n) => location.hash === "#story-" + n);
if (moved) location.replace(`/blog/${moved}/`);
let opened = false; // true when the story was opened from this page, so Back can undo it

function sync() {
  const id = location.hash.slice(1);
  const story = id.startsWith("story-") && document.getElementById(id);
  document.querySelectorAll("dialog[open]").forEach((d) => d !== story && d.close());
  if (story && !story.open) {
    story.showModal();
    story.scrollTop = 0;
  }
  document.documentElement.classList.toggle("reading", !!story);
}
function shut() {
  if (opened) history.back();
  else {
    history.replaceState(null, "", location.pathname);
    sync();
  }
  opened = false;
}
document.addEventListener("click", (e) => {
  if (e.target.closest('a[href^="#story-"]')) opened = true;
  if (e.target.closest(".shut") || e.target.matches("dialog")) shut();
});
document.querySelectorAll("dialog").forEach((d) =>
  d.addEventListener("cancel", (e) => {
    e.preventDefault();
    shut();
  })
);
addEventListener("hashchange", sync);
sync();
