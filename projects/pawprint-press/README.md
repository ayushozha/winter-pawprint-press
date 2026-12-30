# Pawprint Press

Turn shelter donation history into a printable, shareable appeal with a suggested gift size and transparent math.

Built for [PetFinder.my · AI Fur Good](https://www.kaggle.com/competitions/petfinder-ai-fur-good).

## Run locally

Run `python -m http.server 8000` in this folder. Open http://localhost:8000 in a browser. Run `node --test engine.test.mjs` for unit tests.

## Method

Each ask starts with a Beta(1,19) prior. The program updates it with donations and non-conversions, ranks gift amounts by posterior expected gross donation per impression, and exports the most promising appeal as an SVG. Enter the shelter’s verified page address as plain text in the appeal when sharing. A fair comparison requires a randomized exposure split. A synthetic holdout in the notebook demonstrates the calculation. There is no evidence of real-world uplift yet. The tool runs in the browser with no inference API expense. Net revenue depends on the shelter’s actual payment and campaign costs.

## Scope

Check the Kaggle eligibility terms and use the public app, public notebook, project writeup and YouTube demonstration of at most three minutes for submission. All examples are synthetic. This prototype neither accepts payments nor contacts PetFinder.my.

The browser examples are synthetic. No credentials or external requests are needed for the demo. OpenAI Codex developed this project. The code is released under MIT. Fonts remain under their accompanying OFL licenses.
