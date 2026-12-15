(() => {
  const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const WA = 'https://wa.me/905537534875?text=';

  // menü
  const md = document.querySelector('.menu-dugme'), menu = document.getElementById('menu');
  md.addEventListener('click', () => {
    const acik = menu.classList.toggle('acik');
    md.setAttribute('aria-expanded', acik);
  });
  menu.addEventListener('click', e => { if (e.target.closest('a')) { menu.classList.remove('acik'); md.setAttribute('aria-expanded', 'false'); } });

  // giriş filmi: kaydırınca ileri-geri oynar
  const yol = document.getElementById('yol'), film = document.getElementById('film');
  const adimlar = [...document.querySelectorAll('.adimlar li')];
  const sinirlar = [0, .17, .38, .82]; // vinç, yer, kazı, su (videodaki sahne geçişleri)
  const kaynak = innerWidth < 760 ? 'img/govde-480.mp4' : 'img/govde-720.mp4';
  // shortcut: basit sunucu aralık isteği desteklemediği için video belleğe alınır; gerçek sunucuda doğrudan src yeter
  fetch(kaynak).then(r => r.blob()).then(b => { film.src = URL.createObjectURL(b); }).catch(() => { film.src = kaynak; });

  const adimGoster = p => {
    let a = 0; sinirlar.forEach((s, i) => { if (p >= s) a = i; });
    adimlar.forEach((li, i) => { li.classList.toggle('etkin', i === a); li.classList.toggle('gecti', i < a); });
  };
  adimGoster(0);
  adimlar.forEach((li, i) => li.querySelector('button').addEventListener('click', () => {
    const r = yol.getBoundingClientRect(), boy = r.height - innerHeight;
    scrollTo({ top: scrollY + r.top + boy * (sinirlar[i] + .04), behavior: azHareket ? 'auto' : 'smooth' });
  }));

  if (azHareket) {
    film.controls = true;
    adimlar.forEach(li => li.classList.add('etkin'));
  } else {
    let gorunur = false, hedef = 0, atliyor = false;
    film.addEventListener('seeked', () => { atliyor = false; });
    new IntersectionObserver(([e]) => { gorunur = e.isIntersecting; if (gorunur) requestAnimationFrame(dongu); }).observe(yol);
    function dongu() {
      if (!gorunur) return;
      const r = yol.getBoundingClientRect(), boy = r.height - innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / boy));
      adimGoster(p);
      if (film.duration) {
        hedef = p * (film.duration - .05);
        const fark = hedef - film.currentTime;
        if (!atliyor && Math.abs(fark) > .03) { atliyor = true; film.currentTime += fark * .35; }
      }
      requestAnimationFrame(dongu);
    }
  }

  // desen seçici
  const desenler = ['Düz Açık Mavi','Düz Koyu Mavi','Düz Beyaz','Kum Beji','Düz Gri','Mavi Mozaik','Açık Mozaik','Koyu Mozaik','Doğal Taş','Mermer','Sedef','Terrazzo','Granit','Kum Desen','Gece Mavisi'];
  const dosya = ad => ad.toLocaleLowerCase('tr').replace(/ç/g,'c').replace(/ğ/g,'g').replace(/ı/g,'i').replace(/ö/g,'o').replace(/ş/g,'s').replace(/ü/g,'u').replace(/\s+/g,'-');
  const noktalar = document.getElementById('noktalar');
  noktalar.innerHTML = desenler.map((ad, i) => `<label class="nokta"><input type="radio" name="desen" value="${ad}"${i ? '' : ' checked'}><i style="--g:url(img/desen/${dosya(ad)}.webp)" aria-hidden="true"></i><span>${ad}</span></label>`).join('');
  const form = document.getElementById('desen-form'), gorsel = document.getElementById('desen-gorsel'), adEl = document.getElementById('desen-ad'), sor = document.getElementById('desen-sor');
  const guncelle = () => {
    const d = form.desen.value, b = form.bicim.value;
    gorsel.src = `img/desen/${dosya(d)}.webp`;
    gorsel.alt = `${d} desenli polyester havuz içi`;
    adEl.textContent = `${d}, ${b.toLocaleLowerCase('tr')}`;
    sor.href = WA + encodeURIComponent(`Merhaba, ${d} desenli ${b.toLocaleLowerCase('tr')} polyester havuz için fiyat almak istiyorum. Bahçemin ölçüsü: `);
  };
  form.addEventListener('change', guncelle);
  guncelle();

  // işler
  const isler = [
    ['aojm9507','betonarme','Betonarme havuz'],
    ['qryp7163','polyester','Polyester havuz'],
    ['aupc0395','betonarme','Betonarme havuz'],
    ['rjbe1478','polyester','Polyester havuz'],
    ['betonarme-havuz-1','betonarme','Betonarme havuz'],
    ['uoec1367','polyester','Polyester havuz'],
    ['betonarme-havuz-2','betonarme','Betonarme havuz'],
    ['azzz1671','polyester','Polyester havuz'],
    ['betonarme-havuz-3','betonarme','Betonarme havuz'],
    ['bcrs0967','polyester','Polyester havuz'],
    ['betonarme-havuz-4','betonarme','Betonarme havuz'],
    ['ibwj5591','polyester','Polyester havuz'],
    ['betonarme-havuz-5','betonarme','Betonarme havuz'],
    ['kdzq2233','polyester','Polyester havuz'],
    ['betonarme-havuz-6','betonarme','Betonarme havuz'],
    ['betonarme-havuz-7','betonarme','Betonarme havuz'],
    ['betonarme-havuz-8','betonarme','Betonarme havuz'],
    ['betonarme-havuz-9','betonarme','Betonarme havuz'],
    ['betonarme-havuz-10','betonarme','Betonarme havuz'],
    ['betonarme-havuz-11','betonarme','Betonarme havuz'],
  ];
  const secki = {
    polyester: ['kdzq2233','ibwj5591','uoec1367','rjbe1478','azzz1671','qryp7163'],
    betonarme: ['betonarme-havuz-9','aojm9507','betonarme-havuz-4','betonarme-havuz-7','betonarme-havuz-1','aupc0395'],
  };
  const mozaik = document.getElementById('mozaik'), hepsi = document.getElementById('hepsi'), buyut = document.getElementById('buyut'), bImg = buyut.querySelector('img');
  let tur = 'polyester', liste = [], sira = 0;
  const ciz = () => {
    liste = isler.filter(x => x[1] === tur);
    mozaik.innerHTML = secki[tur].map(f => `<li><button type="button" data-f="${f}" aria-label="Büyüt"><img src="img/is/${f}.webp" alt="${tur === 'polyester' ? 'Polyester' : 'Betonarme'} havuz" loading="lazy"></button></li>`).join('');
    document.getElementById('hepsi-yazi').textContent = `${liste.length} ${tur} havuzun hepsi`;
  };
  const goster = i => { sira = (i + liste.length) % liste.length; bImg.src = `img/is/${liste[sira][0]}.webp`; bImg.alt = liste[sira][2]; };
  const ac = i => { goster(i); if (!buyut.open) buyut.showModal(); };
  document.querySelector('.suzgec').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.dataset.suz === tur) return;
    b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    tur = b.dataset.suz;
    if (azHareket) return ciz();
    mozaik.classList.add('degisiyor');
    setTimeout(() => { ciz(); requestAnimationFrame(() => mozaik.classList.remove('degisiyor')); }, 300);
  });
  mozaik.addEventListener('click', e => { const b = e.target.closest('button'); if (b) ac(liste.findIndex(x => x[0] === b.dataset.f)); });
  hepsi.addEventListener('click', () => ac(0));
  buyut.addEventListener('click', e => {
    if (e.target === buyut || e.target.closest('.kapat')) buyut.close();
    else if (e.target.closest('.geri')) goster(sira - 1);
    else if (e.target.closest('.ileri')) goster(sira + 1);
  });
  buyut.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') goster(sira - 1); if (e.key === 'ArrowRight') goster(sira + 1); });
  ciz();

  // ömür (Pamukkale Havuz blogundaki tablo)
  const tablo = {
    5:[['Çok iyi','Gövde sağlamdır. Yüzey ve derzlerde rutin bakım yapılır.',0],['Çok iyi','Yüzey parlaklığı ve bütünlüğü büyük ölçüde korunur.',0],['İyi','Liner genel olarak iyi durumdadır; renk ve yüzey kontrolü yapılır.',1]],
    10:[['İyi','Yüzey kaplaması ve derzlerde bakım ihtiyacı başlayabilir.',1],['Çok iyi','Doğru bakım ile gövde ve yüzey kullanılmaya devam eder.',0],['Bakım dönemi','Linerın durumuna göre yenileme gündeme gelebilir.',2]],
    15:[['Bakım ihtiyacı artar','Kaplama, derz ve tesisat kontrolleri önem kazanır.',2],['İyi','Yüzey kontrolü ve gerekli lokal bakım yapılır.',1],['Yenileme ihtiyacı','Liner yenilenmiş olabilir veya yenileme gerekebilir.',3]],
    20:[['Orta / iyi','Yüzey yenileme, derz ve tesisat bakımları gerekebilir.',2],['İyi','Kaliteli üretim ve doğru bakım ile kullanım devam edebilir.',1],['Kapsamlı bakım','Liner ve destek sistemleri detaylı olarak kontrol edilmelidir.',3]],
    25:[['Bakım / yenileme dönemi','Yüzey ve yardımcı sistemler kapsamlı incelenir.',2],['İyi / orta','Yüzey ve bağlantılar kontrol edilerek gerekli bakım yapılır.',1],['Yenileme ağırlıklı','Linerın yanı sıra alt yapı ve destek elemanları incelenir.',3]],
    30:[['Kapsamlı bakım','Yüzey, tesisat ve yapısal durum birlikte değerlendirilir.',2],['Bakım dönemi','Yüzey yenileme ihtiyacı değerlendirilebilir.',2],['Büyük yenileme','Liner ve yardımcı yapıların kapsamlı yenilenmesi gerekebilir.',4]],
    35:[['Yapısal kontrol','Betonarme gövde ve tüm tesisat detaylı incelenir.',2],['Kapsamlı kontrol','Kabuk, yüzey ve bağlantılar değerlendirilir.',2],['Kapsamlı renovasyon','Sistemlerin önemli bölümünde yenileme gündeme gelebilir.',4]],
    40:[['Doğru yapılmışsa kullanılabilir','Yapısal durum ve yüzeyler kapsamlı kontrol edilmelidir.',1],['Yüksek yaş','Kaliteli bir havuz hâlâ kullanılabilir; kapsamlı uzman kontrolü gerekir.',2],['Yenileme / revizyon','Liner, destek ve tesisat sistemlerinin kapsamlı yenilenmesi gerekebilir.',4]],
  };
  const kisa = ['Çok iyi', 'İyi', 'Bakım', 'Yenileme', 'Büyük yenileme'];
  const turAd = ['Betonarme', 'Polyester', 'Prefabrik + liner'];
  const yillar = Object.keys(tablo);
  document.getElementById('yil-satiri').insertAdjacentHTML('beforeend', yillar.map(y => `<th scope="col">${y}. yıl</th>`).join(''));
  document.getElementById('omur-govde').innerHTML = turAd.map((ad, i) => `<tr${i === 1 ? ' class="one"' : ''}><th scope="row">${ad}</th>${yillar.map(y => `<td>${kisa[tablo[y][i][2]]}</td>`).join('')}</tr>`).join('');
  const seri = [[1, '#0B6FA8', 3.5, '', 0], [0, '#C2701E', 2.5, '', -5], [2, '#5E7A2E', 2.5, '7 6', 5]];
  const grafik = document.getElementById('grafik');
  let secYil = '10';
  const cizGrafik = () => {
    const W = grafik.clientWidth, dar = W < 600, H = dar ? 300 : 360;
    const L = dar ? 92 : 128, R = dar ? 14 : 150, T = 22, B = 44, pw = W - L - R, ph = H - T - B;
    const x = i => L + i * pw / (yillar.length - 1), y = s => T + s * ph / 4;
    let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" tabindex="0" role="img" aria-label="Havuz türlerinin 5-40 yıl arasındaki durumu, ${secYil}. yıl seçili. Sol ve sağ ok tuşlarıyla yıl değiştirin.">`;
    kisa.forEach((k, i) => { s += `<line x1="${L}" x2="${W - R}" y1="${y(i)}" y2="${y(i)}" stroke="#DCE4E1"/><text x="${L - 14}" y="${y(i) + 4}" text-anchor="end" font-size="${dar ? 11.5 : 13}" fill="#405563">${k}</text>`; });
    const si = yillar.indexOf(secYil);
    s += `<rect x="${x(si) - 18}" y="${T - 12}" width="36" height="${ph + 24}" rx="10" fill="#EEF4F3"/>`;
    yillar.forEach((yl, i) => { s += `<text x="${x(i)}" y="${H - 14}" text-anchor="middle" font-size="${dar ? 11.5 : 13}" font-weight="${yl === secYil ? 700 : 500}" fill="${yl === secYil ? '#10283A' : '#405563'}">${yl}${dar ? '' : '. yıl'}</text>`; });
    seri.slice().reverse().forEach(([t, renk, kal, kesik, ofs]) => {
      const nok = yillar.map((yl, i) => [x(i), y(tablo[yl][t][2]) + ofs]);
      s += `<polyline points="${nok.map(p => p.join(',')).join(' ')}" fill="none" stroke="${renk}" stroke-width="${kal}" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="${kesik}"/>`;
      nok.forEach(([px, py], i) => { const b = i === si; s += `<circle cx="${px}" cy="${py}" r="${b ? 7 : 4.5}" fill="${renk}" stroke="#fff" stroke-width="2"/>`; });
      if (!dar) { const [px, py] = nok[nok.length - 1]; s += `<text x="${px + 14}" y="${py + 4}" font-size="13" font-weight="700" fill="#10283A">${turAd[t]}</text>`; }
    });
    yillar.forEach((yl, i) => { s += `<rect data-yil="${yl}" x="${x(i) - pw / 14}" y="0" width="${pw / 7}" height="${H}" fill="transparent"/>`; });
    grafik.innerHTML = s + '</svg>';
  };
  const sec = y => {
    secYil = y;
    document.getElementById('secili-yil').textContent = `${y} yaşında`;
    document.getElementById('secili-liste').innerHTML = tablo[y].map(([d, n], i) => `<div><dt>${turAd[i]}</dt><dd><b>${d}.</b> ${n}</dd></div>`).join('');
    const odak = document.activeElement === grafik.querySelector('svg');
    cizGrafik();
    if (odak) grafik.querySelector('svg').focus();
  };
  grafik.addEventListener('click', e => { const r = e.target.closest('[data-yil]'); if (r) sec(r.dataset.yil); });
  grafik.addEventListener('pointerover', e => { const r = e.target.closest('[data-yil]'); if (r && e.pointerType === 'mouse' && r.dataset.yil !== secYil) sec(r.dataset.yil); });
  grafik.addEventListener('keydown', e => {
    const i = yillar.indexOf(secYil);
    if (e.key === 'ArrowRight' && i < yillar.length - 1) { e.preventDefault(); sec(yillar[i + 1]); }
    if (e.key === 'ArrowLeft' && i > 0) { e.preventDefault(); sec(yillar[i - 1]); }
  });
  new ResizeObserver(() => cizGrafik()).observe(grafik);
  sec('10');
})();
