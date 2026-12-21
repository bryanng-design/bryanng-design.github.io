(function () {
  function startPaymentSliderLoop() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    var CYCLE_MS = 5600;
    var startTime = null;

    function easeInOut(t) {
      return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    }

    function sampleProgress(phase) {
      if (phase < 0.12) return 0.19;
      if (phase < 0.42) return 0.19 + (0.74 - 0.19) * easeInOut((phase - 0.12) / 0.30);
      if (phase < 0.52) return 0.74;
      if (phase < 0.74) return 0.74 + (0.42 - 0.74) * easeInOut((phase - 0.52) / 0.22);
      if (phase < 0.82) return 0.42;
      if (phase < 0.94) return 0.42 + (0.19 - 0.42) * easeInOut((phase - 0.82) / 0.12);
      return 0.19;
    }

    function formatNum(n) {
      return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

    function tick(now) {
      if (startTime === null) startTime = now;
      var phase = ((now - startTime) % CYCLE_MS) / CYCLE_MS;
      var p = sampleProgress(phase);
      var pct = (p * 100).toFixed(2) + '%';
      var miles = Math.round((5000 + ((p - 0.19) / (0.74 - 0.19)) * 30000) / 500) * 500;
      var cash = 6870 - Math.round((miles - 5000) * 0.08);
      var milesStr = formatNum(miles);
      var cashStr = formatNum(cash);

      var stages = document.querySelectorAll('[data-payment-slider-stage]');
      for (var i = 0; i < stages.length; i++) {
        var stage = stages[i];
        if (stage.offsetParent === null) continue;
        var fill = stage.querySelector('[data-payment-fill]');
        var knob = stage.querySelector('[data-payment-knob]');
        var milesEl = stage.querySelector('[data-payment-miles]');
        var cashEl = stage.querySelector('[data-payment-cash]');
        if (fill) fill.style.width = pct;
        if (knob) knob.style.left = pct;
        if (milesEl && milesEl.textContent !== milesStr) milesEl.textContent = milesStr;
        if (cashEl && cashEl.textContent !== cashStr) cashEl.textContent = cashStr;
      }

      window.requestAnimationFrame(tick);
    }

    window.requestAnimationFrame(tick);
  }

  function initMoreWorks() {
    if (document.querySelector('[data-payment-slider-stage]')) {
      startPaymentSliderLoop();
    }

    var grid = document.querySelector('[data-more-works-grid]');
    var modal = document.querySelector('[data-more-work-modal]');
    var dialog = modal ? modal.querySelector('[data-more-work-dialog]') : null;
    if (!grid || !modal || !dialog) return;

    var lastTrigger = null;
    var closeTimer = null;
    var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function openModalById(projectId, trigger) {
      var article = grid.querySelector('[data-more-work-item="' + projectId + '"]');
      var details = article ? article.querySelector('[data-more-work-details]') : null;
      if (!details) return;

      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }

      lastTrigger = trigger || article.querySelector('[data-more-work-open]') || null;
      dialog.innerHTML = details.innerHTML;

      var heading = dialog.querySelector('[data-modal-heading]');
      if (heading) {
        heading.id = 'more-work-modal-title';
      }

      var bodyEl = dialog.querySelector('.more-work-modal__body');
      if (bodyEl) bodyEl.scrollTop = 0;

      modal.hidden = false;
      document.body.style.overflow = 'hidden';

      dialog.querySelectorAll('[data-voucher-stage]').forEach(function (stage) {
        function syncScale() {
          var w = stage.clientWidth;
          if (w > 0) stage.style.setProperty('--voucher-scale', (w / 1344).toFixed(6));
        }
        syncScale();
        requestAnimationFrame(syncScale);
        if ('ResizeObserver' in window) {
          new ResizeObserver(syncScale).observe(stage);
        }
      });

      if (prefersReducedMotion) {
        modal.classList.add('is-open');
      } else {
        modal.classList.remove('is-open');
        // Force reflow so transition always triggers cleanly on open
        void modal.offsetWidth;
        window.requestAnimationFrame(function () {
          modal.classList.add('is-open');
        });
      }

      var closeBtn = dialog.querySelector('[data-more-work-close]');
      if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
        closeBtn.focus();
      }
    }

    function closeModal() {
      if (modal.hidden) return;
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }

      modal.classList.remove('is-open');
      document.body.style.overflow = '';

      if (window.location.hash) {
        try {
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        } catch (err) {
          // Ignore on restricted file:// environments
        }
      }

      function finishClose() {
        modal.hidden = true;
        closeTimer = null;
        if (lastTrigger && typeof lastTrigger.focus === 'function') {
          lastTrigger.focus();
        }
      }

      if (prefersReducedMotion) {
        finishClose();
      } else {
        closeTimer = window.setTimeout(finishClose, 260);
      }
    }

    function openFromHash() {
      var hashId = (window.location.hash || '').replace(/^#/, '').trim();
      if (!hashId) return;
      openModalById(hashId);
    }

    grid.addEventListener('click', function (e) {
      var card = e.target.closest('[data-more-work-open]');
      if (!card) return;
      var projectId = card.getAttribute('data-more-work-open');
      openModalById(projectId, card);
    });

    modal.querySelectorAll('[data-more-work-close]').forEach(function (el) {
      el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });

    window.addEventListener('hashchange', openFromHash);

    openFromHash();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMoreWorks);
  } else {
    initMoreWorks();
  }
})();
