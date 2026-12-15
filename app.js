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
  const renk = ['#3fa955', '#8db83a', '#e0a91c', '#e2762f', '#d4473c'];
  const yil = document.getElementById('yil'), cikti = document.getElementById('yil-cikti'), turlar = [...document.querySelectorAll('.tur')];
  const omur = () => {
    cikti.textContent = `${yil.value} yaşında`;
    yil.style.setProperty('--v', yil.value);
    document.querySelectorAll('.yas-cetvel span').forEach(s => s.classList.toggle('sec', s.textContent === yil.value));
    const tl = document.getElementById('turler');
    if (!azHareket) { tl.classList.add('yeni'); requestAnimationFrame(() => requestAnimationFrame(() => tl.classList.remove('yeni'))); }
    tablo[yil.value].forEach(([d, n, s], i) => {
      turlar[i].querySelector('.durum').textContent = d;
      turlar[i].querySelector('.not').textContent = n;
      turlar[i].style.setProperty('--d', renk[s]);
    });
  };
  const sabitle = () => {
    const tl = document.getElementById('turler'), v = yil.value;
    cikti.style.minWidth = tl.style.minHeight = '';
    let gen = 0, boy = 0;
    Object.keys(tablo).forEach(k => { yil.value = k; omur(); gen = Math.max(gen, cikti.offsetWidth); boy = Math.max(boy, tl.offsetHeight); });
    yil.value = v; omur();
    cikti.style.minWidth = gen + 'px'; tl.style.minHeight = boy + 'px';
  };
  yil.addEventListener('input', omur);
  sabitle();
  document.fonts.ready.then(sabitle);
  let gecikme; addEventListener('resize', () => { clearTimeout(gecikme); gecikme = setTimeout(sabitle, 150); });
})();
