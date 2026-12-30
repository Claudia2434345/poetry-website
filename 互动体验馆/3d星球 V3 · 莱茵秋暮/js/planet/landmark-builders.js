// 十二座德语城市的地标（代码拼装，无外部模型）。
// 槽位 id 沿用原项目（emperor / scholar / …）——它们只用来对应球面上的十二个顶点，
// 具体的城市与建筑在 landmarks/cities.js 里定义。
import { buildCity } from './landmarks/cities.js';

const IDS = ['emperor', 'scholar', 'survivor', 'director', 'drama_lead', 'designer',
  'phone_steward', 'programmer', 'curator', 'wizard', 'racer', 'planner'];

export const BUILDERS = Object.fromEntries(IDS.map(id => [id, () => Promise.resolve({ build: () => buildCity(id) })]));
