// Turns the simple text files in tools/questions/ into the app's question file, lessons/questions.js, and checks them first.
// Run it with: node tools/build-questions.js     Add new questions to the END of a topic, so students keep their saved results.
//   # id | Topic          starts a topic
//   ? question            pick one:            = right answer, - wrong answer :: why it's wrong
//   T / F statement       true or false
//   N question            type a number:       = answer | unit, - common mistake :: what went wrong
//   M question            pick every right one: + right, - wrong :: why
//   O question            put in order:        > first, > second ...
//   P question            match the pairs:     & left => right
// Flashcards are in tools/questions/cards.txt: "# topic id", then "front :: back" on each line. Add new ones to the END of a topic too.
//   ! why the right answer is right            % a sum that must give the answer (JavaScript, ** for powers)
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
const TYPE = {N:"num", M:"many", O:"order", P:"match"}, seen = new Set(), problems = [], out = []; let total = 0;
const cards = {}; let topic, all = new Set();
fs.readFileSync(path.join(__dirname, "questions", "cards.txt"), "utf8").split(/\r?\n/).forEach((line, n) => {
  if (!line.trim()) return;
  const bad = m => problems.push(`Cards line ${n+1}: ${m}: ${line}`);
  if (line.startsWith("# ")) { topic = line.slice(2).trim(); if (cards[topic]) bad("topic used twice"); cards[topic] = []; return; }
  const p = line.split(" :: ").map(x => x.trim()); if (p.length !== 2 || !p[0] || !p[1]) return bad("needs one front and one back");
  if (all.has(p[0])) bad("card used twice"); all.add(p[0]); if (p[0].length > 90 || p[1].length > 130) bad("too long for a card"); cards[topic].push(p);
});
const nums = s => (s.replace(/−/g, "-").replace(/[⅓½¼]/g, c => ({"⅓":1/3,"½":.5,"¼":.25})[c]).match(/-?\d+(\.\d+)?/g) || []).map(Number);
for (const S of ["Maths","Physics","Chemistry","Biology"]) {
  const sets = []; let set, q;
  fs.readFileSync(path.join(__dirname, "questions", S.toLowerCase() + ".txt"), "utf8").split(/\r?\n/).forEach((line, n) => {
    if (!line.trim()) return;
    const k = line[0], v = line.slice(2).trim(), bad = m => problems.push(`${S} line ${n+1}: ${m}: ${line}`), two = d => { const i = v.indexOf(d); if (i < 0) bad("missing " + d); return [v.slice(0, i).trim(), v.slice(i + d.length).trim()]; };
    if (line[1] !== " ") return bad("bad line");
    if (k === "#") { const [id, title] = two("|"); set = {id, subject:S, title, quiz:[]}; if (seen.has(id)) bad("topic used twice"); seen.add(id); sets.push(set); }
    else if ("?TFNMOP".includes(k)) { q = {id:"n" + (set.quiz.length + 1), n:n+1}; if (TYPE[k]) q.type = TYPE[k]; q.q = v; if (seen.has(v)) bad("question used twice"); if (!/^(Put these in order, smallest first\.|Match each word to its meaning\.)$/.test(v)) seen.add(v); if (k === "T" || k === "F") { q.a = k === "T" ? "True" : "False"; q.w = [[k === "T" ? "False" : "True", ""]]; } else if (k === "?" || k === "N") q.w = []; else if (k === "M") { q.a = []; q.w = []; } else q.a = []; set.quiz.push(q); }
    else if (k === "=") { if (q.type === "num") { const [a, u] = v.split("|").map(x => x.trim()); q.a = a; if (u) q.unit = u; } else q.a = v; }
    else if (k === "+" || k === ">") q.a.push(v);
    else if (k === "-") q.w.push(two("::"));
    else if (k === "&") q.a.push(two("=>"));
    else if (k === "!") q.ok = v;
    else if (k === "%") { let r = [Function(`return [${v.replace(/^\((.*,.*)\)$/, "$1").replace(/^sorted\((.*)\)(\[\d\])$/, "$1.sort((a,b)=>a-b)$2").replace(/^(\d+)$/, "$1")}]`)()].flat(), have = nums(q.a); q.sum = true; if (r.length > have.length || r.some((x, i) => Math.abs(x - have[i]) > 1e-6 * Math.max(1, Math.abs(x)))) bad(`the sum gives ${r}, but the answer says ${q.a}`); }
    else bad("unknown line");
  });
  sets.forEach(s => s.quiz.forEach(q => {
    const bad = m => problems.push(`${S} line ${q.n}: ${m}: ${q.q}`), all = q.type === "match" ? [...q.a.map(x => x[0]), ...q.a.map(x => x[1])] : [].concat(q.a, (q.w || []).map(x => x[0]));
    if (!q.ok) bad("no explanation"); if (new Set(all).size !== all.length) bad("same answer twice");
    if (!q.type && q.w.length !== 3 && !/^(True|False)$/.test(q.a)) bad("needs 3 wrong answers");
    if (q.type === "num") { if (!(+q.a > 0)) bad("the answer must be a plain number above 0"); if (q.w.some(x => !isFinite(x[0]) || Math.abs(x[0] - q.a) <= .01 * q.a)) bad("a listed mistake isn't a number, or is too close to the answer"); if (!q.sum) console.log("no sum to check:", q.q); }
    if (q.type === "many" && (q.a.length < 2 || !q.w.length)) bad("needs 2 right and 1 wrong"); if (/order|match/.test(q.type) && (q.a.length < 3 || q.a.length > 6)) bad("needs 3 to 6 items");
    [q.ok, ...(q.w || []).map(x => x[1])].forEach(t => { if (t && !/[.!?)]$/.test(t)) bad("explanation has no full stop"); });
    delete q.n; delete q.sum;
  }));
  total += sets.reduce((a, s) => a + s.quiz.length, 0);
  out.push(...sets.map(s => `{"id":${JSON.stringify(s.id)},"subject":"${S}","title":${JSON.stringify(s.title)},"cards":${(cards[s.id] || []).length},"quiz":[\n${s.quiz.map(q => JSON.stringify(q)).join(",\n")}]}`));
}
// Topics with their own lesson file say how many cards they have, so the app can show it before it loads the cards.
for (const id in cards) if (!seen.has(id)) { const f = path.join(root, "lessons", id + ".js"), m = fs.existsSync(f) && fs.readFileSync(f, "utf8").match(/\bcards: (\d+)/); if (!m || +m[1] !== cards[id].length) problems.push(`Cards: "${id}" isn't a topic, or lessons/${id}.js needs "cards: ${cards[id].length}"`); }
if (!problems.length) fs.writeFileSync(path.join(root, "lessons", "cards.js"), `// Made by tools/build-questions.js from tools/questions/cards.txt. Change that file, not this one.\nwindow.CARDS = {\n${Object.entries(cards).map(([id, c]) => `${JSON.stringify(id)}:${JSON.stringify(c)}`).join(",\n")}\n};\n`);
// One file, because one download is quicker than four on slow internet.
if (!problems.length) fs.writeFileSync(path.join(root, "lessons", "questions.js"), `// Made by tools/build-questions.js from tools/questions/. Change those files, not this one.\n(window.SETS = window.SETS || []).push(\n${out.join(",\n")});\n`);
console.log(problems.length ? "PROBLEMS\n" + problems.join("\n") : `${total} questions and ${all.size} flashcards, all checks passed.`); process.exitCode = problems.length ? 1 : 0;
