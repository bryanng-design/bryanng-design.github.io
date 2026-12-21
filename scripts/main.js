(function () {
  var DRAFTS_KEY = 'bryanng-hide-drafts';
  var LANG_KEY = 'bryanng-lang';
  var NOTICE_DISMISSED_KEY = 'bryanng-lang-notice-dismissed';

  var enSnapshots = {
    text: {},
    html: {},
    title: '',
    description: ''
  };
  var currentLang = 'en';

  function getSavedLang() {
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved === 'zh-CN' || saved === 'en') return saved;
    } catch (e) {}
    return 'en';
  }

  function snapshotEnglish() {
    enSnapshots.title = document.title;
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      enSnapshots.description = metaDesc.getAttribute('content') || '';
    }
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (key && !(key in enSnapshots.text)) {
        enSnapshots.text[key] = el.textContent;
      }
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (key && !(key in enSnapshots.html)) {
        enSnapshots.html[key] = el.innerHTML;
      }
    });
  }

  function updateDraftsButton(hidden) {
    var toggleBtn = document.querySelector('[data-drafts-toggle]');
    if (!toggleBtn) return;
    toggleBtn.setAttribute('aria-pressed', String(hidden));
    if (currentLang === 'zh-CN') {
      toggleBtn.textContent = hidden ? '显示 [待补] 草稿' : '隐藏 [待补] 草稿';
    } else {
      toggleBtn.textContent = hidden ? 'Show [待補] Drafts' : 'Hide [待補] Drafts';
    }
  }

  function updateLangNotice(hasMissingZhCopy) {
    var existing = document.querySelector('#lang-notice-bar');
    var dismissed = false;
    try {
      dismissed = sessionStorage.getItem(NOTICE_DISMISSED_KEY) === 'true';
    } catch (e) {}

    if (currentLang !== 'zh-CN' || !hasMissingZhCopy || dismissed) {
      if (existing) existing.remove();
      return;
    }

    if (existing) return;

    var header = document.querySelector('.site-header');
    if (!header) return;

    var bar = document.createElement('div');
    bar.id = 'lang-notice-bar';
    bar.className = 'lang-notice';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Language notice');
    bar.innerHTML =
      '<div class="container lang-notice__inner">' +
      '<span>简体中文正文内容待补充，当前界面导航与标签已切换为简体中文（正文暂以英文显示）。</span>' +
      '<div class="lang-notice__actions">' +
      '<button type="button" class="btn btn--secondary btn--sm" data-switch-en>Switch to EN</button>' +
      '<button type="button" class="lang-notice__close" data-dismiss-notice aria-label="关闭提示">×</button>' +
      '</div>' +
      '</div>';

    header.insertAdjacentElement('afterend', bar);

    bar.querySelector('[data-switch-en]').addEventListener('click', function () {
      setLanguage('en');
    });
    bar.querySelector('[data-dismiss-notice]').addEventListener('click', function () {
      try {
        sessionStorage.setItem(NOTICE_DISMISSED_KEY, 'true');
      } catch (e) {}
      bar.remove();
    });
  }

  function applyLanguage(lang) {
    currentLang = lang === 'zh-CN' ? 'zh-CN' : 'en';
    document.documentElement.setAttribute('lang', currentLang);

    var dict = (window.PORTFOLIO_I18N && window.PORTFOLIO_I18N['zh-CN']) || {};
    var missingCount = 0;

    var pageTitleKey = document.documentElement.getAttribute('data-page-title-key');
    if (currentLang === 'zh-CN' && pageTitleKey && dict[pageTitleKey]) {
      document.title = dict[pageTitleKey];
    } else if (enSnapshots.title) {
      document.title = enSnapshots.title;
    }

    var metaDesc = document.querySelector('meta[name="description"]');
    var pageDescKey = document.documentElement.getAttribute('data-page-desc-key');
    if (metaDesc) {
      if (currentLang === 'zh-CN' && pageDescKey && dict[pageDescKey]) {
        metaDesc.setAttribute('content', dict[pageDescKey]);
      } else if (enSnapshots.description) {
        metaDesc.setAttribute('content', enSnapshots.description);
      }
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (!key) return;
      if (currentLang === 'zh-CN') {
        var val = dict[key];
        if (val) {
          el.textContent = val;
        } else {
          el.textContent = enSnapshots.text[key] || '';
          missingCount += 1;
        }
      } else {
        el.textContent = enSnapshots.text[key] || '';
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (!key) return;
      if (currentLang === 'zh-CN') {
        var val = dict[key];
        if (val) {
          el.innerHTML = val;
        } else {
          el.innerHTML = enSnapshots.html[key] || '';
          missingCount += 1;
        }
      } else {
        el.innerHTML = enSnapshots.html[key] || '';
      }
    });

    document.querySelectorAll('[data-href-en][data-href-zh]').forEach(function (el) {
      var isZh = currentLang === 'zh-CN';
      el.setAttribute('href', el.getAttribute(isZh ? 'data-href-zh' : 'data-href-en'));
      var dlAttr = isZh ? 'data-download-zh' : 'data-download-en';
      if (el.hasAttribute(dlAttr)) {
        el.setAttribute('download', el.getAttribute(dlAttr));
      }
    });

    var langBtn = document.querySelector('[data-lang-toggle]');
    if (langBtn) {
      var isZh = currentLang === 'zh-CN';
      langBtn.setAttribute('aria-pressed', String(isZh));
      langBtn.setAttribute('aria-label', isZh ? 'Switch language to English' : '切换至简体中文');
      var label = langBtn.querySelector('[data-lang-label]');
      if (label) label.textContent = isZh ? 'EN' : '中';
    }

    updateDraftsButton(document.body.classList.contains('hide-drafts'));
    updateLangNotice(missingCount > 0);
  }

  function setLanguage(lang) {
    var next = lang === 'zh-CN' ? 'zh-CN' : 'en';
    try {
      localStorage.setItem(LANG_KEY, next);
      if (next === 'zh-CN') {
        sessionStorage.removeItem(NOTICE_DISMISSED_KEY);
      }
    } catch (e) {}
    applyLanguage(next);
  }

  function initLanguage() {
    document.documentElement.lang = 'en';
    try { localStorage.removeItem(LANG_KEY); } catch (e) {}
  }

  function initMobileMenu() {
    var toggleBtn = document.querySelector('[data-menu-toggle]');
    var drawer = document.querySelector('[data-mobile-nav]');
    if (!toggleBtn || !drawer) return;

    var setOpen = function (open) {
      toggleBtn.setAttribute('aria-expanded', String(open));
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
    };

    toggleBtn.addEventListener('click', function () {
      var isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
        toggleBtn.focus();
      }
    });
  }

  function initTabs() {
    var tabLists = document.querySelectorAll('[role="tablist"]');
    tabLists.forEach(function (list) {
      var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
      var container = list.closest('[data-tabs-root]');
      if (!container || tabs.length === 0) return;

      var activateTab = function (tab) {
        tabs.forEach(function (t) {
          var selected = t === tab;
          t.setAttribute('aria-selected', String(selected));
          t.tabIndex = selected ? 0 : -1;
          var panelId = t.getAttribute('aria-controls');
          var panel = panelId ? container.querySelector('#' + panelId) : null;
          if (panel) {
            panel.hidden = !selected;
          }
        });
      };

      tabs.forEach(function (tab, index) {
        tab.addEventListener('click', function () {
          activateTab(tab);
        });
        tab.addEventListener('keydown', function (e) {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            var dir = e.key === 'ArrowRight' ? 1 : -1;
            var nextIndex = (index + dir + tabs.length) % tabs.length;
            tabs[nextIndex].focus();
            activateTab(tabs[nextIndex]);
          }
        });
      });
    });
  }

  function showToast(message) {
    var toast = document.querySelector('#site-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'site-toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toast._hideTimer);
    toast._hideTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  function initCopyButtons() {
    document.querySelectorAll('[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var value = btn.getAttribute('data-copy');
        if (!value) return;
        var msg = currentLang === 'zh-CN' ? '已复制 ' + value : 'Copied ' + value + ' to clipboard';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(value).then(
            function () {
              showToast(msg);
            },
            function () {
              fallbackCopy(value, msg);
            }
          );
        } else {
          fallbackCopy(value, msg);
        }
      });
    });
  }

  function fallbackCopy(value, msg) {
    var helper = document.createElement('textarea');
    helper.value = value;
    helper.setAttribute('readonly', '');
    helper.style.position = 'absolute';
    helper.style.left = '-9999px';
    document.body.appendChild(helper);
    helper.select();
    try {
      document.execCommand('copy');
      showToast(msg);
    } catch (e) {}
    document.body.removeChild(helper);
  }

  function initDraftToggle() {
    var toggleBtn = document.querySelector('[data-drafts-toggle]');
    if (!toggleBtn) return;

    var isHidden = false;
    try {
      isHidden = sessionStorage.getItem(DRAFTS_KEY) === 'true';
    } catch (e) {
      isHidden = false;
    }
    document.body.classList.toggle('hide-drafts', isHidden);
    updateDraftsButton(isHidden);

    toggleBtn.addEventListener('click', function () {
      var nextHidden = !document.body.classList.contains('hide-drafts');
      document.body.classList.toggle('hide-drafts', nextHidden);
      try {
        sessionStorage.setItem(DRAFTS_KEY, String(nextHidden));
      } catch (e) {}
      updateDraftsButton(nextHidden);
    });
  }

  function initScrollReveal() {
    var nodes = document.querySelectorAll('[data-reveal]');
    if (nodes.length === 0) return;

    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      nodes.forEach(function (n) {
        n.setAttribute('data-reveal', 'visible');
      });
      return;
    }

    document.documentElement.classList.add('reveal-ready');
    var vh = window.innerHeight || 900;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -16px 0px' }
    );

    nodes.forEach(function (n) {
      var rect = n.getBoundingClientRect();
      if (rect.top < vh * 0.95) {
        n.setAttribute('data-reveal', 'visible');
      } else {
        n.setAttribute('data-reveal', 'pending');
        observer.observe(n);
      }
    });
  }

  function initSolutionModals() {
    var modal = document.querySelector('[data-solution-modal]');
    if (!modal) return;
    var triggers = document.querySelectorAll('[data-solution-open]');
    var slides = Array.prototype.slice.call(modal.querySelectorAll('[data-modal-slide]'));
    var counter = modal.querySelector('[data-modal-counter]');
    var prevBtn = modal.querySelector('[data-modal-prev]');
    var nextBtn = modal.querySelector('[data-modal-next]');
    var closeEls = modal.querySelectorAll('[data-modal-close]');
    if (slides.length === 0) return;

    var currentIndex = 0;
    var lastTrigger = null;
    var countdownTimer = null;
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function stopCountdown() {
      if (countdownTimer) {
        window.clearInterval(countdownTimer);
        countdownTimer = null;
      }
    }

    function syncCountdown(activeSlide) {
      stopCountdown();
      var el = activeSlide ? activeSlide.querySelector('[data-pay-countdown]') : null;
      if (!el) return;
      var remaining = 299; // 04:59
      el.textContent = '04:59';
      if (reducedMotion) return;
      countdownTimer = window.setInterval(function () {
        remaining = remaining > 0 ? remaining - 1 : 299;
        var m = String(Math.floor(remaining / 60)).padStart(2, '0');
        var s = String(remaining % 60).padStart(2, '0');
        el.textContent = m + ':' + s;
      }, 1000);
    }

    function showSlide(idx) {
      currentIndex = (idx + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        slide.hidden = i !== currentIndex;
      });
      if (counter) {
        counter.textContent = (currentIndex + 1) + ' / ' + slides.length;
      }
      syncCountdown(slides[currentIndex]);
    }

    function openModal(idx, trigger) {
      lastTrigger = trigger || null;
      showSlide(idx);
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      var closeBtn = modal.querySelector('.solution-modal__close');
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      if (modal.hidden) return;
      stopCountdown();
      modal.hidden = true;
      document.body.style.overflow = '';
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }

    triggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-solution-open'), 10) || 0;
        openModal(idx, btn);
      });
    });

    closeEls.forEach(function (el) {
      el.addEventListener('click', closeModal);
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        showSlide(currentIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        showSlide(currentIndex + 1);
      });
    }

    document.addEventListener('keydown', function (e) {
      if (modal.hidden) return;
      if (e.key === 'Escape') {
        closeModal();
      } else if (e.key === 'ArrowLeft') {
        showSlide(currentIndex - 1);
      } else if (e.key === 'ArrowRight') {
        showSlide(currentIndex + 1);
      }
    });
  }

  function initVoucherHeroStages() {
    var stages = document.querySelectorAll('[data-voucher-stage]');
    if (!stages.length) return;

    function updateStage(el) {
      var w = el.clientWidth;
      if (w > 0) {
        el.style.setProperty('--voucher-scale', (w / 1344).toFixed(6));
      }
    }

    stages.forEach(updateStage);

    if ('ResizeObserver' in window) {
      var ro = new ResizeObserver(function (entries) {
        entries.forEach(function (entry) {
          updateStage(entry.target);
        });
      });
      stages.forEach(function (el) {
        ro.observe(el);
      });
    } else {
      window.addEventListener('resize', function () {
        stages.forEach(updateStage);
      });
    }
  }

  function initFtCompare() {
    document.querySelectorAll('[data-ft-compare]').forEach(function (root) {
      var tabs = root.querySelectorAll('[data-ft-tab]');
      var panels = root.querySelectorAll('[data-ft-panel]');
      if (!tabs.length || !panels.length) return;

      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          var target = tab.getAttribute('data-ft-tab');
          tabs.forEach(function (t) {
            var active = t === tab;
            t.classList.toggle('is-active', active);
            t.setAttribute('aria-selected', active ? 'true' : 'false');
          });
          panels.forEach(function (p) {
            var match = p.getAttribute('data-ft-panel') === target;
            p.classList.toggle('is-active', match);
            p.hidden = !match;
          });
        });
      });
    });
  }

  function init() {
    initDraftToggle();
    initLanguage();
    initMobileMenu();
    initTabs();
    initFtCompare();
    initSolutionModals();
    initCopyButtons();
    initVoucherHeroStages();
    initScrollReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
