// The banner's PNGs as separate static files (/banner/<name>.<hash>.png), cut from overlay.svg at build time.
import type { APIRoute } from 'astro';
import overlay from '../../assets/banner/overlay.svg?raw';
import { bannerImages, type BannerImage } from '../../lib/banner';

export function getStaticPaths() {
  return bannerImages(overlay).map((img) => ({ params: { file: img.file }, props: { img } }));
}

export const GET: APIRoute = ({ props }) =>
  new Response((props as { img: BannerImage }).img.bytes as Uint8Array<ArrayBuffer>, { headers: { 'content-type': 'image/png' } });
