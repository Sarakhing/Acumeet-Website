/**
 * The soft hero wash used site-wide, matched to the home hero (Figma 46:8423): white with three
 * faint glows — amber above centre, blue lower centre, magenta at the right edge. Sizes are in px
 * so the glows look the same on short and tall heroes.
 */
export const HERO_WASH = [
  'radial-gradient(480px 300px at 60% 210px, rgb(255 186 0 / 0.16), rgb(255 186 0 / 0))',
  'radial-gradient(620px 360px at 54% 640px, rgb(0 96 255 / 0.14), rgb(0 96 255 / 0))',
  'radial-gradient(560px 340px at 100% 520px, rgb(158 0 89 / 0.12), rgb(158 0 89 / 0))',
  '#fff',
].join(', ');

/**
 * The dark-hero version: kept quiet on purpose. One soft neutral light falls from the top centre
 * behind the headline, with a faint cool tint low on the right. No magenta glow.
 */
export const HERO_WASH_DARK = [
  'radial-gradient(900px 520px at 50% -60px, rgb(255 255 255 / 0.075), rgb(255 255 255 / 0))',
  'radial-gradient(640px 420px at calc(50% + 460px) 420px, rgb(0 77 229 / 0.07), rgb(0 77 229 / 0))',
].join(', ');
