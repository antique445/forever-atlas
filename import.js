// Reads level, class, side, worn gear and finished quests from a text that the game writes with two /run lines. Also moves everything saved here to another browser.
{
  // 255 letters are the most the chat of the game takes. The first line collects, the second one shows a box to copy from
  const L1 = '/run p="player"T={}for i=1,19 do T[i]="g"..(GetInventoryItemID(p,i)or 0)end for k,v in pairs(GetQuestsCompleted and GetQuestsCompleted()or C_QuestLog.GetAllCompletedQuestIDs())do T[#T+1]=v==true and k or v end';
  const L2 = '/run local e=CreateFrame("EditBox",nil,UIParent,"InputBoxTemplate")e:SetSize(400,30)e:SetPoint("CENTER")e:SetMaxLetters(0)e:SetText(UnitLevel(p)..select(2,UnitClass(p))..UnitFactionGroup(p).." "..table.concat(T," "))e:HighlightText()e:SetFocus()';
  FA.gameLines = [L1, L2]; const num = n => n.toLocaleString('en-US'), KEYS = ['hero', 'done', 'list', 'have', 'make', 'pins', 'worn', 'rares', 'books', 'writs', 'week', 'legacy', 'legdone', 'region', 'route', 'spec'];
  FA.readGame = t => {
    t = t.trim(); if (t.startsWith('FA1:')) { try { return { all: JSON.parse(decodeURIComponent(escape(atob(t.slice(4))))) }; } catch { return null; } }
    const w = t.split(/\s+/), m = (w[0] || '').match(/^(\d{1,2})([A-Z]+)(Alliance|Horde|Neutral)$/), cls = m && m[2].toLowerCase(); if (!m || !FA.classes.some(c => c.id === cls)) return null;
    const worn = {}, done = []; let s = 0; for (const x of w.slice(1)) { if (/^g\d+$/.test(x)) { s++; if (+x.slice(1)) worn[s] = +x.slice(1); } else if (/^\d+$/.test(x)) done.push(+x); } return { lvl: Math.min(60, Math.max(1, +m[1])), cls, side: m[3] === 'Horde' ? 'H' : 'A', worn, done: [...new Set(done)] };
  };
  FA.import = () => {
    const d = document.createElement('dialog'); d.className = 'xdlg'; let got = null;
    const line = (t, i) => `<div class="xline"><code>${t.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code><button type="button" class="go" data-l="${i}">Copy</button></div>`;
    d.innerHTML = `<button type="button" class="mvclose" data-x aria-label="Close">×</button><h2>Read your character from the game</h2><p>The game writes everything into one text, and you paste it here. Then every page knows your level, your gear and which quests you have finished.</p>
      <ol class="xsteps"><li><b>Paste this line into the chat of the game and press Enter</b>${line(L1, 0)}</li><li><b>Then this one</b>${line(L2, 1)}</li><li><b>A small box with marked text appears. Press Ctrl and C</b><small>The first time the game asks if you allow scripts. These two only read your own character and send nothing anywhere. To make the box go away, type /reload.</small></li><li><b>Paste the text here</b><textarea rows="3" placeholder="51HUNTERAlliance g12345 …" spellcheck="false" aria-label="Text from the game"></textarea><p class="xgot" role="status"></p></li></ol>
      <p class="xact"><button type="button" class="go" data-use disabled>Use it</button></p>
      <details><summary>Take everything to another computer or phone</summary><p>Your character, finished quests, list and pins live only in this browser. Copy them here and paste the text into the same window on the other device.</p><p><button type="button" class="go ghost" data-out>Copy everything I have here</button></p></details><p class="key">We could not try the two lines inside Forever itself. They use the commands of the Classic game. If one of them does not work, tick your finished quests by hand on the pages with quests.</p>`;
    document.body.append(d); d.showModal(); const area = d.querySelector('textarea'), say = d.querySelector('.xgot'), use = d.querySelector('[data-use]');
    const read = async () => {
      const t = area.value; got = t.trim() ? FA.readGame(t) : null; use.disabled = !got; if (!t.trim()) { say.textContent = ''; return; } if (!got) { say.textContent = 'This is not the text from the game. It starts with your level and class, like 51HUNTERAlliance.'; return; }
      if (got.all) { say.textContent = 'This is everything from another browser. It replaces what is saved here.'; return; }
      const c = FA.classes.find(c => c.id === got.cls).name; say.textContent = `Level ${got.lvl} ${c}, ${got.side === 'A' ? 'Alliance' : 'Horde'}, ${num(got.done.length)} finished quests, ${Object.keys(got.worn).length} things worn.`;
      if (!FA.qdb) await FA.load('quests').catch(() => {}); if (FA.qdb && got && got.done) { const k = new Set(FA.qdb.map(q => q[0])); say.textContent += ` This site knows ${num(got.done.filter(i => k.has(i)).length)} of these quests.`; }
    };
    area.addEventListener('input', read);
    d.addEventListener('click', e => {
      if (e.target === d || e.target.closest('[data-x]')) return d.close(); const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.l) FA.copy([L1, L2][+b.dataset.l], 'Copied. Paste it into the chat of the game');
      else if (b.dataset.out !== undefined) { const o = {}; KEYS.forEach(k => { const v = FA.store.get(k, null); if (v !== null) o[k] = v; }); FA.classes.forEach(c => c.specs.forEach(s => { const k = `own-${c.id}-${s.toLowerCase().replace(/ /g, '-')}`, v = FA.store.get(k, null); if (v) o[k] = v; })); FA.copy('FA1:' + btoa(unescape(encodeURIComponent(JSON.stringify(o)))), 'Everything is copied. Paste it into this window on the other device'); }
      else if (b.dataset.use !== undefined && got) {
        if (got.all) Object.entries(got.all).forEach(([k, v]) => { if (KEYS.includes(k) || /^own-[a-z-]+$/.test(k)) FA.store.set(k, v); });
        else { FA.store.set('hero', { ...FA.store.get('hero', {}), cls: got.cls, lvl: got.lvl, side: got.side }); FA.store.set('done', got.done); FA.store.set('worn', got.worn); }
        const u = new URL(location.href); u.searchParams.delete('for'); u.href === location.href ? location.reload() : location.replace(u.href);
      }
    });
    d.addEventListener('close', () => d.remove());
  };
}
