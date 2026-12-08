# Élanora: resort, dining and celebrations (demo)

A fictional resort. Concept website by Digitera Levi. Rooms, prices, policies and contact details are samples.

- `src/content.js`: every word, price and photo of the demo
- `src/engine.js`, `src/runtime.js`, `src/style.css`: the design and the interactions (the same code is in the Pahina Builder template "Grand Resort Pro")
- `site/`: the finished website (Vercel root directory). `site/owner.html` is the Owner view (demo PIN 2468)
- `site/api/chat.js`: AI concierge. Add `GEMINI_API_KEY` in Vercel to turn the AI on. Without it the chat uses its built-in answers.

After a change in `src/`: `node tools/build.js`
