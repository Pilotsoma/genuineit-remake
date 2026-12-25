# Cinematic redesign — design

**Status:** approved in conversation, 25 Dec 2026.

## Intent
Make GenuineIT look established enough that companies trust it with projects and hiring. Today the site has no
photography or video, one dots-and-lines pattern stands in for everything, and the home page is a long run of
similar boxes.

## Goals
- Lead with companies seeking IT help; job seekers get a clear second path.
- Home opens on a full-screen film of Houston at dusk under the current headline. Phones, reduced-motion and
  data-saver visitors get a still.
- Each of the 12 industries has its own image, on its card and its page.
- Matching images for service groups, solution groups, overviews, About, Careers and Contact, in one cinematic
  style built on the navy and cyan.
- Shorter home page: bigger images, fewer boxes, smoother motion. Inner pages get the image-led header.

## Non-goals
Wording, logo, page addresses, redirects, forms and LCA records do not change.

## Anti-goals
- AI-made people presented as GenuineIT staff, clients or offices. Any figures are unidentifiable; no image is
  captioned as a real GenuineIT place or person. All generated images are decorative (`alt=""`).
- A slower site: film never blocks first paint and is not downloaded on phones.
- Text that is hard to read over a picture (WCAG AA stays the floor).

## Constraints
- Static export on Apache/PHP; the CSP allows only same-origin media, so files are self-hosted.
- At most 150 of the 211 Higgsfield credits; try the cheaper video model first.

## Approaches
1. **Photography in the existing templates + rebuilt home (chosen).** Every page improves, all routes and content survive.
2. Home page only. Cheaper, but the first click lands back on the old look.
3. New site from scratch. Risks redirects, LCA and form behaviour for no visual gain.

## Left to the builder
Exact crops, overlays, section order below the hero, and motion timing.
