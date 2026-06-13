(function () {
  'use strict';

  var defaults = {
    headingSelector: 'h2, h3',
    firstItemOpen: true,
    allowMultiple: false,
    scope: null
  };

  var config = {};

  function extend(opts) {
    config = {};
    for (var key in defaults) {
      if (defaults.hasOwnProperty(key)) {
        config[key] = opts.hasOwnProperty(key) ? opts[key] : defaults[key];
      }
    }
  }

  function uid() {
    return 'sqs-acc-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6);
  }

  function getHeadings() {
    var container = config.scope ? document.querySelector(config.scope) : document;
    if (!container) return [];
    return Array.from(container.querySelectorAll(config.headingSelector));
  }

  function build() {
    var headings = getHeadings();
    if (!headings.length) return;

    var idx = 0;
    headings.forEach(function (h) {
      if (h.closest('.sqs-accordion-wrap')) return;

      var id = uid();
      var btn = document.createElement('button');
      btn.className = 'sqs-accordion-btn';
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-controls', id);
      btn.setAttribute('id', id + '-btn');
      btn.innerHTML = h.innerHTML;

      var wrap = document.createElement('div');
      wrap.className = 'sqs-accordion-wrap';

      var panel = document.createElement('div');
      panel.className = 'sqs-accordion-panel';
      panel.setAttribute('id', id);
      panel.setAttribute('role', 'region');
      panel.setAttribute('aria-labelledby', id + '-btn');

      var siblings = [];
      var el = h.nextElementSibling;
      while (el) {
        var isH = el.matches && el.matches(config.headingSelector);
        if (isH && !el.closest('.sqs-accordion-wrap')) break;
        var next = el.nextElementSibling;
        siblings.push(el);
        el = next;
      }

      siblings.forEach(function (s) { panel.appendChild(s); });

      h.parentNode.insertBefore(wrap, h);
      wrap.appendChild(btn);
      wrap.appendChild(panel);
      h.parentNode.removeChild(h);

      if (config.firstItemOpen && idx === 0) {
        open(wrap, btn, panel);
      }

      btn.addEventListener('click', function () { toggle(wrap, btn, panel); });
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle(wrap, btn, panel);
        }
      });

      idx++;
    });

    var rt;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(refresh, 150);
    });
  }

  function open(wrap, btn, panel) {
    if (!config.allowMultiple) {
      var openWraps = document.querySelectorAll('.sqs-accordion-wrap.open');
      openWraps.forEach(function (ow) {
        if (ow !== wrap) {
          var ob = ow.querySelector('.sqs-accordion-btn');
          var op = ow.querySelector('.sqs-accordion-panel');
          close(ow, ob, op);
        }
      });
    }
    wrap.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    panel.style.maxHeight = panel.scrollHeight + 'px';
  }

  function close(wrap, btn, panel) {
    wrap.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    panel.style.maxHeight = '0px';
  }

  function toggle(wrap, btn, panel) {
    var isOpen = wrap.classList.contains('open');
    if (isOpen) {
      close(wrap, btn, panel);
    } else {
      open(wrap, btn, panel);
    }
  }

  function refresh() {
    document.querySelectorAll('.sqs-accordion-wrap.open .sqs-accordion-panel').forEach(function (p) {
      p.style.maxHeight = p.scrollHeight + 'px';
    });
  }

  window.SquarespaceAccordion = {
    init: function (opts) {
      extend(opts || {});
      build();
    }
  };

})();
