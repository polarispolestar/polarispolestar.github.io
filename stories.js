// Papers and projects used to open on this page. Old links still work and go to the new pages.
const blog = ["logic-and-neural-networks", "cleaning-noisy-images", "finding-hidden-groups"];
const work = [
  "defense-that-knows-when-to-stop",
  "private-recommendations",
  "selling-in-a-new-country",
  "models-that-write-prompts",
  "compressing-text-with-neural-networks",
  "what-privacy-costs",
  "api-sentinel",
  "image-recognition",
  "skillgate",
  "agroai",
];
const old = location.hash.replace("#story-", "");
if (blog.includes(old)) location.replace(`/blog/${old}/`);
if (work.includes(old)) location.replace(`/work/${old}/`);
