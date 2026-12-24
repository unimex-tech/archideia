// Short warm-up sets that don't need a video.
// q: question, a: the right answer, ok: why it is right, w: [wrong answer, prepared explanation]
window.SETS = [
  { id: "physics-warmup", subject: "Physics", title: "Physics warm-up", quiz: [
    { id: "p1", q: "Which of these is a vector?", a: "Displacement", ok: "A vector has a size and a direction. Displacement is how far you are from the start, and which way.",
      w: [["Distance", "Distance only has a size, so it's a scalar. Displacement also has a direction."], ["Speed", "Speed only has a size. Velocity is the version with a direction."], ["Mass", "Mass only has a size. It doesn't point anywhere."]] },
    { id: "p2", q: "A car travels 100 m in 5 s. What is its average speed?", a: "20 m/s", ok: "Speed is distance divided by time: 100 ÷ 5 = 20.",
      w: [["500 m/s", "You multiplied. Speed is distance divided by time."], ["0.05 m/s", "You divided the wrong way round. It's distance ÷ time, so 100 ÷ 5."], ["95 m/s", "You subtracted. Speed is distance divided by time."]] },
    { id: "p3", q: "What does a flat line mean on a distance-time graph?", a: "The object has stopped", ok: "Time is passing but the distance isn't changing, so the object isn't moving.",
      w: [["It moves at a steady speed", "That's a straight sloping line. A flat line means the distance isn't changing."], ["It is speeding up", "That's a line that gets steeper. A flat line has no steepness at all."], ["It is coming back", "That's a line going down. A flat line stays at the same distance."]] },
    { id: "p4", q: "A book rests on a table. What can you say about the forces on it?", a: "They are balanced", ok: "Gravity pulls the book down and the table pushes it up by the same amount.",
      w: [["There are no forces", "Two forces act: gravity pulls down and the table pushes up. They cancel each other out."], ["Only gravity acts", "If only gravity acted, the book would fall. The table pushes up on it."], ["The table's push is bigger", "Then the book would start moving upwards. The two forces are equal."]] },
    { id: "p5", q: "With no air, you drop a heavy ball and a light ball together. Which lands first?", a: "They land together", ok: "Gravity pulls harder on the heavy ball, but it is also harder to speed up. The two effects cancel out.",
      w: [["The heavy ball", "It is pulled harder, but it is also harder to speed up. Without air, both fall at the same rate."], ["The light ball", "Being light doesn't help it fall faster. Without air, both fall at the same rate."], ["It depends on their size", "Size matters when air pushes back. With no air, it makes no difference."]] } ] },
  { id: "chemistry-warmup", subject: "Chemistry", title: "Chemistry warm-up", quiz: [
    { id: "c1", q: "What does the number of protons tell you about an atom?", a: "Which element it is", ok: "Every element has its own number of protons. An atom with 6 protons is always carbon.",
      w: [["Its mass number", "Mass number counts protons and neutrons together."], ["How many neutrons it has", "Atoms of the same element can have different numbers of neutrons."], ["If it is solid, liquid or gas", "That depends on temperature and pressure, not on the number of protons alone."]] },
    { id: "c2", q: "?H₂ + O₂ → 2H₂O. Which number balances it?", a: "2", ok: "The right side has 4 hydrogen atoms. 2H₂ also gives 4.",
      w: [["1", "That gives 2 hydrogen atoms on the left, but there are 4 on the right."], ["3", "That gives 6 hydrogen atoms on the left, but there are 4 on the right."], ["4", "That gives 8 hydrogen atoms on the left. You need 4 atoms, which is 2H₂."]] },
    { id: "c3", q: "A liquid has a pH of 2. What is it?", a: "Acidic", ok: "Anything below pH 7 is acidic, and the lower the number, the more acidic it is.",
      w: [["Neutral", "Neutral is pH 7, like pure water at room temperature."], ["Alkaline", "Alkaline liquids have a pH above 7."], ["You can't tell from pH", "You can. The pH scale tells you how acidic or alkaline something is."]] },
    { id: "c4", q: "What type of bonding does table salt, NaCl, have?", a: "Ionic", ok: "Sodium gives an electron to chlorine. That makes two ions with opposite charges, which attract.",
      w: [["Covalent", "Covalent bonding means sharing electrons, usually between non-metals. Sodium is a metal."], ["Metallic", "Metallic bonding is found in pure metals and alloys. Chlorine isn't a metal."], ["There is no bonding", "The sodium and chloride ions are held together by strong attraction."]] },
    { id: "c5", q: "Which of these is a chemical change?", a: "Iron rusting", ok: "Rust is a new substance, made when iron reacts with oxygen and water.",
      w: [["Ice melting", "It's still water, only in a different state. That's a physical change."], ["Sugar dissolving in water", "The sugar is still there, and you can get it back by letting the water evaporate."], ["Glass breaking", "The pieces are still glass. No new substance is made."]] } ] },
  { id: "biology-warmup", subject: "Biology", title: "Biology warm-up", quiz: [
    { id: "b1", q: "Which part of a cell holds its DNA and controls its activities?", a: "The nucleus", ok: "In plant and animal cells, most of the DNA is kept in the nucleus.",
      w: [["The cell membrane", "The membrane controls what goes in and out of the cell."], ["The mitochondria", "Mitochondria release energy from food. They hold only a little DNA of their own."], ["The ribosomes", "Ribosomes build proteins, using instructions from the DNA."]] },
    { id: "b2", q: "Which part is found in plant cells but not in animal cells?", a: "The cell wall", ok: "The cell wall is made of cellulose. It supports the plant cell and helps it keep its shape.",
      w: [["The nucleus", "Both plant and animal cells have a nucleus."], ["The cell membrane", "Both have a membrane. In plant cells, it sits just inside the cell wall."], ["The mitochondria", "Both have mitochondria, because both need to release energy."]] },
    { id: "b3", q: "Which gas do plants take in for photosynthesis?", a: "Carbon dioxide", ok: "Plants use carbon dioxide, water and light to make glucose, and they release oxygen.",
      w: [["Oxygen", "Photosynthesis releases oxygen. Plants do use oxygen too, but for respiration."], ["Nitrogen", "Plants need nitrogen to grow, but they usually get it from the soil, not for photosynthesis."], ["Hydrogen", "The hydrogen in glucose comes from water, not from a gas in the air."]] },
    { id: "b4", q: "Which blood vessels carry blood away from the heart?", a: "Arteries", ok: "A for arteries, A for away. They have thick walls because the pressure is high.",
      w: [["Veins", "Veins carry blood back to the heart."], ["Capillaries", "Capillaries are tiny vessels that link arteries to veins."], ["Nerves", "Nerves carry signals, not blood."]] },
    { id: "b5", q: "In DNA, which base pairs with adenine (A)?", a: "Thymine (T)", ok: "A pairs with T, and C pairs with G.",
      w: [["Cytosine (C)", "Cytosine pairs with guanine."], ["Guanine (G)", "Guanine pairs with cytosine."], ["Uracil (U)", "Uracil takes the place of thymine in RNA, not in DNA."]] } ] }
];
