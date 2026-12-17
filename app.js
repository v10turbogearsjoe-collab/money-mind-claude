/* Money Mind — app.js: shared by both editions (multi at root, company in /company/).
   Extracted verbatim from the HTML pages; edit here once, both editions update. */
// 1. INITIAL DATA: Business Templates (Trading, Service, Manufacturing)
const BUSINESS_TEMPLATES = {
    trading: {
        label: 'Trading Company',
        companyName: 'Horizon Trading & Supplies Co.',
        tagline: 'Trading Enterprise — Multi-Step Income Statement & Perpetual Inventory Cycle',
        accounts: [
            { code: '101', name: 'Cash & Bank', category: 'Assets', subCategory: 'Current Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '102', name: 'Accounts Receivable', category: 'Assets', subCategory: 'Current Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '103', name: 'Merchandise Inventory', category: 'Assets', subCategory: 'Current Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '104', name: 'Furniture & Equipment', category: 'Assets', subCategory: 'Fixed Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '201', name: 'Accounts Payable', category: 'Liabilities', subCategory: 'Current Liabilities', normalBalance: 'Credit', statement: 'Balance Sheet' },
            { code: '202', name: 'Accrued Expenses', category: 'Liabilities', subCategory: 'Current Liabilities', normalBalance: 'Credit', statement: 'Balance Sheet' },
            { code: '301', name: 'Share Capital', category: 'Equity', subCategory: 'Shareholders Equity', normalBalance: 'Credit', statement: 'Balance Sheet' },
            { code: '401', name: 'Sales Revenue', category: 'Revenue', subCategory: 'Operating Revenue', normalBalance: 'Credit', statement: 'Income Statement' },
            { code: '501', name: 'Cost of Goods Sold', category: 'Expenses', subCategory: 'Cost of Goods Sold', normalBalance: 'Debit', statement: 'Income Statement' },
            { code: '502', name: 'Salaries & Wages Expense', category: 'Expenses', subCategory: 'Operating Expenses', normalBalance: 'Debit', statement: 'Income Statement' },
            { code: '503', name: 'Rent & Utilities Expense', category: 'Expenses', subCategory: 'Operating Expenses', normalBalance: 'Debit', statement: 'Income Statement' },
            { code: '504', name: 'Marketing & Admin Expense', category: 'Expenses', subCategory: 'Operating Expenses', normalBalance: 'Debit', statement: 'Income Statement' }
        ],
        entries: [
            { id: 'JV-001', date: '2025-01-01', description: 'Initial capital deposit into company bank account', lines: [{ accountCode: '101', debit: 500000, credit: 0, note: 'Bank deposit' }, { accountCode: '301', debit: 0, credit: 500000, note: 'Issued share capital' }] },
            { id: 'JV-002', date: '2025-01-03', description: 'Purchased office furniture and computer equipment in cash', lines: [{ accountCode: '104', debit: 85000, credit: 0, note: 'Office equipment' }, { accountCode: '101', debit: 0, credit: 85000, note: 'Cash payment' }] },
            { id: 'JV-003', date: '2025-01-05', description: 'Purchased merchandise inventory on credit from suppliers', lines: [{ accountCode: '103', debit: 120000, credit: 0, note: 'Inventory restock' }, { accountCode: '201', debit: 0, credit: 120000, note: 'Payable to vendors' }] },
            { id: 'JV-004', date: '2025-01-10', description: 'Cash sales collected during first half of the month', lines: [{ accountCode: '101', debit: 145000, credit: 0, note: 'Cash receipts' }, { accountCode: '401', debit: 0, credit: 145000, note: 'Cash sales' }] },
            { id: 'JV-005', date: '2025-01-15', description: 'Credit sales billed to corporate customers', lines: [{ accountCode: '102', debit: 95000, credit: 0, note: 'Customer invoices' }, { accountCode: '401', debit: 0, credit: 95000, note: 'Credit sales' }] },
            { id: 'JV-006', date: '2025-01-18', description: 'Recorded cost of goods sold and inventory reduction', lines: [{ accountCode: '501', debit: 82000, credit: 0, note: 'COGS recognition' }, { accountCode: '103', debit: 0, credit: 82000, note: 'Inventory issued' }] },
            { id: 'JV-007', date: '2025-01-22', description: 'Partial settlement of supplier accounts payable', lines: [{ accountCode: '201', debit: 50000, credit: 0, note: 'Vendor payment' }, { accountCode: '101', debit: 0, credit: 50000, note: 'Wire transfer' }] },
            { id: 'JV-008', date: '2025-01-25', description: 'Paid January staff salaries and wages', lines: [{ accountCode: '502', debit: 38000, credit: 0, note: 'January payroll' }, { accountCode: '101', debit: 0, credit: 38000, note: 'Bank disbursement' }] },
            { id: 'JV-009', date: '2025-01-28', description: 'Paid office rent, electricity, and internet bills', lines: [{ accountCode: '503', debit: 15000, credit: 0, note: 'Rent & utilities' }, { accountCode: '101', debit: 0, credit: 15000, note: 'Cash payment' }] },
            { id: 'JV-010', date: '2025-01-30', description: 'Paid digital marketing campaign and administrative expenses', lines: [{ accountCode: '504', debit: 12000, credit: 0, note: 'Marketing & admin' }, { accountCode: '101', debit: 0, credit: 12000, note: 'Cash payment' }] }
        ]
    },
    service: {
        label: 'Service Company',
        companyName: 'Apex Consulting & Digital Services',
        tagline: 'Service Enterprise — Single-Step Income Statement & Client Billing Cycle',
        accounts: [
            { code: '101', name: 'Cash & Bank', category: 'Assets', subCategory: 'Current Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '102', name: 'Accounts Receivable (Clients)', category: 'Assets', subCategory: 'Current Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '103', name: 'Prepaid Expenses', category: 'Assets', subCategory: 'Current Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '104', name: 'Computers & Office Equipment', category: 'Assets', subCategory: 'Fixed Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '201', name: 'Accounts Payable', category: 'Liabilities', subCategory: 'Current Liabilities', normalBalance: 'Credit', statement: 'Balance Sheet' },
            { code: '202', name: 'Unearned Service Revenue', category: 'Liabilities', subCategory: 'Current Liabilities', normalBalance: 'Credit', statement: 'Balance Sheet' },
            { code: '301', name: 'Share Capital', category: 'Equity', subCategory: 'Shareholders Equity', normalBalance: 'Credit', statement: 'Balance Sheet' },
            { code: '401', name: 'Consulting & Service Revenue', category: 'Revenue', subCategory: 'Operating Revenue', normalBalance: 'Credit', statement: 'Income Statement' },
            { code: '402', name: 'Annual Support Retainers', category: 'Revenue', subCategory: 'Operating Revenue', normalBalance: 'Credit', statement: 'Income Statement' },
            { code: '501', name: 'Professional & Staff Salaries', category: 'Expenses', subCategory: 'Operating Expenses', normalBalance: 'Debit', statement: 'Income Statement' },
            { code: '502', name: 'Cloud Hosting & Software Licenses', category: 'Expenses', subCategory: 'Operating Expenses', normalBalance: 'Debit', statement: 'Income Statement' },
            { code: '503', name: 'Office Rent & Utilities', category: 'Expenses', subCategory: 'Operating Expenses', normalBalance: 'Debit', statement: 'Income Statement' },
            { code: '504', name: 'Marketing & Business Development', category: 'Expenses', subCategory: 'Operating Expenses', normalBalance: 'Debit', statement: 'Income Statement' }
        ],
        entries: [
            { id: 'JV-001', date: '2025-01-01', description: 'Initial capital deposit into company bank account', lines: [{ accountCode: '101', debit: 300000, credit: 0, note: 'Bank deposit' }, { accountCode: '301', debit: 0, credit: 300000, note: 'Issued capital' }] },
            { id: 'JV-002', date: '2025-01-04', description: 'Purchased workstations and servers in cash', lines: [{ accountCode: '104', debit: 60000, credit: 0, note: 'IT equipment' }, { accountCode: '101', debit: 0, credit: 60000, note: 'Bank transfer' }] },
            { id: 'JV-003', date: '2025-01-08', description: 'Collected cash consulting fees from clients', lines: [{ accountCode: '101', debit: 135000, credit: 0, note: 'Client receipts' }, { accountCode: '401', debit: 0, credit: 135000, note: 'Consulting fees' }] },
            { id: 'JV-004', date: '2025-01-12', description: 'Billed corporate clients for annual support retainers', lines: [{ accountCode: '102', debit: 85000, credit: 0, note: 'Client invoices' }, { accountCode: '402', debit: 0, credit: 85000, note: 'Support retainers' }] },
            { id: 'JV-005', date: '2025-01-16', description: 'Received advance retainer deposit for upcoming project', lines: [{ accountCode: '101', debit: 40000, credit: 0, note: 'Advance payment' }, { accountCode: '202', debit: 0, credit: 40000, note: 'Unearned revenue' }] },
            { id: 'JV-006', date: '2025-01-22', description: 'Paid cloud servers and enterprise software subscriptions', lines: [{ accountCode: '502', debit: 18000, credit: 0, note: 'Cloud & SaaS' }, { accountCode: '101', debit: 0, credit: 18000, note: 'Bank payment' }] },
            { id: 'JV-007', date: '2025-01-26', description: 'Paid consultants and staff monthly salaries', lines: [{ accountCode: '501', debit: 72000, credit: 0, note: 'January payroll' }, { accountCode: '101', debit: 0, credit: 72000, note: 'Bank payroll' }] },
            { id: 'JV-008', date: '2025-01-29', description: 'Paid office rent, utilities, and marketing campaigns', lines: [{ accountCode: '503', debit: 14000, credit: 0, note: 'Rent & utilities' }, { accountCode: '504', debit: 11000, credit: 0, note: 'Marketing' }, { accountCode: '101', debit: 0, credit: 25000, note: 'Bank disbursement' }] }
        ]
    },
    manufacturing: {
        label: 'Manufacturing Company',
        companyName: 'Delta Industrial Manufacturing Co.',
        tagline: 'Industrial Enterprise — Multi-Step Income Statement & Production Inventory Cycle',
        accounts: [
            { code: '101', name: 'Cash & Bank', category: 'Assets', subCategory: 'Current Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '102', name: 'Accounts Receivable', category: 'Assets', subCategory: 'Current Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '103', name: 'Raw Materials Inventory', category: 'Assets', subCategory: 'Current Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '104', name: 'Work-in-Process (WIP) Inventory', category: 'Assets', subCategory: 'Current Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '105', name: 'Finished Goods Inventory', category: 'Assets', subCategory: 'Current Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '106', name: 'Factory Machinery & Equipment', category: 'Assets', subCategory: 'Fixed Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '201', name: 'Accounts Payable (Suppliers)', category: 'Liabilities', subCategory: 'Current Liabilities', normalBalance: 'Credit', statement: 'Balance Sheet' },
            { code: '301', name: 'Share Capital', category: 'Equity', subCategory: 'Shareholders Equity', normalBalance: 'Credit', statement: 'Balance Sheet' },
            { code: '401', name: 'Manufactured Goods Sales', category: 'Revenue', subCategory: 'Operating Revenue', normalBalance: 'Credit', statement: 'Income Statement' },
            { code: '501', name: 'Cost of Goods Sold (COGS)', category: 'Expenses', subCategory: 'Cost of Goods Sold', normalBalance: 'Debit', statement: 'Income Statement' },
            { code: '502', name: 'Admin & Selling Salaries', category: 'Expenses', subCategory: 'Operating Expenses', normalBalance: 'Debit', statement: 'Income Statement' },
            { code: '503', name: 'Head Office Rent & Utilities', category: 'Expenses', subCategory: 'Operating Expenses', normalBalance: 'Debit', statement: 'Income Statement' }
        ],
        entries: [
            { id: 'JV-001', date: '2025-01-01', description: 'Initial industrial share capital deposited', lines: [{ accountCode: '101', debit: 900000, credit: 0, note: 'Capital deposit' }, { accountCode: '301', debit: 0, credit: 900000, note: 'Share capital' }] },
            { id: 'JV-002', date: '2025-01-03', description: 'Purchased production line machinery', lines: [{ accountCode: '106', debit: 350000, credit: 0, note: 'Production machinery' }, { accountCode: '101', debit: 0, credit: 350000, note: 'Bank transfer' }] },
            { id: 'JV-003', date: '2025-01-06', description: 'Purchased raw materials on credit', lines: [{ accountCode: '103', debit: 180000, credit: 0, note: 'Raw materials' }, { accountCode: '201', debit: 0, credit: 180000, note: 'Vendor payable' }] },
            { id: 'JV-004', date: '2025-01-10', description: 'Issued raw materials & direct factory labor to WIP production', lines: [{ accountCode: '104', debit: 165000, credit: 0, note: 'WIP production' }, { accountCode: '103', debit: 0, credit: 115000, note: 'Materials issued' }, { accountCode: '101', debit: 0, credit: 50000, note: 'Direct factory wages' }] },
            { id: 'JV-005', date: '2025-01-15', description: 'Completed production transferred from WIP to Finished Goods', lines: [{ accountCode: '105', debit: 140000, credit: 0, note: 'Finished goods' }, { accountCode: '104', debit: 0, credit: 140000, note: 'Completed batches' }] },
            { id: 'JV-006', date: '2025-01-20', description: 'Sold finished goods to distributors', lines: [{ accountCode: '101', debit: 190000, credit: 0, note: 'Cash collection' }, { accountCode: '102', debit: 110000, credit: 0, note: 'Credit invoices' }, { accountCode: '401', debit: 0, credit: 300000, note: 'Product sales' }] },
            { id: 'JV-007', date: '2025-01-21', description: 'Recognized COGS for delivered finished goods', lines: [{ accountCode: '501', debit: 110000, credit: 0, note: 'COGS' }, { accountCode: '105', debit: 0, credit: 110000, note: 'Finished goods shipped' }] },
            { id: 'JV-008', date: '2025-01-28', description: 'Paid admin salaries and head office utilities', lines: [{ accountCode: '502', debit: 42000, credit: 0, note: 'Admin salaries' }, { accountCode: '503', debit: 18000, credit: 0, note: 'Office utilities' }, { accountCode: '101', debit: 0, credit: 60000, note: 'Bank payment' }] }
        ]
    }
};

const DEFAULT_ACCOUNTS = BUSINESS_TEMPLATES.trading.accounts;
const DEFAULT_ENTRIES = BUSINESS_TEMPLATES.trading.entries;

// State Variables
let businessType = 'trading';
let companyInfo = {
    name: BUSINESS_TEMPLATES.trading.companyName,
    tagline: BUSINESS_TEMPLATES.trading.tagline
};
let accounts = [];
let entries = [];
// Each company type keeps its own books. Switching type saves the
// current books here and restores the target type's books as they
// were left, instead of wiping everything back to sample data.
let booksByType = {};
let revExpTrendChartInstance = null;
let assetsLiabTrendChartInstance = null;
let incomeChartInstance = null;
let balanceChartInstance = null;

// Storage Keys
const STORAGE_KEYS = {
    BIZ_TYPE: 'erp_lite_en_biztype_v1',
    COMPANY: 'erp_lite_en_company_v1',
    ACCOUNTS: 'erp_lite_en_accounts_v1',
    ENTRIES: 'erp_lite_en_entries_v1',
    BOOKS: 'erp_lite_en_books_v1'
};

// Utility: Format Number with 2 decimals and thousands separator
        // Escape user-entered text before it goes into innerHTML (stored-XSS guard).
const escCode = v => String(v ?? '').replace(/[^A-Za-z0-9_-]/g, '');
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function formatMoney(num) {
    const val = Number(num) || 0;
    return val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Utility: Show Toast Notification
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    const bgClass = type === 'success' ? 'bg-emerald-600' : (type === 'error' ? 'bg-rose-600' : 'bg-navy-800');
    const icon = type === 'success' ? 'fa-circle-check' : (type === 'error' ? 'fa-circle-exclamation' : 'fa-circle-info');

    toast.className = `${bgClass} text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-sm font-bold transform transition-all duration-300 translate-y-2 opacity-0 pointer-events-auto`;
    toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${esc(message)}</span>`;
    container.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.remove('translate-y-2', 'opacity-0');
    });

    setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-2');
        setTimeout(() => toast.remove(), 300);
    }, 3200);
}

// Utility: Custom Confirmation Modal
function showConfirmModal(title, message, onConfirm) {
    const modal = document.getElementById('confirm-modal');
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-message').textContent = message;

    modal.classList.remove('hidden');
    modal.classList.add('flex');

    const confirmBtn = document.getElementById('modal-confirm');
    const cancelBtn = document.getElementById('modal-cancel');

    const cleanup = () => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        confirmBtn.onclick = null;
        cancelBtn.onclick = null;
    };

    cancelBtn.onclick = cleanup;
    confirmBtn.onclick = () => {
        cleanup();
        onConfirm();
    };
}

// Load Data from LocalStorage or Seed Defaults
function loadSystemData() {
    try {
        const savedBiz = localStorage.getItem(STORAGE_KEYS.BIZ_TYPE);
        const savedCompany = localStorage.getItem(STORAGE_KEYS.COMPANY);
        const savedAcc = localStorage.getItem(STORAGE_KEYS.ACCOUNTS);
        const savedEnt = localStorage.getItem(STORAGE_KEYS.ENTRIES);
        const savedBooks = localStorage.getItem(STORAGE_KEYS.BOOKS);

        if (savedBiz && BUSINESS_TEMPLATES[savedBiz]) businessType = savedBiz;
        if (savedCompany) companyInfo = JSON.parse(savedCompany);
        accounts = savedAcc ? JSON.parse(savedAcc) : JSON.parse(JSON.stringify(DEFAULT_ACCOUNTS));
        entries = savedEnt ? JSON.parse(savedEnt) : JSON.parse(JSON.stringify(DEFAULT_ENTRIES));
        booksByType = savedBooks ? JSON.parse(savedBooks) : {};
        if (!booksByType[businessType]) {
            booksByType[businessType] = JSON.parse(JSON.stringify({ companyInfo, accounts, entries }));
        }
    } catch (e) {
        console.error('Error reading localStorage:', e);
        accounts = JSON.parse(JSON.stringify(DEFAULT_ACCOUNTS));
        entries = JSON.parse(JSON.stringify(DEFAULT_ENTRIES));
    }
    updateBusinessTemplateButtons();
    applyCompanyInfoToUI();
}

function saveSystemData() {
    // Keep this type's books snapshot current so switching away
    // and back restores them exactly as left.
    booksByType[businessType] = JSON.parse(JSON.stringify({ companyInfo, accounts, entries }));
    try {
        localStorage.setItem(STORAGE_KEYS.BIZ_TYPE, businessType);
        localStorage.setItem(STORAGE_KEYS.COMPANY, JSON.stringify(companyInfo));
        localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));
        localStorage.setItem(STORAGE_KEYS.ENTRIES, JSON.stringify(entries));
        localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(booksByType));
        localStorage.setItem('mm_last_save', String(Date.now()));
    } catch (e) {
        console.error('Error saving to localStorage:', e);
    }
    pushToCloud();
}


// =====================================================================
// BUSINESS MODEL SWITCHER
// =====================================================================
function updateBusinessTemplateButtons() {
    ['trading', 'service', 'manufacturing'].forEach(type => {
        const btn = document.getElementById(`btn-tpl-${type}`);
        if (!btn) return;
        if (type === businessType) {
            btn.className = 'px-2.5 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1.5 bg-emerald-500 text-white shadow-sm';
        } else {
            btn.className = 'px-2.5 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1.5 text-slate-200 hover:text-white';
        }
    });
}

// Books coming back from the cloud may have arrays stored as
// objects; normalize them before use.
function normalizeBook(book) {
    const toArr = v => Array.isArray(v) ? v : (v && typeof v === 'object' ? Object.values(v) : []);
    return {
        companyInfo: book.companyInfo || companyInfo,
        accounts: toArr(book.accounts),
        entries: toArr(book.entries).map(en => ({
            id: en.id || '', date: en.date || '', description: en.description || '',
            lines: toArr(en.lines).map(l => ({
                accountCode: l.accountCode, debit: Number(l.debit) || 0,
                credit: Number(l.credit) || 0, note: l.note || ''
            }))
        }))
    };
}

function promptSwitchBusinessTemplate(newType) {
    if (newType === businessType) {
        showToast(`Already using the ${BUSINESS_TEMPLATES[newType].label} template.`, 'info');
        return;
    }
    const tpl = BUSINESS_TEMPLATES[newType];
    const isFormatName = newType === 'service' ? 'Single-Step Income Statement' : 'Multi-Step Income Statement';
    const saved = booksByType[newType];

    showConfirmModal(
        `Switch to ${tpl.label} Template?`,
        saved
            ? `This will switch the Income Statement to "${isFormatName}" and restore your ${tpl.label} books exactly as you left them. Your current books are kept safe — switching back restores them.`
            : `This will switch the Income Statement to "${isFormatName}" and load the ${tpl.label} Chart of Accounts & sample entries. Your current books are kept safe — switching back restores them.`,
        () => {
            // Save current books before leaving this type.
            booksByType[businessType] = JSON.parse(JSON.stringify({ companyInfo, accounts, entries }));
            businessType = newType;
            if (saved) {
                const book = normalizeBook(saved);
                companyInfo = book.companyInfo;
                accounts = book.accounts;
                entries = book.entries;
            } else {
                companyInfo = { name: tpl.companyName, tagline: tpl.tagline };
                accounts = JSON.parse(JSON.stringify(tpl.accounts));
                entries = JSON.parse(JSON.stringify(tpl.entries));
            }
            saveSystemData();
            updateBusinessTemplateButtons();
            applyCompanyInfoToUI();
            initJournalFormLines();
            refreshAllViews();
            showToast(`Switched to ${tpl.label} (${isFormatName})!`, 'success');
        }
    );
}

// =====================================================================
// COMPANY NAME & TAGLINE MANAGEMENT
// =====================================================================
function applyCompanyInfoToUI() {
    document.getElementById('header-company-name').textContent = companyInfo.name;
    document.getElementById('header-company-tagline').textContent = companyInfo.tagline || '';
    document.title = `Money Mind | ${companyInfo.name} - Integrated Accounting System`;

    document.querySelectorAll('.company-name-ref').forEach(el => {
        el.textContent = companyInfo.name;
    });
}

function toggleCompanyEdit(isEditing) {
    const displayBox = document.getElementById('company-display-box');
    const editForm = document.getElementById('company-edit-form');

    if (isEditing) {
        document.getElementById('input-company-name').value = companyInfo.name;
        document.getElementById('input-company-tagline').value = companyInfo.tagline || '';
        displayBox.classList.add('hidden');
        editForm.classList.remove('hidden');
        document.getElementById('input-company-name').focus();
    } else {
        editForm.classList.add('hidden');
        displayBox.classList.remove('hidden');
    }
}

function saveCompanyInfo(e) {
    e.preventDefault();
    const newName = document.getElementById('input-company-name').value.trim();
    const newTagline = document.getElementById('input-company-tagline').value.trim();

    if (!newName) {
        showToast('Please enter a company name.', 'error');
        return;
    }

    companyInfo.name = newName;
    companyInfo.tagline = newTagline || 'Integrated Accounting System — Automated Accounting Cycle & Financial Statements';
    saveSystemData();
    applyCompanyInfoToUI();
    toggleCompanyEdit(false);
    showToast(`Company name updated to "${companyInfo.name}" across all reports!`, 'success');
}

// =====================================================================
// CORE ACCOUNTING ENGINE: Computes Trial Balance, Statements, Ratios & Trends
// =====================================================================
function computeAccountingState() {
    const accountMap = {};
    accounts.forEach(acc => {
        accountMap[acc.code] = {
            ...acc,
            totalDebit: 0,
            totalCredit: 0,
            debitBalance: 0,
            creditBalance: 0,
            netBalance: 0,
            movements: []
        };
    });

    const sortedEntries = [...entries].sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));

    let grandTotalJournalDebit = 0;
    let grandTotalJournalCredit = 0;

    // Chronological Trend Tracking by Date
    const dateSnapshots = {};
    let runningRev = 0;
    let runningExp = 0;
    let runningAssets = 0;
    let runningLiabilities = 0;

    sortedEntries.forEach(entry => {
        entry.lines.forEach(line => {
            const debit = Number(line.debit) || 0;
            const credit = Number(line.credit) || 0;
            grandTotalJournalDebit += debit;
            grandTotalJournalCredit += credit;

            if (accountMap[line.accountCode]) {
                const acc = accountMap[line.accountCode];
                acc.totalDebit += debit;
                acc.totalCredit += credit;

                const delta = acc.normalBalance === 'Debit' ? (debit - credit) : (credit - debit);
                acc.netBalance += delta;

                // Update running category totals for time-series charts
                if (acc.category === 'Revenue') runningRev += (credit - debit);
                else if (acc.category === 'Expenses') runningExp += (debit - credit);
                else if (acc.category === 'Assets') runningAssets += (debit - credit);
                else if (acc.category === 'Liabilities') runningLiabilities += (credit - debit);

                acc.movements.push({
                    date: entry.date,
                    entryId: entry.id,
                    description: line.note ? `${esc(entry.description)} (${esc(line.note)})` : entry.description,
                    debit,
                    credit,
                    runningBalance: acc.netBalance
                });
            }
        });

        dateSnapshots[entry.date] = {
            date: entry.date,
            revenue: runningRev,
            expenses: runningExp,
            assets: runningAssets,
            liabilities: runningLiabilities
        };
    });

    const trendSeries = {
        labels: Object.keys(dateSnapshots),
        revenues: Object.values(dateSnapshots).map(d => d.revenue),
        expenses: Object.values(dateSnapshots).map(d => d.expenses),
        assets: Object.values(dateSnapshots).map(d => d.assets),
        liabilities: Object.values(dateSnapshots).map(d => d.liabilities)
    };

    let tbTotalDebitMov = 0;
    let tbTotalCreditMov = 0;
    let tbTotalDebitBal = 0;
    let tbTotalCreditBal = 0;

    Object.values(accountMap).forEach(acc => {
        tbTotalDebitMov += acc.totalDebit;
        tbTotalCreditMov += acc.totalCredit;

        if (acc.totalDebit > acc.totalCredit) {
            acc.debitBalance = acc.totalDebit - acc.totalCredit;
            acc.creditBalance = 0;
        } else if (acc.totalCredit > acc.totalDebit) {
            acc.creditBalance = acc.totalCredit - acc.totalDebit;
            acc.debitBalance = 0;
        } else {
            acc.debitBalance = 0;
            acc.creditBalance = 0;
        }

        tbTotalDebitBal += acc.debitBalance;
        tbTotalCreditBal += acc.creditBalance;
    });

    const revenueAccounts = Object.values(accountMap).filter(a => a.category === 'Revenue');
    const cogsAccounts = Object.values(accountMap).filter(a => a.category === 'Expenses' && a.subCategory === 'Cost of Goods Sold');
    const opexAccounts = Object.values(accountMap).filter(a => a.category === 'Expenses' && a.subCategory !== 'Cost of Goods Sold');

    const totalRevenue = revenueAccounts.reduce((sum, a) => sum + (a.creditBalance - a.debitBalance), 0);
    const totalCOGS = cogsAccounts.reduce((sum, a) => sum + (a.debitBalance - a.creditBalance), 0);
    const grossProfit = totalRevenue - totalCOGS;
    const totalOpex = opexAccounts.reduce((sum, a) => sum + (a.debitBalance - a.creditBalance), 0);
    const totalAllExpenses = totalCOGS + totalOpex;
    const netProfit = totalRevenue - totalAllExpenses;
    const netProfitMargin = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;

    const currentAssets = Object.values(accountMap).filter(a => a.category === 'Assets' && a.subCategory === 'Current Assets');
    const fixedAssets = Object.values(accountMap).filter(a => a.category === 'Assets' && a.subCategory !== 'Current Assets');
    const liabilities = Object.values(accountMap).filter(a => a.category === 'Liabilities');
    const currentLiabilitiesList = liabilities.filter(a => a.subCategory === 'Current Liabilities');
    const equityAccounts = Object.values(accountMap).filter(a => a.category === 'Equity');

    const totalCurrentAssets = currentAssets.reduce((sum, a) => sum + (a.debitBalance - a.creditBalance), 0);
    const totalFixedAssets = fixedAssets.reduce((sum, a) => sum + (a.debitBalance - a.creditBalance), 0);
    const totalAssets = totalCurrentAssets + totalFixedAssets;

    const totalLiabilities = liabilities.reduce((sum, a) => sum + (a.creditBalance - a.debitBalance), 0);
    const totalCurrentLiabilities = currentLiabilitiesList.length > 0
        ? currentLiabilitiesList.reduce((sum, a) => sum + (a.creditBalance - a.debitBalance), 0)
        : totalLiabilities;

    const totalPaidInEquity = equityAccounts.reduce((sum, a) => sum + (a.creditBalance - a.debitBalance), 0);
    const totalEquityWithNetProfit = totalPaidInEquity + netProfit;
    const totalLiabilitiesAndEquity = totalLiabilities + totalEquityWithNetProfit;

    // Inventory total for Quick Ratio calculation
    const inventoryTotal = currentAssets
        .filter(a => a.name.toLowerCase().includes('inventory') || a.name.toLowerCase().includes('prepaid'))
        .reduce((sum, a) => sum + (a.debitBalance - a.creditBalance), 0);

    // Key Financial Ratios
    const currentRatio = totalCurrentLiabilities > 0 ? (totalCurrentAssets / totalCurrentLiabilities) : null;
    const quickRatio = totalCurrentLiabilities > 0 ? ((totalCurrentAssets - inventoryTotal) / totalCurrentLiabilities) : null;
    const debtToEquity = totalEquityWithNetProfit > 0 ? (totalLiabilities / totalEquityWithNetProfit) : null;
    const debtToAssetsPct = totalAssets > 0 ? (totalLiabilities / totalAssets) * 100 : 0;
    const roe = totalEquityWithNetProfit > 0 ? (netProfit / totalEquityWithNetProfit) * 100 : null;
    const roa = totalAssets > 0 ? (netProfit / totalAssets) * 100 : null;

    const cashBalance = accountMap['101'] ? (accountMap['101'].debitBalance - accountMap['101'].creditBalance) : 0;
    const isSystemBalanced = Math.abs(tbTotalDebitBal - tbTotalCreditBal) < 0.01 && Math.abs(totalAssets - totalLiabilitiesAndEquity) < 0.01;

    return {
        accountMap,
        sortedEntries,
        trendSeries,
        grandTotalJournalDebit,
        grandTotalJournalCredit,
        tbTotalDebitMov,
        tbTotalCreditMov,
        tbTotalDebitBal,
        tbTotalCreditBal,
        revenueAccounts,
        cogsAccounts,
        opexAccounts,
        totalRevenue,
        totalCOGS,
        grossProfit,
        totalOpex,
        totalAllExpenses,
        netProfit,
        netProfitMargin,
        currentAssets,
        fixedAssets,
        liabilities,
        equityAccounts,
        totalCurrentAssets,
        totalFixedAssets,
        totalAssets,
        totalLiabilities,
        totalCurrentLiabilities,
        totalPaidInEquity,
        totalEquityWithNetProfit,
        totalLiabilitiesAndEquity,
        currentRatio,
        quickRatio,
        debtToEquity,
        debtToAssetsPct,
        roe,
        roa,
        cashBalance,
        isSystemBalanced
    };
}

// =====================================================================
// RENDER ALL VIEWS
// =====================================================================
function refreshAllViews() {
    const state = computeAccountingState();

    document.getElementById('nav-journal-count').textContent = entries.length;
    const globalBadge = document.getElementById('global-balance-badge');
    if (state.isSystemBalanced) {
        globalBadge.className = 'flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs sm:text-sm font-bold';
        globalBadge.innerHTML = `<i class="fa-solid fa-circle-check"></i><span>System 100% Balanced</span>`;
    } else {
        globalBadge.className = 'flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-rose-500/20 border border-rose-400/40 text-rose-300 text-xs sm:text-sm font-bold';
        globalBadge.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i><span>Balance Discrepancy!</span>`;
    }

    populateAccountDropdowns();
    renderDashboard(state);
    renderJournalTable(state);
    renderLedgerView(state);
    renderTrialBalance(state);
    renderIncomeStatement(state);
    renderBalanceSheet(state);
    renderChartOfAccounts(state);
    prepareNextEntryNumber();
    if (!document.getElementById('editing-original-code').value) {
        onAccountClassificationChange();
    }
}

function populateAccountDropdowns() {
    const filterSelect = document.getElementById('journal-filter-account');
    const currentFilter = filterSelect.value;
    filterSelect.innerHTML = `<option value="">All Accounts (${accounts.length})</option>` +
        accounts.map(a => `<option value="${esc(a.code)}">${esc(a.code)} - ${esc(a.name)}</option>`).join('');
    filterSelect.value = currentFilter;

    const ledgerSelect = document.getElementById('ledger-account-select');
    const currentLedger = ledgerSelect.value;
    ledgerSelect.innerHTML = accounts.map(a => `<option value="${esc(a.code)}">${esc(a.code)} - ${esc(a.name)} (${esc(a.category)})</option>`).join('');
    if (currentLedger && accounts.some(a => a.code === currentLedger)) {
        ledgerSelect.value = currentLedger;
    } else if (accounts.length > 0) {
        ledgerSelect.value = accounts[0].code;
    }
}

// ---------------------------------------------------------------------
// RENDER TAB 3: GENERAL LEDGER
// ---------------------------------------------------------------------
function renderLedgerView(state = computeAccountingState()) {
    const selectedCode = document.getElementById('ledger-account-select').value;
    const acc = state.accountMap[selectedCode];
    if (!acc) return;

    document.getElementById('ledger-table-title').textContent = `Account Ledger: ${acc.name} (${acc.code})`;

    const metaItems = [
        { label: 'Account Code', val: acc.code, color: 'text-navy-800' },
        { label: 'Primary Category', val: acc.category, color: 'text-slate-800' },
        { label: 'Normal Balance', val: acc.normalBalance, color: acc.normalBalance === 'Debit' ? 'text-emerald-700' : 'text-sky-700' },
        { label: 'Total Debits', val: formatMoney(acc.totalDebit), color: 'text-emerald-700' },
        { label: 'Total Credits', val: formatMoney(acc.totalCredit), color: 'text-sky-700' },
        { label: 'Ending Balance', val: formatMoney(acc.netBalance), color: 'text-navy-900 bg-navy-50' }
    ];

    document.getElementById('ledger-meta-cards').innerHTML = metaItems.map(m => `
        <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60">
            <div class="text-xs text-slate-500 font-semibold">${m.label}</div>
            <div class="text-base font-extrabold ${m.color} mt-1 tabular-nums px-1.5 py-0.5 rounded-lg inline-block">${m.val}</div>
        </div>
    `).join('');

    const tbody = document.getElementById('ledger-tbody');
    const tfoot = document.getElementById('ledger-tfoot');

    if (acc.movements.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="py-10 text-center text-slate-400 font-semibold">No posted journal movements found for this account yet.</td></tr>`;
        tfoot.innerHTML = '';
    } else {
        tbody.innerHTML = acc.movements.map(mov => `
            <tr class="hover:bg-slate-50 transition">
                <td class="py-3 px-4 text-slate-600 tabular-nums">${mov.date}</td>
                <td class="py-3 px-4 font-extrabold text-navy-800">${mov.entryId}</td>
                <td class="py-3 px-4 text-slate-800 font-medium">${esc(mov.description)}</td>
                <td class="py-3 px-4 text-right font-bold tabular-nums ${mov.debit > 0 ? 'text-emerald-700' : 'text-slate-300'}">
                    ${mov.debit > 0 ? formatMoney(mov.debit) : '—'}
                </td>
                <td class="py-3 px-4 text-right font-bold tabular-nums ${mov.credit > 0 ? 'text-sky-700' : 'text-slate-300'}">
                    ${mov.credit > 0 ? formatMoney(mov.credit) : '—'}
                </td>
                <td class="py-3 px-4 text-right font-extrabold tabular-nums bg-navy-50/40 text-navy-900">
                    ${formatMoney(mov.runningBalance)}
                </td>
            </tr>
        `).join('');

        tfoot.innerHTML = `
            <tr>
                <td colspan="3" class="py-3.5 px-4 text-right text-slate-700">Account Totals & Ending Balance:</td>
                <td class="py-3.5 px-4 text-right tabular-nums text-emerald-700">${formatMoney(acc.totalDebit)}</td>
                <td class="py-3.5 px-4 text-right tabular-nums text-sky-700">${formatMoney(acc.totalCredit)}</td>
                <td class="py-3.5 px-4 text-right tabular-nums text-navy-900 bg-navy-100/70">${formatMoney(acc.netBalance)} (${acc.normalBalance})</td>
            </tr>
        `;
    }
}

// ---------------------------------------------------------------------
// RENDER TAB 4: TRIAL BALANCE
// ---------------------------------------------------------------------
function renderTrialBalance(state = computeAccountingState()) {
    const tbody = document.getElementById('trial-balance-tbody');
    const tfoot = document.getElementById('trial-balance-tfoot');
    const badge = document.getElementById('trial-balance-badge');

    const isBalanced = Math.abs(state.tbTotalDebitBal - state.tbTotalCreditBal) < 0.01;
    if (isBalanced) {
        badge.className = 'px-4 py-2 rounded-xl text-sm font-extrabold flex items-center gap-2 bg-emerald-100 text-emerald-800 border border-emerald-300';
        badge.innerHTML = `<i class="fa-solid fa-circle-check"></i><span>Trial Balance 100% Balanced ✓</span>`;
    } else {
        const diff = Math.abs(state.tbTotalDebitBal - state.tbTotalCreditBal);
        badge.className = 'px-4 py-2 rounded-xl text-sm font-extrabold flex items-center gap-2 bg-rose-100 text-rose-800 border border-rose-300';
        badge.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i><span>Difference of ${formatMoney(diff)}</span>`;
    }

    tbody.innerHTML = Object.values(state.accountMap).map(acc => `
        <tr class="hover:bg-slate-50 transition">
            <td class="py-3 px-4 font-mono text-xs font-bold text-slate-500 border-r border-slate-100">${esc(acc.code)}</td>
            <td class="py-3 px-4 font-bold text-navy-900 border-r border-slate-100">
                <button onclick="openAccountInLedger('${escCode(acc.code)}')" class="hover:underline text-left flex items-center gap-1.5" title="Inspect in General Ledger">
                    <span>${esc(acc.name)}</span>
                    <i class="fa-solid fa-arrow-up-right-from-square text-[10px] text-slate-400"></i>
                </button>
            </td>
            <td class="py-3 px-4 text-xs font-semibold text-slate-600 border-r border-slate-100">${esc(acc.category)}</td>
            <td class="py-3 px-4 text-right tabular-nums text-slate-700 border-r border-slate-100">${formatMoney(acc.totalDebit)}</td>
            <td class="py-3 px-4 text-right tabular-nums text-slate-700 border-r border-slate-100">${formatMoney(acc.totalCredit)}</td>
            <td class="py-3 px-4 text-right font-extrabold tabular-nums border-r border-slate-100 ${acc.debitBalance > 0 ? 'text-emerald-700 bg-emerald-50/30' : 'text-slate-300'}">
                ${acc.debitBalance > 0 ? formatMoney(acc.debitBalance) : '0.00'}
            </td>
            <td class="py-3 px-4 text-right font-extrabold tabular-nums ${acc.creditBalance > 0 ? 'text-sky-700 bg-sky-50/30' : 'text-slate-300'}">
                ${acc.creditBalance > 0 ? formatMoney(acc.creditBalance) : '0.00'}
            </td>
        </tr>
    `).join('');

    tfoot.innerHTML = `
        <tr>
            <td colspan="3" class="py-4 px-4 text-right">Trial Balance Grand Totals:</td>
            <td class="py-4 px-4 text-right tabular-nums">${formatMoney(state.tbTotalDebitMov)}</td>
            <td class="py-4 px-4 text-right tabular-nums">${formatMoney(state.tbTotalCreditMov)}</td>
            <td class="py-4 px-4 text-right tabular-nums text-emerald-800 bg-emerald-100/60">${formatMoney(state.tbTotalDebitBal)}</td>
            <td class="py-4 px-4 text-right tabular-nums text-sky-800 bg-sky-100/60">${formatMoney(state.tbTotalCreditBal)}</td>
        </tr>
    `;
}

function openAccountInLedger(code) {
    document.getElementById('ledger-account-select').value = code;
    switchTab('ledger');
}

// ---------------------------------------------------------------------
// RENDER TAB 7: CHART OF ACCOUNTS
// ---------------------------------------------------------------------
const CATEGORY_PREFIX_MAP = {
    'Assets': '1',
    'Liabilities': '2',
    'Equity': '3',
    'Revenue': '4',
    'Expenses': '5'
};

function generateNextAccountCode(category) {
    const prefix = CATEGORY_PREFIX_MAP[category] || '9';
    let maxSeq = 0;

    accounts.forEach(acc => {
        if (acc.code && acc.code.startsWith(prefix) && /^\d+$/.test(acc.code)) {
            const num = parseInt(acc.code, 10);
            if (num > maxSeq) maxSeq = num;
        }
    });

    if (maxSeq === 0) {
        return `${prefix}01`;
    }

    let candidate = maxSeq + 1;
    while (accounts.some(a => a.code === String(candidate))) {
        candidate++;
    }
    return String(candidate);
}

function onAccountClassificationChange() {
    const fullType = document.getElementById('acc-full-type').value;
    const [category] = fullType.split('|');

    const natureSelect = document.getElementById('acc-nature');
    natureSelect.value = (category === 'Assets' || category === 'Expenses') ? 'Debit' : 'Credit';

    const originalCode = document.getElementById('editing-original-code').value;
    const codeInput = document.getElementById('acc-code');

    if (!originalCode) {
        codeInput.value = generateNextAccountCode(category);
    } else {
        const origAcc = accounts.find(a => a.code === originalCode);
        if (origAcc && origAcc.category === category) {
            codeInput.value = origAcc.code;
        } else {
            codeInput.value = generateNextAccountCode(category);
        }
    }
}

function startEditAccount(code) {
    const acc = accounts.find(a => a.code === code);
    if (!acc) return;

    document.getElementById('editing-original-code').value = acc.code;
    document.getElementById('acc-code').value = acc.code;
    document.getElementById('acc-name').value = acc.name;

    const combinedVal = `${esc(acc.category)}|${esc(acc.subCategory)}`;
    const typeSelect = document.getElementById('acc-full-type');
    if ([...typeSelect.options].some(o => o.value === combinedVal)) {
        typeSelect.value = combinedVal;
    }
    document.getElementById('acc-nature').value = acc.normalBalance;

    const card = document.getElementById('account-form-card');
    card.classList.remove('border-slate-200');
    card.classList.add('border-amber-400', 'bg-amber-50/20');

    document.getElementById('account-form-title').innerHTML = `
        <i class="fa-solid fa-pen-to-square text-amber-600"></i>
        <span>Edit Account: ${esc(acc.name)} (${esc(acc.code)})</span>
    `;
    document.getElementById('account-form-subtitle').textContent = 'Update the account name, classification, or normal balance (changing category updates the account code prefix automatically).';
    document.getElementById('cancel-edit-account-btn').classList.remove('hidden');

    const submitBtn = document.getElementById('acc-submit-btn');
    submitBtn.className = 'w-full py-2.5 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm transition flex items-center justify-center gap-1.5 shadow-sm';
    submitBtn.innerHTML = `<i class="fa-solid fa-floppy-disk"></i><span>Save Changes</span>`;

    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function cancelEditAccount() {
    document.getElementById('editing-original-code').value = '';
    document.getElementById('acc-name').value = '';
    document.getElementById('acc-full-type').selectedIndex = 0;
    onAccountClassificationChange();

    const card = document.getElementById('account-form-card');
    card.classList.remove('border-amber-400', 'bg-amber-50/20');
    card.classList.add('border-slate-200');

    document.getElementById('account-form-title').innerHTML = `
        <i class="fa-solid fa-folder-plus text-emerald-600"></i>
        <span>Add New Account to Chart of Accounts</span>
    `;
    document.getElementById('account-form-subtitle').textContent = 'Select the classification and enter the account name — the system automatically assigns the sequential account code.';
    document.getElementById('cancel-edit-account-btn').classList.add('hidden');

    const submitBtn = document.getElementById('acc-submit-btn');
    submitBtn.className = 'w-full py-2.5 px-4 rounded-xl bg-navy-800 hover:bg-navy-700 text-white font-bold text-sm transition flex items-center justify-center gap-1.5 shadow-sm';
    submitBtn.innerHTML = `<i class="fa-solid fa-plus"></i><span>Add Account</span>`;
}

document.getElementById('add-account-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const originalCode = document.getElementById('editing-original-code').value;
    const name = document.getElementById('acc-name').value.trim();
    const fullType = document.getElementById('acc-full-type').value;
    const [category, subCategory] = fullType.split('|');
    const normalBalance = document.getElementById('acc-nature').value;
    const statement = (category === 'Revenue' || category === 'Expenses') ? 'Income Statement' : 'Balance Sheet';

    let code = document.getElementById('acc-code').value.trim();
    if (!originalCode) {
        code = generateNextAccountCode(category);
    }

    if (!code || !name) {
        showToast('Please enter the account name.', 'error');
        return;
    }

    if (originalCode) {
        if (code !== originalCode && accounts.some(a => a.code === code)) {
            code = generateNextAccountCode(category);
        }

        const idx = accounts.findIndex(a => a.code === originalCode);
        if (idx !== -1) {
            accounts[idx] = { code, name, category, subCategory, normalBalance, statement };
            if (code !== originalCode) {
                entries.forEach(ent => {
                    ent.lines.forEach(line => {
                        if (line.accountCode === originalCode) {
                            line.accountCode = code;
                        }
                    });
                });
            }
        }

        accounts.sort((a, b) => a.code.localeCompare(b.code, undefined, { numeric: true }));
        saveSystemData();
        cancelEditAccount();
        initJournalFormLines();
        refreshAllViews();
        showToast(`Account "${name}" (${code}) updated successfully!`, 'success');
    } else {
        accounts.push({ code, name, category, subCategory, normalBalance, statement });
        accounts.sort((a, b) => a.code.localeCompare(b.code, undefined, { numeric: true }));
        saveSystemData();

        document.getElementById('acc-name').value = '';
        onAccountClassificationChange();

        initJournalFormLines();
        refreshAllViews();
        showToast(`Account "${name}" added with auto-generated code (${code})!`, 'success');
    }
});

function confirmDeleteAccount(code) {
    const acc = accounts.find(a => a.code === code);
    if (!acc) return;

    const usedInEntries = entries.filter(ent => ent.lines.some(l => l.accountCode === code));
    if (usedInEntries.length > 0) {
        const entryIds = usedInEntries.map(e => e.id).join(', ');
        showToast(`Cannot delete "${acc.name}" because it is linked to ${usedInEntries.length} journal entr${usedInEntries.length > 1 ? 'ies' : 'y'} (${entryIds}).`, 'error');
        return;
    }

    showConfirmModal(
        'Delete Account',
        `Are you sure you want to permanently delete "${esc(acc.name)}" (${esc(acc.code)}) from the Chart of Accounts?`,
        () => {
            accounts = accounts.filter(a => a.code !== code);
            if (document.getElementById('editing-original-code').value === code) {
                cancelEditAccount();
            }
            saveSystemData();
            onAccountClassificationChange();
            initJournalFormLines();
            refreshAllViews();
            showToast(`Account "${acc.name}" removed from Chart of Accounts.`, 'info');
        }
    );
}

function renderChartOfAccounts(state = computeAccountingState()) {
    const searchQuery = (document.getElementById('accounts-search')?.value || '').toLowerCase().trim();
    let list = Object.values(state.accountMap);

    if (searchQuery) {
        list = list.filter(a =>
            a.code.toLowerCase().includes(searchQuery) ||
            a.name.toLowerCase().includes(searchQuery) ||
            a.category.toLowerCase().includes(searchQuery) ||
            a.subCategory.toLowerCase().includes(searchQuery)
        );
    }

    document.getElementById('accounts-count-badge').textContent = `${list.length} Account${list.length === 1 ? '' : 's'}`;
    const tbody = document.getElementById('accounts-tbody');

    if (list.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" class="py-8 text-center text-slate-400 font-semibold">No accounts match your search query.</td></tr>`;
        return;
    }

    tbody.innerHTML = list.map(acc => {
        const hasMovements = acc.movements.length > 0;
        return `
            <tr class="hover:bg-slate-50 transition">
                <td class="py-3 px-4 font-mono text-xs font-extrabold text-navy-800">${esc(acc.code)}</td>
                <td class="py-3 px-4 font-bold text-slate-800">${esc(acc.name)}</td>
                <td class="py-3 px-4">
                    <span class="px-2.5 py-1 rounded-lg text-xs font-bold bg-navy-50 text-navy-800">${esc(acc.category)}</span>
                </td>
                <td class="py-3 px-4 text-xs text-slate-600">${esc(acc.subCategory)}</td>
                <td class="py-3 px-4">
                    <span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${acc.normalBalance === 'Debit' ? 'bg-emerald-50 text-emerald-700' : 'bg-sky-50 text-sky-700'}">
                        ${acc.normalBalance}
                    </span>
                </td>
                <td class="py-3 px-4 text-xs font-semibold text-slate-600">${acc.statement}</td>
                <td class="py-3 px-4 text-right font-extrabold tabular-nums text-navy-900">${formatMoney(acc.netBalance)}</td>
                <td class="py-3 px-4 text-center no-print">
                    <div class="inline-flex items-center gap-1.5">
                        <button onclick="startEditAccount('${escCode(acc.code)}')" class="p-1.5 rounded-lg text-amber-600 hover:bg-amber-50 transition" title="Edit Account">
                            <i class="fa-solid fa-pen-to-square"></i>
                        </button>
                        <button onclick="confirmDeleteAccount('${escCode(acc.code)}')" class="p-1.5 rounded-lg ${hasMovements ? 'text-slate-300 hover:text-rose-500' : 'text-rose-600 hover:bg-rose-50'} transition" title="${hasMovements ? 'Account linked to journal entries (click for details)' : 'Delete Account'}">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

// ---------------------------------------------------------------------
// EXPORT TO CSV
// ---------------------------------------------------------------------
function exportToCSV() {
    const state = computeAccountingState();
    let csvContent = "\uFEFF";
    csvContent += `"${companyInfo.name.replace(/"/g, '""')}"\n`;
    csvContent += "Entry #,Date,Account Code,Account Name,Category,Description,Debit,Credit\n";

    state.sortedEntries.forEach(ent => {
        ent.lines.forEach(line => {
            const acc = state.accountMap[line.accountCode] || { name: '', category: '' };
            const desc = `"${ent.description.replace(/"/g, '""')}"`;
            csvContent += `${ent.id},${ent.date},${line.accountCode},"${acc.name}","${acc.category}",${desc},${line.debit},${line.credit}\n`;
        });
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `${companyInfo.name.replace(/\s+/g, '_')}_Journal_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('General Journal exported to CSV successfully!', 'success');
}

// ---------------------------------------------------------------------
// RENDER TAB 1: DASHBOARD (KPIs, Financial Ratios & 4 Interactive Charts)
// ---------------------------------------------------------------------
function renderDashboard(state = computeAccountingState()) {
    const kpis = [
        {
            title: 'Total Revenue',
            value: formatMoney(state.totalRevenue),
            sub: 'Period sales & service income',
            icon: 'fa-arrow-trend-up',
            color: 'text-emerald-700',
            bg: 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm shadow-emerald-500/30',
            cardBg: 'bg-gradient-to-br from-white to-emerald-50/60',
            border: 'border-emerald-200'
        },
        {
            title: 'Total Costs & Expenses',
            value: formatMoney(state.totalAllExpenses),
            sub: 'All period costs & expenses',
            icon: 'fa-arrow-trend-down',
            color: 'text-rose-700',
            bg: 'bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-sm shadow-rose-500/30',
            cardBg: 'bg-gradient-to-br from-white to-rose-50/60',
            border: 'border-rose-200'
        },
        {
            title: 'Net Income / (Loss)',
            value: formatMoney(state.netProfit),
            sub: `Net Profit Margin: ${state.netProfitMargin.toFixed(1)}%`,
            icon: 'fa-sack-dollar',
            color: state.netProfit >= 0 ? 'text-indigo-800' : 'text-rose-700',
            bg: 'bg-gradient-to-br from-indigo-600 to-blue-700 text-white shadow-sm shadow-indigo-500/30',
            cardBg: 'bg-gradient-to-br from-white to-indigo-50/70',
            border: 'border-indigo-200'
        },
        {
            title: 'Available Cash Balance',
            value: formatMoney(state.cashBalance),
            sub: 'Cash & Bank Account (101)',
            icon: 'fa-wallet',
            color: 'text-sky-700',
            bg: 'bg-gradient-to-br from-sky-500 to-cyan-600 text-white shadow-sm shadow-sky-500/30',
            cardBg: 'bg-gradient-to-br from-white to-sky-50/60',
            border: 'border-sky-200'
        },
        {
            title: 'Total Assets',
            value: formatMoney(state.totalAssets),
            sub: 'Current + Fixed Assets',
            icon: 'fa-building',
            color: 'text-violet-700',
            bg: 'bg-gradient-to-br from-violet-500 to-purple-600 text-white shadow-sm shadow-violet-500/30',
            cardBg: 'bg-gradient-to-br from-white to-violet-50/60',
            border: 'border-violet-200'
        },
        {
            title: 'Total Liabilities',
            value: formatMoney(state.totalLiabilities),
            sub: 'Vendor payables & accruals',
            icon: 'fa-hand-holding-dollar',
            color: 'text-amber-700',
            bg: 'bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-sm shadow-amber-500/30',
            cardBg: 'bg-gradient-to-br from-white to-amber-50/60',
            border: 'border-amber-200'
        },
        {
            title: 'Shareholders\' Equity',
            value: formatMoney(state.totalEquityWithNetProfit),
            sub: 'Paid-in capital + net income',
            icon: 'fa-chart-line',
            color: 'text-teal-700',
            bg: 'bg-gradient-to-br from-teal-500 to-emerald-600 text-white shadow-sm shadow-teal-500/30',
            cardBg: 'bg-gradient-to-br from-white to-teal-50/60',
            border: 'border-teal-200'
        },
        {
            title: 'Accounting Balance Status',
            value: state.isSystemBalanced ? 'Balanced 100% ✓' : 'Unbalanced ✗',
            sub: `Posted Entries: ${entries.length}`,
            icon: 'fa-scale-balanced',
            color: state.isSystemBalanced ? 'text-emerald-700' : 'text-rose-700',
            bg: state.isSystemBalanced ? 'bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-sm' : 'bg-gradient-to-br from-rose-500 to-red-600 text-white shadow-sm',
            cardBg: state.isSystemBalanced ? 'bg-gradient-to-br from-white to-emerald-50/70' : 'bg-gradient-to-br from-white to-rose-50/70',
            border: state.isSystemBalanced ? 'border-emerald-300' : 'border-rose-300'
        }
    ];

    document.getElementById('kpi-grid').innerHTML = kpis.map(kpi => `
        <div class="${kpi.cardBg} rounded-2xl p-4 border ${kpi.border} shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
            <div class="flex items-start justify-between">
                <div>
                    <p class="text-xs font-bold text-slate-600">${kpi.title}</p>
                    <h3 class="text-xl font-extrabold ${kpi.color} mt-1.5 tabular-nums">${kpi.value}</h3>
                </div>
                <div class="w-10 h-10 rounded-xl ${kpi.bg} flex items-center justify-center text-base shrink-0">
                    <i class="fa-solid ${kpi.icon}"></i>
                </div>
            </div>
            <p class="text-xs text-slate-500 mt-2.5 font-medium">${kpi.sub}</p>
        </div>
    `).join('');

    // Render 4 Financial Ratios Cards
    const crVal = state.currentRatio !== null ? `${state.currentRatio.toFixed(2)}x` : 'N/A (No Debt)';
    const qrVal = state.quickRatio !== null ? `${state.quickRatio.toFixed(2)}x` : 'N/A';
    const crBadge = state.currentRatio === null
        ? { text: 'Debt-Free', cls: 'bg-emerald-100 text-emerald-800' }
        : state.currentRatio >= 1.5
            ? { text: 'Strong Liquidity', cls: 'bg-emerald-100 text-emerald-800' }
            : state.currentRatio >= 1.0
                ? { text: 'Adequate', cls: 'bg-amber-100 text-amber-800' }
                : { text: 'Low Liquidity', cls: 'bg-rose-100 text-rose-800' };

    const levVal = state.debtToEquity !== null ? `${state.debtToEquity.toFixed(2)}x` : 'N/A';
    const levBadge = state.debtToEquity === null
        ? { text: 'N/A', cls: 'bg-slate-100 text-slate-700' }
        : state.debtToEquity <= 1.0
            ? { text: 'Conservative', cls: 'bg-emerald-100 text-emerald-800' }
            : state.debtToEquity <= 2.0
                ? { text: 'Moderate', cls: 'bg-amber-100 text-amber-800' }
                : { text: 'High Leverage', cls: 'bg-rose-100 text-rose-800' };

    const roeVal = state.roe !== null ? `${state.roe.toFixed(2)}%` : 'N/A';
    const roeBadge = state.roe === null
        ? { text: 'N/A', cls: 'bg-slate-100 text-slate-700' }
        : state.roe >= 15
            ? { text: 'Excellent Return', cls: 'bg-emerald-100 text-emerald-800' }
            : state.roe > 0
                ? { text: 'Positive Return', cls: 'bg-sky-100 text-sky-800' }
                : { text: 'Negative Return', cls: 'bg-rose-100 text-rose-800' };

    const roaVal = state.roa !== null ? `${state.roa.toFixed(2)}%` : 'N/A';
    const roaBadge = state.roa === null
        ? { text: 'N/A', cls: 'bg-slate-100 text-slate-700' }
        : state.roa >= 8
            ? { text: 'High Efficiency', cls: 'bg-emerald-100 text-emerald-800' }
            : state.roa > 0
                ? { text: 'Profitable', cls: 'bg-sky-100 text-sky-800' }
                : { text: 'Loss Making', cls: 'bg-rose-100 text-rose-800' };

    const ratios = [
        {
            title: 'Liquidity Ratio (Current)',
            formula: 'Current Assets ÷ Current Liabilities',
            value: crVal,
            sub: `Quick Ratio (Acid-Test): ${qrVal}`,
            badge: crBadge,
            icon: 'fa-droplet',
            accent: 'text-sky-700 bg-sky-50 border-sky-200'
        },
        {
            title: 'Financial Leverage (D/E)',
            formula: 'Total Liabilities ÷ Shareholders\' Equity',
            value: levVal,
            sub: `Debt-to-Assets Ratio: ${state.debtToAssetsPct.toFixed(1)}%`,
            badge: levBadge,
            icon: 'fa-scale-unbalanced',
            accent: 'text-amber-700 bg-amber-50 border-amber-200'
        },
        {
            title: 'Return on Equity (ROE)',
            formula: 'Net Income ÷ Shareholders\' Equity',
            value: roeVal,
            sub: `Net Profit: ${formatMoney(state.netProfit)}`,
            badge: roeBadge,
            icon: 'fa-percent',
            accent: 'text-emerald-700 bg-emerald-50 border-emerald-200'
        },
        {
            title: 'Return on Assets (ROA)',
            formula: 'Net Income ÷ Total Assets',
            value: roaVal,
            sub: `Total Assets: ${formatMoney(state.totalAssets)}`,
            badge: roaBadge,
            icon: 'fa-chart-column',
            accent: 'text-indigo-700 bg-indigo-50 border-indigo-200'
        }
    ];

    document.getElementById('ratios-grid').innerHTML = ratios.map(r => `
        <div class="rounded-xl p-4 border border-slate-200 bg-slate-50/50 hover:bg-white hover:shadow-sm transition">
            <div class="flex items-center justify-between gap-2 mb-2">
                <span class="w-8 h-8 rounded-lg border ${r.accent} flex items-center justify-center text-sm shrink-0">
                    <i class="fa-solid ${r.icon}"></i>
                </span>
                <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${r.badge.cls}">${r.badge.text}</span>
            </div>
            <div class="text-xs font-bold text-slate-600">${r.title}</div>
            <div class="text-2xl font-extrabold text-navy-900 mt-1 tabular-nums">${r.value}</div>
            <div class="text-[11px] text-slate-400 font-mono mt-1">${r.formula}</div>
            <div class="text-xs text-slate-600 font-semibold mt-2 pt-2 border-t border-slate-200/70">${r.sub}</div>
        </div>
    `).join('');

    const recent = [...state.sortedEntries].reverse().slice(0, 5);
    const recentBody = document.getElementById('dashboard-recent-entries');
    if (recent.length === 0) {
        recentBody.innerHTML = `<tr><td colspan="5" class="py-8 text-center text-slate-400">No journal entries recorded yet.</td></tr>`;
    } else {
        recentBody.innerHTML = recent.map(ent => {
            const total = ent.lines.reduce((s, l) => s + (Number(l.debit) || 0), 0);
            const accountsSummary = ent.lines.map(l => {
                const acc = state.accountMap[l.accountCode];
                return acc ? acc.name : l.accountCode;
            }).join(' / ');

            return `
                <tr class="hover:bg-slate-50 transition">
                    <td class="py-3 px-4 font-extrabold text-navy-800">${ent.id}</td>
                    <td class="py-3 px-4 text-slate-600 tabular-nums">${ent.date}</td>
                    <td class="py-3 px-4 font-semibold text-slate-800">${esc(ent.description)}</td>
                    <td class="py-3 px-4 text-xs text-slate-500">${accountsSummary}</td>
                    <td class="py-3 px-4 text-right font-extrabold text-emerald-700 tabular-nums">${formatMoney(total)}</td>
                </tr>
            `;
        }).join('');
    }

    renderDashboardCharts(state);
}

function renderDashboardCharts(state) {
    Chart.defaults.font.family = 'Inter, sans-serif';

    // 1. Revenue & Expenses Time-Series Line Chart
    const ctxTrend1 = document.getElementById('revExpTrendChart').getContext('2d');
    if (revExpTrendChartInstance) revExpTrendChartInstance.destroy();

    revExpTrendChartInstance = new Chart(ctxTrend1, {
        type: 'line',
        data: {
            labels: state.trendSeries.labels,
            datasets: [
                {
                    label: 'Cumulative Revenue',
                    data: state.trendSeries.revenues,
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.12)',
                    borderWidth: 3,
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    fill: true,
                    tension: 0.3
                },
                {
                    label: 'Cumulative Expenses',
                    data: state.trendSeries.expenses,
                    borderColor: '#f43f5e',
                    backgroundColor: 'rgba(244, 63, 94, 0.10)',
                    borderWidth: 3,
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    fill: true,
                    tension: 0.3
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
                legend: {
                    position: 'top',
                    labels: { boxWidth: 12, font: { size: 11, weight: 'bold' } }
                },
                tooltip: {
                    callbacks: {
                        label: ctx => ` ${ctx.dataset.label}: ${formatMoney(ctx.raw)}`
                    }
                }
            },
            scales: {
                y: { beginAtZero: true, grid: { color: '#f1f5f9' } },
                x: { grid: { display: false } }
            }
        }
    });

    // 2. Assets & Liabilities Time-Series Line Chart
    const ctxTrend2 = document.getElementById('assetsLiabTrendChart').getContext('2d');
    if (assetsLiabTrendChartInstance) assetsLiabTrendChartInstance.destroy();

    assetsLiabTrendChartInstance = new Chart(ctxTrend2, {
        type: 'line',
        data: {
            labels: state.trendSeries.labels,
            datasets: [
                {
                    label: 'Total Assets',
                    data: state.trendSeries.assets,
                    borderColor: '#4f46e5',
                    backgroundColor: 'rgba(79, 70, 229, 0.12)',
                    borderWidth: 3,
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    fill: true,
                    tension: 0.3
                },
                {
                    label: 'Total Liabilities',
                    data: state.trendSeries.liabilities,
                    borderColor: '#f59e0b',
                    backgroundColor: 'rgba(245, 158, 11, 0.12)',
                    borderWidth: 3,
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    fill: true,
                    tension: 0.3
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
                legend: {
                    position: 'top',
                    labels: { boxWidth: 12, font: { size: 11, weight: 'bold' } }
                },
                tooltip: {
                    callbacks: {
                        label: ctx => ` ${ctx.dataset.label}: ${formatMoney(ctx.raw)}`
                    }
                }
            },
            scales: {
                y: { beginAtZero: true, grid: { color: '#f1f5f9' } },
                x: { grid: { display: false } }
            }
        }
    });

    // 3. Summary Bar Chart (Income Statement)
    const ctx1 = document.getElementById('incomeChart').getContext('2d');
    if (incomeChartInstance) incomeChartInstance.destroy();

    incomeChartInstance = new Chart(ctx1, {
        type: 'bar',
        data: {
            labels: ['Total Revenue', 'Total Expenses', 'Net Income'],
            datasets: [{
                label: 'Amount',
                data: [
                    state.totalRevenue,
                    state.totalAllExpenses,
                    state.netProfit
                ],
                backgroundColor: [
                    'rgba(16, 185, 129, 0.88)',
                    'rgba(244, 63, 94, 0.88)',
                    'rgba(79, 70, 229, 0.92)'
                ],
                borderRadius: 10,
                maxBarThickness: 56
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: ctx => ` ${formatMoney(ctx.raw)}`
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: '#f1f5f9' }
                },
                x: {
                    grid: { display: false }
                }
            }
        }
    });

    // 4. Financial Position Structure Doughnut Chart
    const ctx2 = document.getElementById('balanceChart').getContext('2d');
    if (balanceChartInstance) balanceChartInstance.destroy();

    balanceChartInstance = new Chart(ctx2, {
        type: 'doughnut',
        data: {
            labels: ['Current Assets', 'Fixed Assets', 'Liabilities', 'Equity & Retained Profit'],
            datasets: [{
                data: [
                    Math.max(0, state.totalCurrentAssets),
                    Math.max(0, state.totalFixedAssets),
                    Math.max(0, state.totalLiabilities),
                    Math.max(0, state.totalEquityWithNetProfit)
                ],
                backgroundColor: [
                    '#0ea5e9',
                    '#1b365d',
                    '#f59e0b',
                    '#10b981'
                ],
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '62%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { boxWidth: 12, padding: 14, font: { size: 11, weight: 'bold' } }
                },
                tooltip: {
                    callbacks: {
                        label: ctx => ` ${ctx.label}: ${formatMoney(ctx.raw)}`
                    }
                }
            }
        }
    });
}

// ---------------------------------------------------------------------
// RENDER TAB 2: GENERAL JOURNAL
// ---------------------------------------------------------------------
function prepareNextEntryNumber() {
    let maxNum = 0;
    entries.forEach(e => {
        const match = e.id.match(/(\d+)$/);
        if (match) {
            const num = parseInt(match[1], 10);
            if (num > maxNum) maxNum = num;
        }
    });
    const nextId = `JV-${String(maxNum + 1).padStart(3, '0')}`;
    document.getElementById('entry-number').value = nextId;
}

function initJournalFormLines() {
    const tbody = document.getElementById('journal-lines-body');
    tbody.innerHTML = '';
    addJournalLineRow();
    addJournalLineRow();
    updateJournalFormTotals();
}

function addJournalLineRow() {
    const tbody = document.getElementById('journal-lines-body');
    const rowIndex = tbody.children.length + 1;
    const tr = document.createElement('tr');
    tr.className = 'journal-line-row hover:bg-slate-50/70';

    const optionsHtml = `<option value="">-- Select Account --</option>` +
        accounts.map(a => `<option value="${esc(a.code)}" data-cat="${esc(a.category)}">${esc(a.code)} - ${esc(a.name)}</option>`).join('');

    tr.innerHTML = `
        <td class="py-2.5 px-3 text-center font-bold text-slate-400 row-idx">${rowIndex}</td>
        <td class="py-2.5 px-3">
            <select required onchange="onLineAccountChange(this)" class="line-account w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-bold text-slate-800 bg-white focus:border-navy-700 outline-none">
                ${optionsHtml}
            </select>
        </td>
        <td class="py-2.5 px-3">
            <span class="line-cat-badge inline-block px-2.5 py-1 rounded-md text-xs font-bold bg-slate-100 text-slate-500">—</span>
        </td>
        <td class="py-2.5 px-3">
            <input type="number" step="0.01" min="0" placeholder="0.00" oninput="onLineAmountInput(this, 'debit')" class="line-debit w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-bold text-emerald-700 tabular-nums focus:border-emerald-600 outline-none">
        </td>
        <td class="py-2.5 px-3">
            <input type="number" step="0.01" min="0" placeholder="0.00" oninput="onLineAmountInput(this, 'credit')" class="line-credit w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-bold text-sky-700 tabular-nums focus:border-sky-600 outline-none">
        </td>
        <td class="py-2.5 px-3">
            <input type="text" placeholder="Line memo..." class="line-note w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:border-navy-700 outline-none">
        </td>
        <td class="py-2.5 px-3 text-center">
            <button type="button" onclick="removeJournalLineRow(this)" class="text-slate-400 hover:text-rose-600 transition p-1" title="Remove Line">
                <i class="fa-solid fa-xmark"></i>
            </button>
        </td>
    `;
    tbody.appendChild(tr);
    renumberJournalLines();
}

function removeJournalLineRow(btn) {
    const tbody = document.getElementById('journal-lines-body');
    if (tbody.children.length <= 2) {
        showToast('A double-entry voucher requires at least two lines.', 'error');
        return;
    }
    btn.closest('tr').remove();
    renumberJournalLines();
    updateJournalFormTotals();
}

function renumberJournalLines() {
    document.querySelectorAll('#journal-lines-body .row-idx').forEach((el, idx) => {
        el.textContent = idx + 1;
    });
}

function onLineAccountChange(selectEl) {
    const selectedOption = selectEl.options[selectEl.selectedIndex];
    const cat = selectedOption.getAttribute('data-cat') || '—';
    const badge = selectEl.closest('tr').querySelector('.line-cat-badge');
    badge.textContent = cat;
    badge.className = cat === '—'
        ? 'line-cat-badge inline-block px-2.5 py-1 rounded-md text-xs font-bold bg-slate-100 text-slate-500'
        : 'line-cat-badge inline-block px-2.5 py-1 rounded-md text-xs font-bold bg-navy-50 text-navy-800';
}

function onLineAmountInput(inputEl, side) {
    const row = inputEl.closest('tr');
    const val = parseFloat(inputEl.value) || 0;
    if (val > 0) {
        if (side === 'debit') {
            row.querySelector('.line-credit').value = '';
        } else {
            row.querySelector('.line-debit').value = '';
        }
    }
    updateJournalFormTotals();
}

function updateJournalFormTotals() {
    let totalDebit = 0;
    let totalCredit = 0;
    let validLinesCount = 0;

    document.querySelectorAll('#journal-lines-body .journal-line-row').forEach(row => {
        const acc = row.querySelector('.line-account').value;
        const d = parseFloat(row.querySelector('.line-debit').value) || 0;
        const c = parseFloat(row.querySelector('.line-credit').value) || 0;
        totalDebit += d;
        totalCredit += c;
        if (acc && (d > 0 || c > 0)) validLinesCount++;
    });

    document.getElementById('form-total-debit').textContent = formatMoney(totalDebit);
    document.getElementById('form-total-credit').textContent = formatMoney(totalCredit);

    const statusBadge = document.getElementById('form-balance-status');
    const submitBtn = document.getElementById('submit-entry-btn');
    const diff = Math.abs(totalDebit - totalCredit);

    if (totalDebit === 0 && totalCredit === 0) {
        statusBadge.className = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-slate-200 text-slate-600';
        statusBadge.innerHTML = 'Enter amounts...';
        submitBtn.disabled = true;
    } else if (diff < 0.01 && validLinesCount >= 2) {
        statusBadge.className = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300';
        statusBadge.innerHTML = '<i class="fa-solid fa-circle-check"></i> Entry Balanced & Ready to Post';
        submitBtn.disabled = false;
    } else {
        statusBadge.className = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-rose-100 text-rose-800 border border-rose-300';
        statusBadge.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> Out of Balance (Diff: ${formatMoney(diff)})`;
        submitBtn.disabled = true;
    }
}

document.getElementById('journal-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const id = document.getElementById('entry-number').value;
    const date = document.getElementById('entry-date').value;
    const rawDesc = document.getElementById('entry-desc').value.trim();
    const description = rawDesc || `Journal Entry ${id}`;

    const lines = [];
    let totalDebit = 0;
    let totalCredit = 0;
    let missingAccount = false;

    document.querySelectorAll('#journal-lines-body .journal-line-row').forEach(row => {
        const accountCode = row.querySelector('.line-account').value;
        const debit = parseFloat(row.querySelector('.line-debit').value) || 0;
        const credit = parseFloat(row.querySelector('.line-credit').value) || 0;
        const note = row.querySelector('.line-note').value.trim();

        if ((debit > 0 || credit > 0) && !accountCode) {
            missingAccount = true;
        }
        if (accountCode && (debit > 0 || credit > 0)) {
            lines.push({ accountCode, debit, credit, note });
            totalDebit += debit;
            totalCredit += credit;
        }
    });

    if (missingAccount) {
        showToast('Please select an account for every line with an amount.', 'error');
        return;
    }

    if (lines.length < 2 || Math.abs(totalDebit - totalCredit) >= 0.01 || totalDebit === 0) {
        showToast('Journal entry is incomplete or out of balance!', 'error');
        return;
    }

    entries.push({ id, date, description, lines });
    saveSystemData();

    document.getElementById('entry-desc').value = '';
    initJournalFormLines();
    refreshAllViews();
    showToast(`Journal entry (${id}) posted successfully!`, 'success');
});

function renderJournalTable(state = computeAccountingState()) {
    const searchQuery = (document.getElementById('journal-search').value || '').toLowerCase().trim();
    const filterAccount = document.getElementById('journal-filter-account').value;

    const tbody = document.getElementById('journal-entries-tbody');
    let filteredEntries = state.sortedEntries;

    if (searchQuery) {
        filteredEntries = filteredEntries.filter(ent =>
            ent.id.toLowerCase().includes(searchQuery) ||
            ent.description.toLowerCase().includes(searchQuery) ||
            ent.lines.some(l => (state.accountMap[l.accountCode]?.name || '').toLowerCase().includes(searchQuery))
        );
    }

    if (filterAccount) {
        filteredEntries = filteredEntries.filter(ent =>
            ent.lines.some(l => l.accountCode === filterAccount)
        );
    }

    let sumDebit = 0;
    let sumCredit = 0;

    if (filteredEntries.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" class="py-10 text-center text-slate-400 font-semibold">No journal entries match your filter criteria.</td></tr>`;
    } else {
        tbody.innerHTML = filteredEntries.map((ent, entIdx) => {
            const bgGroup = entIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50';
            return ent.lines.map((line, lineIdx) => {
                const acc = state.accountMap[line.accountCode] || { code: line.accountCode, name: 'Unknown Account' };
                sumDebit += line.debit;
                sumCredit += line.credit;

                const isFirst = lineIdx === 0;
                const rowBorder = isFirst ? 'border-t-2 border-slate-200' : 'border-t border-slate-100';

                return `
                    <tr class="${bgGroup} ${rowBorder} hover:bg-navy-50/30 transition">
                        <td class="py-2.5 px-4 font-extrabold text-navy-800">${isFirst ? ent.id : ''}</td>
                        <td class="py-2.5 px-4 text-slate-600 tabular-nums">${isFirst ? ent.date : ''}</td>
                        <td class="py-2.5 px-4 font-mono text-xs font-bold text-slate-500">${esc(acc.code)}</td>
                        <td class="py-2.5 px-4 font-bold ${line.credit > 0 ? 'pl-8 text-slate-700' : 'text-navy-900'}">
                            ${line.credit > 0 ? 'Cr. ' : 'Dr. '}${esc(acc.name)}
                        </td>
                        <td class="py-2.5 px-4 text-xs text-slate-600">
                            ${isFirst ? `<span class="font-semibold text-slate-800">${esc(ent.description)}</span>` : ''}
                            ${line.note ? `<span class="text-slate-400 block">${esc(line.note)}</span>` : ''}
                        </td>
                        <td class="py-2.5 px-4 text-right font-bold tabular-nums ${line.debit > 0 ? 'text-emerald-700' : 'text-slate-300'}">
                            ${line.debit > 0 ? formatMoney(line.debit) : '—'}
                        </td>
                        <td class="py-2.5 px-4 text-right font-bold tabular-nums ${line.credit > 0 ? 'text-sky-700' : 'text-slate-300'}">
                            ${line.credit > 0 ? formatMoney(line.credit) : '—'}
                        </td>
                        <td class="py-2.5 px-4 text-center no-print">
                            ${isFirst ? `
                                <button onclick="confirmDeleteEntry('${ent.id}')" class="text-slate-400 hover:text-rose-600 transition p-1" title="Delete Entry">
                                    <i class="fa-solid fa-trash-can"></i>
                                </button>
                            ` : ''}
                        </td>
                    </tr>
                `;
            }).join('');
        }).join('');
    }

    document.getElementById('journal-footer-debit').textContent = formatMoney(sumDebit);
    document.getElementById('journal-footer-credit').textContent = formatMoney(sumCredit);
}

function confirmDeleteEntry(entryId) {
    showConfirmModal(
        'Delete Journal Entry',
        `Are you sure you want to delete entry (${entryId})? General Ledger and Financial Statements will recalculate automatically.`,
        () => {
            entries = entries.filter(e => e.id !== entryId);
            saveSystemData();
            refreshAllViews();
            showToast(`Entry (${entryId}) deleted and balances updated.`, 'info');
        }
    );
}

function confirmResetSampleData() {
    const tpl = BUSINESS_TEMPLATES[businessType] || BUSINESS_TEMPLATES.trading;
    showConfirmModal(
        'Restore Sample Data',
        `This will replace your current journal entries with the default ${tpl.label} sample entries. Do you wish to continue?`,
        () => {
            entries = JSON.parse(JSON.stringify(tpl.entries));
            saveSystemData();
            refreshAllViews();
            showToast(`${tpl.label} sample journal data restored successfully.`, 'success');
        }
    );
}

function confirmClearAllEntries() {
    showConfirmModal(
        'Clear All Journal Entries',
        'All recorded entries will be deleted so you can start fresh with your own company transactions. Are you sure?',
        () => {
            entries = [];
            saveSystemData();
            refreshAllViews();
            showToast('General Journal cleared. You may now record your own entries.', 'info');
        }
    );
}

// ---------------------------------------------------------------------
// RENDER TAB 5: INCOME STATEMENT
// ---------------------------------------------------------------------
function renderIncomeStatement(state = computeAccountingState()) {
    const netEl = document.getElementById('is-header-net-profit');
    netEl.textContent = formatMoney(state.netProfit);
    netEl.className = `text-2xl font-extrabold tabular-nums ${state.netProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`;

    const isSingleStep = (businessType === 'service');
    const badgeEl = document.getElementById('is-mode-badge');
    const titleEl = document.getElementById('is-report-title');
    const subEl = document.getElementById('is-report-subtitle');

    if (isSingleStep) {
        badgeEl.textContent = 'Single-Step Format (Service)';
        titleEl.textContent = 'Single-Step Income Statement (Profit & Loss)';
        subEl.textContent = 'Groups all Service Revenues together and subtracts all Expenses in a single step to determine Net Income';
    } else {
        badgeEl.textContent = 'Multi-Step Format (Trading / Industrial)';
        titleEl.textContent = 'Multi-Step Income Statement (Profit & Loss)';
        subEl.textContent = 'Separates Gross Profit (Sales − Cost of Goods Sold) from Operating Expenses to evaluate core margin';
    }

    const pct = (val) => state.totalRevenue > 0 ? `${((val / state.totalRevenue) * 100).toFixed(1)}%` : '0.0%';
    let html = '';

    if (isSingleStep) {
        html += `
            <tr class="bg-gradient-to-r from-emerald-50 to-teal-50 font-extrabold text-emerald-950 border-b border-emerald-200">
                <td colspan="3" class="py-3 px-4 flex items-center gap-2">
                    <i class="fa-solid fa-circle-plus text-emerald-600"></i>
                    <span>Revenues</span>
                </td>
            </tr>
        `;
        state.revenueAccounts.forEach(acc => {
            const val = acc.creditBalance - acc.debitBalance;
            html += `
                <tr class="hover:bg-emerald-50/30 transition">
                    <td class="py-2.5 px-6 text-slate-700 font-medium">${esc(acc.name)} <span class="text-xs font-mono text-slate-400">(${esc(acc.code)})</span></td>
                    <td class="py-2.5 px-4 text-right font-bold tabular-nums text-slate-800">${formatMoney(val)}</td>
                    <td class="py-2.5 px-4 text-right tabular-nums text-slate-500">${pct(val)}</td>
                </tr>
            `;
        });
        html += `
            <tr class="bg-emerald-100/70 font-extrabold text-emerald-950 border-t border-emerald-300">
                <td class="py-3 px-4">Total Revenues</td>
                <td class="py-3 px-4 text-right tabular-nums text-base">${formatMoney(state.totalRevenue)}</td>
                <td class="py-3 px-4 text-right tabular-nums">100.0%</td>
            </tr>
        `;

        const allExpenseAccounts = [...state.cogsAccounts, ...state.opexAccounts];
        html += `
            <tr class="bg-gradient-to-r from-rose-50 to-amber-50 font-extrabold text-rose-950 border-y border-rose-200">
                <td colspan="3" class="py-3 px-4 flex items-center gap-2">
                    <i class="fa-solid fa-circle-minus text-rose-600"></i>
                    <span>Expenses</span>
                </td>
            </tr>
        `;
        allExpenseAccounts.forEach(acc => {
            const val = acc.debitBalance - acc.creditBalance;
            html += `
                <tr class="hover:bg-rose-50/30 transition">
                    <td class="py-2.5 px-6 text-slate-700 font-medium">${esc(acc.name)} <span class="text-xs font-mono text-slate-400">(${esc(acc.code)})</span></td>
                    <td class="py-2.5 px-4 text-right font-bold tabular-nums text-slate-800">${formatMoney(val)}</td>
                    <td class="py-2.5 px-4 text-right tabular-nums text-slate-500">${pct(val)}</td>
                </tr>
            `;
        });
        html += `
            <tr class="bg-rose-100/70 font-extrabold text-rose-950 border-t border-rose-300">
                <td class="py-3 px-4">Total Expenses</td>
                <td class="py-3 px-4 text-right tabular-nums text-base text-rose-800">(${formatMoney(state.totalAllExpenses)})</td>
                <td class="py-3 px-4 text-right tabular-nums">${pct(state.totalAllExpenses)}</td>
            </tr>
        `;

        const netBg = state.netProfit >= 0
            ? 'bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-700 text-white'
            : 'bg-gradient-to-r from-rose-600 to-red-700 text-white';
        html += `
            <tr class="${netBg} font-extrabold text-base">
                <td class="py-4 px-4">${state.netProfit >= 0 ? 'Net Income (Total Revenues − Total Expenses)' : 'Net Loss (Total Revenues − Total Expenses)'}</td>
                <td class="py-4 px-4 text-right tabular-nums text-lg">${formatMoney(state.netProfit)}</td>
                <td class="py-4 px-4 text-right tabular-nums">${pct(state.netProfit)}</td>
            </tr>
        `;
    } else {
        html += `
            <tr class="bg-gradient-to-r from-emerald-50 to-teal-50 font-extrabold text-emerald-950 border-b border-emerald-200">
                <td colspan="3" class="py-3 px-4 flex items-center gap-2">
                    <i class="fa-solid fa-1 text-xs w-5 h-5 rounded-full bg-emerald-600 text-white inline-flex items-center justify-center"></i>
                    <span>Operating Revenues (Sales)</span>
                </td>
            </tr>
        `;
        state.revenueAccounts.forEach(acc => {
            const val = acc.creditBalance - acc.debitBalance;
            html += `
                <tr class="hover:bg-emerald-50/30 transition">
                    <td class="py-2.5 px-6 text-slate-700 font-medium">${esc(acc.name)} <span class="text-xs font-mono text-slate-400">(${esc(acc.code)})</span></td>
                    <td class="py-2.5 px-4 text-right font-bold tabular-nums text-slate-800">${formatMoney(val)}</td>
                    <td class="py-2.5 px-4 text-right tabular-nums text-slate-500">${pct(val)}</td>
                </tr>
            `;
        });
        html += `
            <tr class="bg-emerald-100/70 font-extrabold text-emerald-950 border-t border-emerald-300">
                <td class="py-3 px-4">Net Sales Revenue</td>
                <td class="py-3 px-4 text-right tabular-nums text-base">${formatMoney(state.totalRevenue)}</td>
                <td class="py-3 px-4 text-right tabular-nums">100.0%</td>
            </tr>
        `;

        html += `
            <tr class="bg-gradient-to-r from-amber-50 to-orange-50 font-extrabold text-amber-950 border-y border-amber-200">
                <td colspan="3" class="py-3 px-4 flex items-center gap-2">
                    <i class="fa-solid fa-2 text-xs w-5 h-5 rounded-full bg-amber-600 text-white inline-flex items-center justify-center"></i>
                    <span>Cost of Goods Sold (COGS)</span>
                </td>
            </tr>
        `;
        state.cogsAccounts.forEach(acc => {
            const val = acc.debitBalance - acc.creditBalance;
            html += `
                <tr class="hover:bg-amber-50/30 transition">
                    <td class="py-2.5 px-6 text-slate-700 font-medium">Less: ${esc(acc.name)} <span class="text-xs font-mono text-slate-400">(${esc(acc.code)})</span></td>
                    <td class="py-2.5 px-4 text-right font-bold tabular-nums text-amber-800">(${formatMoney(val)})</td>
                    <td class="py-2.5 px-4 text-right tabular-nums text-slate-500">${pct(val)}</td>
                </tr>
            `;
        });

        html += `
            <tr class="bg-gradient-to-r from-sky-100 to-indigo-100 font-extrabold text-indigo-950 border-y-2 border-indigo-300 text-base">
                <td class="py-3.5 px-4">Gross Profit (Net Sales − Cost of Goods Sold)</td>
                <td class="py-3.5 px-4 text-right tabular-nums text-indigo-900">${formatMoney(state.grossProfit)}</td>
                <td class="py-3.5 px-4 text-right tabular-nums text-indigo-900">${pct(state.grossProfit)}</td>
            </tr>
        `;

        html += `
            <tr class="bg-gradient-to-r from-rose-50 to-pink-50 font-extrabold text-rose-950 border-b border-rose-200">
                <td colspan="3" class="py-3 px-4 flex items-center gap-2">
                    <i class="fa-solid fa-3 text-xs w-5 h-5 rounded-full bg-rose-600 text-white inline-flex items-center justify-center"></i>
                    <span>Operating Expenses (SG&A)</span>
                </td>
            </tr>
        `;
        state.opexAccounts.forEach(acc => {
            const val = acc.debitBalance - acc.creditBalance;
            html += `
                <tr class="hover:bg-rose-50/30 transition">
                    <td class="py-2.5 px-6 text-slate-700 font-medium">${esc(acc.name)} <span class="text-xs font-mono text-slate-400">(${esc(acc.code)})</span></td>
                    <td class="py-2.5 px-4 text-right font-bold tabular-nums text-slate-800">${formatMoney(val)}</td>
                    <td class="py-2.5 px-4 text-right tabular-nums text-slate-500">${pct(val)}</td>
                </tr>
            `;
        });
        html += `
            <tr class="bg-rose-100/70 font-extrabold text-rose-950 border-t border-rose-300">
                <td class="py-3 px-4">Total Operating Expenses</td>
                <td class="py-3 px-4 text-right tabular-nums text-rose-800">(${formatMoney(state.totalOpex)})</td>
                <td class="py-3 px-4 text-right tabular-nums">${pct(state.totalOpex)}</td>
            </tr>
        `;

        const netBg = state.netProfit >= 0
            ? 'bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-700 text-white'
            : 'bg-gradient-to-r from-rose-600 to-red-700 text-white';
        html += `
            <tr class="${netBg} font-extrabold text-base">
                <td class="py-4 px-4">${state.netProfit >= 0 ? 'Net Income (Gross Profit − Operating Expenses)' : 'Net Loss'}</td>
                <td class="py-4 px-4 text-right tabular-nums text-lg">${formatMoney(state.netProfit)}</td>
                <td class="py-4 px-4 text-right tabular-nums">${pct(state.netProfit)}</td>
            </tr>
        `;
    }

    document.getElementById('income-statement-tbody').innerHTML = html;
}

// ---------------------------------------------------------------------
// RENDER TAB 6: BALANCE SHEET
// ---------------------------------------------------------------------
function renderBalanceSheet(state = computeAccountingState()) {
    const banner = document.getElementById('bs-equation-banner');
    const isBalanced = Math.abs(state.totalAssets - state.totalLiabilitiesAndEquity) < 0.01;

    if (isBalanced) {
        banner.className = 'rounded-2xl p-4 border border-emerald-300 bg-emerald-50 text-emerald-900 flex flex-col sm:flex-row items-center justify-between gap-3';
        banner.innerHTML = `
            <div class="flex items-center gap-3">
                <i class="fa-solid fa-circle-check text-2xl text-emerald-600"></i>
                <div>
                    <div class="font-extrabold text-sm">Accounting Equation Balanced (Assets = Liabilities + Shareholders' Equity)</div>
                    <div class="text-xs text-emerald-700">Net Profit from the Income Statement is automatically retained within Shareholders' Equity.</div>
                </div>
            </div>
            <div class="font-extrabold text-sm tabular-nums bg-white px-4 py-1.5 rounded-xl border border-emerald-200">
                ${formatMoney(state.totalAssets)} = ${formatMoney(state.totalLiabilitiesAndEquity)}
            </div>
        `;
    } else {
        banner.className = 'rounded-2xl p-4 border border-rose-300 bg-rose-50 text-rose-900 flex flex-col sm:flex-row items-center justify-between gap-3';
        banner.innerHTML = `
            <div class="flex items-center gap-3">
                <i class="fa-solid fa-triangle-exclamation text-2xl text-rose-600"></i>
                <div class="font-extrabold text-sm">Warning: Balance Sheet sides are not equal!</div>
            </div>
            <div class="font-extrabold text-sm tabular-nums">Difference: ${formatMoney(Math.abs(state.totalAssets - state.totalLiabilitiesAndEquity))}</div>
        `;
    }

    let assetsHtml = `<tr class="bg-slate-50 font-extrabold text-navy-800"><td colspan="2" class="py-2 px-3 rounded-lg">Current Assets</td></tr>`;
    state.currentAssets.forEach(acc => {
        const val = acc.debitBalance - acc.creditBalance;
        assetsHtml += `
            <tr class="hover:bg-slate-50">
                <td class="py-2.5 px-4 text-slate-700">${esc(acc.name)} (${esc(acc.code)})</td>
                <td class="py-2.5 px-3 text-right font-bold tabular-nums text-slate-900">${formatMoney(val)}</td>
            </tr>
        `;
    });
    assetsHtml += `
        <tr class="bg-slate-100/80 font-extrabold text-slate-800">
            <td class="py-2.5 px-3">Total Current Assets</td>
            <td class="py-2.5 px-3 text-right tabular-nums">${formatMoney(state.totalCurrentAssets)}</td>
        </tr>
        <tr class="bg-slate-50 font-extrabold text-navy-800"><td colspan="2" class="py-2 px-3 pt-4">Fixed Assets</td></tr>
    `;
    state.fixedAssets.forEach(acc => {
        const val = acc.debitBalance - acc.creditBalance;
        assetsHtml += `
            <tr class="hover:bg-slate-50">
                <td class="py-2.5 px-4 text-slate-700">${esc(acc.name)} (${esc(acc.code)})</td>
                <td class="py-2.5 px-3 text-right font-bold tabular-nums text-slate-900">${formatMoney(val)}</td>
            </tr>
        `;
    });
    assetsHtml += `
        <tr class="bg-slate-100/80 font-extrabold text-slate-800">
            <td class="py-2.5 px-3">Total Fixed Assets</td>
            <td class="py-2.5 px-3 text-right tabular-nums">${formatMoney(state.totalFixedAssets)}</td>
        </tr>
    `;
    document.getElementById('bs-assets-tbody').innerHTML = assetsHtml;
    document.getElementById('bs-total-assets').textContent = formatMoney(state.totalAssets);

    let leHtml = `<tr class="bg-slate-50 font-extrabold text-navy-800"><td colspan="2" class="py-2 px-3">Current Liabilities</td></tr>`;
    state.liabilities.forEach(acc => {
        const val = acc.creditBalance - acc.debitBalance;
        leHtml += `
            <tr class="hover:bg-slate-50">
                <td class="py-2.5 px-4 text-slate-700">${esc(acc.name)} (${esc(acc.code)})</td>
                <td class="py-2.5 px-3 text-right font-bold tabular-nums text-slate-900">${formatMoney(val)}</td>
            </tr>
        `;
    });
    leHtml += `
        <tr class="bg-slate-100/80 font-extrabold text-slate-800">
            <td class="py-2.5 px-3">Total Liabilities</td>
            <td class="py-2.5 px-3 text-right tabular-nums">${formatMoney(state.totalLiabilities)}</td>
        </tr>
        <tr class="bg-slate-50 font-extrabold text-navy-800"><td colspan="2" class="py-2 px-3 pt-4">Shareholders' Equity</td></tr>
    `;
    state.equityAccounts.forEach(acc => {
        const val = acc.creditBalance - acc.debitBalance;
        leHtml += `
            <tr class="hover:bg-slate-50">
                <td class="py-2.5 px-4 text-slate-700">${esc(acc.name)} (${esc(acc.code)})</td>
                <td class="py-2.5 px-3 text-right font-bold tabular-nums text-slate-900">${formatMoney(val)}</td>
            </tr>
        `;
    });
    leHtml += `
        <tr class="bg-emerald-50/70 hover:bg-emerald-50">
            <td class="py-2.5 px-4 font-bold text-emerald-800 flex items-center gap-1.5">
                <i class="fa-solid fa-link text-xs"></i>
                <span>Net Period Profit (From Income Statement)</span>
            </td>
            <td class="py-2.5 px-3 text-right font-extrabold tabular-nums text-emerald-700">${formatMoney(state.netProfit)}</td>
        </tr>
        <tr class="bg-slate-100/80 font-extrabold text-slate-800">
            <td class="py-2.5 px-3">Total Shareholders' Equity</td>
            <td class="py-2.5 px-3 text-right tabular-nums">${formatMoney(state.totalEquityWithNetProfit)}</td>
        </tr>
    `;
    document.getElementById('bs-liab-equity-tbody').innerHTML = leHtml;
    document.getElementById('bs-total-liab-equity').textContent = formatMoney(state.totalLiabilitiesAndEquity);
}

// ---------------------------------------------------------------------
// READ-ONLY DASHBOARD VIEW (what the QR code opens)
// ---------------------------------------------------------------------
// When the page is opened with ?view=dashboard (the QR code link),
// only the dashboard tab exists: the other tabs and every editing
// control are hidden, so visitors cannot change anything. The
// normal link (no parameter) still opens the full app.
const IS_DASHBOARD_VIEW_ONLY =
    new URLSearchParams(window.location.search).get('view') === 'dashboard';

function applyReadOnlyDashboardMode() {
    if (!IS_DASHBOARD_VIEW_ONLY) return;
    // Hide the whole tab navigation bar.
    const nav = document.getElementById('nav-tabs');
    if (nav) nav.closest('nav').style.display = 'none';
    // Hide editing/action controls (Edit Company, template switcher,
    // QR button, Export CSV, Print, New Journal Entry, Scan QR).
    document.querySelectorAll('.no-print').forEach(el => {
        el.style.display = 'none';
    });
    // Hide any button/link that would jump to another tab
    // (e.g. "View All Entries" -> journal).
    document.querySelectorAll('[onclick*="switchTab"]').forEach(el => {
        if (!el.getAttribute('onclick').includes("'dashboard'")) {
            el.style.display = 'none';
        }
    });
    // Company name/tagline are click-to-edit in the full app —
    // make them plain text here.
    document.querySelectorAll('[onclick*="toggleCompanyEdit"]').forEach(el => {
        el.removeAttribute('onclick');
        el.removeAttribute('title');
        el.style.cursor = 'default';
    });
    switchTab('dashboard');
}

// ---------------------------------------------------------------------
// TAB NAVIGATION
// ---------------------------------------------------------------------
function switchTab(tabName) {
    // Read-only QR visitors can never leave the dashboard.
    if (IS_DASHBOARD_VIEW_ONLY) tabName = 'dashboard';
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
    });
    document.querySelectorAll('.tab-view').forEach(view => {
        view.classList.toggle('hidden', view.id !== `view-${tabName}`);
    });

    if (tabName === 'dashboard') {
        renderDashboard(computeAccountingState());
    }
}

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        switchTab(btn.getAttribute('data-tab'));
    });
});

// ---------------------------------------------------------------------
// MONEY MIND QR CODE GENERATOR & MODAL LOGIC
// ---------------------------------------------------------------------
// The QR link stays valid for 30 minutes only. The expiry time is
// signed into the link (?exp=...&sig=...); dashboard.html checks
// the signature and the clock, and shows an "expired" screen once
// the 30 minutes are up — including locking an already-open page.
// The signature stops casual URL editing (changing exp breaks it).
const QR_VALIDITY_MS = 30 * 60 * 1000;
const QR_LINK_SECRET = 'mm-qr-7f3a9c51';
let qrExpiresAt = 0;
let currentQrUrl = '';
let qrCountdownTimer = null;
let qrDataFingerprint = '';

// Heartbeat: while this page is open, tell an open dashboard.html
// in the same browser "the owner is here", so it live-updates
// from the saved data every second instead of staying on the
// snapshot numbers baked into the QR link. (On a visitor's phone
// there is no heartbeat, so it keeps showing the snapshot.)
function writeOwnerHeartbeat() {
    try { localStorage.setItem('mm_owner_heartbeat', String(Date.now())); } catch (e) {}
}
writeOwnerHeartbeat();
setInterval(writeOwnerHeartbeat, 1000);

function currentDataFingerprint() {
    return JSON.stringify([businessType, companyInfo, accounts, entries]);
}

function qrSignature(exp, snapshot) {
    const str = exp + '|' + (snapshot || '') + '|' + QR_LINK_SECRET;
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < str.length; i++) {
        const ch = str.charCodeAt(i);
        h1 = Math.imul(h1 ^ ch, 2654435761);
        h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}

// The visitor's phone has none of this browser's data, so the QR
// carries a compact snapshot of the current numbers in the link
// itself (after the #, so it is never sent to a server). The
// dashboard renders exactly these numbers. Editing after the QR
// is made means making a fresh QR for the new numbers.
function packQrSnapshot() {
    return JSON.stringify({
        t: Date.now(),
        b: businessType,
        c: [companyInfo.name, companyInfo.tagline || ''],
        a: accounts.map(a => [a.code, a.name, a.category, a.subCategory, a.normalBalance]),
        e: entries.map(en => [en.date, en.lines.map(l => [l.accountCode, Number(l.debit) || 0, Number(l.credit) || 0])])
    });
}

function bytesToBase64Url(bytes) {
    let bin = '';
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function encodeQrSnapshot() {
    const raw = new TextEncoder().encode(packQrSnapshot());
    try {
        const stream = new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'));
        const buf = new Uint8Array(await new Response(stream).arrayBuffer());
        return 'z' + bytesToBase64Url(buf);
    } catch (e) {
        return 'p' + bytesToBase64Url(raw);
    }
}

async function buildExpiringDashboardUrl() {
    const base = ((document.getElementById('qr-url-input').value || '').trim() || getDefaultDashboardUrl()).split('#')[0];
    qrExpiresAt = Date.now() + QR_VALIDITY_MS;
    const snapshot = await encodeQrSnapshot();
    qrDataFingerprint = currentDataFingerprint();
    const sep = base.includes('?') ? '&' : '?';
    // The signature covers the snapshot too, so the numbers in
    // the link cannot be edited without breaking it.
    currentQrUrl = `${base}${sep}exp=${qrExpiresAt}&sig=${qrSignature(qrExpiresAt, snapshot)}#d=${snapshot}`;
    return currentQrUrl;
}

function updateQrCountdown() {
    const el = document.getElementById('qr-countdown');
    if (!el) return;
    if (qrDataFingerprint && currentDataFingerprint() !== qrDataFingerprint) {
        // Numbers changed since this QR was made — reissue it so
        // the code on screen always carries the latest data.
        regenerateQrCode();
        showToast('QR updated with your latest numbers.', 'info');
        return;
    }
    const left = qrExpiresAt - Date.now();
    if (left <= 0) {
        // The QR on screen just expired — issue a fresh one so the
        // code being displayed is always valid. (Printed/downloaded
        // copies still stop working 30 minutes after they were made.)
        regenerateQrCode();
        showToast('QR code refreshed for another 30 minutes.', 'info');
        return;
    }
    const m = Math.floor(left / 60000);
    const s = Math.floor((left % 60000) / 1000);
    el.innerHTML = `<i class="fa-solid fa-clock"></i><span>Valid for ${m}:${String(s).padStart(2, '0')} — then this QR stops working</span>`;
}

function getDefaultDashboardUrl() {
    const currentUrl = window.location.href;
    if (currentUrl && currentUrl.startsWith('http')) {
        // The QR code opens the isolated dashboard-only page
        // (dashboard.html, next to this page). That file contains
        // no other tabs and no editing code at all, so visitors
        // cannot reach or change anything — there is no parameter
        // to remove and nothing to unlock.
        try {
            const u = new URL(currentUrl);
            u.pathname = u.pathname.replace(/[^/]*$/, 'dashboard.html');
            u.search = '';
            u.hash = '';
            return u.toString();
        } catch (e) { /* fall through to the default below */ }
    }
    return 'https://moneymind-dashboard.app/dashboard.html';
}

function toggleQrModal(show) {
    const modal = document.getElementById('qr-modal');
    if (show) {
        const urlInput = document.getElementById('qr-url-input');
        if (!urlInput.value) {
            urlInput.value = getDefaultDashboardUrl();
        }
        regenerateQrCode();
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        clearInterval(qrCountdownTimer);
        qrCountdownTimer = setInterval(updateQrCountdown, 1000);
    } else {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        clearInterval(qrCountdownTimer);
        qrCountdownTimer = null;
    }
}

let qrBuildToken = 0;
async function regenerateQrCode() {
    const token = ++qrBuildToken;
    const container = document.getElementById('qrcode-canvas-container');
    const targetUrl = await buildExpiringDashboardUrl();
    if (token !== qrBuildToken) return; // a newer QR superseded this one
    container.innerHTML = '';

    if (typeof QRCode !== 'undefined') {
        try {
            new QRCode(container, {
                text: targetUrl,
                width: 288,
                height: 288,
                colorDark: '#102a43',
                colorLight: '#ffffff',
                correctLevel: QRCode.CorrectLevel.M
            });
        } catch (e) {
            container.innerHTML = `<div class="text-xs text-rose-600 text-center p-4 font-bold">Too much data for one QR code. The dashboard link below still works — copy and share that instead.</div>`;
        }
    } else {
        container.innerHTML = `<div class="text-xs text-slate-500 text-center p-4">QR Generator loading...</div>`;
    }
    updateQrCountdown();
}

async function copyDashboardUrl() {
    // Copy the full expiring link (the same one the QR encodes).
    const link = currentQrUrl || await buildExpiringDashboardUrl();
    const tmp = document.createElement('textarea');
    tmp.value = link;
    document.body.appendChild(tmp);
    tmp.select();
    tmp.setSelectionRange(0, 99999);
    try {
        document.execCommand('copy');
        showToast('Dashboard link copied — valid for 30 minutes!', 'success');
    } catch (err) {
        showToast('Unable to copy URL automatically.', 'error');
    }
    document.body.removeChild(tmp);
}

function downloadQrCodeImage() {
    const container = document.getElementById('qrcode-canvas-container');
    const canvas = container.querySelector('canvas');
    const img = container.querySelector('img');
    let dataUrl = '';

    if (canvas) {
        dataUrl = canvas.toDataURL('image/png');
    } else if (img && img.src) {
        dataUrl = img.src;
    }

    if (!dataUrl) {
        showToast('QR Code image is not ready yet.', 'error');
        return;
    }

    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = 'Money_Mind_Dashboard_QR.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Money Mind QR Code downloaded!', 'success');
}

// ---------------------------------------------------------------------
// INITIALIZE APP ON WINDOW LOAD
// ---------------------------------------------------------------------
window.onload = function() {
    loadSystemData();
    pullFromCloud();
    document.getElementById('entry-date').valueAsDate = new Date();
    initJournalFormLines();
    refreshAllViews();
    document.getElementById('qr-url-input').value = getDefaultDashboardUrl();
    applyReadOnlyDashboardMode();
};
