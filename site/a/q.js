// أسئلة من التطبيق نفسه. الخيار الأول هو الصحيح، ويُخلط الترتيب عند العرض.
const Q = [
  ['ورد في الباك 5 مرات، آخرها 2025', 'متى بُني جدار برلين؟', ['13 أوت 1961', '9 نوفمبر 1989', '23 جوان 1948', '14 ماي 1955'], 'أقامته ألمانيا الشرقية بدعم من الاتحاد السوفياتي.'],
  ['بكالوريا لغات 2016، علوم 2016، لغات 2023، تسيير 2024', 'اكتب عن انعكاسات تحكم الدول المصدّرة في تجارة القمح على العالم المتخلف. أي عنصر يدخل في الجواب؟', ['التدخل في شؤونه الداخلية', 'استقلال قراره السياسي', 'تراجع سوء التغذية', 'انخفاض الأسعار'], 'وهذا هو «السلاح الأخضر»، ومعه تفاقم المديونية.'],
  ['طُلب في الباك 10 مرات، آخرها 2024', 'أممت قناة السويس، وأنا من مؤسسي حركة عدم الانحياز. من أنا؟', ['جمال عبد الناصر', 'جواهر لال نهرو', 'جوزيف بروز تيتو', 'أحمد سوكارنو'], 'أممها في 26 جويلية 1956.'],
];
const box = document.getElementById('q');
const el = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls || '', textContent: text || '' });
let i = 0, right = 0;

function show(focus) {
  const [src, ask, opts, why] = Q[i];
  const list = el('div', 'opts'), fb = el('div', 'fb');
  const order = opts.map((o) => [Math.random(), o]).sort((a, b) => a[0] - b[0]);
  for (const [, o] of order) {
    const b = el('button', '', o);
    b.type = 'button';
    b.onclick = () => {
      const ok = o === opts[0];
      if (ok) right++;
      for (const x of list.children) {
        x.disabled = true;
        if (x.textContent === opts[0]) x.className = 'ok';
      }
      if (!ok) b.className = 'no';
      const p = el('p');
      p.append(el('b', ok ? '' : 'x', ok ? 'صحيح! ' : `الجواب: ${opts[0]}. `), why);
      const n = el('button', '', i + 1 < Q.length ? 'السؤال التالي' : 'شوف نتيجتك');
      n.type = 'button';
      n.onclick = () => (++i < Q.length ? show(true) : end());
      fb.append(p, n);
      n.focus({ preventScroll: true });
    };
    list.append(b);
  }
  box.replaceChildren(el('p', 'src', src), el('p', 'ask', ask), list, fb);
  if (focus) list.firstChild.focus({ preventScroll: true });
}

function end() {
  const a = el('a', 'btn', 'نزّل التطبيق');
  a.href = '/get';
  const again = el('button', '', 'عاود');
  again.type = 'button';
  again.onclick = () => { i = right = 0; show(true); };
  const row = el('div', 'fb');
  row.append(a, again);
  box.replaceChildren(el('p', 'ask', `${right} من ${Q.length}. ${right === Q.length ? 'راك واجد، زيد كمّل في التطبيق.' : 'في التطبيق، كل خطأ يرجعلك حتى تحفظو.'}`), row);
  a.focus({ preventScroll: true });
}
show();
