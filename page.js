// Nyelv, napszak, melyik gomb a kiemelt, és a kiadás adatai. Az oldal enélkül is működik, magyarul.
{
  const root = document.documentElement;
  const hour = new Date().getHours();
  root.classList.toggle('night', hour < 6 || hour >= 19);
  let kept = null;
  try { kept = localStorage.getItem('lang'); } catch { /* letiltott tárhely */ }
  const speak = (lang) => { root.dataset.lang = root.lang = lang; document.title = lang === 'hu' ? 'Nemezis letöltése' : 'Download Nemezis'; };
  speak(kept || ((navigator.language || 'hu').startsWith('hu') ? 'hu' : 'en'));

  document.addEventListener('DOMContentLoaded', () => {
    const at = (id) => document.getElementById(id);
    at(/Android|iPhone|iPad/.test(navigator.userAgent) ? 'android' : 'pc').classList.add('main');
    let release = null;
    const fill = () => {
      if (!release) return;
      const lang = root.dataset.lang;
      for (const s of document.querySelectorAll('[data-size]')) {
        const f = release.files[s.dataset.size];
        s.textContent = `${f.name.split('.').pop().toUpperCase()}, ${Math.round(f.size / 1e6)} MB`;
      }
      at('version').textContent = `${release.version}, ${new Date(release.date + 'T12:00').toLocaleDateString(lang, { year: 'numeric', month: 'long', day: 'numeric' })}`;
      for (const id of ['android', 'setup', 'pc']) at('hash-' + id).textContent = release.files[id].sha256;
    };
    at('language').addEventListener('click', () => {
      speak(root.dataset.lang === 'hu' ? 'en' : 'hu');
      try { localStorage.setItem('lang', root.dataset.lang); } catch { /* letiltott tárhely */ }
      fill();
    });
    fetch('release.json').then((r) => r.json()).then((r) => { release = r; fill(); }).catch(() => {});
  });
}
