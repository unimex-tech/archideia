// One lesson = one file. Copy this file to add a new lesson, then list it in index.html.
// see: the part of the notes that teaches it. alone: other wording for when the question before it isn't there.
// q: question, a: the right answer, ok: why it is right, w: [wrong answer, prepared explanation]
(window.LESSONS = window.LESSONS || []).push({
  id: "quadratics",
  subject: "Maths",
  title: "Quadratic equations",
  cards: 8, // how many flashcards it has in tools/questions/cards.txt
  about: "Solve any quadratic equation with three methods, and know which one to choose.",
  minutes: 12,
  youtube: "I9G9cWyAVfY",
  file: "lessons/quadratics.mp4",
  cover: "lessons/quadratics.jpg",
  notes: [
    { t: 50, h: "What a quadratic is", b: `
      <p>Every quadratic equation can be written like this:</p>
      <p class="eq"><i>ax</i>² + <i>bx</i> + <i>c</i> = 0</p>
      <p>The letters <i>a</i>, <i>b</i> and <i>c</i> are just numbers, and <i>a</i> can't be zero. Move everything to one side before you read them off.</p>
      <p>In 2<i>x</i>² − 3<i>x</i> − 4 = 0, <i>a</i> = 2, <i>b</i> = −3 and <i>c</i> = −4. The minus sign belongs to the number.</p>
      <p>Solving it means finding where its curve crosses the <i>x</i>-axis. The answers are also called roots, zeros or solutions.</p>` },
    { t: 150, h: "Method 1: Factorising", b: `
      <p>Some schools call this factoring. If two things multiply to give zero, one of them must be zero.</p>
      <p>For <i>x</i>² + 5<i>x</i> + 6 = 0, ask: which two numbers multiply to 6 and add to 5? They are 2 and 3.</p>
      <p class="eq">(<i>x</i> + 2)(<i>x</i> + 3) = 0</p>
      <p>So <i>x</i> = −2 or <i>x</i> = −3. Notice that the signs flip.</p>
      <p>When <i>a</i> isn't 1, multiply <i>a</i> and <i>c</i> first. For 2<i>x</i>² + 7<i>x</i> + 3 = 0, find two numbers that multiply to 6 and add to 7. They are 6 and 1, so split 7<i>x</i> into 6<i>x</i> + <i>x</i>:</p>
      <p class="eq">2<i>x</i>(<i>x</i> + 3) + 1(<i>x</i> + 3) = (<i>x</i> + 3)(2<i>x</i> + 1) = 0</p>
      <p>So <i>x</i> = −3 or <i>x</i> = −½.</p>` },
    { t: 310, h: "Method 2: Completing the square", b: `
      <p>This works even when no whole numbers fit. Take <i>x</i>² + 6<i>x</i> + 2 = 0.</p>
      <ol>
        <li>Move the plain number: <i>x</i>² + 6<i>x</i> = −2</li>
        <li>Halve the number in front of <i>x</i>, then square it: 3² = 9</li>
        <li>Add it to both sides: (<i>x</i> + 3)² = 7</li>
        <li>Take the square root, with ±: <i>x</i> + 3 = ±√7</li>
      </ol>
      <p class="eq"><i>x</i> = −3 ± √7</p>
      <p>If <i>a</i> isn't 1, divide the whole equation by <i>a</i> first.</p>` },
    { t: 413, h: "Method 3: The quadratic formula", b: `
      <p>This works on every quadratic equation.</p>
      <p class="eq"><i>x</i> = <span class="fr"><span>−<i>b</i> ± √(<i>b</i>² − 4<i>ac</i>)</span><span>2<i>a</i></span></span></p>
      <p>For 2<i>x</i>² − 3<i>x</i> − 4 = 0, work out the part under the root first: (−3)² − 4(2)(−4) = 9 + 32 = 41.</p>
      <p class="eq"><i>x</i> = <span class="fr"><span>3 ± √41</span><span>4</span></span></p>
      <p>So <i>x</i> ≈ 2.35 or <i>x</i> ≈ −0.85. The whole top is divided by 4, not only the root.</p>` },
    { t: 513, h: "The discriminant", graph: true, b: `
      <p>The part under the root, <i>b</i>² − 4<i>ac</i>, is called the discriminant. It tells you how many answers there are before you solve anything.</p>
      <ul>
        <li><b>Positive:</b> two real answers. The curve crosses the line twice.</li>
        <li><b>Zero:</b> one answer. The curve just touches the line.</li>
        <li><b>Negative:</b> no real answers. The curve never reaches the line.</li>
      </ul>` },
    { t: 580, h: "Which method, and common mistakes", b: `
      <p>If the question names a method, use that one. If not, try factorising for about 20 seconds, then use the formula. "Two decimal places" is a hint to use the formula.</p>
      <ul>
        <li>Make the equation equal zero before you start.</li>
        <li>Don't forget ±, or you lose an answer.</li>
        <li>Put negative numbers in brackets: (−3)² = 9.</li>
        <li>Never divide by <i>x</i>. In <i>x</i>² = 5<i>x</i>, that throws away <i>x</i> = 0.</li>
      </ul>` }
  ],
  quiz: [
    { id: "q1", see: 0, q: "In 2x² − 3x − 4 = 0, what is b?", a: "−3", ok: "b is the number in front of x, and the minus sign belongs to it.",
      w: [["3", "The size is right, but the minus sign belongs to the number. It says − 3x, so b is −3."], ["2", "2 is in front of x², so that's a. b is the number in front of x."], ["−4", "−4 is the plain number, so that's c. b is the number in front of x."]] },
    { id: "q2", see: 1, q: "Solve x² + 7x + 12 = 0", a: "x = −3 or x = −4", ok: "3 and 4 multiply to 12 and add to 7. That gives (x + 3)(x + 4) = 0, and the signs flip.",
      w: [["x = 3 or x = 4", "You found the right numbers, but the signs flip. If x + 3 = 0, then x = −3."], ["x = −2 or x = −6", "2 and 6 multiply to 12, but they add to 8. You need two numbers that add to 7."], ["x = −1 or x = −12", "1 and 12 multiply to 12, but they add to 13. You need two numbers that add to 7."]] },
    { id: "q3", see: 2, q: "Solve x² − 9 = 0", a: "x = 3 or x = −3", ok: "x² = 9, and both 3² and (−3)² equal 9.",
      w: [["x = 3 only", "Don't forget ±. (−3)² is also 9, so x = −3 works too."], ["x = 9 or x = −9", "x² is 9, so take the square root. 9² would be 81."], ["No real answers", "That happens when x² equals a negative number. Here x² = 9, which is positive."]] },
    { id: "q4", see: 5, q: "Solve x² = 5x", a: "x = 0 or x = 5", ok: "Move everything to one side: x² − 5x = 0. Then x(x − 5) = 0.",
      w: [["x = 5 only", "Dividing both sides by x throws away an answer. Move everything to one side instead: x(x − 5) = 0."], ["x = 0 or x = −5", "Check the bracket. x − 5 = 0 gives x = 5, because the sign flips."], ["x = 5 or x = −5", "Those are the answers to x² = 25. Here the right side is 5x, so write x(x − 5) = 0."]] },
    { id: "q5", see: 1, q: "Solve 3x² + 10x + 3 = 0", a: "x = −3 or x = −⅓", ok: "Split 10x into 9x + x. That gives (x + 3)(3x + 1) = 0.",
      w: [["x = 3 or x = ⅓", "The numbers are right, but the signs flip. If x + 3 = 0, then x = −3."], ["x = −9 or x = −1", "9 and 1 help you split the middle term, but they aren't the answers. Keep going to (x + 3)(3x + 1) = 0."], ["x = −3 or x = −1", "The first is right. For the second, 3x + 1 = 0 gives 3x = −1, so x = −⅓."]] },
    { id: "q6", see: 2, q: "Complete the square: x² − 4x − 1 = 0", a: "(x − 2)² = 5", ok: "x² − 4x = 1. Half of −4 is −2, and (−2)² = 4. Add 4 to both sides: 1 + 4 = 5.",
      w: [["(x − 4)² = 17", "Halve the number in front of x first. Half of −4 is −2, so the bracket is (x − 2)."], ["(x − 2)² = 1", "The bracket is right, but the 4 must be added to both sides. 1 + 4 = 5."], ["(x + 2)² = 5", "Watch the sign. Half of −4 is −2, so the bracket is (x − 2)."]] },
    { id: "q7", see: 2, q: "Now finish it: solve (x − 2)² = 5", alone: "Solve (x − 2)² = 5", a: "x = 2 ± √5", ok: "Take the square root of both sides, with ±. Then add 2 to both sides.",
      w: [["x = −2 ± √5", "Move the −2 by adding 2 to both sides, so it becomes +2."], ["x = 2 + √5 only", "Every positive number has two square roots, so you need ±."], ["x = 2 ± 5", "Take the square root of 5 as well: √5, which is about 2.24."]] },
    { id: "q8", see: 3, q: "Solve 2x² + 5x − 1 = 0 to 2 decimal places", a: "x ≈ 0.19 or x ≈ −2.69", ok: "b² − 4ac = 25 + 8 = 33. So x = (−5 ± √33) ÷ 4.",
      w: [["x ≈ −0.19 or x ≈ 2.69", "The formula starts with −b. Here b is 5, so the top begins with −5."], ["x ≈ −0.22 or x ≈ −2.28", "Check the signs under the root. c is −1, so −4(2)(−1) is +8, and 25 + 8 = 33."], ["x ≈ 0.37 or x ≈ −5.37", "You divided by a. The formula divides by 2a, which is 4."]] },
    { id: "q9", see: 4, q: "How many real answers does x² + 2x + 5 = 0 have?", a: "None", ok: "The discriminant is 2² − 4(1)(5) = 4 − 20 = −16. It's negative, so there are no real answers.",
      w: [["One", "One answer needs a discriminant of zero. Here it is 4 − 20 = −16."], ["Two", "Two answers need a positive discriminant. Here it is 4 − 20 = −16."], ["It depends on x", "The discriminant only uses a, b and c, so you can work it out now: 4 − 20 = −16."]] },
    { id: "q10", see: 4, q: "x² + kx + 9 = 0 has exactly one answer. What is k?", a: "k = 6 or k = −6", ok: "One answer means the discriminant is zero: k² − 36 = 0, so k² = 36.",
      w: [["k = 6 only", "k² = 36 has two answers, because (−6)² is also 36."], ["k = 36", "36 is k², not k. Take the square root, with ±."], ["k = 3 or k = −3", "3 goes in the bracket: (x + 3)². When you multiply it out, the middle term is 6x, so k is 6 or −6."]] }
  ]
});
