// Reads the ARCHIDEIA channel's public feed and updates videos.js. Run: node tools/sync-videos.js
// Needs no key or account. The feed only shows the 15 newest videos, so older ones are kept from videos.js.
// To move a video to another topic, edit its "subject" and "topic" in videos.js. Later runs keep your choice.
const fs = require("fs"), path = require("path");
const CHANNEL = "UCXmMqIWaBEb84ylzuW6GaPQ";
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i+1] : null; };
const OUT = arg("--out") || path.join(__dirname, "..", "videos.js");

// Words in a title or hashtag that show which topic a video belongs to. Topic names must match TOPICS in index.html.
const WORDS = {
  Maths: {"Quadratic equations": /quadratic|factoris|factoriz|discriminant|completing the square/, "Trigonometry": /trigonometr|\btrig\b|\bsine\b|cosine|sohcahtoa/},
  Physics: {"Motion": /\bmotion\b|velocity|displacement|acceleration/, "Momentum": /momentum|collision|airbag/, "Forces": /\bforces?\b|newton|friction/, "Energy": /\benergy\b|kinetic/, "Waves": /\bwaves?\b|wavelength|frequency/, "Electricity": /electric|voltage|\bcircuits?\b|\bresistance\b/, "Pressure": /\bpressure\b|buoyan|\bfloats?\b/},
  Chemistry: {"Balancing chemical equations": /balanc/, "The mole": /\bmoles?\b|avogadro/},
  Biology: {"The cell": /\bcells?\b|mitochondri/, "Genetics": /genetic|\bgenes?\b|\bdna\b|inherit/}
};
const SUBJECT = {Maths:/#maths?\b|#mathematics/, Physics:/#physics/, Chemistry:/#chemistry/, Biology:/#biology/};

const plain = s => s.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&amp;/g,"&");
const pick = (s, re) => { const m = s.match(re); return m ? plain(m[1]) : ""; };

// Takes out hashtags and an ending like "| Physics", and puts back the space YouTube drops when a title was typed on two lines.
const tidy = s => s.replace(/#[\p{L}\p{N}_]+/gu,"").replace(/\s*\|\s*(maths?|physics|chemistry|biology)\s*$/i,"").replace(/([?!.])(?=[A-Z][a-z])/g,"$1 ").replace(/([a-z]{5,})(?=[A-Z][a-z]+ )/g,"$1. ").replace(/\s+/g," ").trim();

function read(xml) {
  return xml.split("<entry>").slice(1).map(e => {
    const raw = pick(e, /<title>([^<]*)<\/title>/), desc = pick(e, /<media:description>([^<]*)<\/media:description>/);
    const tags = (raw + " " + desc).match(/#[\p{L}\p{N}_]+/gu) || [];
    const text = (raw + " " + tags.join(" ")).toLowerCase();
    let subject = Object.keys(SUBJECT).find(s => SUBJECT[s].test(text)) || null, topic = null;
    for (const s of subject ? [subject] : Object.keys(WORDS)) { const t = Object.keys(WORDS[s]).find(t => WORDS[s][t].test(text)); if (t) { subject = s; topic = t; break; } }
    const chapters = [...desc.matchAll(/^\s*(?:(\d+):)?(\d{1,2}):(\d{2})\s+(.+?)\s*$/gm)].map(m => [(+m[1]||0)*3600 + +m[2]*60 + +m[3], m[4]]);
    const v = {id: pick(e, /<yt:videoId>([\w-]+)</), title: tidy(raw) || raw, date: pick(e, /<published>([^<]*)</), short: /\/shorts\//.test(e), subject, topic};
    if (chapters.length) v.chapters = chapters;
    return v;
  }).filter(v => v.id && v.date);
}

async function main() {
  const file = arg("--feed");
  let xml;
  if (file) xml = fs.readFileSync(file, "utf8");
  else { const r = await fetch("https://www.youtube.com/feeds/videos.xml?channel_id=" + CHANNEL, {signal: AbortSignal.timeout(20000)}); if (!r.ok) throw new Error("YouTube answered " + r.status); xml = await r.text(); }
  const feed = read(xml);
  if (!feed.length) throw new Error("No videos in the feed, so nothing was changed.");
  let old = [];
  if (fs.existsSync(OUT)) { const w = {}; new Function("window", fs.readFileSync(OUT, "utf8"))(w); old = w.VIDEOS || []; }

  const oldest = feed.map(v => v.date).sort()[0], ids = new Set(feed.map(v => v.id));
  // Missing from the feed although it should be there: the video was deleted or made private.
  const gone = old.filter(v => !ids.has(v.id) && (feed.length < 15 || v.date > oldest));
  const all = feed.map(v => { const o = old.find(x => x.id === v.id); return o && o.topic ? {...v, subject:o.subject, topic:o.topic} : v; })
    .concat(old.filter(v => !ids.has(v.id) && !gone.includes(v))).sort((a,b) => b.date.localeCompare(a.date));

  // A Short that doesn't name its topic belongs to the full lesson uploaded closest to it, within 36 hours.
  const guessed = [];
  all.filter(v => v.short && !v.topic).forEach(v => {
    const gap = x => Math.abs(new Date(x.date) - new Date(v.date));
    const near = all.filter(x => !x.short && x.topic && (!v.subject || x.subject === v.subject) && gap(x) < 36*36e5).sort((a,b) => gap(a) - gap(b))[0];
    if (near) { v.subject = near.subject; v.topic = near.topic; guessed.push(v); }
  });

  fs.writeFileSync(OUT, "// Made by tools/sync-videos.js from the ARCHIDEIA YouTube channel, newest first.\n// You can change a video's subject and topic here. The next update keeps your change.\nwindow.VIDEOS = [\n" + all.map(v => "  " + JSON.stringify(v)).join(",\n") + "\n];\n");
  // Save each video's picture beside the app, so pages load fast and also work where YouTube pictures are blocked.
  const dir = path.join(path.dirname(OUT), "thumbs"); fs.mkdirSync(dir, {recursive:true});
  await Promise.all(all.filter(v => !fs.existsSync(path.join(dir, v.id + ".jpg"))).map(async v => {
    // Some Shorts start on an almost empty frame. A very small file shows that, so a later frame (hq3) is used instead.
    for (const size of v.short ? ["hqdefault","hq3"] : ["maxresdefault","hqdefault"]) try {
      const r = await fetch(`https://i.ytimg.com/vi/${v.id}/${size}.jpg`, {signal: AbortSignal.timeout(15000)});
      if (!r.ok) continue;
      const pic = Buffer.from(await r.arrayBuffer()); fs.writeFileSync(path.join(dir, v.id + ".jpg"), pic);
      if (size !== "hqdefault" || !v.short || pic.length > 5000) return;
    } catch (e) {}
    if (!fs.existsSync(path.join(dir, v.id + ".jpg"))) console.log("No picture saved for: " + v.title);
  }));
  console.log(`${all.length} videos: ${all.filter(v => !v.short).length} full lessons, ${all.filter(v => v.short).length} Shorts.`);
  all.filter(v => !old.some(o => o.id === v.id)).forEach(v => console.log(`New: ${v.title} -> ${v.topic || "NO TOPIC FOUND, set it in videos.js"}${guessed.includes(v) ? " (guessed from upload time)" : ""}`));
  gone.forEach(v => console.log("Removed, no longer on YouTube: " + v.title));
}
main().catch(e => { console.error("Videos not updated: " + e.message); process.exit(1); });
