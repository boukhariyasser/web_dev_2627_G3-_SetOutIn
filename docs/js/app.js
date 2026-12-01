(() => {
  'use strict';

  const toast = document.getElementById('toast');
  const dialog = document.getElementById('detailDialog');
  const STORE_KEY = 'shifaa-new-referrals';
  const FLASH_KEY = 'shifaa-flash';
  let toastTimer = null;

  function notify(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  // Toast that survives a page change
  function flash(message) {
    try { sessionStorage.setItem(FLASH_KEY, message); } catch (e) { /* ignore */ }
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  }

  /* ---------- Referrals created in this demo (kept between pages) ---------- */
  function loadNewReferrals() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || []; } catch (e) { return []; }
  }
  function saveNewReferrals(list) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(list)); } catch (e) { /* ignore */ }
  }
  function buildDoctorRow(r) {
    const row = document.createElement('div');
    row.className = 'doctor-row table-grid';
    row.dataset.status = 'Awaiting response';
    row.dataset.search = `${r.patient} ${r.id} ${r.doctor}`;
    row.innerHTML = `<strong>${escapeHTML(r.patient)} · ${r.id}</strong><span>${escapeHTML(r.doctor)}</span><span>Today</span><span><i class="status-pill blue"><b></b>Awaiting response</i></span><button class="table-action" data-ref="${r.id}">Open <svg><use href="#i-arrow"/></svg></button>`;
    return row;
  }

  /* ---------- Doctor referrals ---------- */
  const doctorRows = document.getElementById('doctorReferralRows');
  let originalOrder = [];

  function filterDoctorRows() {
    const query = (document.getElementById('doctorSearch')?.value || '').trim().toLowerCase();
    const status = document.getElementById('doctorStatus')?.value || 'all';
    let visible = 0;
    doctorRows.querySelectorAll('.doctor-row').forEach(row => {
      const matchesQuery = (row.dataset.search || '').toLowerCase().includes(query);
      const matchesStatus = status === 'all' || row.dataset.status === status;
      row.hidden = !(matchesQuery && matchesStatus);
      if (!row.hidden) visible++;
    });
    const showing = document.getElementById('doctorShowing');
    if (showing) showing.textContent = `Showing ${visible} referral${visible === 1 ? '' : 's'}`;
  }

  function sortDoctorRows() {
    const rows = originalOrder.slice();
    if (document.getElementById('doctorSort').value === 'oldest') rows.reverse();
    rows.forEach(row => doctorRows.appendChild(row));
    filterDoctorRows();
  }

  if (doctorRows) {
    // newest demo referrals first, then the existing list
    loadNewReferrals().slice().reverse().forEach(r => doctorRows.prepend(buildDoctorRow(r)));
    originalOrder = [...doctorRows.querySelectorAll('.doctor-row')];
    document.getElementById('doctorSearch').addEventListener('input', filterDoctorRows);
    document.getElementById('doctorStatus').addEventListener('change', filterDoctorRows);
    document.getElementById('doctorSort').addEventListener('change', sortDoctorRows);
    filterDoctorRows();
  }

  /* ---------- Patient referrals ---------- */
  const patientRows = document.getElementById('patientReferralRows');
  function filterPatientRows() {
    const query = (document.getElementById('patientSearch')?.value || '').trim().toLowerCase();
    const activeFilter = document.querySelector('#patientFilters button.selected')?.dataset.filter || 'All';
    let visible = 0;
    patientRows.querySelectorAll('.patient-row').forEach(row => {
      const matchesQuery = (row.dataset.search || '').toLowerCase().includes(query);
      const matchesStatus = activeFilter === 'All' || row.dataset.status === activeFilter;
      row.hidden = !(matchesQuery && matchesStatus);
      if (!row.hidden) visible++;
    });
    document.getElementById('patientCount').textContent = `${visible} referral${visible === 1 ? '' : 's'}`;
  }
  if (patientRows) {
    document.getElementById('patientSearch').addEventListener('input', filterPatientRows);
    const filters = document.getElementById('patientFilters');
    filters.querySelectorAll('button').forEach(button => {
      button.addEventListener('click', () => {
        filters.querySelectorAll('button').forEach(item => item.classList.remove('selected'));
        button.classList.add('selected');
        filterPatientRows();
      });
    });
    filterPatientRows();
  }

  /* ---------- Create referral ---------- */
  const referralForm = document.getElementById('referralForm');
  if (referralForm) {
    const refFile = document.getElementById('refFile');
    refFile.addEventListener('change', () => {
      document.getElementById('fileName').textContent = refFile.files[0]?.name || 'Attach a report or related document';
    });
    document.getElementById('saveDraft').addEventListener('click', () => notify('Referral draft saved in this demo.'));
    referralForm.addEventListener('submit', event => {
      event.preventDefault();
      const patient = document.getElementById('refPatient').value;
      const doctor = document.getElementById('receivingDoctor').value.trim();
      const reason = document.getElementById('refReason').value.trim();
      if (!patient || !doctor || !reason) {
        notify('Please complete the patient, receiving doctor, and reason fields.');
        return;
      }
      const list = loadNewReferrals();
      const id = `REF-${String(129 + list.length).padStart(5, '0')}`;
      list.push({ id, patient: patient.split(' · ')[0], doctor: doctor.split(' — ')[0] });
      saveNewReferrals(list);
      flash(`Referral ${id} sent successfully in this demo.`);
      location.href = 'doctor-referrals.html';
    });
  }

  /* ---------- Profile & settings ---------- */
  const saveProfile = event => {
    event.preventDefault();
    notify('Your changes have been saved in this demo.');
  };
  document.getElementById('doctorProfileForm')?.addEventListener('submit', saveProfile);
  document.getElementById('patientProfileForm')?.addEventListener('submit', saveProfile);

  function changePassword() {
    const next = window.prompt('Enter a new password (at least 8 characters):');
    if (next === null) return;
    if (next.trim().length < 8) {
      notify('Use at least 8 characters for your new password.');
      return;
    }
    notify('Password updated in this demo.');
  }
  document.querySelectorAll('[data-password]').forEach(button => button.addEventListener('click', changePassword));
  document.querySelectorAll('.preference-row input').forEach(input => {
    input.addEventListener('change', () => {
      notify(`${input.closest('.preference-row').querySelector('span').textContent} ${input.checked ? 'enabled' : 'disabled'}.`);
    });
  });

  /* ---------- Referral details dialog ---------- */
  function openReferral(ref, receiver) {
    if (!dialog) return;
    const details = {
      'REF-00124': ['Specialist Referral', 'Specialist assessment. Created 22 October 2026. The receiving doctor has been notified and a response is pending.', 'Awaiting response'],
      'REF-00125': ['Referral review', 'The receiving doctor accepted this referral and will continue the care handoff.', 'Accepted'],
      'REF-00126': ['Clinical referral', 'The referral is currently in progress with the receiving doctor.', 'In progress'],
      'REF-00127': ['Completed referral', 'The referral workflow has been completed.', 'Completed'],
      'REF-00128': ['Referral update', 'The receiving service could not complete this referral.', 'Unable to complete'],
      'REF-00119': ['Clinical review', 'Your referral is being reviewed by the receiving doctor.', 'In progress'],
      'REF-00107': ['Follow-up review', 'This referral has been completed.', 'Completed']
    };
    const storedReferral = typeof siteData !== 'undefined' && siteData.referrals.find(r =>
      r.code === ref || `REF-${String(100 + r.id).padStart(5, '0')}` === ref
    );
    const statusLabels = { waiting: 'Awaiting response', accepted: 'Accepted', progress: 'In progress', completed: 'Completed' };
    const item = storedReferral
      ? [storedReferral.label || 'Referral details', `Shared on ${storedReferral.updated}. ${storedReferral.doctor} is handling this referral.`, statusLabels[storedReferral.status] || 'Awaiting response']
      : (details[ref] || ['Referral details', 'A new referral has been created and is awaiting a response.', 'Awaiting response']);
    document.getElementById('dialogRef').textContent = ref;
    document.getElementById('dialogTitle').textContent = item[0];
    document.getElementById('dialogDescription').textContent = item[1];
    document.getElementById('dialogStatus').textContent = item[2];
    const receiverEl = document.getElementById('dialogReceiver');
    if (receiverEl && receiver) receiverEl.textContent = receiver;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else notify(`${ref}: ${item[2]}`);
  }
  // One listener for every "Open" button (event delegation), also for rows added later
  document.addEventListener('click', event => {
    const button = event.target.closest('.table-action[data-ref]');
    if (!button) return;
    const row = button.closest('.doctor-row');
    const receiver = row ? row.querySelector('span').textContent : '';
    openReferral(button.dataset.ref, receiver);
  });
  document.addEventListener('click', event => {
    const button = event.target.closest('.details-action[data-ref]');
    if (!button) return;
    const row = button.closest('.patient-row');
    const receiver = row?.querySelector('.sent-by')?.textContent || '';
    openReferral(button.dataset.ref, receiver);
  });
  if (dialog) {
    document.getElementById('dialogDone').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  }

  /* ---------- Show a toast left by the previous page ---------- */
  try {
    const pending = sessionStorage.getItem(FLASH_KEY);
    if (pending) {
      sessionStorage.removeItem(FLASH_KEY);
      notify(pending);
    }
  } catch (e) { /* ignore */ }
})();
