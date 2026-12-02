(() => {
  const STORAGE_KEY = "sunil_tiffin_schedule_v2";
  const CUSTOMER_NAME = "Sunil";
  const DEFAULT_MONEY = 80;
  const BATCH_ORDERS = 10;
  const DEFAULT_PAID = 800;
  const SECRET_CODE = "1651773";

  // DOM Elements
  const rateInlineEls = document.querySelectorAll(".rate-inline");

  const monthFilter = document.getElementById("monthFilter");
  const filterTabs = document.querySelectorAll(".filter-tab");
  const tiffinList = document.getElementById("tiffinList");
  const emptyState = document.getElementById("emptyState");
  const listSubtitle = document.getElementById("listSubtitle");
  const toastEl = document.getElementById("toast");

  const walletStrip = document.getElementById("walletStrip");
  const paidMoneyEl = document.getElementById("paidMoney");
  const cycleProgressText = document.getElementById("cycleProgressText");
  const remainingBalanceEl = document.getElementById("remainingBalance");
  const cycleProgressBar = document.getElementById("cycleProgressBar");
  const openPayModalBtn = document.getElementById("openPayModalBtn");
  const batchAmountInlineEls = document.querySelectorAll(".batch-amount-inline");

  const payModal = document.getElementById("payModal");
  const payModalTitle = document.getElementById("payModalTitle");
  const payModalDesc = document.getElementById("payModalDesc");
  const payModalAlreadyPaid = document.getElementById("payModalAlreadyPaid");
  const payModalUsed = document.getElementById("payModalUsed");
  const payModalRemaining = document.getElementById("payModalRemaining");
  const payModalAmount = document.getElementById("payModalAmount");
  const payModalAfterBalance = document.getElementById("payModalAfterBalance");
  const cancelPayBtn = document.getElementById("cancelPayBtn");
  const confirmPayBtn = document.getElementById("confirmPayBtn");

  const unlockModal = document.getElementById("unlockModal");
  const unlockModalCard = document.getElementById("unlockModalCard");
  const unlockModalTitle = document.getElementById("unlockModalTitle");
  const unlockModalDesc = document.getElementById("unlockModalDesc");
  const unlockForm = document.getElementById("unlockForm");
  const secretCodeInput = document.getElementById("secretCodeInput");
  const toggleSecretBtn = document.getElementById("toggleSecretBtn");
  const unlockError = document.getElementById("unlockError");
  const cancelUnlockBtn = document.getElementById("cancelUnlockBtn");

  // Date helpers (local timezone safe)
  function parseISODate(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  function formatDisplayDate(iso) {
    return parseISODate(iso).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  function formatMonthKey(iso) {
    return iso.slice(0, 7); // YYYY-MM
  }

  function formatMonthLabel(monthKey) {
    const [y, m] = monthKey.split("-").map(Number);
    return new Date(y, m - 1, 1).toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
  }

  // Static schedule dataset stored directly in app.js (01 Dec 2026 to 28 Feb 2027)
  const STATIC_TIFFIN_DATA = [
    { date: "2026-12-01", day: "Tuesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2026-12-02", day: "Wednesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2026-12-03", day: "Thursday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2026-12-04", day: "Friday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2026-12-05", day: "Saturday", name: "Sunil", isLeave: true, status: "leave", locked: false },
    { date: "2026-12-06", day: "Sunday", name: "Sunil", isLeave: true, status: "leave", locked: false },
    { date: "2026-12-07", day: "Monday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2026-12-08", day: "Tuesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2026-12-09", day: "Wednesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2026-12-10", day: "Thursday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2026-12-11", day: "Friday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2026-12-12", day: "Saturday", name: "Sunil", isLeave: true, status: "leave", locked: false },
    { date: "2026-12-13", day: "Sunday", name: "Sunil", isLeave: true, status: "leave", locked: false },
    { date: "2026-12-14", day: "Monday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2026-12-15", day: "Tuesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2026-12-16", day: "Wednesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2026-12-17", day: "Thursday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2026-12-18", day: "Friday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2026-12-19", day: "Saturday", name: "Sunil", isLeave: true, status: "leave", locked: false },
    { date: "2026-12-20", day: "Sunday", name: "Sunil", isLeave: true, status: "leave", locked: false },
    { date: "2026-12-21", day: "Monday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2026-12-22", day: "Tuesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2026-12-23", day: "Wednesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2026-12-24", day: "Thursday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2026-12-25", day: "Friday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2026-12-26", day: "Saturday", name: "Sunil", isLeave: true, status: "leave", locked: false },
    { date: "2026-12-27", day: "Sunday", name: "Sunil", isLeave: true, status: "leave", locked: false },
    { date: "2026-12-28", day: "Monday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2026-12-29", day: "Tuesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2026-12-30", day: "Wednesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2026-12-31", day: "Thursday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-01-01", day: "Friday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-01-02", day: "Saturday", name: "Sunil", isLeave: true, status: "leave", locked: false },
    { date: "2027-01-03", day: "Sunday", name: "Sunil", isLeave: true, status: "leave", locked: false },
    { date: "2027-01-04", day: "Monday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-01-05", day: "Tuesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-01-06", day: "Wednesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-01-07", day: "Thursday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-01-08", day: "Friday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-01-09", day: "Saturday", name: "Sunil", isLeave: true, status: "leave", locked: false },
    { date: "2027-01-10", day: "Sunday", name: "Sunil", isLeave: true, status: "leave", locked: false },
    { date: "2027-01-11", day: "Monday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-01-12", day: "Tuesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-01-13", day: "Wednesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-01-14", day: "Thursday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-01-15", day: "Friday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-01-16", day: "Saturday", name: "Sunil", isLeave: true, status: "leave", locked: false },
    { date: "2027-01-17", day: "Sunday", name: "Sunil", isLeave: true, status: "leave", locked: false },
    { date: "2027-01-18", day: "Monday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-01-19", day: "Tuesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-01-20", day: "Wednesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-01-21", day: "Thursday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-01-22", day: "Friday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-01-23", day: "Saturday", name: "Sunil", isLeave: true, status: "leave", locked: false },
    { date: "2027-01-24", day: "Sunday", name: "Sunil", isLeave: true, status: "leave", locked: false },
    { date: "2027-01-25", day: "Monday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-01-26", day: "Tuesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-01-27", day: "Wednesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-01-28", day: "Thursday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-01-29", day: "Friday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-01-30", day: "Saturday", name: "Sunil", isLeave: true, status: "leave", locked: false },
    { date: "2027-01-31", day: "Sunday", name: "Sunil", isLeave: true, status: "leave", locked: false },
    { date: "2027-02-01", day: "Monday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-02-02", day: "Tuesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-02-03", day: "Wednesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-02-04", day: "Thursday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-02-05", day: "Friday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-02-06", day: "Saturday", name: "Sunil", isLeave: true, status: "leave", locked: false },
    { date: "2027-02-07", day: "Sunday", name: "Sunil", isLeave: true, status: "leave", locked: false },
    { date: "2027-02-08", day: "Monday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-02-09", day: "Tuesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-02-10", day: "Wednesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-02-11", day: "Thursday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-02-12", day: "Friday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-02-13", day: "Saturday", name: "Sunil", isLeave: true, status: "leave", locked: false },
    { date: "2027-02-14", day: "Sunday", name: "Sunil", isLeave: true, status: "leave", locked: false },
    { date: "2027-02-15", day: "Monday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-02-16", day: "Tuesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-02-17", day: "Wednesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-02-18", day: "Thursday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-02-19", day: "Friday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-02-20", day: "Saturday", name: "Sunil", isLeave: true, status: "leave", locked: false },
    { date: "2027-02-21", day: "Sunday", name: "Sunil", isLeave: true, status: "leave", locked: false },
    { date: "2027-02-22", day: "Monday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-02-23", day: "Tuesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-02-24", day: "Wednesday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-02-25", day: "Thursday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-02-26", day: "Friday", name: "Sunil", isLeave: false, status: "not-ordered", locked: false },
    { date: "2027-02-27", day: "Saturday", name: "Sunil", isLeave: true, status: "leave", locked: false },
    { date: "2027-02-28", day: "Sunday", name: "Sunil", isLeave: true, status: "leave", locked: false },
  ];

  // Merge static file data with saved localStorage overrides
  function buildStaticSchedule(savedByDate = {}, lockedByDate = {}) {
    return STATIC_TIFFIN_DATA.map((entry) => {
      const leave = Boolean(entry.isLeave);
      let savedStatus = entry.status;

      if (leave) {
        savedStatus = "leave";
      } else if (
        savedByDate[entry.date] === "ordered" ||
        savedByDate[entry.date] === "not-ordered" ||
        savedByDate[entry.date] === "leave"
      ) {
        savedStatus = savedByDate[entry.date];
      }

      const isLocked = !leave && (lockedByDate[entry.date] !== undefined ? Boolean(lockedByDate[entry.date]) : Boolean(entry.locked));

      return {
        date: entry.date,
        monthKey: formatMonthKey(entry.date),
        name: entry.name || CUSTOMER_NAME,
        day: entry.day,
        isLeave: leave,
        locked: isLocked,
        savedStatus,
        draftStatus: savedStatus,
      };
    });
  }

  function loadState() {
    let money = DEFAULT_MONEY;
    let totalPaid = DEFAULT_PAID;
    let savedByDate = {};
    let lockedByDate = {};

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Number(parsed.money) > 0) {
          money = Number(parsed.money);
        }
        if (parsed && Number(parsed.totalPaid) >= 0 && parsed.totalPaid !== undefined) {
          totalPaid = Number(parsed.totalPaid);
        }
        if (parsed && parsed.statuses && typeof parsed.statuses === "object") {
          savedByDate = parsed.statuses;
        }
        if (parsed && parsed.locked && typeof parsed.locked === "object") {
          lockedByDate = parsed.locked;
        }
      }
    } catch {
      // Fall back to static defaults
    }

    return {
      money,
      totalPaid,
      rows: buildStaticSchedule(savedByDate, lockedByDate),
    };
  }

  function saveState() {
    const statuses = {};
    const locked = {};
    state.rows.forEach((row) => {
      if (!row.isLeave) {
        statuses[row.date] = row.savedStatus;
        if (row.locked) {
          locked[row.date] = true;
        }
      }
    });

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          money: state.money,
          totalPaid: state.totalPaid,
          statuses,
          locked,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }

  // App State
  let state = loadState();
  let activeFilter = "all";
  let activeMonth = "all";
  let lastUpdatedDate = null;
  let pendingUnlockTarget = null; // { type: 'row', row } | { type: 'reset' }
  let pendingPaymentRow = null;
  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2300);
  }

  function getBatchAmount() {
    return BATCH_ORDERS * state.money;
  }

  function getWalletMetrics() {
    const orderedCount = state.rows.filter((r) => !r.isLeave && r.savedStatus === "ordered").length;
    const usedAmount = orderedCount * state.money;
    const remainingBalance = state.totalPaid - usedAmount;
    const batchAmount = getBatchAmount();

    let usedInCycle = 0;
    if (remainingBalance <= 0) {
      usedInCycle = BATCH_ORDERS;
    } else {
      const ordersLeft = Math.floor(remainingBalance / state.money);
      usedInCycle = Math.max(0, Math.min(BATCH_ORDERS, BATCH_ORDERS - (ordersLeft % BATCH_ORDERS || (ordersLeft >= BATCH_ORDERS ? BATCH_ORDERS : 0))));
      if (ordersLeft > 0 && ordersLeft % BATCH_ORDERS === 0) {
        usedInCycle = 0;
      }
    }

    return {
      orderedCount,
      usedAmount,
      remainingBalance,
      batchAmount,
      usedInCycle,
    };
  }

  function syncRateUI() {
    rateInlineEls.forEach((el) => {
      el.textContent = state.money;
    });
    const batch = getBatchAmount();
    batchAmountInlineEls.forEach((el) => {
      el.textContent = batch;
    });
  }

  function populateMonthFilter() {
    const months = [...new Set(state.rows.map((r) => r.monthKey))];
    monthFilter.innerHTML = `<option value="all">All 3 Months (${state.rows.length} days)</option>`;
    months.forEach((key) => {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = formatMonthLabel(key);
      monthFilter.appendChild(opt);
    });
    monthFilter.value = activeMonth;
  }

  function renderSummary() {
    const { remainingBalance, batchAmount, usedInCycle } = getWalletMetrics();

    paidMoneyEl.textContent = `₹${state.totalPaid.toLocaleString("en-IN")}`;
    cycleProgressText.textContent = `${usedInCycle} / ${BATCH_ORDERS} orders`;
    remainingBalanceEl.textContent = `₹${Math.max(0, remainingBalance).toLocaleString("en-IN")}`;
    cycleProgressBar.style.width = `${(usedInCycle / BATCH_ORDERS) * 100}%`;

    const isZeroOrLow = remainingBalance <= 0;
    walletStrip.classList.toggle("is-zero", isZeroOrLow);
    openPayModalBtn.classList.toggle("needs-payment", isZeroOrLow);
    openPayModalBtn.textContent = `Pay ₹${batchAmount}`;
  }

  function getFilteredRows() {
    return state.rows.filter((row) => {
      if (activeMonth !== "all" && row.monthKey !== activeMonth) {
        return false;
      }
      if (activeFilter === "ordered") return row.savedStatus === "ordered";
      if (activeFilter === "not-ordered") return row.savedStatus === "not-ordered";
      if (activeFilter === "leave") return row.isLeave || row.savedStatus === "leave";
      return true;
    });
  }

  function openUnlockModal(target) {
    pendingUnlockTarget = target;
    secretCodeInput.value = "";
    secretCodeInput.type = "password";
    toggleSecretBtn.textContent = "👁";
    unlockError.classList.add("hidden");
    unlockError.textContent = "";

    if (target.type === "reset") {
      unlockModalTitle.textContent = "Reset Locked Schedule";
      unlockModalDesc.textContent = "Enter secret number (12th roll number) to reset all rows.";
    } else {
      unlockModalTitle.textContent = `Unlock ${formatDisplayDate(target.row.date)}`;
      unlockModalDesc.textContent = `Enter secret number (12th roll number) to unlock ${target.row.day}'s row.`;
    }

    unlockModal.classList.remove("hidden");
    setTimeout(() => secretCodeInput.focus(), 40);
  }

  function closeUnlockModal() {
    pendingUnlockTarget = null;
    unlockModal.classList.add("hidden");
    unlockModalCard.classList.remove("shake");
  }

  function openPayModal(pendingRow = null) {
    pendingPaymentRow = pendingRow;
    const { orderedCount, usedAmount, remainingBalance, batchAmount } = getWalletMetrics();
    const pendingDeduction = pendingRow ? state.money : 0;
    const afterBalance = Math.max(0, remainingBalance + batchAmount - pendingDeduction);

    payModalTitle.textContent = `Please Pay ₹${batchAmount}`;
    payModalDesc.textContent = pendingRow
      ? `Your balance is ₹${Math.max(0, remainingBalance)}. Please pay ₹${batchAmount} to confirm ${formatDisplayDate(pendingRow.date)}'s order.`
      : `${orderedCount} orders completed! Remaining balance is ₹${Math.max(0, remainingBalance)}. Please pay ₹${batchAmount} for the next ${BATCH_ORDERS} orders.`;

    payModalAlreadyPaid.textContent = `₹${state.totalPaid.toLocaleString("en-IN")}`;
    payModalUsed.textContent = `₹${usedAmount.toLocaleString("en-IN")} (${orderedCount} orders)`;
    payModalRemaining.textContent = `₹${Math.max(0, remainingBalance).toLocaleString("en-IN")}`;
    payModalRemaining.classList.toggle("text-danger", remainingBalance <= 0);
    payModalAmount.textContent = `₹${batchAmount.toLocaleString("en-IN")}`;
    payModalAfterBalance.textContent = `₹${afterBalance.toLocaleString("en-IN")}`;
    confirmPayBtn.textContent = `Pay ₹${batchAmount} Now`;

    payModal.classList.remove("hidden");
  }

  function closePayModal() {
    pendingPaymentRow = null;
    payModal.classList.add("hidden");
  }

  function commitRowUpdate(row) {
    if (row.isLeave || row.locked) return;

    const nextStatus =
      row.draftStatus !== row.savedStatus
        ? row.draftStatus
        : row.savedStatus === "ordered"
          ? "not-ordered"
          : "ordered";

    const addingNewOrder = row.savedStatus !== "ordered" && nextStatus === "ordered";
    if (addingNewOrder) {
      const { remainingBalance } = getWalletMetrics();
      if (remainingBalance < state.money) {
        row.draftStatus = "ordered";
        openPayModal(row);
        return;
      }
    }

    row.savedStatus = nextStatus;
    row.draftStatus = nextStatus;
    row.locked = true;
    lastUpdatedDate = row.date;
    saveState();
    renderSummary();
    renderList();

    const statusLabel =
      row.savedStatus === "ordered"
        ? `Ordered (₹${state.money})`
        : row.savedStatus === "leave"
          ? "Leave (₹0)"
          : "Not Ordered (₹0)";
    showToast(`Updated & locked ${formatDisplayDate(row.date)} (${row.day}): ${statusLabel}`);

    if (addingNewOrder) {
      const { remainingBalance } = getWalletMetrics();
      if (remainingBalance === 0) {
        setTimeout(() => openPayModal(null), 260);
      }
    }
  }

  function renderList() {
    const filtered = getFilteredRows();
    const firstDate = state.rows[0]?.date;
    const lastDate = state.rows[state.rows.length - 1]?.date;
    const leaveDays = state.rows.filter((r) => r.isLeave || r.savedStatus === "leave").length;

    listSubtitle.textContent =
      firstDate && lastDate
        ? `${formatDisplayDate(firstDate)} to ${formatDisplayDate(lastDate)} • Showing ${filtered.length} of ${state.rows.length} days (${leaveDays} leave days)`
        : "No dates scheduled";

    tiffinList.innerHTML = "";

    if (filtered.length === 0) {
      emptyState.classList.remove("hidden");
      return;
    }

    emptyState.classList.add("hidden");

    filtered.forEach((row, index) => {
      const li = document.createElement("li");
      const isDirty = !row.isLeave && !row.locked && row.draftStatus !== row.savedStatus;

      const displayStatus = row.isLeave ? "leave" : row.draftStatus;
      const rowMoney = displayStatus === "ordered" ? state.money : 0;

      li.className = "tiffin-row";
      if (row.isLeave || displayStatus === "leave") li.classList.add("row-leave");
      if (!row.isLeave && row.locked) li.classList.add("row-locked");
      if (isDirty) li.classList.add("row-dirty");
      if (lastUpdatedDate === row.date) li.classList.add("row-updated");
      li.style.animationDelay = `${Math.min(index * 0.015, 0.25)}s`;

      const statusHtml = row.isLeave
        ? `<span class="leave-pill"><span class="dot dot-slate"></span>Leave</span>`
        : `
          <div class="status-segment ${row.locked ? "is-locked" : ""}" role="group" aria-label="Select tiffin status for ${row.date}">
            <button type="button" class="seg-btn ${displayStatus === "ordered" ? "active-ordered" : ""}" data-choice="ordered" ${row.locked ? "disabled" : ""}>
              <span class="dot dot-green"></span>Ordered
            </button>
            <button type="button" class="seg-btn ${displayStatus === "not-ordered" ? "active-not-ordered" : ""}" data-choice="not-ordered" ${row.locked ? "disabled" : ""}>
              <span class="dot dot-red"></span>Not Ordered
            </button>
            <button type="button" class="seg-btn ${displayStatus === "leave" ? "active-leave" : ""}" data-choice="leave" ${row.locked ? "disabled" : ""}>
              <span class="dot dot-slate"></span>Leave
            </button>
          </div>
        `;

      let actionHtml = "";
      if (row.isLeave) {
        actionHtml = `<span class="locked-badge" title="Saturday & Sunday are leave days and cannot be updated">🔒 Leave</span>`;
      } else if (row.locked) {
        actionHtml = `<button type="button" class="unlock-btn" title="Row locked after update. Click to unlock with secret number.">🔒 Unlock</button>`;
      } else {
        actionHtml = `<button type="button" class="update-btn ${isDirty ? "is-dirty" : ""}">${isDirty ? "Save Update" : "Update"}</button>`;
      }

      li.innerHTML = `
        <div class="cell-name">
          <span class="avatar-badge">S</span>
          <span>${row.name}</span>
        </div>
        <div class="cell-date">${formatDisplayDate(row.date)}</div>
        <div class="cell-day">${row.day}</div>
        <div class="cell-status">${statusHtml}</div>
        <div class="cell-money ${displayStatus === "ordered" ? "paid" : "zero"}">₹${rowMoney}</div>
        <div class="cell-action">${actionHtml}</div>
      `;

      if (!row.isLeave) {
        if (row.locked) {
          const unlockBtn = li.querySelector(".unlock-btn");
          unlockBtn.addEventListener("click", () => openUnlockModal({ type: "row", row }));
        } else {
          const segButtons = li.querySelectorAll(".seg-btn");
          segButtons.forEach((btn) => {
            btn.addEventListener("click", () => {
              row.draftStatus = btn.dataset.choice;
              lastUpdatedDate = null;
              renderList();
            });
          });

          const updateBtn = li.querySelector(".update-btn");
          updateBtn.addEventListener("click", () => commitRowUpdate(row));
        }
      }

      tiffinList.appendChild(li);
    });

    lastUpdatedDate = null;
  }

  function renderAll() {
    syncRateUI();
    renderSummary();
    renderList();
  }

  // Event Listeners
  monthFilter.addEventListener("change", () => {
    activeMonth = monthFilter.value;
    renderList();
  });

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      filterTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      activeFilter = tab.dataset.filter;
      renderList();
    });
  });

  openPayModalBtn.addEventListener("click", () => openPayModal(null));
  cancelPayBtn.addEventListener("click", closePayModal);

  payModal.addEventListener("click", (e) => {
    if (e.target === payModal) {
      closePayModal();
    }
  });

  confirmPayBtn.addEventListener("click", () => {
    const batchAmount = getBatchAmount();
    state.totalPaid += batchAmount;

    if (pendingPaymentRow && !pendingPaymentRow.isLeave && !pendingPaymentRow.locked) {
      pendingPaymentRow.savedStatus = "ordered";
      pendingPaymentRow.draftStatus = "ordered";
      pendingPaymentRow.locked = true;
      lastUpdatedDate = pendingPaymentRow.date;
    }

    const paidDate = pendingPaymentRow ? formatDisplayDate(pendingPaymentRow.date) : null;
    saveState();
    closePayModal();
    renderSummary();
    renderList();

    const { remainingBalance } = getWalletMetrics();
    showToast(
      paidDate
        ? `Paid ₹${batchAmount} & ordered ${paidDate}! Balance: ₹${remainingBalance}`
        : `Paid ₹${batchAmount}! Remaining balance is now ₹${remainingBalance}`
    );
  });

  toggleSecretBtn.addEventListener("click", () => {
    const isPassword = secretCodeInput.type === "password";
    secretCodeInput.type = isPassword ? "text" : "password";
    toggleSecretBtn.textContent = isPassword ? "🙈" : "👁";
    secretCodeInput.focus();
  });

  cancelUnlockBtn.addEventListener("click", closeUnlockModal);

  unlockModal.addEventListener("click", (e) => {
    if (e.target === unlockModal) {
      closeUnlockModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!unlockModal.classList.contains("hidden")) {
        closeUnlockModal();
      }
      if (!payModal.classList.contains("hidden")) {
        closePayModal();
      }
    }
  });

  unlockForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!pendingUnlockTarget) return;

    const entered = secretCodeInput.value.trim();
    if (entered !== SECRET_CODE) {
      unlockError.textContent = "Incorrect secret number. Please enter your 12th roll number.";
      unlockError.classList.remove("hidden");
      unlockModalCard.classList.remove("shake");
      void unlockModalCard.offsetWidth;
      unlockModalCard.classList.add("shake");
      secretCodeInput.select();
      return;
    }

    const { row } = pendingUnlockTarget;
    row.locked = false;
    row.draftStatus = row.savedStatus;
    saveState();
    closeUnlockModal();
    renderList();
    showToast(`Unlocked ${formatDisplayDate(row.date)} (${row.day}) — you can update it now`);
  });

  // Initialize
  populateMonthFilter();
  renderAll();
})();
