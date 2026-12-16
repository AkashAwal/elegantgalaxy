import { MODELS } from "@/data/led-tvs";

export const SITE_URL = "https://elegantgalaxy.in";

// One real remote photo per model, in MODELS order.
const REMOTE_IMAGES = [
  "/remote images/remote_1.webp",
  "/remote images/remote_2.webp",
  "/remote images/remote_3.webp",
  "/remote images/remote_5.webp",
  "/remote images/remote_6.webp",
  "/remote images/remote_7.webp",
  "/remote images/remote_8.webp",
  "/remote images/remote_9.webp",
];

export interface Remote {
  id:       string;
  name:     string;
  image:    string;
  /** 1200x630 JPG in /public/remote-og, used for link previews (WhatsApp, etc). */
  ogImage:  string;
  /** Absolute URL of the page whose OG image is this remote. */
  shareUrl: string;
}

export const REMOTES: Remote[] = MODELS.map((m, i) => ({
  id:       m.id,
  name:     `EG TV Remote ${i + 1}`,
  image:    REMOTE_IMAGES[i % REMOTE_IMAGES.length],
  ogImage:  `/remote-og/${m.id}.jpg`,
  shareUrl: `${SITE_URL}/products/led-tvs/remotes/${m.id}`,
}));

export const REMOTES_LIST_SHARE_URL = `${SITE_URL}/products/led-tvs/remotes`;
