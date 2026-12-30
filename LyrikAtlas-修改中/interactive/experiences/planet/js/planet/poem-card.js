// 诗卡片：诗与词表都来自本目录内置的 local-data.js（内容取自站点数据，未改一字）。
// 德文来自原数据；中文逐行译文独立存放，不覆盖原诗。
import { REREAD, PAIR_SECOND } from './data.js';
import { REFLECTIONS } from './reading-reflections.js';
import { POEM_TRANSLATIONS } from './poem-translations.js';
import { escapeHtml, measureCn, cleanTitle, fetchPoem } from './local-data.js';

const el = (tag, cls, html) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
};
function poemTitle(p) {
  const t = (typeof cleanTitle === 'function' ? cleanTitle(p) : p.title) || p.title || '';
  return t.replace(/^\d+L:\s*/, '').replace(/^\[|\]$/g, '').trim() || '（无题）';
}

// 保持原有诗节；每一行德文紧接其对应译文，不自动重排诗句。
function renderStanzas(p, id) {
  const wrap = el('div', 'pc-poem de');
  const translation = POEM_TRANSLATIONS[id] || [];
  let lineIndex = 0;
  p.stanzas.forEach((stanza, si) => {
    const block = el('div', 'pc-stanza');
    stanza.forEach(line => {
      const pair = el('div','pc-line-pair');
      const ln = el('div', 'pc-line');
      ln.lang = 'de'; ln.textContent = line;
      pair.appendChild(ln);
      const cn = el('div','pc-translation');
      cn.lang = 'zh-CN'; cn.textContent = translation[lineIndex++] || '（译文暂缺）';
      pair.appendChild(cn);
      block.appendChild(pair);
    });
    if (si < p.stanzas.length - 1) block.appendChild(el('div', 'pc-gap'));
    wrap.appendChild(block);
  });
  return wrap;
}


export function closeCard() {
  const card = document.getElementById('poemCard');
  if (!card) return;
  card.classList.remove('open');
  card.setAttribute('aria-hidden', 'true');
  setTimeout(() => { if (!card.classList.contains('open')) card.innerHTML = ''; }, 460);
}

/**
 * 打开一张诗卡。
 * city  : SITES 里的一项（带 level / name / role / note / mode / poem …）
 * onPass: 关卡通过（该落印章了）
 */
export async function openCard(city, onPass) {
  const card = document.getElementById('poemCard');
  if (!card) return;
  card.innerHTML = '';
  card.classList.add('open');
  card.setAttribute('aria-hidden', 'false');

  const p = await fetchPoem(city.poem).catch(() => null);
  if (!p) {
    card.appendChild(el('div', 'pc-head', `<div class="pc-city">${city.name}</div><p class="pc-note">这首诗的全文没有取到，请检查 data/poems_full/ 下的文件。</p>`));
    return;
  }

  const measure = (typeof measureCn === 'function' ? measureCn(p.measure) : '') || '';
  const poetCn = city.role;
  const year = p.year || '';

  // ---- 头部 ----
  const head = el('div', 'pc-head');
  head.appendChild(el('div', 'pc-city', `${city.name}<span>${city.nameDe || ''}</span>`));
  head.appendChild(el('h2', 'pc-title de', poemTitle(p)));
  head.appendChild(el('div', 'pc-meta', `${year} · ${measure} · ${poetCn}`));
  head.appendChild(el('p', 'pc-note', city.note));
  card.appendChild(head);

  const body = el('div', 'pc-body');
  card.appendChild(body);

  const close = el('button', 'pc-close', '×');
  close.setAttribute('aria-label', '合上');
  close.addEventListener('click', () => closeCard());
  card.appendChild(close);

  let passed = false, choice = null;
  const finish = (scroll = true) => {
    if (passed) return;
    passed = true;
    const foot = el('div', 'pc-foot');
    const b = el('button', 'pc-btn', '落印');
    b.addEventListener('click', () => { closeCard(); onPass && onPass(choice); });
    foot.appendChild(el('span', 'pc-foot-note', '把这首诗收入旅程。'));
    foot.appendChild(b);
    body.insertBefore(foot,body.querySelector('.pc-reread'));
    if(scroll)foot.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  // ---- 正文 + 阅读回响 ----
  // 完整呈现原诗。已有题目的城市提供三种阅读视角，所有选择都能落印。
  if (city.mode === 'pair') {
    const p2 = await fetchPoem(PAIR_SECOND[city.poem]).catch(() => null);
    const two = el('div', 'pc-pair');
    const colA = el('div', 'pc-pair-col');
    colA.appendChild(el('div','pc-pair-label de',poemTitle(p)));
    colA.appendChild(renderStanzas(p,city.poem));
    two.appendChild(colA);
    if (p2) {
      const colB = el('div','pc-pair-col');
      colB.appendChild(el('div','pc-pair-label de',poemTitle(p2)));
      colB.appendChild(renderStanzas(p2,PAIR_SECOND[city.poem]));
      two.appendChild(colB);
    }
    body.appendChild(two);
    finish(false);
  } else {
    body.appendChild(renderStanzas(p,city.poem));
    const reflection = city.mode !== 'read' && REFLECTIONS[city.poem];
    if (!reflection) finish(false);
    else {
      const task = el('section','pc-task pc-reflection');
      task.appendChild(el('div','pc-reflection-kicker','阅读回响'));
      const prompt = el('div','pc-ask',escapeHtml(reflection.question));
      prompt.id='reflectionQuestion';
      task.appendChild(prompt);
      const choices=el('div','pc-reflection-choices');
      choices.setAttribute('role','group');
      choices.setAttribute('aria-labelledby','reflectionQuestion');
      const reply=el('p','pc-reflection-reply');
      reply.setAttribute('aria-live','polite');reply.hidden=true;
      const btns=[];
      reflection.options.forEach(([option, response], index)=>{
        const b=el('button','pc-opt pc-reflection-choice');
        b.type='button';b.textContent=option;b.setAttribute('aria-pressed','false');
        b.addEventListener('click',()=>{
          choice=index;
          btns.forEach(other=>{other.classList.toggle('selected',other===b);other.setAttribute('aria-pressed',String(other===b));});
          reply.textContent=response;reply.hidden=false;
          finish(false);
        });
        choices.appendChild(b);btns.push(b);
      });
      task.append(choices,reply);
      body.appendChild(task);
    }
  }

  // ---- 再读两首 ----
  const ids = REREAD[city.poem] || [];
  if (ids.length) {
    const box = el('details', 'pc-reread');
    box.appendChild(el('summary', null, '再读两首'));
    const inner = el('div', 'pc-reread-body');
    box.appendChild(inner);
    let loaded = false;
    box.addEventListener('toggle', async () => {
      if (!box.open || loaded) return;
      loaded = true;
      inner.appendChild(el('div', 'pc-hint', '取诗中…'));
      for (const id of ids) {
        const q = await fetchPoem(id).catch(() => null);
        if (!q) continue;
        const art = el('article', 'pc-reread-item');
        art.appendChild(el('h4', 'de', poemTitle(q)));
        art.appendChild(el('div', 'pc-meta', `${q.year || ''} · ${(typeof measureCn === 'function' ? measureCn(q.measure) : '') || ''} · ${q.author || ''}`));
        art.appendChild(renderStanzas(q,id));
        inner.appendChild(art);
      }
      inner.querySelectorAll('.pc-hint').forEach(n => n.remove());
    });
    body.appendChild(box);
  }

  body.scrollTop = 0;
}
