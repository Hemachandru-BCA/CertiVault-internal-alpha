/* ================================================================
   CERTIVAULT — script.js
   Pure jQuery + SheetJS. No frameworks.

   Sections:
     1.  Seed / Mock Data
     2.  LocalStorage Helpers
     3.  Utility Functions
     4.  Page Navigation
     5.  Session Management
     6.  Login & Guest Registration
     7.  Student Dashboard
     8.  Certificate Card Builder
     9.  Document Viewer Modal
     10. Share Certificate
     11. Admin Dashboard
     12. Upload Certificate (with file)
     13. Manage Documents
     14. Edit Certificate
     15. Delete Certificate
     16. Student Records
     17. Activity Log
     18. Excel Import / Export  (SheetJS)
     19. Shared / Public View
     20. App Initialisation
   ================================================================ */

$(function () {

  /* ==============================================================
     1. SEED / MOCK DATA
     These are the initial users and certificates loaded on first run.
     After first load, everything lives in localStorage.
     ============================================================== */

  const SEED_USERS = [
    {
      id: 'ADM2025001', name: 'Arjun Sharma',   type: 'student',
      course: 'B.Tech – Computer Science',  dept: 'Computer Science & Engineering',
      year: '3rd Year', email: 'arjun.sharma@nit.ac.in', joinedAt: '2022-07-01T00:00:00Z'
    },
    {
      id: 'ADM2025002', name: 'Priya Mehta',    type: 'student',
      course: 'B.Tech – Electronics',       dept: 'Electronics & Communication Engg.',
      year: '2nd Year', email: 'priya.mehta@nit.ac.in',  joinedAt: '2023-07-01T00:00:00Z'
    },
    {
      id: 'ADM2024010', name: 'Ravi Kumar',     type: 'student',
      course: 'M.Tech – Data Science',      dept: 'Computer Science & Engineering',
      year: '1st Year', email: 'ravi.kumar@nit.ac.in',   joinedAt: '2024-07-01T00:00:00Z'
    },
    {
      id: 'ADMIN001',   name: 'Dr. Priya Nair', type: 'admin',
      role: 'Controller of Examinations',   joinedAt: '2018-01-01T00:00:00Z'
    },
    {
      id: 'ADMIN002',   name: 'Prof. Anil Roy',  type: 'admin',
      role: 'Registrar',                    joinedAt: '2015-06-01T00:00:00Z'
    },
  ];

  const SEED_CERTS = [
    {
      id: 'CERT001', studentId: 'ADM2025001', studentName: 'Arjun Sharma',
      course: 'B.Tech – Computer Science', dept: 'Computer Science & Engineering',
      certName: 'Semester III Mark Sheet', category: 'Mark Sheets',
      issuer: 'Controller of Examinations', issueDate: '2024-01-15',
      description: 'Official mark sheet for Semester III examination with CGPA 8.7.',
      verificationId: 'CV-2024-A1B2C3', signed: true,
      shareId: null, sharedWith: [],
      fileDataUrl: null, fileType: null, fileName: null,
      createdAt: '2024-01-15T10:30:00Z'
    },
    {
      id: 'CERT002', studentId: 'ADM2025001', studentName: 'Arjun Sharma',
      course: 'B.Tech – Computer Science', dept: 'Computer Science & Engineering',
      certName: 'Semester IV Mark Sheet', category: 'Mark Sheets',
      issuer: 'Controller of Examinations', issueDate: '2024-07-20',
      description: 'Official mark sheet for Semester IV examination with CGPA 8.9.',
      verificationId: 'CV-2024-D4E5F6', signed: true,
      shareId: null, sharedWith: [],
      fileDataUrl: null, fileType: null, fileName: null,
      createdAt: '2024-07-20T09:15:00Z'
    },
    {
      id: 'CERT003', studentId: 'ADM2025001', studentName: 'Arjun Sharma',
      course: 'B.Tech – Computer Science', dept: 'Computer Science & Engineering',
      certName: 'Summer Internship Certificate', category: 'Internships',
      issuer: 'Infosys Limited', issueDate: '2024-08-30',
      description: 'Completed 8-week internship in full-stack web development at Infosys, Bengaluru.',
      verificationId: 'CV-2024-G7H8I9', signed: true,
      shareId: null, sharedWith: [],
      fileDataUrl: null, fileType: null, fileName: null,
      createdAt: '2024-09-02T14:00:00Z'
    },
    {
      id: 'CERT004', studentId: 'ADM2025001', studentName: 'Arjun Sharma',
      course: 'B.Tech – Computer Science', dept: 'Computer Science & Engineering',
      certName: 'Hackathon Winner Certificate', category: 'Achievements',
      issuer: 'ISTE Student Chapter', issueDate: '2024-10-05',
      description: 'First place in National Level Hackathon 2024 organized by ISTE.',
      verificationId: 'CV-2024-J1K2L3', signed: true,
      shareId: null, sharedWith: [],
      fileDataUrl: null, fileType: null, fileName: null,
      createdAt: '2024-10-06T11:00:00Z'
    },
    {
      id: 'CERT005', studentId: 'ADM2025001', studentName: 'Arjun Sharma',
      course: 'B.Tech – Computer Science', dept: 'Computer Science & Engineering',
      certName: 'Student ID Card', category: 'Identity Documents',
      issuer: 'Registrar Office', issueDate: '2022-07-01',
      description: 'Official student identity card for academic year 2022–2026.',
      verificationId: 'CV-2022-M4N5O6', signed: true,
      shareId: null, sharedWith: [],
      fileDataUrl: null, fileType: null, fileName: null,
      createdAt: '2022-07-05T08:00:00Z'
    },
    {
      id: 'CERT006', studentId: 'ADM2025002', studentName: 'Priya Mehta',
      course: 'B.Tech – Electronics', dept: 'Electronics & Communication Engg.',
      certName: 'Semester II Mark Sheet', category: 'Mark Sheets',
      issuer: 'Controller of Examinations', issueDate: '2024-02-10',
      description: 'Official mark sheet for Semester II examination.',
      verificationId: 'CV-2024-P7Q8R9', signed: true,
      shareId: null, sharedWith: [],
      fileDataUrl: null, fileType: null, fileName: null,
      createdAt: '2024-02-10T10:00:00Z'
    },
    {
      id: 'CERT007', studentId: 'ADM2025002', studentName: 'Priya Mehta',
      course: 'B.Tech – Electronics', dept: 'Electronics & Communication Engg.',
      certName: 'Best Student Award', category: 'Achievements',
      issuer: 'College Council', issueDate: '2024-03-15',
      description: 'Best student award for academic excellence.',
      verificationId: 'CV-2024-S1T2U3', signed: true,
      shareId: null, sharedWith: [],
      fileDataUrl: null, fileType: null, fileName: null,
      createdAt: '2024-03-15T15:00:00Z'
    },
    {
      id: 'CERT008', studentId: 'ADM2024010', studentName: 'Ravi Kumar',
      course: 'M.Tech – Data Science', dept: 'Computer Science & Engineering',
      certName: 'B.Tech Degree Certificate', category: 'Degree Certificates',
      issuer: 'Registrar', issueDate: '2024-05-30',
      description: 'Bachelor of Technology degree certificate.',
      verificationId: 'CV-2024-V4W5X6', signed: true,
      shareId: null, sharedWith: [],
      fileDataUrl: null, fileType: null, fileName: null,
      createdAt: '2024-06-01T12:00:00Z'
    },
  ];

  const SEED_ACTIVITY = [
    { type: 'upload', title: 'Certificate uploaded', subtitle: 'Semester IV Mark Sheet — Arjun Sharma', time: new Date(Date.now() - 86400000 * 2).toISOString() },
    { type: 'upload', title: 'Certificate uploaded', subtitle: 'Summer Internship Certificate — Arjun Sharma', time: new Date(Date.now() - 86400000 * 5).toISOString() },
    { type: 'upload', title: 'Certificate uploaded', subtitle: 'B.Tech Degree Certificate — Ravi Kumar', time: new Date(Date.now() - 86400000 * 8).toISOString() },
  ];


  /* ==============================================================
     2. LOCALSTORAGE HELPERS
     Keys: cv_users | cv_certs | cv_activity | cv_session
     ============================================================== */

  function loadUsers()       { return JSON.parse(localStorage.getItem('cv_users')    || 'null') || SEED_USERS.map(u => ({...u})); }
  function saveUsers(users)  { localStorage.setItem('cv_users',    JSON.stringify(users)); }

  function loadCerts()       { return JSON.parse(localStorage.getItem('cv_certs')    || 'null') || SEED_CERTS.map(c => ({...c})); }
  function saveCerts(certs)  { localStorage.setItem('cv_certs',    JSON.stringify(certs)); }

  function loadActivity()    { return JSON.parse(localStorage.getItem('cv_activity') || '[]'); }
  function saveActivity(acts){ localStorage.setItem('cv_activity', JSON.stringify(acts)); }

  function loadSession()     { return JSON.parse(localStorage.getItem('cv_session')  || 'null'); }
  function saveSession(s)    { localStorage.setItem('cv_session',  JSON.stringify(s)); }
  function clearSession()    { localStorage.removeItem('cv_session'); }

  /** Push an entry to the top of the activity log (keeps max 100 entries). */
  function logActivity(type, title, subtitle) {
    const acts = loadActivity();
    acts.unshift({ type, title, subtitle, time: new Date().toISOString() });
    saveActivity(acts.slice(0, 100));
  }


  /* ==============================================================
     3. UTILITY FUNCTIONS
     ============================================================== */

  /** Generate a unique certificate ID. */
  function genCertId() { return 'CERT' + Date.now(); }

  /** Generate a verification / share reference code like CV-2025-AB3XY7. */
  function genRefCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = 'CV-' + new Date().getFullYear() + '-';
    for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
    return code;
  }

  /** Format an ISO date string to "15 Jan 2024". */
  function formatDate(d) {
    if (!d) return '—';
    const dt = new Date(d);
    if (isNaN(dt)) return d;
    return dt.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  /** Human-readable time-ago string. */
  function timeAgo(iso) {
    const diff = (Date.now() - new Date(iso)) / 1000;
    if (diff < 60)    return 'Just now';
    if (diff < 3600)  return Math.floor(diff / 60) + 'm ago';
    if (diff < 86400) return Math.floor(diff / 3600) + 'h ago';
    return Math.floor(diff / 86400) + 'd ago';
  }

  /** Two-letter initials from a full name. */
  function initials(name) {
    return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  }

  /** Escape HTML to prevent XSS when injecting dynamic content. */
  function esc(s) { return $('<div>').text(String(s || '')).html(); }

  /** Show a toast notification at the bottom-right. */
  function showToast(msg, isError) {
    $('#toast')
      .text(msg)
      .css('background', isError ? '#ef4444' : '#0f172a')
      .fadeIn(200);
    setTimeout(() => $('#toast').fadeOut(400), 3000);
  }

  /** Category → CSS class for the icon background. */
  function catClass(cat) {
    const map = {
      'Mark Sheets':         'cat-mark',
      'Degree Certificates': 'cat-degree',
      'Internships':         'cat-intern',
      'Achievements':        'cat-achieve',
      'Identity Documents':  'cat-identity',
      'Other':               'cat-other',
    };
    return map[cat] || 'cat-other';
  }

  /** Category → inline SVG icon. */
  function catIcon(cat) {
    const icons = {
      'Mark Sheets':         '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
      'Degree Certificates': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>',
      'Internships':         '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
      'Achievements':        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="6"/><path d="M8 14l-2 7 6-3 6 3-2-7"/></svg>',
      'Identity Documents':  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="9" cy="12" r="2.5"/><path d="M14 10h3M14 14h3"/></svg>',
    };
    return icons[cat] || '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13,2 13,9 20,9"/></svg>';
  }


  /* ==============================================================
     4. PAGE NAVIGATION
     Simple show/hide — only one page is visible at a time.
     ============================================================== */

  function showPage(id) {
    $('.page').removeClass('active');
    $('#page-' + id).addClass('active');
  }

  /* Student section tabs */
  $(document).on('click', '.nav-item[data-section], .view-all[data-section]', function (e) {
    e.preventDefault();
    switchStudentSection($(this).data('section'));
  });

  function switchStudentSection(sec) {
    $('.nav-item[data-section]').removeClass('active');
    $('.nav-item[data-section="' + sec + '"]').addClass('active');
    $('#page-student .content-section').removeClass('active');
    $('#' + sec).addClass('active');
    const labels = { 'student-overview': 'Dashboard', 'student-vault': 'My Vault', 'student-profile': 'My Profile' };
    $('#student-page-title').text(labels[sec] || 'Dashboard');
    $('#student-sidebar').removeClass('open');
  }

  /* Admin section tabs */
  $(document).on('click', '.nav-item[data-admin-section], [data-admin-section].btn', function (e) {
    e.preventDefault();
    switchAdminSection($(this).data('admin-section'));
  });

  function switchAdminSection(sec) {
    $('.nav-item[data-admin-section]').removeClass('active');
    $('.nav-item[data-admin-section="' + sec + '"]').addClass('active');
    $('#page-admin .content-section').removeClass('active');
    $('#' + sec).addClass('active');
    const labels = {
      'admin-overview':  'Dashboard',
      'admin-upload':    'Upload Certificate',
      'admin-manage':    'Manage Documents',
      'admin-students':  'Student Records',
      'admin-activity':  'Recent Activity',
    };
    $('#admin-page-title').text(labels[sec] || sec);
    $('#admin-sidebar').removeClass('open');

    // Render on demand
    if (sec === 'admin-overview')  renderAdminOverview();
    if (sec === 'admin-manage')    renderManageTable();
    if (sec === 'admin-students')  renderStudentRecords();
    if (sec === 'admin-activity')  renderActivityFull();
  }

  /* Mobile sidebar toggles */
  $('#student-menu-toggle').on('click', () => $('#student-sidebar').toggleClass('open'));
  $('#admin-menu-toggle').on('click',   () => $('#admin-sidebar').toggleClass('open'));


  /* ==============================================================
     5. SESSION MANAGEMENT
     ============================================================== */

  let currentUser = null;

  function loginUser(user) {
    currentUser = user;
    saveSession(user);
    if (user.type === 'student') {
      renderStudentDashboard();
      showPage('student');
    } else {
      renderAdminDashboard();
      showPage('admin');
    }
  }

  function logout() {
    currentUser = null;
    clearSession();
    showPage('login');
    $('#login-userid, #login-name').val('');
    $('#login-error, #login-guest-info').hide();
  }

  $('#student-logout, #admin-logout').on('click', function () {
    if (confirm('Are you sure you want to sign out?')) logout();
  });


  /* ==============================================================
     6. LOGIN & GUEST REGISTRATION
     If the user enters an ID+name that doesn't match any stored
     user, we create a new "Guest Student" account automatically.
     ============================================================== */

  $('#login-form').on('submit', function (e) {
    e.preventDefault();
    const userId = $('#login-userid').val().trim().toUpperCase();
    const name   = $('#login-name').val().trim();

    if (!userId || !name) {
      $('#login-error').text('Please enter both your User ID and Full Name.').show();
      return;
    }

    const users = loadUsers();
    let user    = users.find(u => u.id === userId && u.name.toLowerCase() === name.toLowerCase());

    if (!user) {
      // No match — register as a guest student
      user = {
        id: userId, name: name, type: 'student',
        course: 'Not specified', dept: 'Not specified',
        year: 'Not specified', email: userId.toLowerCase() + '@nit.ac.in',
        isGuest: true, joinedAt: new Date().toISOString(),
      };
      users.push(user);
      saveUsers(users);
      logActivity('guest', 'New guest account', userId + ' — ' + name);

      $('#login-error').hide();
      $('#login-guest-info').show();
      setTimeout(() => $('#login-guest-info').hide(), 4000);
    } else {
      $('#login-error').hide();
      $('#login-guest-info').hide();
    }

    loginUser(user);
  });

  /* Quick-login demo buttons */
  $('.demo-btn').on('click', function () {
    $('#login-userid').val($(this).data('userid'));
    $('#login-name').val($(this).data('name'));
    $('#login-form').trigger('submit');
  });


  /* ==============================================================
     7. STUDENT DASHBOARD
     ============================================================== */

  function renderStudentDashboard() {
    if (!currentUser) return;
    const u = currentUser;

    // Guest badge vs active student
    const isGuest = !!u.isGuest;
    $('#student-status-badge').text(isGuest ? 'Guest Account' : 'Active Student')
      .css('background', isGuest ? 'rgba(124,58,237,0.15)' : '');

    // Topbar & welcome
    $('#student-topbar-name').text(u.name);
    $('#student-welcome-name').text(u.name.split(' ')[0]);
    $('#student-avatar-top').text(initials(u.name));

    // Overview profile card
    $('#student-avatar-initials').text(initials(u.name));
    $('#profile-name-display').text(u.name);
    $('#profile-roll-display').text(u.id);
    $('#profile-course-display').text(u.course || '—');
    $('#profile-year-display').text(u.year || '—');
    $('#profile-dept-display').text(u.dept || '—');

    // Profile page
    $('#profile-detail-avatar').text(initials(u.name));
    $('#pd-name').text(u.name);
    $('#pd-roll').text(u.id);
    $('#pd-course').text(u.course || '—');
    $('#pd-dept').text(u.dept || '—');
    $('#pd-year').text(u.year || '—');
    $('#pd-college').text('National Institute of Technology');
    $('#pd-email').text(u.email || '—');
    $('#pd-status').html(isGuest
      ? '<span class="badge badge-purple">Guest Account</span>'
      : '<span class="badge badge-green">Active</span>');

    // Stats
    const certs    = loadCerts().filter(c => c.studentId === u.id);
    const now      = new Date();
    const thisMonth = certs.filter(c => {
      const d = new Date(c.createdAt);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    });
    const shared = certs.filter(c => c.sharedWith && c.sharedWith.length > 0);

    $('#stat-total').text(certs.length);
    $('#stat-verified').text(certs.filter(c => c.signed).length);
    $('#stat-recent').text(thisMonth.length);
    $('#stat-shared').text(shared.length);

    // Recent certificates (last 4)
    const recent = [...certs].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 4);
    const $grid = $('#recent-certs-list').empty();
    if (recent.length === 0) {
      $grid.html('<p style="padding:16px 20px;color:#94a3b8;font-size:0.85rem;">No certificates yet.</p>');
    } else {
      recent.forEach(c => $grid.append(buildCertCard(c, 'student')));
    }

    renderVault();
  }

  /** Render the student vault with search/filter applied. */
  function renderVault() {
    const certs  = loadCerts().filter(c => c.studentId === currentUser.id);
    const query  = $('#vault-search').val().toLowerCase();
    const catVal = $('#vault-filter').val();

    const filtered = certs.filter(c =>
      (!query  || c.certName.toLowerCase().includes(query) || c.category.toLowerCase().includes(query) || c.issuer.toLowerCase().includes(query)) &&
      (!catVal || c.category === catVal)
    );

    const $grid = $('#vault-certs-grid').empty();
    if (filtered.length === 0) {
      $('#vault-empty').show();
    } else {
      $('#vault-empty').hide();
      filtered.forEach(c => $grid.append(buildCertCard(c, 'student')));
    }
  }

  $('#vault-search, #vault-filter').on('input change', renderVault);


  /* ==============================================================
     8. CERTIFICATE CARD BUILDER
     ============================================================== */

  function buildCertCard(cert, context) {
    const isAdmin = context === 'admin';
    const hasFile = !!cert.fileDataUrl;

    const verifiedBadge = cert.signed
      ? `<span class="badge badge-green"><svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22,4 12,14.01 9,11.01"/></svg>Verified</span>`
      : `<span class="badge badge-gray">Unverified</span>`;

    const shareBtn = !isAdmin
      ? `<button class="btn btn-outline btn-sm share-cert-btn" data-id="${cert.id}">Share</button>`
      : '';

    const card = $('<div class="cert-card' + (hasFile ? ' cert-has-file' : '') + '"></div>');
    card.html(`
      <div class="cert-card-header">
        <div class="cert-icon ${catClass(cert.category)}">${catIcon(cert.category)}</div>
        ${verifiedBadge}
      </div>
      <div class="cert-card-name">${esc(cert.certName)}</div>
      <div class="cert-card-meta">${esc(cert.issuer)} &bull; ${formatDate(cert.issueDate)}</div>
      <div class="cert-card-tags">
        <span class="badge badge-blue">${esc(cert.category)}</span>
      </div>
      <div class="cert-card-footer">
        <div class="cert-actions">
          <button class="btn btn-outline btn-sm view-cert-btn" data-id="${cert.id}">View</button>
          ${shareBtn}
        </div>
        <span style="font-size:0.72rem;color:#94a3b8;">${timeAgo(cert.createdAt)}</span>
      </div>
    `);
    return card;
  }


  /* ==============================================================
     9. DOCUMENT VIEWER MODAL
     Shows the decorative cert template OR the actual attached file.
     ============================================================== */

  let viewingCertId = null;

  /** Open the document viewer for a given cert. */
  function openDocViewer(cert) {
    viewingCertId = cert.id;

    // Populate details panel
    $('#view-student-name').text(cert.studentName);
    $('#view-cert-name').text(cert.certName);
    $('#view-issuer').text(cert.issuer);
    $('#view-issue-date').text(formatDate(cert.issueDate));
    $('#view-adm-no').text(cert.studentId);
    $('#view-cert-name-detail').text(cert.certName);
    $('#view-category').text(cert.category);
    $('#view-issued-to').text(cert.studentName);
    $('#view-adm-detail').text(cert.studentId);
    $('#view-course-detail').text(cert.course);
    $('#view-issuer-detail').text(cert.issuer);
    $('#view-date-detail').text(formatDate(cert.issueDate));
    $('#view-verification-id').text(cert.verificationId || '—');
    $('#view-timestamp').text(cert.createdAt ? new Date(cert.createdAt).toLocaleString('en-IN') : '—');

    if (cert.description) {
      $('#view-description').text(cert.description);
      $('#view-desc-block').show();
    } else {
      $('#view-desc-block').hide();
    }

    // Left panel: show uploaded file if available, otherwise show decorative template
    if (cert.fileDataUrl) {
      const isImage = cert.fileType && cert.fileType.startsWith('image/');
      const fileEl  = isImage
        ? `<div class="cert-file-display"><img src="${cert.fileDataUrl}" alt="${esc(cert.certName)}" /><div class="cert-file-label">📎 ${esc(cert.fileName || 'Attached Document')}</div></div>`
        : `<div class="cert-file-display"><iframe src="${cert.fileDataUrl}" title="${esc(cert.certName)}"></iframe><div class="cert-file-label">📄 ${esc(cert.fileName || 'Attached PDF')}</div></div>`;
      $('#cert-file-preview').html(fileEl).show();
      $('#cert-template-preview').hide();
      $('#modal-open-file-btn').show().off('click').on('click', () => {
        const a = document.createElement('a');
        a.href = cert.fileDataUrl;
        a.download = cert.fileName || 'certificate';
        a.target = '_blank';
        a.click();
      });
    } else {
      $('#cert-file-preview').hide().empty();
      $('#cert-template-preview').show();
      $('#modal-open-file-btn').hide();
    }

    $('#doc-modal').fadeIn(200);
  }

  /* View button — works in both student vault and admin manage table */
  $(document).on('click', '.view-cert-btn', function () {
    const cert = loadCerts().find(c => c.id === $(this).data('id'));
    if (cert) openDocViewer(cert);
  });

  $('#doc-modal-close').on('click', () => $('#doc-modal').fadeOut(200));
  $('#doc-modal').on('click', function (e) { if ($(e.target).is('#doc-modal')) $(this).fadeOut(200); });


  /* ==============================================================
     10. SHARE CERTIFICATE
     Generates a unique shareId and builds a public URL.
     ============================================================== */

  $(document).on('click', '.share-cert-btn', function () {
    openShareModal($(this).data('id'));
  });

  $('#modal-share-btn').on('click', () => { if (viewingCertId) openShareModal(viewingCertId); });

  function openShareModal(certId) {
    const certs = loadCerts();
    const cert  = certs.find(c => c.id === certId);
    if (!cert) return;

    // Create a shareId if this is the first share
    if (!cert.shareId) {
      cert.shareId = genRefCode();
      if (!cert.sharedWith) cert.sharedWith = [];
      cert.sharedWith.push({ shareId: cert.shareId, sharedAt: new Date().toISOString() });
      saveCerts(certs);
      logActivity('share', 'Certificate shared', cert.certName + ' — ' + cert.studentName);
    }

    const shareUrl = window.location.origin + window.location.pathname + '?share=' + cert.shareId;
    $('#share-id-display').text(cert.shareId);
    $('#share-url-display').text(shareUrl);
    $('#copy-toast').hide();
    $('#doc-modal').fadeOut(150);
    $('#share-modal').fadeIn(200);

    // Update shared stat for current student
    if (currentUser && currentUser.type === 'student') {
      const allCerts   = loadCerts().filter(c => c.studentId === currentUser.id);
      const sharedCount = allCerts.filter(c => c.sharedWith && c.sharedWith.length > 0).length;
      $('#stat-shared').text(sharedCount);
    }
  }

  $('#copy-share-id').on('click', function () {
    const url = $('#share-url-display').text();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url)
        .then(() => { $('#copy-toast').fadeIn(200); setTimeout(() => $('#copy-toast').fadeOut(), 2000); });
    } else {
      const ta = $('<textarea>').val(url).appendTo('body');
      ta[0].select();
      document.execCommand('copy');
      ta.remove();
      $('#copy-toast').fadeIn(200); setTimeout(() => $('#copy-toast').fadeOut(), 2000);
    }
  });

  $('#share-cancel, #share-modal-close').on('click', () => $('#share-modal').fadeOut(200));
  $('#share-modal').on('click', function (e) { if ($(e.target).is('#share-modal')) $(this).fadeOut(200); });


  /* ==============================================================
     11. ADMIN DASHBOARD
     ============================================================== */

  function renderAdminDashboard() {
    if (!currentUser) return;
    $('#admin-topbar-name').text(currentUser.name);
    $('#admin-avatar-top').text(initials(currentUser.name));
    renderAdminOverview();
    populateManageFilters();
  }

  function renderAdminOverview() {
    const certs     = loadCerts();
    const students  = loadUsers().filter(u => u.type === 'student');
    const now       = new Date();
    const thisMonth = certs.filter(c => {
      const d = new Date(c.createdAt);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    });

    $('#admin-stat-total').text(certs.length);
    $('#admin-stat-students').text(students.length);
    $('#admin-stat-verified').text(certs.filter(c => c.signed).length);
    $('#admin-stat-recent').text(thisMonth.length);

    // Recent activity list (last 6)
    const $actList = $('#admin-recent-list').empty();
    const recent   = loadActivity().slice(0, 6);
    if (recent.length === 0) {
      $actList.append('<p style="padding:12px 16px;color:#94a3b8;font-size:0.82rem;">No recent activity.</p>');
    } else {
      recent.forEach(a => {
        $actList.append(`
          <div class="activity-item">
            <div class="activity-dot"></div>
            <div class="activity-text">
              <div class="activity-title">${esc(a.title)}</div>
              <div class="activity-sub">${esc(a.subtitle)}</div>
            </div>
            <div class="activity-time">${timeAgo(a.time)}</div>
          </div>
        `);
      });
    }

    // Category bar chart
    const catCounts = {};
    certs.forEach(c => { catCounts[c.category] = (catCounts[c.category] || 0) + 1; });
    const maxCount  = Math.max(...Object.values(catCounts), 1);
    const catColors = {
      'Mark Sheets':         '#1a56db',
      'Degree Certificates': '#9333ea',
      'Internships':         '#ea580c',
      'Achievements':        '#16a34a',
      'Identity Documents':  '#0284c7',
      'Other':               '#64748b',
    };
    const $catBreak = $('#admin-category-breakdown').empty();
    Object.entries(catCounts).sort((a, b) => b[1] - a[1]).forEach(([cat, count]) => {
      const pct = Math.round((count / maxCount) * 100);
      $catBreak.append(`
        <div class="cat-bar-row">
          <div class="cat-bar-header">
            <span class="cat-bar-label">${esc(cat)}</span>
            <span class="cat-bar-count">${count}</span>
          </div>
          <div class="cat-bar-track">
            <div class="cat-bar-fill" style="width:${pct}%;background:${catColors[cat] || '#1a56db'}"></div>
          </div>
        </div>
      `);
    });
    if (!Object.keys(catCounts).length) {
      $catBreak.html('<p style="padding:12px 0;color:#94a3b8;font-size:0.82rem;">No data yet.</p>');
    }
  }


  /* ==============================================================
     12. UPLOAD CERTIFICATE (with file attachment)
     ============================================================== */

  // Auto-generate a verification ID when the upload section opens
  $('#gen-verification-id').on('click', () => $('#up-verification-id').val(genRefCode()));

  /* --- File drag-and-drop / browse --- */
  let pendingFile = null; // { dataUrl, type, name }

  const $dropZone = $('#file-drop-zone');

  // Click on drop zone → trigger hidden input
  $dropZone.on('click', () => $('#up-file').trigger('click'));

  // Drag events
  $dropZone
    .on('dragover', e  => { e.preventDefault(); $dropZone.addClass('drag-over'); })
    .on('dragleave', () => $dropZone.removeClass('drag-over'))
    .on('drop', function (e) {
      e.preventDefault();
      $dropZone.removeClass('drag-over');
      const file = e.originalEvent.dataTransfer.files[0];
      if (file) processFileInput(file);
    });

  $('#up-file').on('change', function () {
    if (this.files[0]) processFileInput(this.files[0]);
    this.value = ''; // reset so same file can be re-selected
  });

  /** Read a file as a base64 data-URL and store it in pendingFile. */
  function processFileInput(file) {
    const MAX_MB = 4;
    if (file.size > MAX_MB * 1024 * 1024) {
      showToast('File too large (max ' + MAX_MB + ' MB).', true);
      return;
    }
    if (!file.type.startsWith('image/') && file.type !== 'application/pdf') {
      showToast('Only images (JPG/PNG) and PDFs are supported.', true);
      return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
      pendingFile = { dataUrl: e.target.result, type: file.type, name: file.name };
      renderFileThumbnail(file.name, file.type);
    };
    reader.readAsDataURL(file);
  }

  function renderFileThumbnail(name, type) {
    const icon = type === 'application/pdf' ? '📄' : '🖼️';
    $('#file-preview-thumb').html(`
      <div class="file-thumb">
        <span class="file-thumb-icon">${icon}</span>
        <span class="file-thumb-name">${esc(name)}</span>
        <button type="button" class="file-thumb-remove" id="remove-file-btn" title="Remove file">&times;</button>
      </div>
    `).show();
    $dropZone.hide();
  }

  $(document).on('click', '#remove-file-btn', () => {
    pendingFile = null;
    $('#file-preview-thumb').hide().empty();
    $dropZone.show();
  });

  /* --- Upload form submission --- */
  $('#upload-form').on('submit', function (e) {
    e.preventDefault();

    const vId  = $('#up-verification-id').val().trim() || genRefCode();
    const cert = {
      id:             genCertId(),
      studentId:      $('#up-student-id').val().trim().toUpperCase(),
      studentName:    $('#up-student-name').val().trim(),
      course:         $('#up-course').val().trim(),
      dept:           $('#up-department').val().trim(),
      certName:       $('#up-cert-name').val().trim(),
      category:       $('#up-category').val(),
      issuer:         $('#up-issuer').val().trim(),
      issueDate:      $('#up-issue-date').val(),
      description:    $('#up-description').val().trim(),
      verificationId: vId,
      signed:         $('#up-signed').is(':checked'),
      shareId:        null,
      sharedWith:     [],
      fileDataUrl:    pendingFile ? pendingFile.dataUrl : null,
      fileType:       pendingFile ? pendingFile.type    : null,
      fileName:       pendingFile ? pendingFile.name    : null,
      createdAt:      new Date().toISOString(),
    };

    const certs = loadCerts();
    certs.push(cert);
    saveCerts(certs);
    logActivity('upload', 'Certificate uploaded', cert.certName + ' — ' + cert.studentName);

    // Also register the student in users if not already there
    const users = loadUsers();
    if (!users.find(u => u.id === cert.studentId)) {
      users.push({
        id: cert.studentId, name: cert.studentName, type: 'student',
        course: cert.course, dept: cert.dept,
        year: 'Not specified', email: cert.studentId.toLowerCase() + '@nit.ac.in',
        joinedAt: new Date().toISOString(),
      });
      saveUsers(users);
    }

    // Reset form
    pendingFile = null;
    $('#file-preview-thumb').hide().empty();
    $dropZone.show();
    this.reset();
    $('#up-verification-id').val('');
    $('#gen-verification-id').trigger('click');

    $('#upload-success').text('Certificate issued! Verification ID: ' + vId).show();
    setTimeout(() => $('#upload-success').fadeOut(), 4000);
    showToast('Certificate issued successfully!');
    populateManageFilters();
    renderAdminOverview();
  });

  $('#upload-reset').on('click', function () {
    pendingFile = null;
    $('#file-preview-thumb').hide().empty();
    $dropZone.show();
    $('#upload-form')[0].reset();
    $('#up-verification-id').val('');
    $('#upload-success').hide();
  });


  /* ==============================================================
     13. MANAGE DOCUMENTS
     ============================================================== */

  function populateManageFilters() {
    const certs   = loadCerts();
    const courses = [...new Set(certs.map(c => c.course))].sort();
    const depts   = [...new Set(certs.map(c => c.dept))].sort();

    const $fc = $('#manage-filter-course').empty().append('<option value="">All Courses</option>');
    courses.forEach(c => $fc.append(`<option value="${esc(c)}">${esc(c)}</option>`));

    const $fd = $('#manage-filter-dept').empty().append('<option value="">All Departments</option>');
    depts.forEach(d => $fd.append(`<option value="${esc(d)}">${esc(d)}</option>`));
  }

  function renderManageTable() {
    const certs  = loadCerts();
    const query  = $('#manage-search').val().toLowerCase();
    const course = $('#manage-filter-course').val();
    const dept   = $('#manage-filter-dept').val();
    const cat    = $('#manage-filter-cat').val();

    const filtered = certs
      .filter(c =>
        (!query  || c.certName.toLowerCase().includes(query) || c.studentId.toLowerCase().includes(query) || c.studentName.toLowerCase().includes(query)) &&
        (!course || c.course === course) &&
        (!dept   || c.dept   === dept)   &&
        (!cat    || c.category === cat)
      )
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const $tb = $('#manage-tbody').empty();
    if (filtered.length === 0) { $('#manage-empty').show(); return; }
    $('#manage-empty').hide();

    filtered.forEach(cert => {
      const fileCell = cert.fileDataUrl
        ? `<span class="file-badge"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>${esc(cert.fileName || 'File')}</span>`
        : '<span style="color:#94a3b8;font-size:0.78rem;">—</span>';

      $tb.append(`
        <tr>
          <td>
            <div class="td-name">${esc(cert.certName)}</div>
            <div class="td-sub">${esc(cert.verificationId || '—')}</div>
          </td>
          <td>
            <div class="td-name">${esc(cert.studentName)}</div>
            <div class="td-sub">${esc(cert.studentId)}</div>
          </td>
          <td><span class="badge badge-blue">${esc(cert.category)}</span></td>
          <td>${formatDate(cert.issueDate)}</td>
          <td>${fileCell}</td>
          <td>${cert.signed ? '<span class="badge badge-green">Verified</span>' : '<span class="badge badge-gray">Unverified</span>'}</td>
          <td>
            <div class="table-actions">
              <button class="btn btn-outline btn-xs view-cert-btn"  data-id="${cert.id}">View</button>
              <button class="btn btn-outline btn-xs edit-cert-btn"  data-id="${cert.id}">Edit</button>
              <button class="btn btn-danger   btn-xs del-cert-btn"  data-id="${cert.id}" data-name="${esc(cert.certName)}">Delete</button>
            </div>
          </td>
        </tr>
      `);
    });
  }

  $('#manage-search, #manage-filter-course, #manage-filter-dept, #manage-filter-cat').on('input change', renderManageTable);


  /* ==============================================================
     14. EDIT CERTIFICATE
     ============================================================== */

  $(document).on('click', '.edit-cert-btn', function () {
    const cert = loadCerts().find(c => c.id === $(this).data('id'));
    if (!cert) return;
    $('#edit-cert-id').val(cert.id);
    $('#edit-cert-name').val(cert.certName);
    $('#edit-category').val(cert.category);
    $('#edit-issuer').val(cert.issuer);
    $('#edit-issue-date').val(cert.issueDate);
    $('#edit-description').val(cert.description || '');
    $('#edit-modal').fadeIn(200);
  });

  $('#edit-modal-close, #edit-cancel').on('click', () => $('#edit-modal').fadeOut(200));
  $('#edit-modal').on('click', function (e) { if ($(e.target).is('#edit-modal')) $(this).fadeOut(200); });

  $('#edit-form').on('submit', function (e) {
    e.preventDefault();
    const certId = $('#edit-cert-id').val();
    const certs  = loadCerts();
    const idx    = certs.findIndex(c => c.id === certId);
    if (idx === -1) return;

    certs[idx].certName    = $('#edit-cert-name').val().trim();
    certs[idx].category    = $('#edit-category').val();
    certs[idx].issuer      = $('#edit-issuer').val().trim();
    certs[idx].issueDate   = $('#edit-issue-date').val();
    certs[idx].description = $('#edit-description').val().trim();
    saveCerts(certs);
    logActivity('edit', 'Certificate updated', certs[idx].certName + ' — ' + certs[idx].studentName);

    $('#edit-modal').fadeOut(200);
    renderManageTable();
    renderAdminOverview();
    showToast('Certificate updated!');
  });


  /* ==============================================================
     15. DELETE CERTIFICATE
     ============================================================== */

  $(document).on('click', '.del-cert-btn', function () {
    $('#delete-cert-id').val($(this).data('id'));
    $('#delete-cert-name').text($(this).data('name'));
    $('#delete-modal').fadeIn(200);
  });

  $('#delete-modal-close, #delete-cancel').on('click', () => $('#delete-modal').fadeOut(200));
  $('#delete-modal').on('click', function (e) { if ($(e.target).is('#delete-modal')) $(this).fadeOut(200); });

  $('#delete-confirm').on('click', function () {
    const certId = $('#delete-cert-id').val();
    const certs  = loadCerts();
    const cert   = certs.find(c => c.id === certId);
    saveCerts(certs.filter(c => c.id !== certId));
    if (cert) logActivity('delete', 'Certificate deleted', cert.certName + ' — ' + cert.studentName);
    $('#delete-modal').fadeOut(200);
    renderManageTable();
    renderAdminOverview();
    showToast('Certificate deleted.', true);
  });


  /* ==============================================================
     16. STUDENT RECORDS
     Shows all users of type 'student', including guests.
     ============================================================== */

  function renderStudentRecords() {
    const users = loadUsers().filter(u => u.type === 'student');
    const certs = loadCerts();

    const $tb = $('#students-tbody').empty();
    if (users.length === 0) {
      $tb.append('<tr><td colspan="7" style="text-align:center;padding:32px;color:#94a3b8;">No student records found.</td></tr>');
      return;
    }

    users.forEach(u => {
      const myCerts  = certs.filter(c => c.studentId === u.id);
      const verified = myCerts.filter(c => c.signed).length;
      const lastDate = myCerts.length
        ? myCerts.reduce((max, c) => c.createdAt > max ? c.createdAt : max, myCerts[0].createdAt)
        : null;

      const statusBadge = u.isGuest
        ? '<span class="badge badge-purple">Guest</span>'
        : (verified === myCerts.length && myCerts.length > 0)
            ? '<span class="badge badge-green">All Verified</span>'
            : myCerts.length > 0
                ? `<span class="badge badge-orange">${verified}/${myCerts.length} Verified</span>`
                : '<span class="badge badge-gray">No Certs</span>';

      $tb.append(`
        <tr>
          <td>
            <div style="display:flex;align-items:center;gap:10px">
              <div style="width:32px;height:32px;border-radius:50%;background:#1a56db;color:#fff;font-size:0.72rem;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0">${initials(u.name)}</div>
              <div class="td-name">${esc(u.name)}</div>
            </div>
          </td>
          <td><span class="badge badge-gray">${esc(u.id)}</span></td>
          <td>${esc(u.course || '—')}</td>
          <td>${esc(u.dept  || '—')}</td>
          <td><strong>${myCerts.length}</strong></td>
          <td>${lastDate ? formatDate(lastDate) : '—'}</td>
          <td>${statusBadge}</td>
        </tr>
      `);
    });
  }


  /* ==============================================================
     17. ACTIVITY LOG (full page)
     ============================================================== */

  function renderActivityFull() {
    const acts = loadActivity();
    const $list = $('#activity-list-full').empty();

    if (acts.length === 0) {
      $list.html('<p style="padding:20px;color:#94a3b8;font-size:0.85rem;">No activity recorded yet.</p>');
      return;
    }

    const iconMap = {
      upload: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><polyline points="17,8 12,3 7,8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
      edit:   '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
      delete: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3,6 5,6 21,6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
      share:  '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',
      guest:  '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    };
    const classMap = { upload: 'af-upload', edit: 'af-edit', delete: 'af-delete', share: 'af-upload', guest: 'af-guest' };

    acts.forEach(a => {
      $list.append(`
        <div class="activity-full-item">
          <div class="activity-full-icon ${classMap[a.type] || 'af-upload'}">${iconMap[a.type] || iconMap.upload}</div>
          <div class="activity-full-info">
            <div class="activity-full-title">${esc(a.title)}</div>
            <div class="activity-full-sub">${esc(a.subtitle)}</div>
          </div>
          <div class="activity-full-time">${timeAgo(a.time)}</div>
        </div>
      `);
    });
  }


  /* ==============================================================
     18. EXCEL IMPORT / EXPORT  (SheetJS)

     The "database" is localStorage, but the admin can export all
     data to a .xlsx file and re-import it at any time.

     Export workbook structure:
       Sheet "Certificates"  — all cert fields (no base64 file data)
       Sheet "Users"         — all user records

     Import: reads these same sheets and merges into localStorage.
     ============================================================== */

  /* ---- EXPORT CERTIFICATES ---- */
  $('#export-certs-btn').on('click', function () {
    const certs = loadCerts();

    // Strip base64 file data (too large for Excel) — keep meta only
    const rows = certs.map(c => ({
      ID:             c.id,
      StudentID:      c.studentId,
      StudentName:    c.studentName,
      Course:         c.course,
      Department:     c.dept,
      CertificateName:c.certName,
      Category:       c.category,
      Issuer:         c.issuer,
      IssueDate:      c.issueDate,
      Description:    c.description || '',
      VerificationID: c.verificationId || '',
      Signed:         c.signed ? 'Yes' : 'No',
      ShareID:        c.shareId || '',
      HasFile:        c.fileDataUrl ? 'Yes' : 'No',
      FileName:       c.fileName || '',
      CreatedAt:      c.createdAt,
    }));

    const wb  = XLSX.utils.book_new();
    const ws  = XLSX.utils.json_to_sheet(rows);
    XLSX.utils.book_append_sheet(wb, ws, 'Certificates');
    XLSX.writeFile(wb, 'CertiVault_Certificates_' + todayStamp() + '.xlsx');
    showToast('Certificates exported to Excel!');
  });

  /* ---- EXPORT USERS ---- */
  $('#export-users-btn').on('click', function () {
    const users = loadUsers();
    const rows  = users.map(u => ({
      ID:       u.id,
      Name:     u.name,
      Type:     u.type,
      Course:   u.course  || '',
      Dept:     u.dept    || '',
      Year:     u.year    || '',
      Email:    u.email   || '',
      Role:     u.role    || '',
      IsGuest:  u.isGuest ? 'Yes' : 'No',
      JoinedAt: u.joinedAt || '',
    }));

    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(rows);
    XLSX.utils.book_append_sheet(wb, ws, 'Users');
    XLSX.writeFile(wb, 'CertiVault_Users_' + todayStamp() + '.xlsx');
    showToast('User records exported to Excel!');
  });

  /** Returns today as YYYYMMDD for use in filenames. */
  function todayStamp() {
    return new Date().toISOString().slice(0, 10).replace(/-/g, '');
  }

  /* ---- IMPORT CERTIFICATES ---- */
  $('#import-certs-file').on('change', function () {
    const file = this.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      try {
        const wb    = XLSX.read(e.target.result, { type: 'array' });
        const sheet = wb.Sheets['Certificates'] || wb.Sheets[wb.SheetNames[0]];
        const rows  = XLSX.utils.sheet_to_json(sheet);

        const existing = loadCerts();
        const existIds = new Set(existing.map(c => c.id));
        let added = 0;

        rows.forEach(r => {
          if (!r.ID || !r.StudentID || !r.CertificateName) return; // skip incomplete rows
          if (existIds.has(r.ID)) return;                           // skip duplicates

          existing.push({
            id:             String(r.ID),
            studentId:      String(r.StudentID),
            studentName:    String(r.StudentName  || ''),
            course:         String(r.Course       || ''),
            dept:           String(r.Department   || ''),
            certName:       String(r.CertificateName),
            category:       String(r.Category     || 'Other'),
            issuer:         String(r.Issuer       || ''),
            issueDate:      String(r.IssueDate    || ''),
            description:    String(r.Description  || ''),
            verificationId: String(r.VerificationID || ''),
            signed:         String(r.Signed || '').toLowerCase() === 'yes',
            shareId:        r.ShareID || null,
            sharedWith:     [],
            fileDataUrl:    null,   // files can't be stored in Excel
            fileType:       null,
            fileName:       r.FileName || null,
            createdAt:      String(r.CreatedAt || new Date().toISOString()),
          });
          added++;
        });

        saveCerts(existing);
        populateManageFilters();
        renderManageTable();
        renderAdminOverview();
        showToast(added + ' certificate(s) imported!');
        logActivity('upload', 'Excel import', added + ' certificates added');
      } catch (err) {
        showToast('Import failed — is this a valid CertiVault Excel file?', true);
      }
    };
    reader.readAsArrayBuffer(file);
    this.value = ''; // reset input
  });

  /* ---- IMPORT USERS ---- */
  $('#import-users-file').on('change', function () {
    const file = this.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      try {
        const wb    = XLSX.read(e.target.result, { type: 'array' });
        const sheet = wb.Sheets['Users'] || wb.Sheets[wb.SheetNames[0]];
        const rows  = XLSX.utils.sheet_to_json(sheet);

        const existing = loadUsers();
        const existIds = new Set(existing.map(u => u.id));
        let added = 0, updated = 0;

        rows.forEach(r => {
          if (!r.ID || !r.Name) return;
          const id   = String(r.ID).trim().toUpperCase();
          const idx  = existing.findIndex(u => u.id === id);
          const user = {
            id:       id,
            name:     String(r.Name || '').trim(),
            type:     String(r.Type || 'student').toLowerCase(),
            course:   String(r.Course  || ''),
            dept:     String(r.Dept    || ''),
            year:     String(r.Year    || ''),
            email:    String(r.Email   || ''),
            role:     String(r.Role    || ''),
            isGuest:  String(r.IsGuest || '').toLowerCase() === 'yes',
            joinedAt: String(r.JoinedAt || new Date().toISOString()),
          };
          if (idx === -1) { existing.push(user); added++; }
          else            { existing[idx] = { ...existing[idx], ...user }; updated++; }
        });

        saveUsers(existing);
        renderStudentRecords();
        renderAdminOverview();
        showToast(added + ' added, ' + updated + ' updated.');
        logActivity('upload', 'Users imported', added + ' added, ' + updated + ' updated');
      } catch (err) {
        showToast('Import failed — is this a valid CertiVault Excel file?', true);
      }
    };
    reader.readAsArrayBuffer(file);
    this.value = '';
  });


  /* ==============================================================
     19. SHARED / PUBLIC VIEW
     Triggered when the URL has a ?share=CV-XXXX query param.
     No login required.
     ============================================================== */

  function checkSharedView() {
    const shareId = new URLSearchParams(window.location.search).get('share');
    if (!shareId) return false;

    const cert  = loadCerts().find(c => c.shareId === shareId);
    const $view = $('#shared-cert-view').empty();

    if (!cert) {
      $view.html('<div class="section-block" style="padding:24px;text-align:center;color:#ef4444">Certificate not found or this link has expired.</div>');
    } else {
      let fileHtml = '';
      if (cert.fileDataUrl) {
        const isImage = cert.fileType && cert.fileType.startsWith('image/');
        fileHtml = isImage
          ? `<div class="shared-file-preview"><img src="${cert.fileDataUrl}" alt="${esc(cert.certName)}" /></div>`
          : `<div class="shared-file-preview"><iframe src="${cert.fileDataUrl}" title="${esc(cert.certName)}"></iframe></div>`;
      }

      $view.html(`
        <div class="shared-cert-card">
          <div class="shared-cert-header">
            <h3>${esc(cert.certName)}</h3>
            <p>${esc(cert.category)} &bull; Issued ${formatDate(cert.issueDate)}</p>
          </div>
          <div class="shared-cert-body">
            <div class="shared-detail-row"><span class="shared-dl">Student Name</span><span class="shared-dv">${esc(cert.studentName)}</span></div>
            <div class="shared-detail-row"><span class="shared-dl">Admission No.</span><span class="shared-dv">${esc(cert.studentId)}</span></div>
            <div class="shared-detail-row"><span class="shared-dl">Course</span><span class="shared-dv">${esc(cert.course)}</span></div>
            <div class="shared-detail-row"><span class="shared-dl">Department</span><span class="shared-dv">${esc(cert.dept)}</span></div>
            <div class="shared-detail-row"><span class="shared-dl">Issued By</span><span class="shared-dv">${esc(cert.issuer)}</span></div>
            <div class="shared-detail-row"><span class="shared-dl">Issue Date</span><span class="shared-dv">${formatDate(cert.issueDate)}</span></div>
            ${cert.description ? `<div class="shared-detail-row"><span class="shared-dl">Description</span><span class="shared-dv">${esc(cert.description)}</span></div>` : ''}
            <div class="shared-verified">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#16a34a" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22,4 12,14.01 9,11.01"/></svg>
              <div>
                <div class="shared-verified-text">Digitally Verified by National Institute of Technology</div>
                <div class="shared-verified-id">Verification ID: ${esc(cert.verificationId || shareId)}</div>
              </div>
            </div>
            ${fileHtml}
          </div>
        </div>
      `);
    }

    showPage('shared');
    return true;
  }

  $('#shared-back-btn').on('click', () => {
    history.pushState({}, '', window.location.pathname);
    showPage('login');
  });


  /* ==============================================================
     20. APP INITIALISATION
     ============================================================== */

  // Seed localStorage on very first load
  if (!localStorage.getItem('cv_users'))    saveUsers(SEED_USERS.map(u => ({...u})));
  if (!localStorage.getItem('cv_certs'))    saveCerts(SEED_CERTS.map(c => ({...c})));
  if (!localStorage.getItem('cv_activity')) saveActivity(SEED_ACTIVITY);

  // Auto-generate a verification ID ready for the upload form
  $('#gen-verification-id').trigger('click');

  // Decide which page to show
  if (!checkSharedView()) {
    const session = loadSession();
    if (session) {
      // Re-find user from the stored session ID (in case users list has been updated)
      const freshUser = loadUsers().find(u => u.id === session.id);
      if (freshUser) {
        loginUser(freshUser);
      } else {
        showPage('login');
      }
    } else {
      showPage('login');
    }
  }

}); // end $(function)
