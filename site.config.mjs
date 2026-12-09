// One place for site-wide settings. Plain values only: no passwords or keys here.
export default {
  siteUrl: 'https://www.sunbeamspirit.com',
  siteName: '小光芒心靈見證',
  lang: 'zh-Hant',
  // Folder name under ../work/export and ../work/media (owner's PC only).
  workSite: 'chi',
  // Audio files live on Cloudflare R2 (Phase 6). The path after this base is "audio/<year>/<month>/<file>.mp3".
  // `npm run dev` serves them from ..\work\media\chi instead (see astro.config.mjs).
  audioBase: process.env.AUDIO_BASE ?? 'https://media.sunbeamspirit.com',
  // Contact link (mailto:). Empty = the contact box says the address is not set yet.
  contactEmail: 'hoiforbsf@gmail.com',
  pageSize: 12,
};
