(() => {
  'use strict';

  const STORE_KEY = 'shifaa-store';
  const LEGACY_STORE_KEY = 'shifaa-new-referrals';
  const DRAFT_KEY = 'shifaa-referral-draft';
  const FLASH_KEY = 'shifaa-flash';
  const PAGE_SIZE = 5;
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const FULL_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const toast = document.getElementById('toast');
  const dialog = document.getElementById('detailDialog');
  let toastTimer = null;
  let doctorPage = 1;

  function notify(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  function flash(message) {
    try { sessionStorage.setItem(FLASH_KEY, message); } catch (e) { /* ignore */ }
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[char]));
  }

  /* ---------- Shared localStorage data store ---------- */
  function createInitialStore() {
    const doctors = [
      {
        id: 'DOC-001',
        name: 'Dr. Samir Bensaid',
        email: 'doctor@example.com',
        specialty: 'General practitioner',
        clinic: 'Shifaa partner clinic',
        phone: '+213 XXX XXX XXX'
      },
      {
        id: 'DOC-002',
        name: 'Dr. Nadia Saidi',
        email: 'nadia.saidi@example.com',
        specialty: 'Cardiology',
        clinic: 'Shifaa cardiology center',
        phone: '+213 XXX XXX XXX'
      },
      {
        id: 'DOC-003',
        name: 'Dr. Amine Khelifi',
        email: 'amine.khelifi@example.com',
        specialty: 'Neurology',
        clinic: 'Shifaa neurology unit',
        phone: '+213 XXX XXX XXX'
      }
    ];

    const patients = [
      {
        id: 'SH-00124',
        name: 'Ahmed Benali',
        email: 'patient@example.com',
        phone: '+213 XXX XXX XXX',
        dob: '12 May 1998',
        preferences: {
          visitSummaries: true,
          referralUpdates: true,
          documentAvailability: true
        }
      },
      {
        id: 'SH-00125',
        name: 'Lina Haddad',
        email: 'lina.haddad@example.com',
        phone: '+213 XXX XXX XXX',
        dob: '03 Mar 1994',
        preferences: {
          visitSummaries: true,
          referralUpdates: true,
          documentAvailability: true
        }
      },
      {
        id: 'SH-00126',
        name: 'Yacine Karim',
        email: 'yacine.karim@example.com',
        phone: '+213 XXX XXX XXX',
        dob: '19 Aug 1989',
        preferences: {
          visitSummaries: true,
          referralUpdates: true,
          documentAvailability: true
        }
      },
      {
        id: 'SH-00127',
        name: 'Meriem Ali',
        email: 'meriem.ali@example.com',
        phone: '+213 XXX XXX XXX',
        dob: '27 Jan 1992',
        preferences: {
          visitSummaries: true,
          referralUpdates: true,
          documentAvailability: true
        }
      },
      {
        id: 'SH-00128',
        name: 'Sara Mansouri',
        email: 'sara.mansouri@example.com',
        phone: '+213 XXX XXX XXX',
        dob: '14 Nov 1996',
        preferences: {
          visitSummaries: true,
          referralUpdates: true,
          documentAvailability: true
        }
      }
    ];

    const referrals = [
      {
        id: 'REF-00128',
        patientId: 'SH-00128',
        sendingDoctorId: 'DOC-001',
        receivingDoctorId: 'DOC-002',
        reason: 'Referral update',
        notes: 'The receiving service could not complete this referral.',
        attachment: '',
        status: 'Unable to complete',
        createdAt: '2026-10-26T10:00:00.000Z'
      },
      {
        id: 'REF-00127',
        patientId: 'SH-00127',
        sendingDoctorId: 'DOC-002',
        receivingDoctorId: 'DOC-001',
        reason: 'Completed referral',
        notes: 'The referral workflow has been completed.',
        attachment: '',
        status: 'Completed',
        createdAt: '2026-10-25T10:00:00.000Z'
      },
      {
        id: 'REF-00126',
        patientId: 'SH-00126',
        sendingDoctorId: 'DOC-001',
        receivingDoctorId: 'DOC-003',
        reason: 'Clinical referral',
        notes: 'The referral is currently in progress with the receiving doctor.',
        attachment: '',
        status: 'In progress',
        createdAt: '2026-10-24T10:00:00.000Z'
      },
      {
        id: 'REF-00125',
        patientId: 'SH-00125',
        sendingDoctorId: 'DOC-001',
        receivingDoctorId: 'DOC-002',
        reason: 'Referral review',
        notes: 'The receiving doctor accepted this referral and will continue the care handoff.',
        attachment: '',
        status: 'Accepted',
        createdAt: '2026-10-23T10:00:00.000Z'
      },
      {
        id: 'REF-00124',
        patientId: 'SH-00124',
        sendingDoctorId: 'DOC-001',
        receivingDoctorId: 'DOC-002',
        reason: 'Specialist assessment',
        notes: 'The receiving doctor has been notified and a response is pending.',
        attachment: '',
        status: 'Awaiting response',
        createdAt: '2026-10-22T10:00:00.000Z'
      },
      {
        id: 'REF-00119',
        patientId: 'SH-00124',
        sendingDoctorId: 'DOC-002',
        receivingDoctorId: 'DOC-001',
        reason: 'Clinical review',
        notes: 'Your referral is being reviewed by the receiving doctor.',
        attachment: '',
        status: 'In progress',
        createdAt: '2026-10-18T10:00:00.000Z'
      },
      {
        id: 'REF-00107',
        patientId: 'SH-00124',
        sendingDoctorId: 'DOC-001',
        receivingDoctorId: 'DOC-002',
        reason: 'Follow-up review',
        notes: 'This referral has been completed.',
        attachment: '',
        status: 'Completed',
        createdAt: '2026-10-05T10:00:00.000Z'
      }
    ];

    return {
      activeDoctorId: 'DOC-001',
      activePatientId: 'SH-00124',
      doctors,
      patients,
      referrals
    };
  }

  function migrateLegacyReferrals(store) {
    try {
      const legacyRaw = localStorage.getItem(LEGACY_STORE_KEY);
      if (!legacyRaw) return;
      const legacyList = JSON.parse(legacyRaw);
      if (!Array.isArray(legacyList)) return;
      legacyList.forEach(item => {
        if (!item || !item.id || store.referrals.some(r => r.id === item.id)) return;
        const patient = store.patients.find(p => p.name.toLowerCase() === String(item.patient || '').toLowerCase());
        const receiverId = findOrCreateDoctor(store, item.doctor || '');
        store.referrals.unshift({
          id: item.id,
          patientId: patient ? patient.id : store.activePatientId,
          sendingDoctorId: store.activeDoctorId,
          receivingDoctorId: receiverId,
          reason: item.reason || 'Specialist referral',
          notes: item.notes || '',
          attachment: item.attachment || '',
          status: item.status || 'Awaiting response',
          createdAt: item.createdAt || new Date().toISOString()
        });
      });
      localStorage.removeItem(LEGACY_STORE_KEY);
    } catch (e) { /* ignore */ }
  }

  function saveStore(store) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(store));
    } catch (e) { /* ignore */ }
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.doctors) && Array.isArray(parsed.patients) && Array.isArray(parsed.referrals)) {
          return parsed;
        }
      }
    } catch (e) { /* re-initialize below */ }

    const initial = createInitialStore();
    migrateLegacyReferrals(initial);
    saveStore(initial);
    return initial;
  }

  function getPatientById(store, id) {
    return store.patients.find(p => p.id === id) || null;
  }

  function getDoctorById(store, id) {
    return store.doctors.find(d => d.id === id) || null;
  }

  function getActiveDoctor(store) {
    return getDoctorById(store, store.activeDoctorId) || store.doctors[0] || null;
  }

  function getActivePatient(store) {
    return getPatientById(store, store.activePatientId) || store.patients[0] || null;
  }

  function findOrCreateDoctor(store, rawInput) {
    const cleaned = String(rawInput || '').trim();
    const parts = cleaned.split(/\s+[—-]\s+/);
    const inputName = parts[0].trim();
    const inputSpecialty = parts[1] ? parts[1].trim() : 'Specialist';

    const existing = store.doctors.find(d => {
      const fullLabel = d.specialty ? `${d.name} — ${d.specialty}` : d.name;
      return fullLabel.toLowerCase() === cleaned.toLowerCase() || d.name.toLowerCase() === inputName.toLowerCase();
    });
    if (existing) return existing.id;

    let maxNum = 0;
    store.doctors.forEach(d => {
      const match = /^DOC-(\d+)$/.exec(d.id);
      if (match) maxNum = Math.max(maxNum, Number(match[1]));
    });
    const newDoc = {
      id: `DOC-${String(maxNum + 1).padStart(3, '0')}`,
      name: inputName || cleaned,
      email: '',
      specialty: inputSpecialty,
      clinic: 'Partner clinic',
      phone: ''
    };
    store.doctors.push(newDoc);
    return newDoc.id;
  }

  function nextReferralId(store) {
    let maxNum = 0;
    store.referrals.forEach(r => {
      const match = /^REF-(\d+)$/.exec(r.id);
      if (match) maxNum = Math.max(maxNum, Number(match[1]));
    });
    return `REF-${String(maxNum + 1).padStart(5, '0')}`;
  }

  /* ---------- Formatting helpers ---------- */
  function isSameCalendarDay(a, b) {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  }

  function formatDoctorDate(iso) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return 'Today';
    if (isSameCalendarDay(date, new Date())) return 'Today';
    return `${String(date.getDate()).padStart(2, '0')} ${MONTHS[date.getMonth()]}`;
  }

  function formatPatientDate(iso) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    return `${String(date.getDate()).padStart(2, '0')} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
  }

  function formatLongDate(iso) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    return `${String(date.getDate()).padStart(2, '0')} ${FULL_MONTHS[date.getMonth()]} ${date.getFullYear()}`;
  }

  function statusTone(status) {
    if (status === 'Accepted' || status === 'Completed') return 'green';
    if (status === 'Unable to complete') return 'neutral';
    return 'blue';
  }

  function sortReferrals(list, direction) {
    return list.slice().sort((a, b) => {
      const diff = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      if (diff !== 0) return direction === 'oldest' ? diff : -diff;
      return direction === 'oldest' ? a.id.localeCompare(b.id) : b.id.localeCompare(a.id);
    });
  }

  /* ---------- Topbar account switch ---------- */
  function renderAccountSwitch(store) {
    const switcher = document.getElementById('accountSwitch');
    if (!switcher) return;
    const role = document.body.dataset.role;
    const account = role === 'patient' ? getActivePatient(store) : getActiveDoctor(store);
    switcher.textContent = account ? `${account.name}\u00A0 ▾` : 'Account\u00A0 ▾';
  }

  /* ---------- Doctor referrals page ---------- */
  const doctorRowsContainer = document.getElementById('doctorReferralRows');

  function renderDoctorReferrals(store) {
    if (!doctorRowsContainer) return;

    // Update status count chips from all stored referrals
    const counts = {};
    store.referrals.forEach(r => {
      counts[r.status] = (counts[r.status] || 0) + 1;
    });
    document.querySelectorAll('.status-counts .count-chip').forEach(chip => {
      const badge = chip.querySelector('b');
      if (badge) badge.textContent = String(counts[chip.dataset.status] || 0);
    });

    const query = (document.getElementById('doctorSearch')?.value || '').trim().toLowerCase();
    const statusFilter = document.getElementById('doctorStatus')?.value || 'all';
    const sortDir = document.getElementById('doctorSort')?.value || 'recent';

    const filtered = sortReferrals(store.referrals, sortDir).filter(r => {
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (!query) return true;
      const patient = getPatientById(store, r.patientId);
      const sender = getDoctorById(store, r.sendingDoctorId);
      const receiver = getDoctorById(store, r.receivingDoctorId);
      const haystack = [
        r.id,
        r.reason,
        r.status,
        formatDoctorDate(r.createdAt),
        patient?.name || '',
        patient?.id || '',
        sender?.name || '',
        receiver?.name || ''
      ].join(' ').toLowerCase();
      return haystack.includes(query);
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (doctorPage > totalPages) doctorPage = totalPages;
    if (doctorPage < 1) doctorPage = 1;

    const startIdx = (doctorPage - 1) * PAGE_SIZE;
    const pageItems = filtered.slice(startIdx, startIdx + PAGE_SIZE);

    doctorRowsContainer.innerHTML = '';
    if (pageItems.length === 0) {
      const emptyRow = document.createElement('div');
      emptyRow.className = 'doctor-row table-grid';
      emptyRow.innerHTML = '<strong>No referrals found</strong><span>—</span><span>—</span><span>—</span><span></span>';
      doctorRowsContainer.appendChild(emptyRow);
    } else {
      pageItems.forEach(r => {
        const patient = getPatientById(store, r.patientId);
        const receiver = getDoctorById(store, r.receivingDoctorId);
        const row = document.createElement('div');
        row.className = 'doctor-row table-grid';
        row.dataset.status = r.status;
        row.innerHTML = `<strong>${escapeHTML(patient ? patient.name : r.patientId)} · ${escapeHTML(r.id)}</strong><span>${escapeHTML(receiver ? receiver.name : 'Unassigned')}</span><span>${escapeHTML(formatDoctorDate(r.createdAt))}</span><span><i class="status-pill ${statusTone(r.status)}"><b></b>${escapeHTML(r.status)}</i></span><button class="table-action" data-ref="${escapeHTML(r.id)}">Open <svg><use href="#i-arrow"/></svg></button>`;
        doctorRowsContainer.appendChild(row);
      });
    }

    const showing = document.getElementById('doctorShowing');
    if (showing) {
      if (filtered.length === 0) {
        showing.textContent = 'Showing 0 referrals';
      } else if (filtered.length <= PAGE_SIZE) {
        showing.textContent = `Showing ${filtered.length} referral${filtered.length === 1 ? '' : 's'}`;
      } else {
        const endIdx = Math.min(startIdx + PAGE_SIZE, filtered.length);
        showing.textContent = `Showing ${startIdx + 1}–${endIdx} of ${filtered.length} referrals`;
      }
    }

    const paginationControls = document.querySelector('.pagination-controls');
    if (paginationControls) {
      const prevBtn = paginationControls.querySelector('button[aria-label="Previous page"]');
      const nextBtn = paginationControls.querySelector('button[aria-label="Next page"]');
      const pageBtn = paginationControls.querySelector('.current-page');
      if (pageBtn) pageBtn.textContent = String(doctorPage);
      if (prevBtn) prevBtn.disabled = doctorPage <= 1;
      if (nextBtn) nextBtn.disabled = doctorPage >= totalPages;
    }
  }

  if (doctorRowsContainer) {
    const doctorSearch = document.getElementById('doctorSearch');
    const globalSearch = document.getElementById('globalSearch');
    const initialQuery = new URLSearchParams(location.search).get('q');
    if (initialQuery) {
      if (doctorSearch) doctorSearch.value = initialQuery;
      if (globalSearch) globalSearch.value = initialQuery;
    }

    doctorSearch?.addEventListener('input', () => {
      if (globalSearch) globalSearch.value = doctorSearch.value;
      doctorPage = 1;
      renderDoctorReferrals(loadStore());
    });
    globalSearch?.addEventListener('input', () => {
      if (doctorSearch) doctorSearch.value = globalSearch.value;
      doctorPage = 1;
      renderDoctorReferrals(loadStore());
    });
    document.getElementById('doctorStatus')?.addEventListener('change', () => {
      doctorPage = 1;
      renderDoctorReferrals(loadStore());
    });
    document.getElementById('doctorSort')?.addEventListener('change', () => {
      doctorPage = 1;
      renderDoctorReferrals(loadStore());
    });

    const paginationControls = document.querySelector('.pagination-controls');
    paginationControls?.querySelector('button[aria-label="Previous page"]')?.addEventListener('click', () => {
      if (doctorPage > 1) {
        doctorPage--;
        renderDoctorReferrals(loadStore());
      }
    });
    paginationControls?.querySelector('button[aria-label="Next page"]')?.addEventListener('click', () => {
      const store = loadStore();
      const query = (doctorSearch?.value || '').trim().toLowerCase();
      const statusFilter = document.getElementById('doctorStatus')?.value || 'all';
      const matchingCount = store.referrals.filter(r => {
        if (statusFilter !== 'all' && r.status !== statusFilter) return false;
        if (!query) return true;
        const patient = getPatientById(store, r.patientId);
        const sender = getDoctorById(store, r.sendingDoctorId);
        const receiver = getDoctorById(store, r.receivingDoctorId);
        return [r.id, r.reason, r.status, patient?.name || '', patient?.id || '', sender?.name || '', receiver?.name || '']
          .join(' ').toLowerCase().includes(query);
      }).length;
      const totalPages = Math.max(1, Math.ceil(matchingCount / PAGE_SIZE));
      if (doctorPage < totalPages) {
        doctorPage++;
        renderDoctorReferrals(store);
      }
    });
  } else {
    document.getElementById('globalSearch')?.addEventListener('keydown', event => {
      if (event.key === 'Enter') {
        event.preventDefault();
        const q = event.target.value.trim();
        location.href = q ? `doctor-referrals.html?q=${encodeURIComponent(q)}` : 'doctor-referrals.html';
      }
    });
  }

  /* ---------- Patient referrals page ---------- */
  const patientRowsContainer = document.getElementById('patientReferralRows');

  function renderPatientReferrals(store) {
    if (!patientRowsContainer) return;
    const activePatient = getActivePatient(store);
    const query = (document.getElementById('patientSearch')?.value || '').trim().toLowerCase();
    const activeFilter = document.querySelector('#patientFilters button.selected')?.dataset.filter || 'All';

    const patientReferrals = sortReferrals(
      store.referrals.filter(r => activePatient && r.patientId === activePatient.id),
      'recent'
    );

    const visible = patientReferrals.filter(r => {
      if (activeFilter !== 'All' && r.status !== activeFilter) return false;
      if (!query) return true;
      const sender = getDoctorById(store, r.sendingDoctorId);
      const receiver = getDoctorById(store, r.receivingDoctorId);
      const haystack = [
        r.id,
        r.reason,
        r.status,
        formatPatientDate(r.createdAt),
        activePatient.name,
        activePatient.id,
        sender?.name || '',
        receiver?.name || ''
      ].join(' ').toLowerCase();
      return haystack.includes(query);
    });

    patientRowsContainer.innerHTML = '';
    if (visible.length === 0) {
      const emptyRow = document.createElement('div');
      emptyRow.className = 'patient-row';
      emptyRow.innerHTML = '<div class="referral-id"><strong>No referrals found</strong><small>Try adjusting your search or filter.</small></div><span>—</span><span>—</span><span class="date-cell">—</span><span></span><span></span>';
      patientRowsContainer.appendChild(emptyRow);
    } else {
      visible.forEach(r => {
        const sender = getDoctorById(store, r.sendingDoctorId);
        const row = document.createElement('div');
        row.className = 'patient-row';
        row.dataset.status = r.status;
        row.innerHTML = `<div class="referral-id"><strong>${escapeHTML(r.id)}</strong><small>${escapeHTML(activePatient.name)}&nbsp; · &nbsp;${escapeHTML(activePatient.id)}</small></div><span class="sent-by">${escapeHTML(sender ? sender.name : 'Care team')}</span><span>${escapeHTML(r.reason)}</span><span class="date-cell">${escapeHTML(formatPatientDate(r.createdAt))}</span><span><i class="patient-status ${statusTone(r.status)}">${escapeHTML(r.status)}</i></span><button class="details-action" data-ref="${escapeHTML(r.id)}">View details <svg><use href="#i-arrow"/></svg></button>`;
        patientRowsContainer.appendChild(row);
      });
    }

    const patientCount = document.getElementById('patientCount');
    if (patientCount) {
      patientCount.textContent = `${visible.length} referral${visible.length === 1 ? '' : 's'}`;
    }
  }

  if (patientRowsContainer) {
    document.getElementById('patientSearch')?.addEventListener('input', () => renderPatientReferrals(loadStore()));
    const filters = document.getElementById('patientFilters');
    filters?.querySelectorAll('button').forEach(button => {
      button.addEventListener('click', () => {
        filters.querySelectorAll('button').forEach(item => item.classList.remove('selected'));
        button.classList.add('selected');
        renderPatientReferrals(loadStore());
      });
    });
  }

  /* ---------- Create referral page ---------- */
  const referralForm = document.getElementById('referralForm');

  function renderCreateReferralOptions(store) {
    if (!referralForm) return;
    const patientSelect = document.getElementById('refPatient');
    const doctorOptions = document.getElementById('doctorOptions');

    if (patientSelect) {
      const currentValue = patientSelect.value;
      patientSelect.innerHTML = '<option value="">Select a patient</option>';
      store.patients.forEach(p => {
        const option = document.createElement('option');
        option.value = p.id;
        option.textContent = `${p.name} · ${p.id}`;
        patientSelect.appendChild(option);
      });
      if (currentValue && store.patients.some(p => p.id === currentValue)) {
        patientSelect.value = currentValue;
      }
    }

    if (doctorOptions) {
      doctorOptions.innerHTML = '';
      store.doctors.forEach(d => {
        const option = document.createElement('option');
        option.value = d.specialty ? `${d.name} — ${d.specialty}` : d.name;
        doctorOptions.appendChild(option);
      });
    }
  }

  function restoreReferralDraft() {
    if (!referralForm) return;
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return;
      const draft = JSON.parse(raw);
      if (draft.patientId) document.getElementById('refPatient').value = draft.patientId;
      if (draft.doctor) document.getElementById('receivingDoctor').value = draft.doctor;
      if (draft.reason) document.getElementById('refReason').value = draft.reason;
      if (draft.notes) document.getElementById('clinicalNotes').value = draft.notes;
    } catch (e) { /* ignore */ }
  }

  if (referralForm) {
    const refFile = document.getElementById('refFile');
    refFile?.addEventListener('change', () => {
      document.getElementById('fileName').textContent = refFile.files[0]?.name || 'Attach a report or related document';
    });

    document.getElementById('saveDraft')?.addEventListener('click', () => {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify({
          patientId: document.getElementById('refPatient').value,
          doctor: document.getElementById('receivingDoctor').value.trim(),
          reason: document.getElementById('refReason').value.trim(),
          notes: document.getElementById('clinicalNotes').value.trim()
        }));
      } catch (e) { /* ignore */ }
      notify('Referral draft saved.');
    });

    referralForm.addEventListener('submit', event => {
      event.preventDefault();
      const patientId = document.getElementById('refPatient').value;
      const doctorInput = document.getElementById('receivingDoctor').value.trim();
      const reason = document.getElementById('refReason').value.trim();
      const notes = document.getElementById('clinicalNotes').value.trim();
      const attachment = refFile?.files[0]?.name || '';

      if (!patientId || !doctorInput || !reason) {
        notify('Please complete the patient, receiving doctor, and reason fields.');
        return;
      }

      const store = loadStore();
      const receivingDoctorId = findOrCreateDoctor(store, doctorInput);
      const id = nextReferralId(store);

      store.referrals.unshift({
        id,
        patientId,
        sendingDoctorId: store.activeDoctorId,
        receivingDoctorId,
        reason,
        notes,
        attachment,
        status: 'Awaiting response',
        createdAt: new Date().toISOString()
      });

      saveStore(store);
      try { localStorage.removeItem(DRAFT_KEY); } catch (e) { /* ignore */ }
      flash(`Referral ${id} sent successfully.`);
      location.href = 'doctor-referrals.html';
    });
  }

  /* ---------- Profile & settings pages ---------- */
  const doctorProfileForm = document.getElementById('doctorProfileForm');
  const patientProfileForm = document.getElementById('patientProfileForm');

  function renderDoctorProfile(store) {
    if (!doctorProfileForm) return;
    const doctor = getActiveDoctor(store);
    if (!doctor) return;
    document.getElementById('docFullName').value = doctor.name || '';
    document.getElementById('docEmail').value = doctor.email || '';
    document.getElementById('docSpecialty').value = doctor.specialty || '';
    document.getElementById('docClinic').value = doctor.clinic || '';
    document.getElementById('docPhone').value = doctor.phone || '';
  }

  function renderPatientProfile(store) {
    if (!patientProfileForm) return;
    const patient = getActivePatient(store);
    if (!patient) return;
    document.getElementById('patFullName').value = patient.name || '';
    document.getElementById('patEmail').value = patient.email || '';
    document.getElementById('patPhone').value = patient.phone || '';
    document.getElementById('patDob').value = patient.dob || '';
    document.getElementById('patId').value = patient.id || '';

    const prefs = patient.preferences || {};
    document.querySelectorAll('.preference-row input[data-pref]').forEach(input => {
      const key = input.dataset.pref;
      input.checked = prefs[key] !== false;
    });
  }

  doctorProfileForm?.addEventListener('submit', event => {
    event.preventDefault();
    const name = document.getElementById('docFullName').value.trim();
    if (!name) {
      notify('Please enter your full name.');
      return;
    }
    const store = loadStore();
    const doctor = getActiveDoctor(store);
    if (doctor) {
      doctor.name = name;
      doctor.email = document.getElementById('docEmail').value.trim();
      doctor.specialty = document.getElementById('docSpecialty').value.trim();
      doctor.clinic = document.getElementById('docClinic').value.trim();
      doctor.phone = document.getElementById('docPhone').value.trim();
      saveStore(store);
      renderAccountSwitch(store);
    }
    notify('Your changes have been saved.');
  });

  patientProfileForm?.addEventListener('submit', event => {
    event.preventDefault();
    const name = document.getElementById('patFullName').value.trim();
    if (!name) {
      notify('Please enter your full name.');
      return;
    }
    const store = loadStore();
    const patient = getActivePatient(store);
    if (patient) {
      patient.name = name;
      patient.email = document.getElementById('patEmail').value.trim();
      patient.phone = document.getElementById('patPhone').value.trim();
      patient.dob = document.getElementById('patDob').value.trim();
      saveStore(store);
      renderAccountSwitch(store);
    }
    notify('Your changes have been saved.');
  });

  document.querySelectorAll('.preference-row input[data-pref]').forEach(input => {
    input.addEventListener('change', () => {
      const store = loadStore();
      const patient = getActivePatient(store);
      if (patient) {
        patient.preferences = patient.preferences || {};
        patient.preferences[input.dataset.pref] = input.checked;
        saveStore(store);
      }
      notify(`${input.closest('.preference-row').querySelector('span').textContent} ${input.checked ? 'enabled' : 'disabled'}.`);
    });
  });

  function changePassword() {
    const next = window.prompt('Enter a new password (at least 8 characters):');
    if (next === null) return;
    if (next.trim().length < 8) {
      notify('Use at least 8 characters for your new password.');
      return;
    }
    notify('Password updated.');
  }
  document.querySelectorAll('[data-password]').forEach(button => button.addEventListener('click', changePassword));

  /* ---------- Referral details dialog ---------- */
  function openReferral(refId) {
    if (!dialog) return;
    const store = loadStore();
    const referral = store.referrals.find(r => r.id === refId);
    if (!referral) {
      notify(`Referral ${refId} was not found.`);
      return;
    }

    const patient = getPatientById(store, referral.patientId);
    const sender = getDoctorById(store, referral.sendingDoctorId);
    const receiver = getDoctorById(store, referral.receivingDoctorId);

    const summaryParts = [];
    if (patient) summaryParts.push(`Patient: ${patient.name} (${patient.id}).`);
    const dateLabel = formatLongDate(referral.createdAt);
    if (dateLabel) summaryParts.push(`Created ${dateLabel}.`);
    if (referral.notes) summaryParts.push(referral.notes);
    if (referral.attachment) summaryParts.push(`Attachment: ${referral.attachment}.`);

    document.getElementById('dialogRef').textContent = referral.id;
    document.getElementById('dialogTitle').textContent = referral.reason || 'Referral details';
    document.getElementById('dialogDescription').textContent = summaryParts.join(' ') || 'Referral information.';
    document.getElementById('dialogSender').textContent = sender ? sender.name : '—';
    document.getElementById('dialogReceiver').textContent = receiver ? receiver.name : '—';
    document.getElementById('dialogStatus').textContent = referral.status;

    if (typeof dialog.showModal === 'function') dialog.showModal();
    else notify(`${referral.id}: ${referral.status}`);
  }

  if (dialog) {
    document.getElementById('dialogDone')?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  }

  /* ---------- Global click handling ---------- */
  document.addEventListener('click', event => {
    const navButton = event.target.closest('[data-nav-label]');
    if (navButton) {
      event.preventDefault();
      notify(`${navButton.dataset.navLabel} is outside this requested page set.`);
      return;
    }
    const statusChip = event.target.closest('.count-chip');
    if (statusChip && doctorRowsContainer) {
      const statusSelect = document.getElementById('doctorStatus');
      if (statusSelect) {
        statusSelect.value = statusChip.dataset.status;
        doctorPage = 1;
        renderDoctorReferrals(loadStore());
      }
      return;
    }
    const actionButton = event.target.closest('[data-ref]');
    if (actionButton) {
      openReferral(actionButton.dataset.ref);
      return;
    }
    const switcher = event.target.closest('#accountSwitch');
    if (switcher) {
      flash(`Switched to ${switcher.dataset.switch} workspace.`);
      return;
    }
    if (event.target.closest('#helpButton')) notify('Shifaa care coordination workspace.');
  });

  /* ---------- Render & live synchronization across pages/tabs ---------- */
  function renderPage() {
    const store = loadStore();
    renderAccountSwitch(store);
    renderDoctorReferrals(store);
    renderPatientReferrals(store);
    renderCreateReferralOptions(store);
    renderDoctorProfile(store);
    renderPatientProfile(store);
  }

  renderPage();
  restoreReferralDraft();

  window.addEventListener('storage', event => {
    if (event.key === STORE_KEY || event.key === null) {
      renderPage();
    }
  });

  window.addEventListener('pageshow', () => {
    renderPage();
  });

  try {
    const pending = sessionStorage.getItem(FLASH_KEY);
    if (pending) {
      sessionStorage.removeItem(FLASH_KEY);
      notify(pending);
    }
  } catch (e) { /* ignore */ }
})();
