
# ideation-model

Reusable JavaScript module for generating, filtering, and ranking AI ideation concepts.

## Install (local folder)
```bash
# from your APP project folder
npm i "../path/to/my-ideation-model"
```

## Use
```js
import { IdeationModel } from 'ideation-model';

const model = new IdeationModel({ thresholds: { minMarket: 7 } });
const { ideas } = model.generate(60);
const filtered = model.filter({ ideas });
const ranked = model.rank(filtered);
console.log(ranked.slice(0,3));
```

## Run tests
```bash
npm i
npm test
```
