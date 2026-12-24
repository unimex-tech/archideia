# ARCHIDEIA

Where Knowledge Meets Possibility.

A free study app for maths, physics, chemistry and biology, with lesson videos, notes and practice questions. It is plain HTML, CSS and JavaScript, and students' notes and scores stay in their own browser.

- `index.html`: the app
- `lessons/`: lessons and question sets
- `tools/questions/`: practice questions as simple text. Add new ones to the end of a topic, then run `node tools/build-questions.js` to check them and update `lessons/questions.js`. Flashcards work the same way: they are in `cards.txt` and end up in `lessons/cards.js`
- `sw.js`: lets the app open without internet; add new lesson files to its list
- `videos.js` and `thumbs/`: the channel's videos, updated by `tools/sync-videos.js`
