# Architecture

Build 43 is a static PWA. UI events call feature/domain functions; IndexedDB is the persistence boundary. Domain rules are pure functions in `src/domain`. CSV encoding/parsing lives in `src/data`. Browser startup and screen coordination live in `src/app/main.js`. CSS tokens and responsive layout are in `src/styles/main.css`.

The first implementation deliberately avoids a framework, runtime dependencies and a global event bus. Further work should split `main.js` into feature controllers as workflows mature, without adding abstractions before they have real consumers.
