# Pawprint Press

Turn shelter donation history into a printable, shareable appeal with a suggested gift size and transparent math.

[Open Pawprint Press](https://winterlabs.srv1165436.hstgr.cloud/pawprint-press/) · [Watch the 18-second film](https://winterlabs.srv1165436.hstgr.cloud/pawprint-press/watch.html) · [Read the project notes](projects/pawprint-press/README.md)

[![Pawprint Press film poster](projects/pawprint-press/poster.jpg)](https://winterlabs.srv1165436.hstgr.cloud/pawprint-press/watch.html)

Built for [PetFinder.my · AI Fur Good](https://www.kaggle.com/competitions/petfinder-ai-fur-good). OpenAI Codex developed the project and tests at Ayush Ojha’s request. See the [full credits and limitations](projects/pawprint-press/README.md) for the methods, data and tools used.

## Run locally

Use Node.js 22 or newer and Python 3.12 from the repository root. The browser build uses Node's built-in modules.

```sh
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:8090/pawprint-press/). The server binds to loopback. The film streams from Winter Labs.

## Browser checks

In a Python virtual environment, run these commands after the build. The test starts its own server for desktop and mobile checks.

```sh
python -m pip install -r test/requirements.txt
python -m playwright install chromium
python test/flows.py pawprint-press
```

To test the hosted app and film playback, run `python test/flows.py pawprint-press --url https://winterlabs.srv1165436.hstgr.cloud --video`.

## Source and film

The [application source](projects/pawprint-press/) matches the [deployed project snapshot](https://github.com/ayushozha/winter-labs-2026/tree/d9cdc9edbf57eab4fa375677bf8e625215526627/projects/pawprint-press/) byte for byte. The per-project build and test runner are adapted for this repository.

The [Motion Studio composition](https://github.com/ayushozha/winter-labs-2026/tree/d9cdc9edbf57eab4fa375677bf8e625215526627/motion/pawprint-press) includes the creative brief and render checks. [Download the MP4](https://winterlabs.srv1165436.hstgr.cloud/films/pawprint-press.mp4). The film’s SHA-256 digest is `0d8c59cd6f4171dda2ea90529ab6871d7665ddd11b47ba36dadf3a74347ece30`.
