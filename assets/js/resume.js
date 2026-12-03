'use strict';

const root = document.documentElement;
const header = document.querySelector('header');
const language = document.getElementById('language');
const chart = document.getElementById('timing');
const replay = document.getElementById('replay');
document.getElementById('year').textContent = new Date().getFullYear();
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const languages = {
  zh: {
    tag: 'zh-CN',
    title: '姜振华（Sam Jiang）· 资深 iOS 开发工程师',
    description: '姜振华（Sam Jiang）的客户端项目作品集。绿联智能家居资深 iOS 开发工程师，曾参与腾讯体育、腾讯视频、微视和百度富媒体产品开发。',
  },
  en: {
    tag: 'en',
    title: 'Sam Jiang · Senior iOS Engineer',
    description: 'Selected client engineering work by Sam Jiang, a senior iOS engineer at UGREEN Smart Home with experience at Tencent, Baidu, and Modao.',
  },
  ja: {
    tag: 'ja',
    title: '姜振華（Sam Jiang） · シニア iOS エンジニア',
    description: '姜振華（Sam Jiang）のクライアント開発実績。UGREENのスマートホーム部門でiOS開発を担当し、テンセント、バイドゥ、墨刀に在籍。',
  },
};

function browserLanguage() {
  const primary = navigator.language?.toLowerCase().split('-')[0];
  return Object.hasOwn(languages, primary) ? primary : 'zh';
}

function applyLanguage(preference) {
  const selected = Object.hasOwn(languages, preference) ? preference : browserLanguage();
  const locale = languages[selected];
  root.lang = locale.tag;
  document.title = locale.title;
  document.querySelector('meta[name="description"]').content = locale.description;
  language.value = selected;
  document.querySelectorAll('[data-alt-zh]').forEach(image => {
    image.alt = image.getAttribute('data-alt-' + selected);
  });
  try {
    localStorage.setItem('resume-lang', selected);
  } catch {
    // The current selection works when storage is unavailable.
  }
}

let savedLanguage;
try {
  savedLanguage = localStorage.getItem('resume-lang');
} catch {
  // Use the browser language when storage is unavailable.
}
language.disabled = false;
applyLanguage(savedLanguage);
language.addEventListener('change', () => applyLanguage(language.value));

function playChart() {
  if (reducedMotion.matches) return;
  chart.classList.remove('animate');
  chart.getBoundingClientRect();
  chart.classList.add('animate');
}

function updateMotionPreference() {
  replay.hidden = reducedMotion.matches;
  if (reducedMotion.matches) chart.classList.remove('animate');
}

replay.addEventListener('click', playChart);
reducedMotion.addEventListener?.('change', updateMotionPreference);
updateMotionPreference();

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    playChart();
    observer.disconnect();
  }, { threshold: 0.35 });
  observer.observe(chart);
}

function updateProgress() {
  const distance = root.scrollHeight - window.innerHeight;
  root.style.setProperty('--progress', distance > 0 ? window.scrollY / distance : 0);
}

function updateHeader() {
  root.style.setProperty('--anchor-offset', header.offsetHeight + 16 + 'px');
  updateProgress();
}

window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateHeader);
if ('ResizeObserver' in window) new ResizeObserver(updateHeader).observe(header);
updateHeader();
