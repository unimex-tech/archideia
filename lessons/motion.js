// The notes follow the Motion video, part by part. The practice questions and flashcards are the "physics-motion" set, linked by SET_OF in index.html.
(() => {
  const i = s => `<i class="m">${s}</i>`, eq = s => `<p class="eq">${s}</p>`, over = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
  // A small graph: the axes and their labels, then whatever is drawn on them.
  const graph = (label, side, inside) => `<svg viewBox="0 0 260 180" role="img" aria-label="${label}"><path d="M40 14V146H246" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2.5" stroke-linecap="round"/><text x="48" y="24">${side}</text><text x="246" y="168" text-anchor="end">time</text>${inside}</svg>`;
  const line = d => `<path d="${d}" fill="none" stroke="#73c7ff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const same = "M40 146L132 62H232";

  (window.LESSONS = window.LESSONS || []).push({
    id: "motion",
    subject: "Physics",
    title: "Motion",
    about: "Describe any movement: how far, how fast, and how quickly it changes.",
    minutes: 9,
    youtube: "z3NhH1OQwYM",
    notes: [
      { t: 29, h: "Distance and displacement", b: `
        <p>You walk 3 m east, then 4 m north. How far have you gone? There are two right answers.</p>
        <ul>
          <li><b>Distance</b> is the total length of your path: 3 + 4 = 7 m.</li>
          <li><b>Displacement</b> is the straight line from start to finish, with its direction.</li>
        </ul>
        <p>Your path and the straight line make a right-angled triangle, so use Pythagoras' theorem:</p>
        ${eq("√(3² + 4²) = √25 = 5 m")}
        <p>So your displacement is 5 m, in a direction between north and east.</p>
        <p>Distance only has a size, so it's a <b>scalar</b>. Displacement has a size and a direction, so it's a <b>vector</b>.</p>
        <p>If you run once around a 400 m track, your distance is 400 m, but your displacement is zero. You finished where you started.</p>` },
      { t: 130, h: "Speed and velocity", b: `
        <p>Speed tells you how fast something moves. Velocity tells you how fast, and in which direction.</p>
        ${eq(`speed = ${over("distance", "time")}`)}
        ${eq(`velocity = ${over("displacement", "time")}`)}
        <p>Say the walk took 10 s:</p>
        <ul>
          <li>Average speed: 7 ÷ 10 = 0.7 m/s</li>
          <li>Average velocity: 5 ÷ 10 = 0.5 m/s, between north and east</li>
        </ul>
        <p>A car goes round a bend at a steady 50 km/h. Its speed stays the same, but its direction changes, so its velocity is changing.</p>
        <p>To change km/h into m/s, divide by 3.6. So 72 km/h is 20 m/s.</p>` },
      { t: 216, h: "Acceleration", b: `
        <p>Acceleration tells you how quickly velocity changes.</p>
        ${eq(`acceleration = ${over("change in velocity", "time")}`)}
        <p>A car starts from rest and reaches 20 m/s in 5 s. Its acceleration is 20 ÷ 5 = 4 m/s². That means its velocity goes up by 4 m/s every second: 4, 8, 12, 16, 20.</p>
        <p>Then it brakes from 20 m/s to 0 in 4 s. The change is 0 − 20 = −20, so its acceleration is −20 ÷ 4 = −5 m/s².</p>
        <p>The minus sign means the acceleration points the opposite way to the motion. Here, the car is slowing down.</p>` },
      { t: 293, h: "Motion graphs", b: `
        <p>Always check the label on the side first. These two lines have the same shape, but they mean different things.</p>
        <div class="figs">
          <figure>${graph("Distance-time graph. The line slopes up, then goes flat.", "distance", line(same))}<figcaption><b>Distance-time.</b> The gradient (slope) is the speed. A flat line means the object has stopped.</figcaption></figure>
          <figure>${graph("Velocity-time graph. The line slopes up, then goes flat.", "velocity", line(same))}<figcaption><b>Velocity-time.</b> The gradient is the acceleration. A flat line above zero means a steady velocity.</figcaption></figure>
        </div>
        <p>On a velocity-time graph, the area under the line is the displacement. This car speeds up from 0 to 20 m/s in 5 s, then stays at 20 m/s for 10 s.</p>
        <div class="figs one"><figure>${graph("Velocity-time graph. A triangle of 50 metres from 0 to 5 seconds, then a rectangle of 200 metres from 5 to 15 seconds.", "velocity (m/s)", `<path d="M40 146L103 56V146z" fill="#f8c452" fill-opacity=".4"/><path d="M103 56H229V146H103z" fill="#73c7ff" fill-opacity=".3"/><path d="M103 56V146" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-dasharray="5 5"/>${line("M40 146L103 56H229")}<text x="81" y="133" text-anchor="middle">50 m</text><text x="166" y="108" text-anchor="middle">200 m</text><text x="34" y="61" text-anchor="end">20</text><text x="103" y="164" text-anchor="middle">5</text>`)}</figure></div>
        <ul>
          <li>Triangle: ½ × 5 × 20 = 50 m</li>
          <li>Rectangle: 10 × 20 = 200 m</li>
        </ul>
        <p>Altogether, the car travels 250 m.</p>` },
      { t: 374, h: "The equations of motion", b: `
        <p>When the acceleration is constant, three equations can solve almost any motion question.</p>
        <p>${i("s")} is displacement, ${i("u")} is the starting velocity, ${i("v")} is the final velocity, ${i("a")} is acceleration and ${i("t")} is time. Your school might use other letters.</p>
        ${eq(`${i("v")} = ${i("u")} + ${i("at")}`)}
        <p>Use this one when you don't need the displacement.</p>
        ${eq(`${i("s")} = ${i("ut")} + ½${i("at")}²`)}
        <p>Use this one when you don't know the final velocity.</p>
        ${eq(`${i("v")}² = ${i("u")}² + 2${i("as")}`)}
        <p>Use this one when you don't know the time.</p>` },
      { t: 426, h: "Example: how high is the bridge?", b: `
        <p>You drop a stone from a bridge. It hits the water 3 s later. How high is the bridge?</p>
        <ol>
          <li>Write what you know. You dropped it, so ${i("u")} = 0. Gravity gives ${i("a")} = 10 m/s² (it's really about 9.8). The time is ${i("t")} = 3 s.</li>
          <li>You want ${i("s")}, and you don't know the final velocity. So use ${i("s")} = ${i("ut")} + ½${i("at")}².</li>
          <li>Put in the numbers: <span style="white-space:nowrap">${i("s")} = 0 × 3 + ½ × 10 × 3²</span></li>
        </ol>
        ${eq(`${i("s")} = 5 × 9 = 45 m`)}
        <p>The bridge is about 45 m high. It's a good estimate, not an exact answer, because we ignored air resistance.</p>` },
      { t: 473, h: "Three common mistakes", b: `
        <ul>
          <li><b>Mixing units.</b> If the speed is in km/h and the time is in seconds, change one of them before you start.</li>
          <li><b>Reading every flat line the same way.</b> On a distance-time graph, flat means stopped. On a velocity-time graph, flat means steady.</li>
          <li><b>Using the equations when the acceleration is changing.</b> They only work when it's constant.</li>
        </ul>` },
      { t: 509, h: "Try these four", b: `
        <p>These are the questions at the end of the video. Work each one out on paper before you look at the answer.</p>
        <details><summary>A cyclist travels 150 m in 30 s. Find the speed.</summary><p>150 ÷ 30 = <b>5 m/s</b></p></details>
        <details><summary>Change 90 km/h into m/s.</summary><p>90 ÷ 3.6 = <b>25 m/s</b></p></details>
        <details><summary>A train goes from 10 m/s to 30 m/s in 8 s. Find the acceleration.</summary><p>(30 − 10) ÷ 8 = <b>2.5 m/s²</b></p></details>
        <details><summary>A car starts from rest and accelerates at 3 m/s² for 4 s. Find the displacement.</summary><p>${i("s")} = ${i("ut")} + ½${i("at")}² = 0 + ½ × 3 × 4² = <b>24 m</b></p></details>` }
    ],
    quiz: []
  });
})();
