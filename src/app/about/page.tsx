import type { Metadata } from "next";
import { site } from "@/data/site";
import { JsonLd } from "@/components/JsonLd";

const title = "About AHAMMAD ALI (Ali Bhai) — YouTube AI Automation, Bangladesh";
const description =
  "AHAMMAD ALI (Ali Bhai) builds YouTube AI automation and AI agents in Bangladesh, for his own channels and for clients.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about/" },
  openGraph: { title, description, url: "/about/", type: "profile" },
  twitter: { title, description },
};

const channels = [
  { name: "Gooo AI News", href: site.youtubeGoooAI, note: "AI-made news channel I run with my own automation." },
  { name: "HUGA NEWS", href: site.youtubeHugaNews, note: "AI-made news channel built on the same YouTube automation." },
  { name: "Saja Production", href: site.youtubeSaja, note: "I am the voice and owner; run together with a partner." },
  { name: "Voice of Rangpur", href: site.youtubeVoiceOfRangpur, note: "Bangla science and mystery stories." },
];

const music = [
  { name: "Spotify", href: site.spotify },
  { name: "Apple Music", href: site.appleMusic },
  { name: "Deezer", href: site.deezer },
];

const profiles = [
  { name: "GitHub", href: site.github },
  { name: "Facebook", href: site.facebook },
  { name: "LinkedIn", href: site.linkedin },
];

const h2 = "t-display mt-14 text-[clamp(1.6rem,4vw,2.2rem)] text-text";
const p = "mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-text-2";
const a = "text-text underline underline-offset-4 hover:text-text-2";

export default function AboutPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${site.url}/about/`,
    name: title,
    mainEntity: { "@id": `${site.url}/#person` },
    about: { "@type": "Organization", "@id": "https://sajaproduction.live/#org", name: "Saja Production", url: "https://sajaproduction.live/" },
  };

  return (
    <article className="pt-28 pb-24 sm:pt-32">
      <JsonLd data={ld} />
      <div className="container-x">
        <h1 className="t-display text-[clamp(2.4rem,7vw,4.8rem)] text-text">About AHAMMAD ALI (Ali Bhai)</h1>

        <h2 className={h2}>Who I am</h2>
        <p className={p}>{site.description}</p>
        <p className={p}>
          Most people around me just call me <strong>Ali Bhai</strong>. My work today is YouTube AI automation: AI
          agents that find the story, write the script, record the voice, build the video and upload it.
        </p>

        <h2 className={h2}>Also known as</h2>
        <p className={p}>{[site.name, ...site.nicknames].join(" · ")}</p>

        <h2 className={h2}>My studio: Saja Production</h2>
        <p className={p}>
          I run <a href="https://sajaproduction.live/" className={a}>Saja Production</a>, my studio for AI agents,
          YouTube automation, AI tools, plugins and skills, and YouTube copyright help for creators.
        </p>

        <h2 className={h2}>YouTube channels</h2>
        <ul className="mt-4 space-y-3">
          {channels.map((c) => (
            <li key={c.name} className="text-[1.05rem] text-text-2">
              <a href={c.href} className={a} rel="me noopener" target="_blank">{c.name}</a> — {c.note}
            </li>
          ))}
        </ul>

        <h2 className={h2}>Music</h2>
        <p className={p}>I have released music as Ahammad Ali.</p>
        <ul className="mt-3 flex flex-wrap gap-5">
          {music.map((m) => (
            <li key={m.name}><a href={m.href} className={a} rel="me noopener" target="_blank">{m.name}</a></li>
          ))}
        </ul>

        <h2 className={h2}>Find me online</h2>
        <ul className="mt-3 flex flex-wrap gap-5">
          {profiles.map((m) => (
            <li key={m.name}><a href={m.href} className={a} rel="me noopener" target="_blank">{m.name}</a></li>
          ))}
          <li><a href={`mailto:${site.email}`} className={a}>{site.email}</a></li>
        </ul>
      </div>
    </article>
  );
}
