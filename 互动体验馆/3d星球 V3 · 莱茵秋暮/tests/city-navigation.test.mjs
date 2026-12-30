import assert from 'node:assert/strict';
import { cityNavTargets } from '../js/planet/city-navigation.js';

const count = 12;
const all = Array.from({ length: count }, (_, i) => i);
assert.deepEqual(cityNavTargets(0, new Set(), new Set([0])), [null, 0]);
assert.deepEqual(cityNavTargets(0, new Set([0]), new Set([0, 1, 11])), [11, 1]);
assert.deepEqual(cityNavTargets(0, new Set([0]), new Set([0, 2])), [null, null]);

// 最后一站位于任意位置、人物位于任意已完成城市时，两边都能继续。
for (const remaining of all) {
  const visited = new Set(all.filter(i => i !== remaining));
  for (const current of visited) {
    assert.deepEqual(cityNavTargets(current, visited, new Set(all)), [remaining, remaining]);
  }
}
assert.deepEqual(cityNavTargets(11, new Set(all), new Set(all)), [null, null]);

// 遍历从起点出发、每次任选一个可用方向的完整旅程。
let journeys = 0;
function explore(current, visited, unlocked) {
  const done = new Set(visited).add(current);
  const available = new Set(unlocked);
  available.add((current + count - 1) % count);
  available.add((current + 1) % count);
  const targets = cityNavTargets(current, done, available);
  if (done.size === count) {
    assert.deepEqual(targets, [null, null]);
    journeys++;
    return;
  }
  assert.ok(targets.some(target => target !== null), '旅程不能中途卡住');
  if (done.size === count - 1) {
    assert.ok(targets.every(target => target !== null), '第十一枚印章后两个方向都能继续');
  }
  for (const target of new Set(targets)) {
    if (target === null) continue;
    assert.ok(available.has(target));
    assert.ok(!done.has(target));
    explore(target, done, available);
  }
}
explore(0, new Set(), new Set([0]));
console.log(`城市导航检查通过：${journeys} 条完整路线及最后一站边界情况。`);
