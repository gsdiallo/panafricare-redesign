/* PanAfricare — refonte de démonstration
   Interactivité sans dépendance, progressive et accessible. */
(function () {
  'use strict';

  var root = document.documentElement;
  var $ = function (selector, scope) { return (scope || document).querySelector(selector); };
  var $$ = function (selector, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(selector)); };
  var reduceMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  function isReduced() {
    return root.classList.contains('pref-reduce') || reduceMotion.matches;
  }

  /* ---------- Apparition au défilement ---------- */
  if (!isReduced()) {
    root.classList.add('motion');
    var reveal = $$('[data-reveal]');
    if ('IntersectionObserver' in window) {
      var revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
      reveal.forEach(function (el) { revealObserver.observe(el); });
    } else {
      reveal.forEach(function (el) { el.classList.add('is-visible'); });
    }
  }

  /* ---------- En-tête et lien d'évitement ---------- */
  var header = $('[data-header]');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 24); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
  var main = $('#contenu');
  var skipLink = $('.skip-link');
  if (skipLink && main) {
    main.setAttribute('tabindex', '-1');
    skipLink.addEventListener('click', function () {
      window.setTimeout(function () { main.focus({ preventScroll: true }); }, 0);
    });
  }

  /* ---------- Dialogues natifs ---------- */
  function openDialog(dialog) {
    if (!dialog) return;
    $$('dialog[open]').forEach(function (d) { if (d !== dialog) d.close(); });
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    }
  }

  var langDialog = $('#lang-dialog');
  $$('[data-lang-open]').forEach(function (btn) {
    btn.addEventListener('click', function () { openDialog(langDialog); });
  });

  $$('dialog').forEach(function (dialog) {
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
    });
  });

  document.addEventListener('click', function (event) {
    var closer = event.target.closest ? event.target.closest('[data-close-dialog]') : null;
    if (closer) {
      var dialog = closer.closest('dialog');
      if (dialog) dialog.close();
    }
  });

  /* ---------- Menu mobile ---------- */
  var mobileMenu = $('#mobile-menu');
  if (mobileMenu) {
    var menuOpeners = $$('[data-menu-open]');
    menuOpeners.forEach(function (btn) {
      btn.setAttribute('aria-expanded', 'false');
      btn.addEventListener('click', function () {
        openDialog(mobileMenu);
        btn.setAttribute('aria-expanded', 'true');
      });
    });
    mobileMenu.addEventListener('close', function () {
      menuOpeners.forEach(function (btn) { btn.setAttribute('aria-expanded', 'false'); });
    });
    mobileMenu.addEventListener('click', function (event) {
      var link = event.target.closest ? event.target.closest('a[href]') : null;
      if (link) mobileMenu.close();
    });
  }

  /* ---------- Préférences de lecture ---------- */
  var prefsDialog = $('#prefs-dialog');
  var prefKeys = ['large', 'contrast', 'reduce'];
  var prefs = {};
  try { prefs = JSON.parse(localStorage.getItem('paf-prefs') || '{}') || {}; } catch (err) { prefs = {}; }

  function persistPrefs() {
    try { localStorage.setItem('paf-prefs', JSON.stringify(prefs)); } catch (err) { /* stockage indisponible : la session reste utilisable */ }
  }
  function applyPrefs() {
    prefKeys.forEach(function (key) { root.classList.toggle('pref-' + key, !!prefs[key]); });
  }
  function paintPrefInputs() {
    $$('[data-pref]').forEach(function (input) { input.checked = !!prefs[input.getAttribute('data-pref')]; });
  }
  applyPrefs();
  paintPrefInputs();

  var prefStatusTimer;
  function announcePrefs(text) {
    var status = $('[data-prefs-status]');
    if (!status) return;
    window.clearTimeout(prefStatusTimer);
    status.textContent = text;
    prefStatusTimer = window.setTimeout(function () { status.textContent = ''; }, 5000);
  }

  $$('[data-pref]').forEach(function (input) {
    input.addEventListener('change', function () {
      var key = input.getAttribute('data-pref');
      prefs[key] = input.checked;
      persistPrefs();
      applyPrefs();
      announcePrefs('Préférence enregistrée sur cet appareil.');
    });
  });

  var resetPrefs = $('[data-prefs-reset]');
  if (resetPrefs) {
    resetPrefs.addEventListener('click', function () {
      prefs = {};
      persistPrefs();
      paintPrefInputs();
      applyPrefs();
      announcePrefs('Préférences réinitialisées sur cet appareil.');
    });
  }

  $$('[data-prefs-open]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      paintPrefInputs();
      var status = $('[data-prefs-status]');
      if (status) status.textContent = '';
      openDialog(prefsDialog);
    });
  });

  /* ---------- Onglets des programmes (page d'accueil) ---------- */
  var programTabs = $$('[data-program-tab]');
  var programPanels = $$('[data-program-panel]');
  if (programTabs.length && programPanels.length) {
    var selectProgram = function (id, moveFocus) {
      var activeTab = null;
      programTabs.forEach(function (tab) {
        var selected = tab.getAttribute('data-program-tab') === id;
        tab.setAttribute('aria-selected', selected ? 'true' : 'false');
        tab.setAttribute('tabindex', selected ? '0' : '-1');
        if (selected) activeTab = tab;
      });
      programPanels.forEach(function (panel) {
        var selected = panel.getAttribute('data-program-panel') === id;
        panel.hidden = !selected;
        if (selected) {
          $$('[data-reveal]', panel).forEach(function (el) { el.classList.add('is-visible'); });
        }
      });
      if (moveFocus && activeTab) activeTab.focus();
    };

    programTabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        selectProgram(tab.getAttribute('data-program-tab'), false);
      });
      tab.addEventListener('keydown', function (event) {
        var next = null;
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % programTabs.length;
        else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + programTabs.length) % programTabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = programTabs.length - 1;
        if (next === null) return;
        event.preventDefault();
        var target = programTabs[next];
        selectProgram(target.getAttribute('data-program-tab'), true);
        if (target.scrollIntoView) target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      });
    });
  }

  /* ---------- Carte : sept pays ---------- */
  var countryButtons = $$('[data-country-pick]');
  var countryPanels = $$('[data-country-panel]');
  if (countryButtons.length && countryPanels.length) {
    var mapShapes = $$('.map-shape--focus[data-country]');
    var mapMarkers = $$('.map-marker[data-country]');
    var countryCodes = countryButtons.map(function (b) { return b.getAttribute('data-country-pick'); });
    var currentCountry = 'SEN';

    var pickCountry = function (code, opts) {
      opts = opts || {};
      if (countryCodes.indexOf(code) === -1) return;
      currentCountry = code;
      countryButtons.forEach(function (btn) {
        var active = btn.getAttribute('data-country-pick') === code;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.classList.toggle('is-active', active);
      });
      countryPanels.forEach(function (panel) {
        panel.hidden = panel.getAttribute('data-country-panel') !== code;
      });
      mapShapes.forEach(function (shape) {
        var active = shape.getAttribute('data-country') === code;
        shape.classList.toggle('is-active', active);
        shape.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      mapMarkers.forEach(function (marker) {
        marker.classList.toggle('is-active', marker.getAttribute('data-country') === code);
      });
      if (opts.fromMap) {
        var chosen = $('[data-country-panel="' + code + '"]');
        if (chosen) {
          var box = chosen.getBoundingClientRect();
          if (box.bottom < 0 || box.top > window.innerHeight * 0.92) {
            chosen.scrollIntoView({ behavior: isReduced() ? 'auto' : 'smooth', block: 'center' });
          }
        }
      }
      if (opts.focus) {
        var targetBtn = $('[data-country-pick="' + code + '"]');
        if (targetBtn) targetBtn.focus();
      }
    };

    countryButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        pickCountry(btn.getAttribute('data-country-pick'), {});
      });
    });
    mapShapes.forEach(function (shape) {
      var code = shape.getAttribute('data-country');
      shape.addEventListener('click', function () { pickCountry(code, { fromMap: true }); });
      shape.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          pickCountry(code, { fromMap: true });
        }
      });
    });
    mapMarkers.forEach(function (marker) {
      marker.addEventListener('click', function () {
        pickCountry(marker.getAttribute('data-country'), { fromMap: true });
      });
    });

    pickCountry(currentCountry, {});
  }

  /* ---------- Observatoire d'impact (données de démonstration) ---------- */
  var indicators = $$('[data-indicator]');
  var filterButtons = $$('[data-dashboard-filter]');
  if (indicators.length && filterButtons.length) {
    var countEl = $('#dashboard-count');
    var exportBtn = $('[data-dashboard-export]');
    var statCards = $$('.stat-card');
    var themeLabels = {
      health: 'Santé', food: 'Agriculture & nutrition', wash: 'Eau & hygiène',
      women: 'Autonomisation des femmes', youth: 'Autonomisation des jeunes'
    };
    var activeFilter = 'all';
    var csvEscape = function (value) {
      var text = String(value === null || value === undefined ? '' : value);
      return '"' + text.replace(/"/g, '""') + '"';
    };
    var visibleIndicators = function () {
      return indicators.filter(function (card) { return !card.hidden; });
    };
    var updateDashboard = function () {
      var list = visibleIndicators();
      var total = list.length;
      var sum = list.reduce(function (acc, card) { return acc + Number(card.getAttribute('data-pct')); }, 0);
      var avg = total ? Math.round(sum / total) : 0;
      var at80 = list.filter(function (card) { return Number(card.getAttribute('data-pct')) >= 80; }).length;
      if (statCards.length >= 3) {
        $('.stat-card__value', statCards[0]).textContent = String(total);
        $('.stat-card__value', statCards[1]).innerHTML = avg + '<small>%</small>';
        $('.stat-card__value', statCards[2]).innerHTML = at80 + '<small>/' + total + '</small>';
        $('.stat-card__label', statCards[0]).textContent = activeFilter === 'all' ? 'indicateurs suivis' : 'indicateurs affichés';
        $('small', statCards[0]).textContent = activeFilter === 'all' ? 'Répartis sur 5 domaines' : 'Selon le filtre sélectionné';
      }
      if (countEl) {
        countEl.textContent = total + (total > 1 ? ' indicateurs affichés' : ' indicateur affiché') +
          (activeFilter === 'all' ? '' : ' · ' + themeLabels[activeFilter]);
      }
    };

    var applyFilter = function (filter) {
      if (filter !== 'all' && !themeLabels[filter]) return;
      activeFilter = filter;
      filterButtons.forEach(function (btn) {
        btn.setAttribute('aria-pressed', btn.getAttribute('data-dashboard-filter') === filter ? 'true' : 'false');
      });
      indicators.forEach(function (card) {
        card.hidden = filter !== 'all' && card.getAttribute('data-theme') !== filter;
      });
      updateDashboard();
    };

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-dashboard-filter'));
      });
    });

    if (exportBtn) {
      exportBtn.addEventListener('click', function () {
        var list = visibleIndicators();
        var rows = [['id', 'domaine', 'indicateur', 'valeur', 'unite', 'cible', 'atteinte_pct', 'qualification']];
        list.forEach(function (card) {
          rows.push([
            card.getAttribute('data-id'),
            themeLabels[card.getAttribute('data-theme')] || card.getAttribute('data-theme'),
            card.getAttribute('data-label'),
            card.getAttribute('data-value'),
            card.getAttribute('data-unit'),
            card.getAttribute('data-target'),
            card.getAttribute('data-pct'),
            'DÉMO — non publié'
          ]);
        });
        var csv = '\uFEFFsep=;\r\n' + rows.map(function (row) { return row.map(csvEscape).join(';'); }).join('\r\n') + '\r\n';
        var blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        var link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'panafricare-indicateurs-demo-' + activeFilter + '.csv');
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        if (countEl) countEl.textContent = 'CSV de démonstration exporté : ' + list.length + ' indicateur' + (list.length > 1 ? 's' : '') + '.';
      });
    }

    applyFilter('all');
  }

  /* ---------- Portail de don (simulation en deux étapes) ---------- */
  var donateDialog = $('#donate-dialog');
  var donateForm = $('#donate-form');
  if (donateDialog && donateForm) {
    var numberFormatter;
    try { numberFormatter = new Intl.NumberFormat('fr-FR'); }
    catch (err) { numberFormatter = { format: function (n) { return String(n); } }; }
    var formatAmount = function (n) { return numberFormatter.format(n).replace(/[\u00a0\u202f]/g, ' '); };

    var amountRadios = $$('input[name="donate-amount"]', donateForm);
    var frequencyRadios = $$('input[name="donate-frequency"]', donateForm);
    var customAmount = $('#donate-custom');
    var allocationSelect = $('#donate-allocation');
    var amountError = $('#amount-error');
    var stepSections = $$('[data-donate-step]', donateForm);
    var progressItems = $$('[data-progress]', donateDialog);
    var summaryEls = $$('[data-donate-summary]', donateForm);
    var donateEyebrow = $('[data-donate-eyebrow]', donateDialog);
    var donateNext = $('[data-donate-next]', donateForm);
    var donateBack = $('[data-donate-back]', donateForm);
    var donateFirst = $('#donate-first');
    var donateLast = $('#donate-last');
    var donateEmail = $('#donate-email');
    var donateFieldsError = $('#donate-fields-error');
    var donateRecap = $('[data-donate-recap]', donateForm);
    var donateMain = $('.donate-main', donateDialog);
    var donateStep = 1;

    var selectedFrequency = function () {
      var checked = donateForm.querySelector('input[name="donate-frequency"]:checked');
      return checked ? checked.value : 'monthly';
    };
    var chosenAmount = function () {
      var raw = customAmount && customAmount.value ? customAmount.value.trim() : '';
      if (raw !== '') {
        var n = Number(raw);
        return isFinite(n) ? Math.round(n) : NaN;
      }
      var checked = donateForm.querySelector('input[name="donate-amount"]:checked');
      return checked ? Number(checked.value) : NaN;
    };
    var amountLabel = function () {
      var amount = chosenAmount();
      if (!isFinite(amount) || amount <= 0) return 'Montant à définir';
      return formatAmount(amount) + ' FCFA' + (selectedFrequency() === 'monthly' ? ' / mois' : ' · don ponctuel');
    };
    var refreshDonateSummary = function () {
      var text = amountLabel();
      summaryEls.forEach(function (el) { el.textContent = text; });
    };
    var clearAmountError = function () {
      if (amountError) amountError.textContent = '';
      if (customAmount) customAmount.removeAttribute('aria-invalid');
    };
    var clearContactError = function () {
      if (donateFieldsError) donateFieldsError.textContent = '';
      [donateFirst, donateLast, donateEmail].forEach(function (field) { if (field) field.removeAttribute('aria-invalid'); });
    };

    var setDonateStep = function (step, focusTarget) {
      donateStep = step;
      stepSections.forEach(function (section) {
        section.hidden = Number(section.getAttribute('data-donate-step')) !== step;
      });
      progressItems.forEach(function (item) {
        var itemStep = Number(item.getAttribute('data-progress'));
        item.classList.toggle('is-current', itemStep === step);
        item.classList.toggle('is-done', itemStep < step);
        if (itemStep === step) item.setAttribute('aria-current', 'step');
        else item.removeAttribute('aria-current');
      });
      if (donateEyebrow) {
        donateEyebrow.textContent = step === 1 ? 'Étape 1 sur 2 · Votre don'
          : step === 2 ? 'Étape 2 sur 2 · Vos coordonnées'
          : 'Merci · Votre promesse';
      }
      if (donateMain) donateMain.scrollTop = 0;
      if (focusTarget === 'first') { window.setTimeout(function () { if (donateFirst) donateFirst.focus(); }, 20); }
      if (focusTarget === 'success') {
        var title = $('[data-donate-step="3"] h3', donateForm) || $('[data-donate-step="3"] .eyebrow', donateForm);
        if (title) {
          if (!title.hasAttribute('tabindex')) title.setAttribute('tabindex', '-1');
          window.setTimeout(function () { title.focus(); }, 20);
        }
      }
    };

    var resetDonate = function () {
      donateForm.reset(); // radios par défaut : mensuel / 15 000 FCFA, affectation « urgent »
      clearAmountError();
      clearContactError();
      if (donateRecap) donateRecap.textContent = '';
      setDonateStep(1, null);
      refreshDonateSummary();
    };

    var openDonate = function (options) {
      options = options || {};
      resetDonate();

      var freq = options.frequency === 'once' ? 'once' : 'monthly';
      (freq === 'once' ? $('#df-once') : $('#df-monthly')).checked = true;

      var amount = Number(options.amount);
      if (!isFinite(amount) || amount < 1000) amount = 15000;
      var matched = false;
      amountRadios.forEach(function (radio) {
        radio.checked = Number(radio.value) === amount;
        if (radio.checked) matched = true;
      });
      if (!matched) customAmount.value = String(amount);

      var program = options.program;
      if (program && allocationSelect.querySelector('option[value="' + program + '"]')) {
        allocationSelect.value = program;
      } else {
        allocationSelect.value = 'urgent';
      }

      refreshDonateSummary();
      openDialog(donateDialog);
    };

    amountRadios.forEach(function (radio) {
      radio.addEventListener('change', function () {
        if (radio.checked) {
          customAmount.value = '';
          clearAmountError();
          refreshDonateSummary();
        }
      });
    });

    frequencyRadios.forEach(function (radio) {
      radio.addEventListener('change', refreshDonateSummary);
    });

    customAmount.addEventListener('input', function () {
      if (customAmount.value.trim() !== '') {
        amountRadios.forEach(function (radio) { radio.checked = false; });
      }
      clearAmountError();
      refreshDonateSummary();
    });

    allocationSelect.addEventListener('change', refreshDonateSummary);

    var goToContact = function () {
      var amount = chosenAmount();
      if (!isFinite(amount) || amount < 1000) {
        if (amountError) amountError.textContent = 'Saisissez un montant d’au moins 1 000 FCFA.';
        customAmount.setAttribute('aria-invalid', 'true');
        customAmount.focus();
        return;
      }
      clearAmountError();
      setDonateStep(2, 'first');
    };

    var finishDonation = function () {
      var invalid = [];
      var firstValue = donateFirst.value.trim();
      var lastValue = donateLast.value.trim();
      var emailValue = donateEmail.value.trim();
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);
      var fields = [donateFirst, donateLast, donateEmail];
      fields.forEach(function (field) { field.setAttribute('aria-invalid', 'false'); });
      if (firstValue.length < 1) { invalid.push('prénom'); donateFirst.setAttribute('aria-invalid', 'true'); }
      if (lastValue.length < 1) { invalid.push('nom'); donateLast.setAttribute('aria-invalid', 'true'); }
      if (!emailOk) { invalid.push('adresse e-mail valide'); donateEmail.setAttribute('aria-invalid', 'true'); }
      if (invalid.length) {
        if (donateFieldsError) donateFieldsError.textContent = 'Merci d’indiquer votre ' + invalid.join(', ') + '.';
        var firstInvalid = firstValue.length < 1 ? donateFirst : (lastValue.length < 1 ? donateLast : donateEmail);
        firstInvalid.focus();
        return;
      }
      if (donateFieldsError) donateFieldsError.textContent = '';
      var option = allocationSelect.options[allocationSelect.selectedIndex];
      var allocationText = option ? option.textContent.trim() : 'là où les besoins sont les plus urgents';
      if (donateRecap) {
        donateRecap.textContent = amountLabel() + ' · ' + allocationText;
      }
      setDonateStep(3, 'success');
    };

    if (donateNext) donateNext.addEventListener('click', goToContact);
    if (donateBack) donateBack.addEventListener('click', function () {
      setDonateStep(1, null);
      if (donateNext) donateNext.focus();
    });

    donateForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (donateStep === 1) goToContact();
      else if (donateStep === 2) finishDonation();
    });

    donateDialog.addEventListener('close', resetDonate);

    $$('[data-donate-open]').forEach(function (opener) {
      opener.addEventListener('click', function (event) {
        event.preventDefault();
        openDonate({
          program: opener.getAttribute('data-program') || '',
          frequency: opener.getAttribute('data-frequency') || '',
          amount: opener.getAttribute('data-amount') || ''
        });
      });
    });

    $$('[data-quick-give]').forEach(function (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var frequency = form.querySelector('input[name="quick-frequency"]:checked');
        var amount = form.querySelector('input[name="quick-amount"]:checked');
        openDonate({
          frequency: frequency ? frequency.value : 'monthly',
          amount: amount ? amount.value : '15000'
        });
      });
    });

    resetDonate();
  }

  /* ---------- Lettre d'information (simulation locale) ---------- */
  $$('[data-newsletter]').forEach(function (form) {
    var input = form.querySelector('input[type="email"]');
    var message = form.querySelector('[role="status"]');
    if (!input) return;
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var value = input.value.trim();
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      if (!ok) {
        input.setAttribute('aria-invalid', 'true');
        if (message) message.textContent = 'Saisissez une adresse e-mail valide pour poursuivre.';
        input.focus();
        return;
      }
      input.removeAttribute('aria-invalid');
      input.value = '';
      if (message) message.textContent = 'Merci ! Démonstration : votre inscription n’est pas envoyée ni enregistrée.';
    });
    input.addEventListener('input', function () {
      if (input.getAttribute('aria-invalid') === 'true') input.removeAttribute('aria-invalid');
    });
  });

})();
