// 在集章册的环形顺序上，寻找两端已解锁、还没有落印的城市。
// 已完成节点可略过；锁定节点是边界。绝不在这里解锁城市或增加印章。
export function cityNavTargets(current, visited, unlocked, count=12) {
  const scan = direction => {
    for (let distance=1;distance<count;distance++) {
      const index=(current+direction*distance+count)%count;
      if (!unlocked.has(index)) break;
      if (!visited.has(index)) return {index,distance};
    }
    return null;
  };
  let previous=scan(-1), next=scan(1);
  // 仅剩一座城时，两条方向都可能找到它；保留两个入口，避免连续
  // 使用同一方向的玩家在第十一枚印章后遇到按钮突然失效。
  // 尚未读完当前城（包括开局的法兰克福）时，仍可用快捷键找回它。
  if (unlocked.has(current) && !visited.has(current)) {
    const here={index:current,distance:0};
    if (!next) next=here;
    else if (!previous) previous=here;
  }
  return [previous?.index??null,next?.index??null];
}
