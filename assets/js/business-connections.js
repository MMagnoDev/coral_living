(() => {
  'use strict';

  const radios = document.querySelectorAll('input[name="bcMode"]');
  const seekLabel = document.getElementById('optSeekingLabel');
  const offerLabel = document.getElementById('optOfferingLabel');
  const seekCard = document.getElementById('bcFormSeekingCard');
  const offerCard = document.getElementById('bcFormOfferingCard');

  radios.forEach((r) => {
    r.addEventListener('change', () => {
      const isSeeking = r.value === 'seeking';
      seekLabel.classList.toggle('is-selected', isSeeking);
      offerLabel.classList.toggle('is-selected', !isSeeking);
      seekCard.hidden = !isSeeking;
      offerCard.hidden = isSeeking;
    });
  });

  function wireBusinessForm(formId, confirmId, buildPayload) {
    const form = document.getElementById(formId);
    const confirmEl = document.getElementById(confirmId);
    if (!form || !confirmEl) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const lang = window.CORAL_LANG || 'en';
      const submitBtn = form.querySelector('button[type="submit"]');
      let errorEl = form.querySelector('.bc-form-error');

      if (errorEl) errorEl.textContent = '';
      if (submitBtn) submitBtn.disabled = true;

      try {
        if (typeof window.coralSubmitForm !== 'function') {
          throw new Error('Submit handler unavailable');
        }
        await window.coralSubmitForm(buildPayload());
        confirmEl.classList.add('is-visible');
        form.reset();
      } catch (err) {
        if (!errorEl) {
          errorEl = document.createElement('p');
          errorEl.className = 'sanctuary-form__status bc-form-error';
          errorEl.setAttribute('role', 'status');
          form.querySelector('.bc-form-actions')?.appendChild(errorEl);
        }
        errorEl.textContent =
          lang === 'pt'
            ? 'Não foi possível enviar o formulário neste momento. Tente novamente ou escreva para geral@coralliving.pt.'
            : 'We could not send your submission right now. Please try again or email geral@coralliving.pt.';
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  wireBusinessForm('bcFormSeeking', 'bcConfirmSeeking', () => {
    const name = document.getElementById('seekName')?.value?.trim() || '';
    const email = document.getElementById('seekEmail')?.value?.trim() || '';
    return {
      Tipo: 'Business Connections — Procura',
      Nome: name,
      Empresa: document.getElementById('seekCompany')?.value?.trim() || '-',
      Email: email,
      País: document.getElementById('seekCountry')?.value?.trim() || '',
      Objetivo: document.getElementById('seekType')?.value || '',
      Orçamento: document.getElementById('seekBudget')?.value?.trim() || '-',
      Prazo: document.getElementById('seekTimeline')?.value || '-',
      Detalhes: document.getElementById('seekDetails')?.value?.trim() || '',
      _replyto: email,
      _subject: `Coral Living — Business Connections (Procura): ${name}`,
    };
  });

  wireBusinessForm('bcFormOffering', 'bcConfirmOffering', () => {
    const name = document.getElementById('offerName')?.value?.trim() || '';
    const email = document.getElementById('offerEmail')?.value?.trim() || '';
    return {
      Tipo: 'Business Connections — Oferta',
      Nome: name,
      Empresa: document.getElementById('offerCompany')?.value?.trim() || '-',
      Email: email,
      País: document.getElementById('offerCountry')?.value?.trim() || '',
      Relação: document.getElementById('offerRole')?.value || '',
      Oferta: document.getElementById('offerType')?.value || '',
      Setor: document.getElementById('offerSector')?.value?.trim() || '',
      Valor: document.getElementById('offerPrice')?.value?.trim() || '-',
      Descrição: document.getElementById('offerDesc')?.value?.trim() || '',
      _replyto: email,
      _subject: `Coral Living — Business Connections (Oferta): ${name}`,
    };
  });
})();
