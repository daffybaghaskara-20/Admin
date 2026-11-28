document.addEventListener('DOMContentLoaded', () => {
  const showToast = (message) => {
    const existing = document.querySelector('.admin-toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'admin-toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 2500);
  };

  const loginForm = document.getElementById('adminLoginForm');
  if (loginForm) {
    const togglePwd = document.getElementById('toggleAdminPwd');
    const pwdInput = document.getElementById('adminPassword');
    if (togglePwd && pwdInput) {
      togglePwd.addEventListener('click', () => {
        const isPwd = pwdInput.type === 'password';
        pwdInput.type = isPwd ? 'text' : 'password';
        togglePwd.innerHTML = isPwd
          ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`
          : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;
      });
    }

    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('adminEmail').value.trim();
      const password = pwdInput ? pwdInput.value : '';

      if (!email || !password) {
        showToast('Silakan isi email dan kata sandi administrator');
        return;
      }

      if (email.toLowerCase() === 'daffyputra87@gmail.com' && password === 'Dapisgg123') {
        localStorage.setItem('destinasi_admin_logged', 'true');
        showToast('Login berhasil! Mengalihkan ke dashboard...');
        setTimeout(() => {
          window.location.href = 'index.html';
        }, 700);
      } else {
        showToast('Email atau kata sandi administrator salah!');
      }
    });
    return;
  }

  const isLogged = localStorage.getItem('destinasi_admin_logged');
  if (!isLogged && !window.location.pathname.endsWith('login.html')) {
    window.location.href = 'login.html';
    return;
  }

  const logoutBtn = document.getElementById('btnAdminLogout');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      if (confirm('Apakah Anda yakin ingin keluar dari Admin Portal?')) {
        localStorage.removeItem('destinasi_admin_logged');
        window.location.href = 'login.html';
      }
    });
  }

  const navItems = document.querySelectorAll('.nav-item');
  const tabViews = document.querySelectorAll('.tab-view');
  const viewTitle = document.getElementById('adminViewTitle');

  const titleMap = {
    dashboard: 'Dashboard',
    destinasi: 'Destinasi Wisata',
    pesanan: 'Kuota & Tiket',
    refund: 'Refund & Batal',
    scan: 'Verifikasi QR',
    pengguna: 'Pengguna',
    laporan: 'Laporan',
    ulasan: 'Ulasan'
  };

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const tabName = item.getAttribute('data-tab');
      if (!tabName) return;
      navItems.forEach(btn => btn.classList.remove('active'));
      item.classList.add('active');

      tabViews.forEach(view => view.classList.remove('active'));
      const targetView = document.getElementById('tab' + tabName.charAt(0).toUpperCase() + tabName.slice(1));
      if (targetView) targetView.classList.add('active');

      if (viewTitle && titleMap[tabName]) {
        viewTitle.textContent = titleMap[tabName];
      }
    });
  });

  const hash = window.location.hash.replace('#', '');
  if (hash) {
    const matchingBtn = document.querySelector(`.nav-item[data-tab="${hash}"]`);
    if (matchingBtn) {
      matchingBtn.click();
    }
  }

  const ordersTableBody = document.getElementById('allOrdersTableBody');
  if (ordersTableBody) {
    const savedBookings = JSON.parse(localStorage.getItem('destinasi_bookings') || '[]');
    if (savedBookings.length > 0) {
      savedBookings.forEach(b => {
        const tr = document.createElement('tr');
        const formattedTotal = b.total.toString().includes('Rp') ? b.total : `Rp ${b.total}`;
        tr.innerHTML = `
          <td class="id-cell">#${b.id}</td>
          <td class="tourist-name">${b.name || 'Pengunjung Web'}</td>
          <td>${b.destination}</td>
          <td>${b.tickets || 1} Tiket</td>
          <td class="total-cell">${formattedTotal}</td>
          <td><span class="badge-tag badge-lunas">Lunas</span></td>
        `;
        ordersTableBody.insertBefore(tr, ordersTableBody.firstChild);
      });
    }
  }

  const refundTableBody = document.getElementById('adminRefundTableBody');
  if (refundTableBody) {
    const savedRefunds = JSON.parse(localStorage.getItem('destinasi_refunds') || '[]');
    if (savedRefunds.length > 0) {
      savedRefunds.forEach(r => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td class="id-cell">${r.orderCode}</td>
          <td>${r.email}</td>
          <td>${r.reason}</td>
          <td><span class="badge-tag badge-pending">${r.status || 'Menunggu Persetujuan'}</span></td>
          <td>
            <button type="button" class="btn-action-approve" style="background:#0c514a; color:#fff; border:none; padding:6px 14px; border-radius:8px; font-weight:700; cursor:pointer; font-size:12px; margin-right:6px;">Setujui</button>
            <button type="button" class="btn-action-reject" style="background:#eef2f0; color:#557570; border:none; padding:6px 14px; border-radius:8px; font-weight:600; cursor:pointer; font-size:12px;">Tolak</button>
          </td>
        `;
        refundTableBody.insertBefore(tr, refundTableBody.firstChild);
      });
    }

    refundTableBody.addEventListener('click', (e) => {
      if (e.target.classList.contains('btn-action-approve')) {
        const badge = e.target.closest('tr').querySelector('.badge-tag');
        if (badge) {
          badge.className = 'badge-tag badge-lunas';
          badge.textContent = 'Disetujui';
        }
        e.target.parentElement.innerHTML = '<span style="color:#0c514a; font-weight:700; font-size:12px;">Telah Disetujui</span>';
        showToast('Pengajuan refund berhasil disetujui');
      } else if (e.target.classList.contains('btn-action-reject')) {
        const badge = e.target.closest('tr').querySelector('.badge-tag');
        if (badge) {
          badge.className = 'badge-tag';
          badge.style.backgroundColor = '#fee2e2';
          badge.style.color = '#dc2626';
          badge.textContent = 'Ditolak';
        }
        e.target.parentElement.innerHTML = '<span style="color:#dc2626; font-weight:700; font-size:12px;">Ditolak</span>';
        showToast('Pengajuan refund ditolak');
      }
    });
  }

  const scanForm = document.getElementById('ticketScanForm');
  const scanInput = document.getElementById('scanTicketInput');
  const scanResult = document.getElementById('scanResultArea');

  if (scanForm && scanInput && scanResult) {
    scanForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const code = scanInput.value.trim().toUpperCase();
      if (!code) return;

      scanResult.style.display = 'block';
      if (code.includes('MLG') || code.includes('DST')) {
        scanResult.innerHTML = `
          <div style="background:#e8f3ef; border:1.5px solid #0c514a; border-radius:14px; padding:18px; text-align:left; color:#183d38;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px; color:#0c514a; font-weight:800;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
              <span>TIKET VALID &bull; PEMBAYARAN LUNAS</span>
            </div>
            <p style="font-size:13.5px; margin-bottom:4px;"><strong>Kode Tiket:</strong> ${code}</p>
            <p style="font-size:13.5px; margin-bottom:4px;"><strong>Wisata:</strong> Taman Nasional Bromo / Wisata Malang</p>
            <p style="font-size:13px; color:#0c514a; margin-top:8px;">Silakan berikan akses masuk ke area wisata.</p>
          </div>
        `;
        showToast('Tiket valid! Pengunjung dipersilakan masuk.');
      } else {
        scanResult.innerHTML = `
          <div style="background:#fee2e2; border:1.5px solid #dc2626; border-radius:14px; padding:18px; text-align:left; color:#991b1b;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px; font-weight:800;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>
              <span>TIKET TIDAK DITEMUKAN</span>
            </div>
            <p style="font-size:13.5px;">Kode "${code}" tidak terdaftar dalam database sistem reservasi DESTINASI.</p>
          </div>
        `;
        showToast('Tiket tidak terdaftar!');
      }
    });
  }

  const destSearchInput = document.getElementById('destSearchInput');
  const destTableBody = document.getElementById('destTableBody');
  const destCountDisplay = document.getElementById('destCountDisplay');

  if (destSearchInput && destTableBody) {
    destSearchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      const rows = destTableBody.querySelectorAll('tr');
      let visibleCount = 0;
      rows.forEach(row => {
        const name = (row.getAttribute('data-name') || '').toLowerCase();
        const loc = (row.getAttribute('data-location') || '').toLowerCase();
        if (!q || name.includes(q) || loc.includes(q)) {
          row.style.display = '';
          visibleCount++;
        } else {
          row.style.display = 'none';
        }
      });
      if (destCountDisplay) destCountDisplay.textContent = visibleCount;
    });

    destTableBody.addEventListener('click', (e) => {
      if (e.target.classList.contains('btn-table-deactivate')) {
        const row = e.target.closest('tr');
        const badge = row.querySelector('.dest-status-badge');
        const label = badge.querySelector('span:last-child');

        if (badge.classList.contains('open')) {
          badge.classList.remove('open');
          badge.classList.add('closed');
          label.textContent = 'Tutup';
          e.target.textContent = 'Aktifkan';
          e.target.style.color = '#0c514a';
          showToast('Status destinasi diubah menjadi Tutup');
        } else {
          badge.classList.remove('closed');
          badge.classList.add('open');
          label.textContent = 'Buka';
          e.target.textContent = 'Nonaktifkan';
          e.target.style.color = '#718e87';
          showToast('Status destinasi diubah menjadi Buka');
        }
      }
    });
  }

  const editModal = document.getElementById('editDestModal');
  const btnCloseEdit = document.getElementById('btnCloseEditDest');
  const btnCancelEdit = document.getElementById('btnCancelEditDest');
  const editForm = document.getElementById('editDestForm');
  let activeEditRow = null;

  if (editModal && destTableBody) {
    destTableBody.addEventListener('click', (e) => {
      if (e.target.classList.contains('btn-table-edit')) {
        activeEditRow = e.target.closest('tr');
        const name = activeEditRow.getAttribute('data-name') || '';
        const loc = activeEditRow.getAttribute('data-location') || '';
        const cat = activeEditRow.querySelector('.dest-cat-text') ? activeEditRow.querySelector('.dest-cat-text').textContent : '';
        const priceDom = activeEditRow.querySelector('.dest-price-dom') ? activeEditRow.querySelector('.dest-price-dom').textContent : '';
        const priceInt = activeEditRow.querySelector('.dest-price-int') ? activeEditRow.querySelector('.dest-price-int').textContent : '';
        const quota = activeEditRow.querySelector('.dest-quota-number') ? activeEditRow.querySelector('.dest-quota-number').textContent : '';
        const isOpen = activeEditRow.querySelector('.dest-status-badge') && activeEditRow.querySelector('.dest-status-badge').classList.contains('open');

        document.getElementById('editDestName').value = name;
        document.getElementById('editDestLocation').value = loc;
        document.getElementById('editDestCategory').value = cat;
        document.getElementById('editDestPriceDom').value = priceDom;
        document.getElementById('editDestPriceInt').value = priceInt;
        document.getElementById('editDestQuota').value = quota;
        document.getElementById('editDestStatus').value = isOpen ? 'Buka' : 'Tutup';

        editModal.classList.add('active');
      }
    });

    const closeEdit = () => {
      editModal.classList.remove('active');
      activeEditRow = null;
    };

    if (btnCloseEdit) btnCloseEdit.addEventListener('click', closeEdit);
    if (btnCancelEdit) btnCancelEdit.addEventListener('click', closeEdit);

    if (editForm) {
      editForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (activeEditRow) {
          const name = document.getElementById('editDestName').value.trim();
          const loc = document.getElementById('editDestLocation').value.trim();
          const cat = document.getElementById('editDestCategory').value.trim();
          const priceDom = document.getElementById('editDestPriceDom').value.trim();
          const priceInt = document.getElementById('editDestPriceInt').value.trim();
          const quota = document.getElementById('editDestQuota').value.trim();
          const status = document.getElementById('editDestStatus').value;

          activeEditRow.setAttribute('data-name', name);
          activeEditRow.setAttribute('data-location', loc);
          activeEditRow.querySelector('.dest-title-bold').textContent = name;
          activeEditRow.querySelector('.dest-loc-text').textContent = loc;
          activeEditRow.querySelector('.dest-cat-text').textContent = cat;
          activeEditRow.querySelector('.dest-price-dom').textContent = priceDom;
          activeEditRow.querySelector('.dest-price-int').textContent = priceInt;
          activeEditRow.querySelector('.dest-quota-number').textContent = quota;

          const badge = activeEditRow.querySelector('.dest-status-badge');
          const deactBtn = activeEditRow.querySelector('.btn-table-deactivate');
          if (status === 'Buka') {
            badge.className = 'dest-status-badge open';
            badge.innerHTML = '<span class="status-dot"></span><span>Buka</span>';
            deactBtn.textContent = 'Nonaktifkan';
            deactBtn.style.color = '#718e87';
          } else {
            badge.className = 'dest-status-badge closed';
            badge.innerHTML = '<span class="status-dot"></span><span>Tutup</span>';
            deactBtn.textContent = 'Aktifkan';
            deactBtn.style.color = '#0c514a';
          }
          showToast('Data destinasi berhasil diperbarui!');
          closeEdit();
        }
      });
    }
  }

  const addModal = document.getElementById('addDestModal');
  const btnOpenAdd = document.getElementById('btnOpenAddDest');
  const btnCloseAdd = document.getElementById('btnCloseAddDest');
  const btnCancelAdd = document.getElementById('btnCancelAddDest');
  const addForm = document.getElementById('addDestForm');

  if (addModal) {
    if (btnOpenAdd) btnOpenAdd.addEventListener('click', () => addModal.classList.add('active'));
    const closeAdd = () => addModal.classList.remove('active');
    if (btnCloseAdd) btnCloseAdd.addEventListener('click', closeAdd);
    if (btnCancelAdd) btnCancelAdd.addEventListener('click', closeAdd);

    if (addForm && destTableBody) {
      addForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('newDestName').value.trim();
        const loc = document.getElementById('newDestLocation').value.trim();
        const cat = document.getElementById('newDestCategory').value.trim();
        const priceDom = document.getElementById('newDestPriceDom').value.trim();
        const priceInt = document.getElementById('newDestPriceInt').value.trim();
        const quota = document.getElementById('newDestQuota').value.trim();
        const status = document.getElementById('newDestStatus').value;

        const tr = document.createElement('tr');
        tr.setAttribute('data-name', name);
        tr.setAttribute('data-location', loc);
        const isOpen = status === 'Buka';

        tr.innerHTML = `
          <td><span class="dest-title-bold">${name}</span></td>
          <td>
            <div class="dest-loc-text">${loc}</div>
            <div class="dest-cat-text">${cat}</div>
          </td>
          <td>
            <div><span class="dest-price-dom">${priceDom}</span> <span class="dest-tag-dom">(Dom)</span></div>
            <div class="dest-price-int">${priceInt}</div>
            <div class="dest-cat-text">(Mancanegara)</div>
          </td>
          <td>
            <div class="dest-quota-number">${quota}</div>
            <div class="dest-quota-percent" style="color:#557570;">0% terisi</div>
          </td>
          <td>
            <span class="dest-status-badge ${isOpen ? 'open' : 'closed'}">
              <span class="status-dot"></span>
              <span>${status}</span>
            </span>
          </td>
          <td>
            <button type="button" class="btn-table-edit">Edit</button>
            <button type="button" class="btn-table-deactivate">${isOpen ? 'Nonaktifkan' : 'Aktifkan'}</button>
          </td>
        `;

        destTableBody.insertBefore(tr, destTableBody.firstChild);
        if (destCountDisplay) {
          destCountDisplay.textContent = destTableBody.querySelectorAll('tr').length;
        }
        showToast('Destinasi baru berhasil ditambahkan!');
        addForm.reset();
        closeAdd();
      });
    }
  }

  const ordersTable = document.getElementById('ordersTableBody');
  const orderTabBtns = document.querySelectorAll('.order-tab-btn');
  const orderSearchInput = document.getElementById('orderSearchInput');
  const orderDestFilter = document.getElementById('orderDestFilter');
  const btnEkspor = document.getElementById('btnEksporRekap');

  if (ordersTable) {
    let currentStatusFilter = 'all';

    const filterOrders = () => {
      const q = orderSearchInput ? orderSearchInput.value.toLowerCase().trim() : '';
      const destFilter = orderDestFilter ? orderDestFilter.value.toLowerCase() : 'all';
      const rows = ordersTable.querySelectorAll('tr');

      rows.forEach(row => {
        const rowStatus = row.getAttribute('data-status') || '';
        const rowCode = (row.getAttribute('data-code') || '').toLowerCase();
        const rowTourist = (row.getAttribute('data-tourist') || '').toLowerCase();
        const rowDest = (row.getAttribute('data-dest') || '').toLowerCase();
        const rowMethod = (row.getAttribute('data-method') || '').toLowerCase();

        const matchStatus = currentStatusFilter === 'all' || rowStatus === currentStatusFilter;
        const matchSearch = !q || rowCode.includes(q) || rowTourist.includes(q) || rowDest.includes(q) || rowMethod.includes(q);
        const matchDest = destFilter === 'all' || rowDest.includes(destFilter);

        if (matchStatus && matchSearch && matchDest) {
          row.style.display = '';
        } else {
          row.style.display = 'none';
        }
      });
    };

    if (orderTabBtns.length > 0) {
      orderTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          orderTabBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          currentStatusFilter = btn.getAttribute('data-filter') || 'all';
          filterOrders();
        });
      });
    }

    if (orderSearchInput) {
      orderSearchInput.addEventListener('input', filterOrders);
    }

    if (orderDestFilter) {
      orderDestFilter.addEventListener('change', filterOrders);
    }

    if (btnEkspor) {
      btnEkspor.addEventListener('click', () => {
        showToast('Data rekap transaksi & refund berhasil diekspor (CSV/Excel)!');
      });
    }

    const reviewModal = document.getElementById('refundReviewModal');
    const closeReview = document.getElementById('btnCloseRefundModal');
    const btnApprove = document.getElementById('btnApproveRefund');
    const btnReject = document.getElementById('btnRejectRefund');
    let activeReviewRow = null;

    const detailModal = document.getElementById('orderDetailModal');
    const closeDetail = document.getElementById('btnCloseDetailModal');
    const closeDetailBtn = document.getElementById('btnCloseDetailBtn');

    ordersTable.addEventListener('click', (e) => {
      if (e.target.classList.contains('btn-action-tinjau')) {
        activeReviewRow = e.target.closest('tr');
        document.getElementById('modalRefundCode').textContent = activeReviewRow.getAttribute('data-code') || '';
        document.getElementById('modalRefundTourist').textContent = activeReviewRow.getAttribute('data-tourist') || '';
        document.getElementById('modalRefundPhone').textContent = activeReviewRow.getAttribute('data-phone') || '';
        document.getElementById('modalRefundDest').textContent = (activeReviewRow.getAttribute('data-dest') || '') + ' (' + (activeReviewRow.getAttribute('data-tickets') || '') + ')';
        document.getElementById('modalRefundMethod').textContent = activeReviewRow.getAttribute('data-method') || '';
        document.getElementById('modalRefundNominal').textContent = activeReviewRow.getAttribute('data-nominal') || '';
        document.getElementById('modalRefundReason').textContent = activeReviewRow.getAttribute('data-reason') || '';

        if (reviewModal) reviewModal.classList.add('active');
      } else if (e.target.classList.contains('btn-action-detail')) {
        const row = e.target.closest('tr');
        document.getElementById('modalDetailCode').textContent = row.getAttribute('data-code') || '';
        document.getElementById('modalDetailTourist').textContent = row.getAttribute('data-tourist') || '';
        document.getElementById('modalDetailPhone').textContent = row.getAttribute('data-phone') || '';
        document.getElementById('modalDetailDest').textContent = row.getAttribute('data-dest') || '';
        document.getElementById('modalDetailMethod').textContent = row.getAttribute('data-method') || '';
        document.getElementById('modalDetailNominal').textContent = row.getAttribute('data-nominal') || '';

        const st = row.getAttribute('data-status');
        const stLabel = document.getElementById('modalDetailStatus');
        if (stLabel) {
          if (st === 'lunas') {
            stLabel.textContent = 'Lunas \u2022 Terverifikasi';
            stLabel.style.color = '#0c7569';
          } else if (st === 'menunggu') {
            stLabel.textContent = 'Menunggu Pembayaran';
            stLabel.style.color = '#d97706';
          } else {
            stLabel.textContent = 'Pengajuan Refund';
            stLabel.style.color = '#dc2626';
          }
        }

        if (detailModal) detailModal.classList.add('active');
      }
    });

    const hideReviewModal = () => {
      if (reviewModal) reviewModal.classList.remove('active');
      activeReviewRow = null;
    };

    if (closeReview) closeReview.addEventListener('click', hideReviewModal);

    if (btnApprove) {
      btnApprove.addEventListener('click', () => {
        if (activeReviewRow) {
          activeReviewRow.setAttribute('data-status', 'lunas');
          const badgeCell = activeReviewRow.querySelector('.badge-status-pill');
          if (badgeCell) {
            badgeCell.className = 'badge-status-pill badge-lunas';
            badgeCell.innerHTML = '<span class="status-dot green"></span><span>Refund Disetujui</span>';
          }
          const actionBtn = activeReviewRow.querySelector('.btn-action-tinjau');
          if (actionBtn) {
            actionBtn.className = 'btn-action-detail';
            actionBtn.textContent = 'Detail';
          }
          const kpiRef = document.getElementById('kpiRefund');
          if (kpiRef) {
            let count = parseInt(kpiRef.textContent) || 0;
            if (count > 0) kpiRef.textContent = count - 1;
          }
          showToast('Pengajuan refund berhasil disetujui! Dana dikembalikan ke rekening wisatawan.');
          hideReviewModal();
        }
      });
    }

    if (btnReject) {
      btnReject.addEventListener('click', () => {
        if (activeReviewRow) {
          activeReviewRow.setAttribute('data-status', 'lunas');
          const badgeCell = activeReviewRow.querySelector('.badge-status-pill');
          if (badgeCell) {
            badgeCell.className = 'badge-status-pill badge-menunggu';
            badgeCell.innerHTML = '<span class="status-dot amber"></span><span>Refund Ditolak</span>';
          }
          const actionBtn = activeReviewRow.querySelector('.btn-action-tinjau');
          if (actionBtn) {
            actionBtn.className = 'btn-action-detail';
            actionBtn.textContent = 'Detail';
          }
          const kpiRef = document.getElementById('kpiRefund');
          if (kpiRef) {
            let count = parseInt(kpiRef.textContent) || 0;
            if (count > 0) kpiRef.textContent = count - 1;
          }
          showToast('Pengajuan refund ditolak.');
          hideReviewModal();
        }
      });
    }

    const hideDetailModal = () => {
      if (detailModal) detailModal.classList.remove('active');
    };
    if (closeDetail) closeDetail.addEventListener('click', hideDetailModal);
    if (closeDetailBtn) closeDetailBtn.addEventListener('click', hideDetailModal);

    const pageNums = document.querySelectorAll('.btn-page-num');
    pageNums.forEach(btn => {
      btn.addEventListener('click', () => {
        pageNums.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        showToast('Memuat data transaksi halaman ' + btn.textContent);
      });
    });
  }

  const reviewsFeed = document.getElementById('reviewsFeed');
  const reviewTabBtns = document.querySelectorAll('.review-tab-btn');
  const reviewSearch = document.getElementById('reviewSearchInput');
  const reviewDest = document.getElementById('reviewDestFilter');
  const btnExportRev = document.getElementById('btnExportReviews');
  const btnMarkRead = document.getElementById('btnMarkAllRead');

  if (reviewsFeed) {
    let currentReviewTab = 'all';

    const filterReviews = () => {
      const q = reviewSearch ? reviewSearch.value.toLowerCase().trim() : '';
      const destFilter = reviewDest ? reviewDest.value.toLowerCase() : 'all';
      const cards = reviewsFeed.querySelectorAll('.review-feed-card');

      cards.forEach(card => {
        const cardStatus = card.getAttribute('data-status') || '';
        const cardRating = parseInt(card.getAttribute('data-rating')) || 5;
        const cardDest = (card.getAttribute('data-dest') || '').toLowerCase();
        const cardName = (card.getAttribute('data-name') || '').toLowerCase();
        const cardText = card.querySelector('.review-body-text') ? card.querySelector('.review-body-text').textContent.toLowerCase() : '';

        let matchTab = false;
        if (currentReviewTab === 'all') {
          matchTab = true;
        } else if (currentReviewTab === 'unreplied') {
          matchTab = cardStatus === 'unreplied';
        } else if (currentReviewTab === 'rating13') {
          matchTab = cardRating <= 3;
        } else if (currentReviewTab === 'reported') {
          matchTab = card.getAttribute('data-reported') === 'true';
        }

        const matchSearch = !q || cardName.includes(q) || cardText.includes(q) || cardDest.includes(q);
        const matchDest = destFilter === 'all' || cardDest.includes(destFilter);

        if (matchTab && matchSearch && matchDest) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    };

    if (reviewTabBtns.length > 0) {
      reviewTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          reviewTabBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          currentReviewTab = btn.getAttribute('data-tab') || 'all';
          filterReviews();
        });
      });
    }

    if (reviewSearch) {
      reviewSearch.addEventListener('input', filterReviews);
    }

    if (reviewDest) {
      reviewDest.addEventListener('change', filterReviews);
    }

    if (btnExportRev) {
      btnExportRev.addEventListener('click', () => {
        showToast('Data ulasan dan rating berhasil diekspor ke format CSV!');
      });
    }

    if (btnMarkRead) {
      btnMarkRead.addEventListener('click', () => {
        showToast('Semua ulasan baru telah ditandai sebagai terbaca.');
      });
    }

    const replyModal = document.getElementById('replyReviewModal');
    const closeReply = document.getElementById('btnCloseReplyModal');
    const cancelReply = document.getElementById('btnCancelReply');
    const replyForm = document.getElementById('replyReviewForm');
    const replyInput = document.getElementById('replyTextInput');
    const replyCharCounter = document.getElementById('replyCharCounter');
    const templateChips = document.querySelectorAll('.template-chip-pill');
    let activeReviewCard = null;

    const updateCharCount = () => {
      if (replyCharCounter && replyInput) {
        replyCharCounter.textContent = replyInput.value.length + ' / 500 karakter';
      }
    };
    if (replyInput) {
      replyInput.addEventListener('input', updateCharCount);
    }

    templateChips.forEach(chip => {
      chip.addEventListener('click', () => {
        templateChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const tType = chip.getAttribute('data-template');
        const currentName = document.getElementById('modalReviewName')?.textContent || 'Danang Pratama';
        const currentDest = document.getElementById('modalReviewDest')?.textContent || 'Jeep Bromo Sunrise';
        if (tType === 'thanks') {
          replyInput.value = 'Halo Kak ' + currentName + ', terima kasih banyak atas ulasan bintang 5 dan apresiasinya terhadap layanan ' + currentDest + ' kami. Kami sangat senang pengalaman liburan Anda berkesan dan proses verifikasi tiket berjalan lancar. Sampai jumpa kembali di destinasi Malang Raya!';
        } else if (tType === 'apology') {
          replyInput.value = 'Halo Kak ' + currentName + ', terima kasih atas masukannya. Kami memohon maaf yang sebesar-besarnya atas ketidaknyamanan fasilitas yang dialami saat berkunjung ke ' + currentDest + '. Masukan Anda telah kami teruskan ke tim operasional pos lapangan untuk perbaikan segera.';
        } else if (tType === 'action') {
          replyInput.value = 'Halo Kak ' + currentName + ', terima kasih atas konfirmasinya. Laporan Anda telah diverifikasi oleh tim supervisor kami dan telah diambil tindakan penanganan sesuai standar operasional layanan. Salam hangat dari pengelola destinasi.';
        }
        updateCharCount();
      });
    });

    const openReplyForCard = (card) => {
      activeReviewCard = card;
      const name = card.getAttribute('data-name') || 'Danang Pratama';
      const rating = card.getAttribute('data-rating') || '5.0';
      const destTitle = card.querySelector('.review-dest-title')?.textContent || 'Jeep Bromo Sunrise';
      const bodyText = card.querySelector('.review-body-text')?.textContent || '';
      const emailHint = document.getElementById('emailNotifTarget');

      const nameEl = document.getElementById('modalReviewName');
      if (nameEl) nameEl.textContent = name;

      const ratingEl = document.getElementById('modalReviewRating');
      if (ratingEl) ratingEl.textContent = (parseFloat(rating) || 5).toFixed(1);

      const destEl = document.getElementById('modalReviewDest');
      if (destEl) destEl.textContent = destTitle;

      const textEl = document.getElementById('modalReviewText');
      if (textEl) textEl.textContent = '\u201C' + bodyText + '\u201D';

      if (emailHint) {
        const cleanSlug = name.toLowerCase().replace(/\s+/g, '.');
        emailHint.textContent = 'Notifikasi otomatis ke ' + cleanSlug + '***@gmail.com';
      }

      if (replyInput) {
        if (!replyInput.value.trim()) {
          replyInput.value = 'Halo Kak ' + name + ', terima kasih banyak atas ulasan bintang 5 dan apresiasinya terhadap layanan ' + destTitle + ' kami. Kami sangat senang pengalaman liburan Anda berkesan dan proses verifikasi tiket berjalan lancar. Sampai jumpa kembali di destinasi Malang Raya!';
        }
        updateCharCount();
      }

      if (replyModal) replyModal.classList.add('active');
    };

    reviewsFeed.addEventListener('click', (e) => {
      if (e.target.classList.contains('btn-reply-review')) {
        const card = e.target.closest('.review-feed-card');
        openReplyForCard(card);
      } else if (e.target.classList.contains('btn-hide-review')) {
        const card = e.target.closest('.review-feed-card');
        card.style.display = 'none';
        showToast('Ulasan disembunyikan dari tampilan publik.');
      } else if (e.target.classList.contains('btn-mark-resolved')) {
        e.target.textContent = 'Selesai';
        e.target.style.color = '#0c514a';
        e.target.style.fontWeight = '700';
        showToast('Ulasan telah ditandai selesai.');
      } else if (e.target.classList.contains('btn-edit-reply')) {
        const card = e.target.closest('.review-feed-card');
        openReplyForCard(card);
      }
    });

    if (window.location.hash === '#balas' || window.location.search.includes('reply')) {
      const firstCard = reviewsFeed.querySelector('.review-feed-card');
      if (firstCard) {
        setTimeout(() => openReplyForCard(firstCard), 200);
      }
    }

    const hideReplyModal = () => {
      if (replyModal) replyModal.classList.remove('active');
      activeReviewCard = null;
    };

    if (closeReply) closeReply.addEventListener('click', hideReplyModal);
    if (cancelReply) cancelReply.addEventListener('click', hideReplyModal);

    if (replyForm) {
      replyForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = replyInput ? replyInput.value.trim() : '';
        if (!text || !activeReviewCard) return;

        const replyContainer = activeReviewCard.querySelector('.review-reply-container');
        if (replyContainer) {
          replyContainer.innerHTML = `
            <div class="review-reply-box">
              <div class="reply-box-header">
                <div>
                  <span class="reply-author-bold">Tanggapan Pengelola Destinasi</span>
                  <span class="dot-separator">&bull;</span>
                  <span class="reply-date-text">Hari ini</span>
                </div>
                <button type="button" class="btn-edit-reply">Edit</button>
              </div>
              <p class="reply-body-text">&ldquo;${text}&rdquo;</p>
            </div>
          `;
        }

        activeReviewCard.setAttribute('data-status', 'replied');
        const statusBadge = activeReviewCard.querySelector('.badge-review-status');
        if (statusBadge) {
          statusBadge.className = 'badge-review-status status-green';
          statusBadge.textContent = 'Dibalas';
        }

        const actionBtn = activeReviewCard.querySelector('.btn-reply-review');
        if (actionBtn) {
          actionBtn.remove();
        }

        const kpiResp = document.getElementById('kpiNeedResponse');
        if (kpiResp) {
          let count = parseInt(kpiResp.textContent) || 0;
          if (count > 0) kpiResp.textContent = count - 1;
        }

        const tabCount = document.getElementById('tabUnrepliedCount');
        if (tabCount) {
          let count = parseInt(tabCount.textContent) || 0;
          if (count > 0) tabCount.textContent = count - 1;
        }

        const sendEmailCheck = document.getElementById('checkSendEmail');
        const emailSent = sendEmailCheck && sendEmailCheck.checked;
        if (emailSent) {
          showToast('Tanggapan berhasil dipublikasikan & salinan email terkirim ke wisatawan!');
        } else {
          showToast('Tanggapan berhasil dipublikasikan!');
        }
        hideReplyModal();
      });
    }
  }

  const dailyCashTable = document.getElementById('dailyCashTableBody');
  const dailySearchInput = document.getElementById('dailySearchInput');
  const periodSelect = document.getElementById('financePeriodSelect');
  const btnExportFin = document.getElementById('btnExportFinance');
  const crumbPeriod = document.getElementById('crumbPeriodText');

  if (dailyCashTable) {
    if (dailySearchInput) {
      dailySearchInput.addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase().trim();
        const rows = dailyCashTable.querySelectorAll('tr');
        rows.forEach(row => {
          const period = (row.getAttribute('data-period') || '').toLowerCase();
          const net = (row.getAttribute('data-net') || '').toLowerCase();
          if (!q || period.includes(q) || net.includes(q)) {
            row.style.display = '';
          } else {
            row.style.display = 'none';
          }
        });
      });
    }

    if (periodSelect) {
      periodSelect.addEventListener('change', (e) => {
        const val = e.target.value;
        const textMap = {
          okt2024: 'Oktober 2024',
          sep2024: 'September 2024',
          agu2024: 'Agustus 2024'
        };
        if (crumbPeriod && textMap[val]) {
          crumbPeriod.textContent = textMap[val];
        }

        const kpiGross = document.getElementById('kpiGross');
        const kpiPax = document.getElementById('kpiPax');
        const kpiRef = document.getElementById('kpiRefundVal');
        const kpiNet = document.getElementById('kpiNet');

        if (val === 'sep2024') {
          if (kpiGross) kpiGross.textContent = 'Rp 312.400.000';
          if (kpiPax) kpiPax.innerHTML = '7.940 <span class="pax-unit-sub">Pax</span>';
          if (kpiRef) kpiRef.textContent = 'Rp 3.850.000';
          if (kpiNet) kpiNet.textContent = 'Rp 308.550.000';
        } else if (val === 'agu2024') {
          if (kpiGross) kpiGross.textContent = 'Rp 298.600.000';
          if (kpiPax) kpiPax.innerHTML = '7.520 <span class="pax-unit-sub">Pax</span>';
          if (kpiRef) kpiRef.textContent = 'Rp 2.900.000';
          if (kpiNet) kpiNet.textContent = 'Rp 295.700.000';
        } else {
          if (kpiGross) kpiGross.textContent = 'Rp 342.850.000';
          if (kpiPax) kpiPax.innerHTML = '8.650 <span class="pax-unit-sub">Pax</span>';
          if (kpiRef) kpiRef.textContent = 'Rp 4.120.000';
          if (kpiNet) kpiNet.textContent = 'Rp 338.730.000';
        }

        showToast('Memuat data keuangan periode ' + (textMap[val] || val));
      });
    }

    if (btnExportFin) {
      btnExportFin.addEventListener('click', () => {
        showToast('Laporan keuangan & rekonsiliasi kas berhasil diekspor (Excel/PDF)!');
      });
    }

    const dailyModal = document.getElementById('dailyDetailModal');
    const closeDaily = document.getElementById('btnCloseDailyModal');
    const closeDailyBtn = document.getElementById('btnCloseDailyBtn');

    dailyCashTable.addEventListener('click', (e) => {
      const row = e.target.closest('tr');
      if (!row) return;

      document.getElementById('modalDailyPeriod').textContent = row.getAttribute('data-period') || '';
      document.getElementById('modalDailyTx').textContent = (row.getAttribute('data-tx') || '') + ' Transaksi';
      document.getElementById('modalDailyDom').textContent = (row.getAttribute('data-dom') || '') + ' Pax';
      document.getElementById('modalDailyWis').textContent = (row.getAttribute('data-wis') || '') + ' Pax';
      document.getElementById('modalDailyRef').textContent = row.getAttribute('data-ref') || '';
      document.getElementById('modalDailyNet').textContent = row.getAttribute('data-net') || '';

      if (dailyModal) dailyModal.classList.add('active');
    });

    const hideDailyModal = () => {
      if (dailyModal) dailyModal.classList.remove('active');
    };
    if (closeDaily) closeDaily.addEventListener('click', hideDailyModal);
    if (closeDailyBtn) closeDailyBtn.addEventListener('click', hideDailyModal);
  }

  const wisatawanTable = document.getElementById('wisatawanTable');
  if (wisatawanTable) {
    const searchInput = document.getElementById('wisatawanSearchInput');
    const statusFilter = document.getElementById('wisatawanStatusFilter');
    const tableBody = document.getElementById('wisatawanTableBody');
    const btnExport = document.getElementById('btnExportWisatawan');
    const btnAdd = document.getElementById('btnAddWisatawan');
    const modalAdd = document.getElementById('modalAddWisatawan');
    const btnCloseAdd = document.getElementById('btnCloseAddWisatawan');
    const btnCancelAdd = document.getElementById('btnCancelAddWisatawan');
    const formAdd = document.getElementById('formAddWisatawan');
    const modalDetail = document.getElementById('modalDetailWisatawan');
    const btnCloseDetail = document.getElementById('btnCloseDetailWisatawan');
    const btnSaveStatus = document.getElementById('btnSaveStatusWisatawan');
    const btnDelete = document.getElementById('btnDeleteWisatawan');
    let activeRow = null;

    const filterRows = () => {
      const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
      const statusVal = statusFilter ? statusFilter.value : 'all';
      const rows = tableBody.querySelectorAll('tr:not(.empty-row)');
      let matchCount = 0;

      rows.forEach((row) => {
        const text = row.textContent.toLowerCase();
        const rowStatus = row.getAttribute('data-status') || '';
        const matchesQuery = !query || text.includes(query);
        const matchesStatus = statusVal === 'all' || rowStatus === statusVal;

        if (matchesQuery && matchesStatus) {
          row.style.display = '';
          matchCount++;
        } else {
          row.style.display = 'none';
        }
      });

      let emptyRow = tableBody.querySelector('.empty-row');
      if (matchCount === 0) {
        if (!emptyRow) {
          emptyRow = document.createElement('tr');
          emptyRow.className = 'empty-row';
          emptyRow.innerHTML = '<td colspan="6" style="text-align: center; padding: 36px; color: #718e87; font-size: 14px;">Tidak ditemukan data wisatawan yang cocok dengan pencarian.</td>';
          tableBody.appendChild(emptyRow);
        }
      } else if (emptyRow) {
        emptyRow.remove();
      }
    };

    if (searchInput) searchInput.addEventListener('input', filterRows);
    if (statusFilter) statusFilter.addEventListener('change', filterRows);

    if (btnExport) {
      btnExport.addEventListener('click', () => {
        showToast('Basis data 12.840 akun wisatawan berhasil diekspor (CSV)!');
      });
    }

    if (btnAdd && modalAdd) {
      btnAdd.addEventListener('click', () => {
        modalAdd.classList.add('active');
      });
      const hideAddModal = () => {
        modalAdd.classList.remove('active');
        if (formAdd) formAdd.reset();
      };
      if (btnCloseAdd) btnCloseAdd.addEventListener('click', hideAddModal);
      if (btnCancelAdd) btnCancelAdd.addEventListener('click', hideAddModal);

      if (formAdd) {
        formAdd.addEventListener('submit', (e) => {
          e.preventDefault();
          const name = document.getElementById('addWisatawanName').value.trim();
          const email = document.getElementById('addWisatawanEmail').value.trim();
          const city = document.getElementById('addWisatawanCity').value.trim();
          const phone = document.getElementById('addWisatawanPhone').value.trim();
          const status = document.getElementById('addWisatawanStatus').value;

          const dotColor = status === 'aktif' ? 'dot-green' : (status === 'belum_verifikasi' ? 'dot-amber' : 'dot-grey');
          const statusLabel = status === 'aktif' ? 'Aktif' : (status === 'belum_verifikasi' ? 'Belum Verifikasi' : 'Ditangguhkan');
          const id = 'WIS-' + String(Date.now()).slice(-3);

          const tr = document.createElement('tr');
          tr.setAttribute('data-status', status);
          tr.setAttribute('data-id', id);
          tr.innerHTML = `
            <td>
              <div class="user-cell-block">
                <span class="user-name-cell">${name}</span>
                <span class="user-subtext-cell">${email} &bull; ${city}</span>
              </div>
            </td>
            <td class="text-reg-date">Hari Ini</td>
            <td class="text-strong-cell">0 Trip</td>
            <td class="text-strong-cell">Rp 0</td>
            <td>
              <span class="status-dot-label">
                <span class="dot-indicator ${dotColor}"></span>
                <span>${statusLabel}</span>
              </span>
            </td>
            <td style="text-align: right;">
              <button type="button" class="btn-more-actions" data-id="${id}" data-name="${name}" data-email="${email}" data-city="${city}" data-phone="${phone}" data-reg="Hari Ini" data-trips="0 Trip" data-spend="Rp 0" data-status="${status}" title="Pilihan Aksi">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="1.5"></circle>
                  <circle cx="19" cy="12" r="1.5"></circle>
                  <circle cx="5" cy="12" r="1.5"></circle>
                </svg>
              </button>
            </td>
          `;

          tableBody.insertBefore(tr, tableBody.firstChild);
          hideAddModal();
          showToast(`Akun wisatawan ${name} berhasil ditambahkan!`);
        });
      }
    }

    wisatawanTable.addEventListener('click', (e) => {
      const moreBtn = e.target.closest('.btn-more-actions');
      if (!moreBtn) return;
      activeRow = moreBtn.closest('tr');
      if (!activeRow) return;

      const name = moreBtn.getAttribute('data-name') || '';
      const email = moreBtn.getAttribute('data-email') || '';
      const city = moreBtn.getAttribute('data-city') || '';
      const phone = moreBtn.getAttribute('data-phone') || '';
      const reg = moreBtn.getAttribute('data-reg') || '';
      const trips = moreBtn.getAttribute('data-trips') || '';
      const spend = moreBtn.getAttribute('data-spend') || '';
      const status = moreBtn.getAttribute('data-status') || 'aktif';

      document.getElementById('detailWisatawanName').textContent = name;
      document.getElementById('detailWisatawanEmailCity').textContent = `${email} • ${city}`;
      document.getElementById('detailWisatawanPhone').textContent = phone;
      document.getElementById('detailWisatawanReg').textContent = reg;
      document.getElementById('detailWisatawanTrips').textContent = trips;
      document.getElementById('detailWisatawanSpend').textContent = spend;

      const statusMap = {
        aktif: 'Aktif',
        belum_verifikasi: 'Belum Verifikasi',
        ditangguhkan: 'Ditangguhkan'
      };
      document.getElementById('detailWisatawanStatus').textContent = statusMap[status] || status;
      document.getElementById('changeWisatawanStatus').value = status;

      if (modalDetail) modalDetail.classList.add('active');
    });

    const hideDetailModal = () => {
      if (modalDetail) modalDetail.classList.remove('active');
      activeRow = null;
    };
    if (btnCloseDetail) btnCloseDetail.addEventListener('click', hideDetailModal);

    if (btnSaveStatus) {
      btnSaveStatus.addEventListener('click', () => {
        if (!activeRow) return;
        const newStatus = document.getElementById('changeWisatawanStatus').value;
        const statusMap = {
          aktif: { label: 'Aktif', dot: 'dot-green' },
          belum_verifikasi: { label: 'Belum Verifikasi', dot: 'dot-amber' },
          ditangguhkan: { label: 'Ditangguhkan', dot: 'dot-grey' }
        };
        const stInfo = statusMap[newStatus] || statusMap.aktif;

        activeRow.setAttribute('data-status', newStatus);
        const moreBtn = activeRow.querySelector('.btn-more-actions');
        if (moreBtn) moreBtn.setAttribute('data-status', newStatus);

        const statusCell = activeRow.querySelector('.status-dot-label');
        if (statusCell) {
          statusCell.innerHTML = `<span class="dot-indicator ${stInfo.dot}"></span><span>${stInfo.label}</span>`;
        }

        hideDetailModal();
        showToast('Status akun wisatawan berhasil diperbarui!');
      });
    }

    if (btnDelete) {
      btnDelete.addEventListener('click', () => {
        if (!activeRow) return;
        if (confirm('Apakah Anda yakin ingin menghapus akun wisatawan ini dari sistem?')) {
          activeRow.remove();
          hideDetailModal();
          showToast('Akun wisatawan telah dihapus dari sistem!');
        }
      });
    }

    const pageNumBtns = document.querySelectorAll('.pagination-page-controls .page-num-btn');
    pageNumBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        pageNumBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        showToast(`Memuat data wisatawan halaman ${btn.textContent.trim()}...`);
      });
    });
  }

  const verifyContainer = document.getElementById('recentVerifyTable');
  if (verifyContainer) {
    const manualInput = document.getElementById('manualCodeInput');
    const btnValidate = document.getElementById('btnValidateManual');
    const btnConfirm = document.getElementById('btnConfirmCheckIn');
    const scannerViewport = document.getElementById('scannerViewport');
    const scannerText = document.getElementById('scannerStatusText');
    const quotaDisplay = document.getElementById('quotaCurrentIn');
    const recentBody = document.getElementById('recentVerifyBody');

    const resTourist = document.getElementById('resTouristName');
    const resDest = document.getElementById('resDestName');
    const resPax = document.getElementById('resPaxCount');
    const resDate = document.getElementById('resVisitDate');
    const resCode = document.getElementById('resTicketCode');
    const resAccess = document.getElementById('resAccessStatus');
    const btnCheckInText = document.getElementById('btnCheckInText');

    let currentQuota = 1248;

    const ticketDb = {
      'MLG-TKT-8923-BRM': {
        name: 'Danang Pratama',
        dest: 'Jeep Bromo Sunrise',
        pax: '4 Orang',
        date: '15 Mar 2025',
        status: 'Belum Digunakan'
      },
      'MLG-TKT-8919-BRM': {
        name: 'Bambang Sutejo',
        dest: 'Taman Nasional Bromo',
        pax: '2 Orang',
        date: '24 Okt 2024',
        status: 'Sudah Digunakan'
      },
      'MLG-TKT-8918-JTP': {
        name: 'Siti Rahmawati',
        dest: 'Jatim Park 3 & Dino Park',
        pax: '3 Orang',
        date: '24 Okt 2024',
        status: 'Sudah Digunakan'
      },
      'MLG-TKT-8915-CBR': {
        name: 'Kevin Sanjaya',
        dest: 'Wisata Alam Coban Rondo',
        pax: '5 Orang',
        date: '24 Okt 2024',
        status: 'Sudah Digunakan'
      },
      'MLG-TKT-90342': {
        name: 'Danendra Pratama',
        dest: 'Paket Sunrise Bromo Jeep',
        pax: '2 Orang',
        date: '24 Okt 2024',
        status: 'Belum Digunakan'
      }
    };

    const loadTicket = (code) => {
      const cleanCode = code.trim().toUpperCase();
      let ticket = ticketDb[cleanCode];

      if (!ticket) {
        ticket = {
          name: 'Wisatawan Umum',
          dest: 'Taman Nasional Bromo',
          pax: '2 Orang',
          date: 'Hari Ini',
          status: 'Belum Digunakan'
        };
        ticketDb[cleanCode] = ticket;
      }

      if (resTourist) resTourist.textContent = ticket.name;
      if (resDest) resDest.textContent = ticket.dest;
      if (resPax) resPax.textContent = ticket.pax;
      if (resDate) resDate.textContent = ticket.date;
      if (resCode) resCode.textContent = cleanCode;
      if (resAccess) {
        resAccess.textContent = ticket.status;
        resAccess.style.color = ticket.status === 'Belum Digunakan' ? '#0c7569' : '#d97706';
      }

      if (btnConfirm && btnCheckInText) {
        if (ticket.status === 'Sudah Digunakan') {
          btnConfirm.disabled = true;
          btnCheckInText.textContent = 'Tiket Sudah Check-In';
        } else {
          btnConfirm.disabled = false;
          btnCheckInText.textContent = 'Konfirmasi Check-In';
        }
      }
    };

    if (btnValidate && manualInput) {
      const handleValidate = () => {
        const val = manualInput.value.trim();
        if (!val) {
          showToast('Silakan masukkan kode tiket terlebih dahulu');
          return;
        }
        loadTicket(val);
        showToast(`Tiket ${val.toUpperCase()} valid dan siap diverifikasi!`);
      };

      btnValidate.addEventListener('click', handleValidate);
      manualInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleValidate();
        }
      });
    }

    if (btnConfirm) {
      btnConfirm.addEventListener('click', () => {
        const code = resCode ? resCode.textContent.trim() : '';
        const name = resTourist ? resTourist.textContent.trim() : '';

        if (!code || (ticketDb[code] && ticketDb[code].status === 'Sudah Digunakan')) {
          showToast('Tiket ini sudah pernah digunakan untuk check-in!');
          return;
        }

        if (ticketDb[code]) {
          ticketDb[code].status = 'Sudah Digunakan';
        }

        if (resAccess) {
          resAccess.textContent = 'Sudah Digunakan (Lolos)';
          resAccess.style.color = '#718e87';
        }

        btnConfirm.disabled = true;
        if (btnCheckInText) btnCheckInText.textContent = '✓ Telah Check-In';

        currentQuota++;
        if (quotaDisplay) {
          quotaDisplay.textContent = currentQuota.toLocaleString('id-ID');
        }

        if (recentBody) {
          const now = new Date();
          const hh = String(now.getHours()).padStart(2, '0');
          const mm = String(now.getMinutes()).padStart(2, '0');
          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td class="font-mono text-muted">${hh}:${mm}</td>
            <td class="font-mono" style="font-weight: 700; color: #183d38;">${code}</td>
            <td><strong>${name}</strong></td>
            <td style="text-align: right;"><span class="status-badge-masuk">Masuk</span></td>
          `;
          recentBody.insertBefore(tr, recentBody.firstChild);
        }

        showToast(`Check-in berhasil! Wisatawan ${name} dipersilakan masuk gate.`);
        setTimeout(() => {
          window.location.href = 'verifikasi-sukses.html';
        }, 700);
      });
    }

    if (scannerViewport) {
      scannerViewport.addEventListener('click', () => {
        if (scannerText) {
          scannerText.textContent = 'Memindai QR E-Tiket...';
          scannerText.style.color = '#0c514a';
          scannerText.style.fontWeight = '700';
        }

        setTimeout(() => {
          if (scannerText) {
            scannerText.textContent = 'Auto-detecting...';
            scannerText.style.color = '#718e87';
            scannerText.style.fontWeight = 'normal';
          }
          const sampleCodes = ['MLG-TKT-8923-BRM', 'MLG-TKT-90342', 'MLG-TKT-8919-BRM'];
          const randomCode = sampleCodes[Math.floor(Math.random() * sampleCodes.length)];
          if (manualInput) manualInput.value = randomCode;
          loadTicket(randomCode);
          showToast(`QR Code ${randomCode} berhasil terdeteksi!`);
        }, 600);
      });
    }
  }

  const addDestForm = document.getElementById('formAddDestinasiFull');
  if (addDestForm) {
    const quotaInp = document.getElementById('destQuotaInput');
    const priceDomInp = document.getElementById('destPriceDomInput');
    const estMaxDisplay = document.getElementById('estMaxIncome');
    const togglePub = document.getElementById('togglePublishStatus');
    const pubStatusLabel = document.getElementById('publishStatusLabel');
    const dropzone = document.getElementById('uploadDropzone');
    const fileInp = document.getElementById('fileUploadInput');
    const photoGrid = document.getElementById('photoPreviewGrid');
    const btnAddPhoto = document.getElementById('btnAddPhotoThumb');

    const updateEstimatedIncome = () => {
      const quota = parseInt(quotaInp ? quotaInp.value : '0', 10) || 0;
      const cleanPriceStr = (priceDomInp ? priceDomInp.value : '0').replace(/[^0-9]/g, '');
      const price = parseInt(cleanPriceStr, 10) || 0;
      const total = quota * price;
      if (estMaxDisplay) {
        estMaxDisplay.textContent = 'Rp ' + total.toLocaleString('id-ID') + ' / hari';
      }
    };

    if (quotaInp) quotaInp.addEventListener('input', updateEstimatedIncome);
    if (priceDomInp) priceDomInp.addEventListener('input', updateEstimatedIncome);

    if (togglePub && pubStatusLabel) {
      togglePub.addEventListener('change', () => {
        if (togglePub.checked) {
          pubStatusLabel.textContent = 'Siap Rilis';
          pubStatusLabel.style.color = '#0c7569';
        } else {
          pubStatusLabel.textContent = 'Draf / Nonaktif';
          pubStatusLabel.style.color = '#718e87';
        }
      });
    }

    const triggerUpload = () => {
      if (fileInp) fileInp.click();
    };

    if (dropzone) dropzone.addEventListener('click', triggerUpload);
    if (btnAddPhoto) btnAddPhoto.addEventListener('click', triggerUpload);

    if (fileInp && photoGrid) {
      fileInp.addEventListener('change', () => {
        const files = Array.from(fileInp.files || []);
        files.forEach((file) => {
          if (!file.type.startsWith('image/')) return;
          const reader = new FileReader();
          reader.onload = (e) => {
            const div = document.createElement('div');
            div.className = 'photo-preview-item';
            div.innerHTML = `<img src="${e.target.result}" alt="Preview Foto">`;
            if (btnAddPhoto) {
              photoGrid.insertBefore(div, btnAddPhoto);
            } else {
              photoGrid.appendChild(div);
            }
          };
          reader.readAsDataURL(file);
        });
        showToast(`${files.length} foto berhasil ditambahkan ke galeri!`);
      });
    }

    addDestForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('destNameInput').value.trim();
      const cat = document.getElementById('destCategorySelect').value;
      const loc = document.getElementById('destLocationInput').value.trim();

      if (!name) {
        showToast('Silakan masukkan nama destinasi');
        return;
      }

      showToast(`Destinasi "${name}" berhasil disimpan dan diterbitkan!`);
      setTimeout(() => {
        window.location.href = 'destinasi.html';
      }, 900);
    });
  }

  const refundDetailEl = document.getElementById('mainStatusBadge');
  if (refundDetailEl) {
    const btnCopy = document.getElementById('btnCopyAccount');
    const accNumEl = document.getElementById('bankAccountNum');
    const noteInp = document.getElementById('verifyNoteInput');
    const noteCounter = document.getElementById('verifyNoteCounter');
    const btnViewDoc = document.getElementById('btnViewDocument');
    const modalDoc = document.getElementById('modalDocPreview');
    const btnCloseDoc = document.getElementById('btnCloseDocPreview');
    const btnCloseDocBtn = document.getElementById('btnCloseDocBtn');
    const btnApprove = document.getElementById('btnApproveRefund');
    const btnReject = document.getElementById('btnRejectRefund');
    const statusText = document.getElementById('mainStatusText');

    if (btnCopy && accNumEl) {
      btnCopy.addEventListener('click', () => {
        const text = accNumEl.textContent.trim();
        navigator.clipboard.writeText(text).then(() => {
          showToast(`Nomor rekening BCA ${text} berhasil disalin!`);
        }).catch(() => {
          showToast(`Nomor rekening: ${text}`);
        });
      });
    }

    if (noteInp && noteCounter) {
      noteInp.addEventListener('input', () => {
        noteCounter.textContent = `${noteInp.value.length} / 300`;
      });
    }

    if (btnViewDoc && modalDoc) {
      btnViewDoc.addEventListener('click', () => {
        modalDoc.classList.add('active');
      });
      const hideDoc = () => modalDoc.classList.remove('active');
      if (btnCloseDoc) btnCloseDoc.addEventListener('click', hideDoc);
      if (btnCloseDocBtn) btnCloseDocBtn.addEventListener('click', hideDoc);
    }

    if (btnApprove) {
      btnApprove.addEventListener('click', () => {
        if (confirm('Konfirmasi persetujuan pengembalian dana Rp 405.000 ke rekening BCA Danang Pratama?')) {
          if (statusText) statusText.textContent = 'Disetujui & Ditransfer';
          refundDetailEl.style.backgroundColor = '#dcfce7';
          refundDetailEl.style.color = '#15803d';
          const dot = refundDetailEl.querySelector('span');
          if (dot) dot.style.backgroundColor = '#15803d';

          btnApprove.disabled = true;
          if (btnReject) btnReject.disabled = true;

          showToast('Pengajuan refund #RF-9821 telah disetujui! Dana Rp 405.000 berhasil diteruskan.');
          setTimeout(() => {
            window.location.href = 'pesanan.html';
          }, 1200);
        }
      });
    }

    if (btnReject) {
      btnReject.addEventListener('click', () => {
        const reason = noteInp ? noteInp.value.trim() : '';
        if (!reason) {
          showToast('Harap tuliskan alasan penolakan pada Catatan Verifikasi');
          if (noteInp) noteInp.focus();
          return;
        }

        if (confirm('Apakah Anda yakin ingin menolak pengajuan refund #RF-9821?')) {
          if (statusText) statusText.textContent = 'Ditolak';
          refundDetailEl.style.backgroundColor = '#fee2e2';
          refundDetailEl.style.color = '#b91c1c';
          const dot = refundDetailEl.querySelector('span');
          if (dot) dot.style.backgroundColor = '#b91c1c';

          btnReject.disabled = true;
          if (btnApprove) btnApprove.disabled = true;

          showToast('Pengajuan refund #RF-9821 telah ditolak.');
          setTimeout(() => {
            window.location.href = 'pesanan.html';
          }, 1200);
        }
      });
    }
  }

  const orderDetailSection = document.querySelector('.order-detail-header-card');
  if (orderDetailSection) {
    const btnPrint = document.getElementById('btnPrintInvoice');
    if (btnPrint) {
      btnPrint.addEventListener('click', () => {
        showToast('Membuka dialog cetak invoice #MLG-2410-5509...');
        setTimeout(() => {
          window.print();
        }, 300);
      });
    }

    const btnSend = document.getElementById('btnSendEticket');
    if (btnSend) {
      btnSend.addEventListener('click', () => {
        btnSend.disabled = true;
        btnSend.style.opacity = '0.7';
        showToast('Mengirimkan E-Tiket ke siti.rahma@outlook.com...');
        setTimeout(() => {
          btnSend.disabled = false;
          btnSend.style.opacity = '1';
          showToast('E-Tiket berhasil dikirim ulang ke siti.rahma@outlook.com!');
        }, 1000);
      });
    }

    const btnCopyEmail = document.getElementById('btnCopyEmail');
    if (btnCopyEmail) {
      btnCopyEmail.addEventListener('click', () => {
        const emailEl = document.getElementById('txtEmailVal');
        const emailText = emailEl ? emailEl.textContent.trim() : 'siti.rahma@outlook.com';
        navigator.clipboard.writeText(emailText).then(() => {
          showToast('Alamat email ' + emailText + ' berhasil disalin!');
        }).catch(() => {
          showToast('Berhasil disalin: ' + emailText);
        });
      });
    }

    const qrBox = document.getElementById('qrDisplayBox');
    const checkinPill = document.getElementById('ticketCheckinPill');
    const statusDot = document.getElementById('ticketStatusDot');
    const statusText = document.getElementById('ticketStatusText');

    let isCheckedIn = false;

    const toggleCheckIn = () => {
      isCheckedIn = !isCheckedIn;
      if (isCheckedIn) {
        if (checkinPill) {
          checkinPill.className = 'ticket-status-pill-green';
        }
        if (statusDot) statusDot.style.backgroundColor = '#16a34a';
        if (statusText) statusText.textContent = 'Status: Telah Check-In';
        showToast('Sukses! E-Tiket ETK-JP3-882194 berhasil diverifikasi masuk (Check-In).');
      } else {
        if (checkinPill) {
          checkinPill.className = 'ticket-status-pill-amber';
        }
        if (statusDot) statusDot.style.backgroundColor = '#b45309';
        if (statusText) statusText.textContent = 'Status: Belum Check-In';
        showToast('Status tiket ETK-JP3-882194 diubah kembali ke Belum Check-In.');
      }
    };

    if (qrBox) {
      qrBox.addEventListener('click', toggleCheckIn);
    }
    if (checkinPill) {
      checkinPill.addEventListener('click', toggleCheckIn);
    }
  }

  const verifySuccessSection = document.querySelector('.verify-success-main-card');
  if (verifySuccessSection) {
    const gateCountEl = document.getElementById('gateCountdownText');
    let secondsLeft = 30;
    if (gateCountEl) {
      const timer = setInterval(() => {
        secondsLeft--;
        if (secondsLeft > 0) {
          gateCountEl.textContent = 'Status Gerbang 01: Terbuka Otomatis (' + secondsLeft + 's)';
        } else {
          gateCountEl.textContent = 'Status Gerbang 01: Menutup Otomatis';
          clearInterval(timer);
        }
      }, 1000);
    }

    const btnCopyBooking = document.getElementById('btnCopyBookingCode');
    if (btnCopyBooking) {
      btnCopyBooking.addEventListener('click', () => {
        const codeEl = document.getElementById('bookingCodeVal');
        const codeText = codeEl ? codeEl.textContent.trim() : '#MLG-2410-8821';
        navigator.clipboard.writeText(codeText).then(() => {
          showToast('Kode booking ' + codeText + ' berhasil disalin!');
        }).catch(() => {
          showToast('Kode booking: ' + codeText);
        });
      });
    }

    const btnPrintPhys = document.getElementById('btnPrintPhysicalTicket');
    if (btnPrintPhys) {
      btnPrintPhys.addEventListener('click', () => {
        showToast('Mencetak 4 tiket fisik dan gelang rombongan Folk Valley...');
        setTimeout(() => {
          window.print();
        }, 300);
      });
    }

    const btnDisp = document.getElementById('btnHelpDispatcher');
    if (btnDisp) {
      btnDisp.addEventListener('click', () => {
        showToast('Menghubungi Dispatcher Pos Gate Wonokitri (Saluran Radio 2 & Ext 104)...');
      });
    }

    const btnSop = document.getElementById('btnHelpSopGate');
    if (btnSop) {
      btnSop.addEventListener('click', () => {
        showToast('SOP Gate: 1. Validasi QR, 2. Cocokkan ID rombongan, 3. Beri gelang fisik, 4. Buka turnstile.');
      });
    }
  }
});
