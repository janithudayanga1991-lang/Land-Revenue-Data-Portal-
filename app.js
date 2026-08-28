/* ==========================================================================
   LAND REVENUE MANAGEMENT SYSTEM - APPLICATION LOGIC
   Bilingual: Sinhala (සිංහල) & English
   Districts: Ratnapura & Kegalle, Sri Lanka
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Global Application State
  const state = {
    lang: 'si', // 'si' | 'en'
    theme: 'dark', // 'dark' | 'light'
    activeTab: 'dashboard',
    searchQuery: '',
    selectedDistrict: 'ALL',
    selectedStatus: 'ALL',
    chartInstance1: null,
    chartInstance2: null,
    data: SYSTEM_DATA
  };

  // Translations Dictionary
  const i18n = {
    si: {
      portalTitle: "ඉඩම් බදු පාලන පද්ධතිය",
      subTitle: "රත්නපුර සහ කෑගල්ල දිස්ත්‍රික්ක",
      dashboard: "ප්‍රධාන පුවරුව",
      lttTab: "දීර්ඝකාලීන බදු (LTT)",
      atTab: "වාර්ෂික බදු (AT)",
      htTab: "නිවාස බදු (HT)",
      udtTab: "නොදියුණු ඉඩම් බදු (UDT)",
      wtTab: "ජල/විශේෂ බදු (WT)",
      calculatorTab: "බදු ගණකය",
      searchPlaceholder: "සියලුම පද මගින් සෙවුම (කොට්ඨාශය, නම, ජා.හැ, ගොනු අංකය, ලොට් අංකය, තත්වය)...",
      recordPaymentBtn: "+ බදු ගෙවීමක් සටහන් කරන්න",
      
      // KPI Titles
      totalEstimate: "2026 අපේක්ෂිත ඇස්තමේන්තුව",
      totalPaid: "අයකරගත් මුළු බදු මුදල",
      totalArrears: "හිඟ බදු මුළු එකතුව",
      totalFines: "අයකරගත් දඩ මුදල්",
      totalExtent: "ඉඩම් ප්‍රමාණය (හෙක්ටයාර්)",
      permitsIssued: "නිකුත් කළ බලපත්‍ර ගණන",
      totalUnits: "ලියාපදිංචි බදු ඒකක",
      
      // Table Headers
      serialNo: "අනු අංකය",
      dsDivision: "ප්‍රාදේශීය ලේකම් කොට්ඨාශය",
      gnDivision: "ග්‍රාම නිලධාරී වසම",
      landUnits: "ඒකක ගණන",
      extentHa: "ප්‍රමාණය (හෙක්)",
      valuation: "තක්සේරු මුදල (රු.)",
      paidAmount: "ගෙවා ඇති මුදල (රු.)",
      arrearsAmount: "හිඟ බදු මුදල (රු.)",
      finesAmount: "දඩ මුදල (රු.)",
      status: "තත්වය",
      actions: "ක්‍රියාකාරකම්",

      // Buttons & Modals
      viewDetails: "තොරතුරු",
      exportCsv: "CSV බාගත කරන්න",
      closeModal: "වසා දමන්න",
      saveRecord: "සුරකින්න",
      
      // Calculator
      calcTitle: "ඉඩම් බදු සහ දඩ මුදල් ගණකය",
      landType: "ඉඩම් වර්ගය",
      overdueYears: "ප්‍රමාද වූ වර්ෂ ගණන",
      calculateBtn: "ගණනය කරන්න",
      calculatedTax: "ඇස්තමේන්තු බදු මුදල",
      calculatedFine: "ගණනය කළ දඩ මුදල",
      totalPayable: "ගෙවිය යුතු මුළු මුදල"
    },
    en: {
      portalTitle: "Land Revenue Portal",
      subTitle: "Ratnapura & Kegalle Districts",
      dashboard: "Dashboard Overview",
      lttTab: "Long Term Lease (LTT)",
      atTab: "Annual Tax (AT)",
      htTab: "House Tax (HT)",
      udtTab: "Unimproved Tax (UDT)",
      wtTab: "Water Tax (WT)",
      calculatorTab: "Tax Calculator",
      searchPlaceholder: "Universal Keyword Search (Division, Name, NIC, File No, Lot No, Status)...",
      recordPaymentBtn: "+ Record Tax Payment",
      
      // KPI Titles
      totalEstimate: "2026 Estimated Revenue",
      totalPaid: "Total Tax Collected",
      totalArrears: "Total Revenue Arrears",
      totalFines: "Penalties / Fines Collected",
      totalExtent: "Total Land Extent (Ha)",
      permitsIssued: "Total Permits Issued",
      totalUnits: "Registered Units",

      // Table Headers
      serialNo: "No.",
      dsDivision: "DS Division",
      gnDivision: "GN Division",
      landUnits: "Units",
      extentHa: "Extent (Ha)",
      valuation: "Valuation (LKR)",
      paidAmount: "Paid Amount (LKR)",
      arrearsAmount: "Arrears (LKR)",
      finesAmount: "Fines (LKR)",
      status: "Status",
      actions: "Actions",

      // Buttons & Modals
      viewDetails: "Details",
      exportCsv: "Export CSV",
      closeModal: "Close",
      saveRecord: "Save Payment",

      // Calculator
      calcTitle: "Land Tax & Fine Estimator",
      landType: "Land Tenure Category",
      overdueYears: "Overdue Years",
      calculateBtn: "Calculate Tax",
      calculatedTax: "Estimated Tax Amount",
      calculatedFine: "Calculated Fine Penalty",
      totalPayable: "Total Amount Payable"
    }
  };

  // DOM Elements
  const langToggleBtn = document.getElementById('lang-toggle-btn');
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const globalSearchInput = document.getElementById('global-search');
  const navItems = document.querySelectorAll('.nav-item');
  const contentArea = document.getElementById('content-area');
  const paymentModal = document.getElementById('payment-modal');

  // Format LKR Currency
  function formatLkr(val) {
    return 'රු. ' + Number(val || 0).toLocaleString('en-US');
  }

  // Universal Keyword Filter Helper
  function matchesKeyword(obj, query) {
    if (!query || query.trim() === '') return true;
    const q = query.toLowerCase().trim();
    return Object.values(obj).some(val => {
      if (val === null || val === undefined) return false;
      return val.toString().toLowerCase().includes(q);
    });
  }

  // Destroy Existing Charts safely
  function destroyCharts() {
    if (state.chartInstance1) { state.chartInstance1.destroy(); state.chartInstance1 = null; }
    if (state.chartInstance2) { state.chartInstance2.destroy(); state.chartInstance2 = null; }
  }

  // Initialize UI
  function init() {
    setupEventListeners();
    renderPage();
  }

  function setupEventListeners() {
    // Language Switcher
    if (langToggleBtn) {
      langToggleBtn.addEventListener('click', () => {
        state.lang = state.lang === 'si' ? 'en' : 'si';
        langToggleBtn.querySelector('span').textContent = state.lang === 'si' ? 'සිංහල' : 'English';
        renderPage();
      });
    }

    // Theme Switcher
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        document.body.setAttribute('data-theme', state.theme);
        themeToggleBtn.innerHTML = state.theme === 'dark' ? '<i class="ri-sun-line"></i>' : '<i class="ri-moon-line"></i>';
      });
    }

    // Global Search (Universal Multi-Keyword Filter)
    if (globalSearchInput) {
      globalSearchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        renderPage();
      });
    }

    // Nav Item Clicks
    navItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        navItems.forEach(n => n.classList.remove('active'));
        item.classList.add('active');
        state.activeTab = item.getAttribute('data-tab');
        renderPage();
      });
    });
  }

  // Main Render Controller
  function renderPage() {
    destroyCharts();
    const t = i18n[state.lang];
    
    // Update Static Header Labels
    const portalTitleEl = document.getElementById('portal-title');
    if (portalTitleEl) portalTitleEl.textContent = t.portalTitle;

    switch (state.activeTab) {
      case 'dashboard':
        renderDashboard(t);
        break;
      case 'ltt':
      case 'at':
      case 'ht':
      case 'udt':
      case 'wt':
        renderCategoryPage(state.activeTab, t);
        break;
      case 'calculator':
        renderCalculatorPage(t);
        break;
      default:
        renderDashboard(t);
    }
  }

  // 1. Dashboard View
  function renderDashboard(t) {
    const s = state.data.summary;
    const divisions = state.data.divisions.filter(d => {
      if (state.selectedDistrict !== 'ALL' && d.district !== state.selectedDistrict) return false;
      return matchesKeyword(d, state.searchQuery);
    });

    contentArea.innerHTML = `
      <div class="page-title-group animate-fade">
        <div>
          <h2>${state.lang === 'si' ? 'දිස්ත්‍රික් ඉඩම් බදු ප්‍රධාන පුවරුව' : 'District Land Revenue Overview'}</h2>
          <p>${state.lang === 'si' ? 'රත්නපුර සහ කෑගල්ල ප්‍රාදේශීය ලේකම් කොට්ඨාශ 29 හි බදු සහ ආදායම් සමාලෝචනය' : 'Revenue & Tax Summary across 29 Divisional Secretariat Divisions'}</p>
        </div>
        <button class="btn-primary" onclick="openPaymentModal()">
          <i class="ri-add-line"></i> ${t.recordPaymentBtn}
        </button>
      </div>

      <!-- KPI Metrics Cards -->
      <div class="metrics-grid animate-fade">
        <div class="metric-card gold">
          <div class="metric-header">
            <span>${t.totalEstimate}</span>
            <div class="metric-icon"><i class="ri-coins-line"></i></div>
          </div>
          <div class="metric-value">${formatLkr(s.totalEstimate2026)}</div>
          <div class="metric-subtitle">${state.lang === 'si' ? '2026 වර්ෂය සඳහා බදු ඇස්තමේන්තුව' : 'Annual Estimate for Year 2026'}</div>
        </div>

        <div class="metric-card emerald">
          <div class="metric-header">
            <span>${t.totalPaid}</span>
            <div class="metric-icon"><i class="ri-checkbox-circle-line"></i></div>
          </div>
          <div class="metric-value">${formatLkr(s.totalPaid)}</div>
          <div class="metric-subtitle">${state.lang === 'si' ? 'එකතු කරගත් බදු ප්‍රතිශතය: ' : 'Collection Rate: '}${s.collectionRatePercent}%</div>
        </div>

        <div class="metric-card rose">
          <div class="metric-header">
            <span>${t.totalArrears}</span>
            <div class="metric-icon"><i class="ri-error-warning-line"></i></div>
          </div>
          <div class="metric-value">${formatLkr(s.totalArrears)}</div>
          <div class="metric-subtitle">${s.defaultingTaxpayers} ${state.lang === 'si' ? 'හිඟ බදුකරුවන් ගණන' : 'Defaulting Taxpayers'}</div>
        </div>

        <div class="metric-card cyan">
          <div class="metric-header">
            <span>${t.totalExtent}</span>
            <div class="metric-icon"><i class="ri-landscape-line"></i></div>
          </div>
          <div class="metric-value">${s.totalExtentHa} Ha</div>
          <div class="metric-subtitle">${s.totalUnits} ${state.lang === 'si' ? 'නියාමනය කළ බදු ඒකක' : 'Registered Land Units'}</div>
        </div>
      </div>

      <!-- Charts Section -->
      <div class="charts-grid animate-fade">
        <div class="glass-panel">
          <div class="panel-header">
            <h3>${state.lang === 'si' ? 'කොට්ඨාශ අනුව ආදායම් සහ හිඟ බදු සසඳනය' : 'Revenue & Arrears by DS Division'}</h3>
            <select class="select-filter" id="district-filter">
              <option value="ALL" ${state.selectedDistrict === 'ALL' ? 'selected' : ''}>${state.lang === 'si' ? 'සියලුම දිස්ත්‍රික්ක' : 'All Districts'}</option>
              <option value="Ratnapura" ${state.selectedDistrict === 'Ratnapura' ? 'selected' : ''}>Ratnapura</option>
              <option value="Kegalle" ${state.selectedDistrict === 'Kegalle' ? 'selected' : ''}>Kegalle</option>
            </select>
          </div>
          <div class="chart-container">
            <canvas id="mainBarChart"></canvas>
          </div>
        </div>

        <div class="glass-panel">
          <div class="panel-header">
            <h3>${state.lang === 'si' ? 'ඉඩම් බදු කාණ්ඩ බෙදීයාම' : 'Tax Category Share'}</h3>
          </div>
          <div class="chart-container">
            <canvas id="mainDonutChart"></canvas>
          </div>
        </div>
      </div>

      <!-- DS Division Matrix Table -->
      <div class="glass-panel animate-fade">
        <div class="panel-header">
          <h3>${state.lang === 'si' ? 'ප්‍රාදේශීය ලේකම් කොට්ඨාශ 29 හි බදු සහ හිඟ මුදල් වාර්තාව' : '29 DS Divisions Revenue & Arrears Matrix'} (${divisions.length} Divisions)</h3>
          <button class="lang-toggle-btn" onclick="exportMatrixCsv()">${t.exportCsv}</button>
        </div>
        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>${t.serialNo}</th>
                <th>${t.dsDivision}</th>
                <th>${t.landUnits}</th>
                <th>${t.extentHa}</th>
                <th>${t.valuation}</th>
                <th>${t.paidAmount}</th>
                <th>${t.arrearsAmount}</th>
                <th>${t.finesAmount}</th>
                <th>${t.status}</th>
              </tr>
            </thead>
            <tbody>
              ${divisions.map(d => `
                <tr>
                  <td>${d.id}</td>
                  <td><strong>${state.lang === 'si' ? d.name_si : d.name_en}</strong></td>
                  <td>${d.units}</td>
                  <td>${d.extent_ha}</td>
                  <td>${formatLkr(d.valuation)}</td>
                  <td>${formatLkr(d.paid)}</td>
                  <td style="color: ${d.total_arrears > 0 ? 'var(--rose-alert)' : 'inherit'}">${formatLkr(d.total_arrears)}</td>
                  <td>${formatLkr(d.fines)}</td>
                  <td>
                    <span class="badge ${d.total_arrears > 0 ? 'badge-arrears' : 'badge-active'}">
                      ${d.total_arrears > 0 ? (state.lang === 'si' ? 'හිඟ බදු ඇත' : 'In Arrears') : (state.lang === 'si' ? 'සම්පූර්ණයි' : 'Clear')}
                    </span>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    // Bind Filter Listener
    document.getElementById('district-filter').addEventListener('change', (e) => {
      state.selectedDistrict = e.target.value;
      renderPage();
    });

    renderMainCharts(divisions);
  }

  // 2. Render Category Pages (LTT, AT, HT, UDT, WT) with DEDICATED FIGURES & CHARTS
  function renderCategoryPage(catKey, t) {
    const catMap = { ltt: 'LTT', at: 'AT', ht: 'HT', udt: 'UDT', wt: 'WT' };
    const categoryCode = catMap[catKey];
    
    // Filter records by Category AND Universal Keywords
    const allCategoryRecords = state.data.sampleRecords.filter(r => r.category === categoryCode);
    const records = allCategoryRecords.filter(r => {
      if (state.selectedStatus !== 'ALL' && r.status !== state.selectedStatus) return false;
      return matchesKeyword(r, state.searchQuery);
    });

    // Compute Category Figures
    const catValuation = records.reduce((acc, r) => acc + (r.valuation || 0), 0);
    const catPaid = records.reduce((acc, r) => acc + (r.paid || 0), 0);
    const catArrears = records.reduce((acc, r) => acc + (r.arrears || 0), 0);
    const catFines = records.reduce((acc, r) => acc + (r.fines || 0), 0);
    const catExtent = records.reduce((acc, r) => acc + (r.extent_ha || 0), 0).toFixed(3);
    const catCount = records.length;

    contentArea.innerHTML = `
      <div class="page-title-group animate-fade">
        <div>
          <h2>${categoryCode} - ${state.lang === 'si' ? 'ඉඩම් බදු ලේඛනය සහ විග්‍රහය' : 'Land Tenure Register & Analytics'}</h2>
          <p>${state.lang === 'si' ? 'සියලුම බදු ඉඩම්, මුල්‍ය වාර්තා සහ කොට්ඨාශ ප්‍රගති ප්‍රස්ථාර' : 'Category parcel records, financial figures and division charts'}</p>
        </div>
        <button class="btn-primary" onclick="openPaymentModal()">${t.recordPaymentBtn}</button>
      </div>

      <!-- Category Specific Figure Cards -->
      <div class="metrics-grid animate-fade">
        <div class="metric-card gold">
          <div class="metric-header">
            <span>${categoryCode} ${state.lang === 'si' ? 'මුළු තක්සේරු වටිනාකම' : 'Total Valuation'}</span>
            <div class="metric-icon"><i class="ri-coins-line"></i></div>
          </div>
          <div class="metric-value">${formatLkr(catValuation)}</div>
          <div class="metric-subtitle">${catCount} ${state.lang === 'si' ? 'ලියාපදිංචි ඉඩම් ඒකක' : 'Registered Land Parcels'}</div>
        </div>

        <div class="metric-card emerald">
          <div class="metric-header">
            <span>${categoryCode} ${t.totalPaid}</span>
            <div class="metric-icon"><i class="ri-checkbox-circle-line"></i></div>
          </div>
          <div class="metric-value">${formatLkr(catPaid)}</div>
          <div class="metric-subtitle">${state.lang === 'si' ? 'අයකරගත් මුදල' : 'Collected Revenue'}</div>
        </div>

        <div class="metric-card rose">
          <div class="metric-header">
            <span>${categoryCode} ${t.totalArrears}</span>
            <div class="metric-icon"><i class="ri-error-warning-line"></i></div>
          </div>
          <div class="metric-value">${formatLkr(catArrears)}</div>
          <div class="metric-subtitle">${state.lang === 'si' ? 'දඩ මුදල් එකතුව: ' : 'Fines: '}${formatLkr(catFines)}</div>
        </div>

        <div class="metric-card cyan">
          <div class="metric-header">
            <span>${categoryCode} ${t.totalExtent}</span>
            <div class="metric-icon"><i class="ri-landscape-line"></i></div>
          </div>
          <div class="metric-value">${catExtent} Ha</div>
          <div class="metric-subtitle">${state.lang === 'si' ? 'ඉඩම් ප්‍රමාණය' : 'Total Hectares'}</div>
        </div>
      </div>

      <!-- Category Specific Charts Section -->
      <div class="charts-grid animate-fade">
        <div class="glass-panel">
          <div class="panel-header">
            <h3>${categoryCode} - ${state.lang === 'si' ? 'කොට්ඨාශ අනුව තක්සේරු වටිනාකම්' : 'Valuation & Arrears by Division'}</h3>
          </div>
          <div class="chart-container">
            <canvas id="categoryBarChart"></canvas>
          </div>
        </div>

        <div class="glass-panel">
          <div class="panel-header">
            <h3>${categoryCode} - ${state.lang === 'si' ? 'ගෙවීම් තත්ව බෙදීයාම' : 'Status Distribution'}</h3>
          </div>
          <div class="chart-container">
            <canvas id="categoryDonutChart"></canvas>
          </div>
        </div>
      </div>

      <!-- Category Filterable Table -->
      <div class="glass-panel animate-fade">
        <div class="filter-bar">
          <div class="filter-group">
            <label style="font-size: 13px; color: var(--text-secondary);">${state.lang === 'si' ? 'තත්වය අනුව පෙරාගන්න:' : 'Filter Status:'}</label>
            <select class="select-filter" id="status-filter">
              <option value="ALL" ${state.selectedStatus === 'ALL' ? 'selected' : ''}>${state.lang === 'si' ? 'සියලුම තත්වයන් (All Statuses)' : 'All Statuses'}</option>
              <option value="Active" ${state.selectedStatus === 'Active' ? 'selected' : ''}>Active / Clear</option>
              <option value="Arrears" ${state.selectedStatus === 'Arrears' ? 'selected' : ''}>In Arrears</option>
            </select>
          </div>
          <button class="lang-toggle-btn" onclick="exportCategoryCsv('${categoryCode}')">${t.exportCsv}</button>
        </div>

        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>${t.dsDivision}</th>
                <th>${t.gnDivision}</th>
                <th>${state.lang === 'si' ? 'බදුකරුගේ නම' : 'Taxpayer Name'}</th>
                <th>NIC</th>
                <th>${t.extentHa}</th>
                <th>${t.valuation}</th>
                <th>${t.paidAmount}</th>
                <th>${t.arrearsAmount}</th>
                <th>${t.status}</th>
                <th>${t.actions}</th>
              </tr>
            </thead>
            <tbody>
              ${records.length === 0 ? `
                <tr>
                  <td colspan="11" style="text-align:center; padding: 30px; color: var(--text-muted);">
                    ${state.lang === 'si' ? 'ගැලපෙන තොරතුරු හමුනොවුණි (No matching records found)' : 'No matching records found'}
                  </td>
                </tr>
              ` : records.map(r => `
                <tr>
                  <td><strong>${r.id}</strong></td>
                  <td>${state.lang === 'si' ? r.ds_division_si : r.ds_division_en}</td>
                  <td>${r.gn_division}</td>
                  <td>${r.owner_name}</td>
                  <td>${r.nic}</td>
                  <td>${r.extent_ha} Ha</td>
                  <td>${formatLkr(r.valuation)}</td>
                  <td>${formatLkr(r.paid)}</td>
                  <td style="color: ${r.arrears > 0 ? 'var(--rose-alert)' : 'inherit'}">${formatLkr(r.arrears)}</td>
                  <td>
                    <span class="badge ${r.status === 'Arrears' ? 'badge-arrears' : 'badge-active'}">${r.status}</span>
                  </td>
                  <td>
                    <button class="lang-toggle-btn" style="padding: 4px 10px; font-size: 11px;" onclick="alert('Record: ${r.id}\\nOwner: ${r.owner_name}\\nNIC: ${r.nic}\\nAddress: ${r.address}\\nFile No: ${r.ds_file_no}')">${t.viewDetails}</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    // Status Filter Listener
    document.getElementById('status-filter').addEventListener('change', (e) => {
      state.selectedStatus = e.target.value;
      renderPage();
    });

    renderCategoryCharts(records, categoryCode);
  }

  // 3. Render Tax Calculator Page with Figures & Comparison Chart
  function renderCalculatorPage(t) {
    contentArea.innerHTML = `
      <div class="page-title-group animate-fade">
        <div>
          <h2>${t.calcTitle}</h2>
          <p>${state.lang === 'si' ? 'ඉඩම් බදු ප්‍රමාණය සහ ප්‍රමාද දඩ මුදල් ගණනය කරන්න' : 'Estimate 2026 land revenue tax and late penalty fees'}</p>
        </div>
      </div>

      <div class="charts-grid animate-fade">
        <div class="glass-panel">
          <div class="form-group">
            <label>${t.landType}</label>
            <select class="form-control" id="calc-category">
              <option value="LTT">Long Term Lease (LTT) - Commercial / Residential</option>
              <option value="AT">Annual Agricultural Tax (AT)</option>
              <option value="HT">House Tax (HT)</option>
              <option value="UDT">Unimproved Land Tax (UDT)</option>
              <option value="WT">Water & Special Permit Tax (WT)</option>
            </select>
          </div>

          <div class="form-grid" style="margin-top: 16px;">
            <div class="form-group">
              <label>${t.extentHa}</label>
              <input type="number" step="0.01" class="form-control" id="calc-extent" value="0.50">
            </div>
            <div class="form-group">
              <label>${t.overdueYears}</label>
              <input type="number" class="form-control" id="calc-years" value="1">
            </div>
          </div>

          <button class="btn-primary" style="margin-top: 20px; width: 100%; justify-content: center;" onclick="runTaxCalculator()">
            <i class="ri-calculator-line"></i> ${t.calculateBtn}
          </button>

          <div id="calc-result" style="margin-top: 24px; padding: 20px; border-radius: var(--radius-md); background: var(--bg-primary); border: 1px solid var(--border-glow); display: none;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
              <span>${t.calculatedTax}:</span>
              <strong id="res-tax">රු. 0</strong>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
              <span>${t.calculatedFine}:</span>
              <strong id="res-fine" style="color: var(--rose-alert);">රු. 0</strong>
            </div>
            <hr style="border-color: var(--border-color); margin: 12px 0;">
            <div style="display: flex; justify-content: space-between; font-size: 18px; font-weight: 800;">
              <span>${t.totalPayable}:</span>
              <strong id="res-total" style="color: var(--emerald-primary);">රු. 0</strong>
            </div>
          </div>
        </div>

        <div class="glass-panel">
          <div class="panel-header">
            <h3>${state.lang === 'si' ? 'බදු පදනම් අනුපාත සසඳනය' : 'Tenure Category Rate Comparison'}</h3>
          </div>
          <div class="chart-container">
            <canvas id="calcRateChart"></canvas>
          </div>
        </div>
      </div>
    `;

    renderCalculatorChart();
  }

  // Render Dashboard Charts
  function renderMainCharts(divisions) {
    const barCtx = document.getElementById('mainBarChart');
    const donutCtx = document.getElementById('mainDonutChart');

    if (barCtx) {
      const topDivs = divisions.slice(0, 10);
      const labels = topDivs.map(d => state.lang === 'si' ? d.name_si : d.name_en);
      const paidVals = topDivs.map(d => d.paid);
      const arrearsVals = topDivs.map(d => d.total_arrears);

      state.chartInstance1 = new Chart(barCtx, {
        type: 'bar',
        data: {
          labels: labels,
          datasets: [
            { label: 'Paid Revenue (LKR)', data: paidVals, backgroundColor: '#10b981' },
            { label: 'Arrears (LKR)', data: arrearsVals, backgroundColor: '#f43f5e' }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: '#f9fafb' } } },
          scales: {
            x: { ticks: { color: '#9ca3af' } },
            y: { ticks: { color: '#9ca3af' } }
          }
        }
      });
    }

    if (donutCtx) {
      state.chartInstance2 = new Chart(donutCtx, {
        type: 'doughnut',
        data: {
          labels: ['Long Term Lease (LTT)', 'Annual Tax (AT)', 'House Tax (HT)', 'Unimproved Tax (UDT)', 'Water Tax (WT)'],
          datasets: [{
            data: [38, 26, 16, 12, 8],
            backgroundColor: ['#10b981', '#06b6d4', '#f59e0b', '#8b5cf6', '#ec4899']
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: '#f9fafb' } } }
        }
      });
    }
  }

  // Render Category Specific Charts
  function renderCategoryCharts(records, categoryCode) {
    const barCtx = document.getElementById('categoryBarChart');
    const donutCtx = document.getElementById('categoryDonutChart');

    if (barCtx) {
      const divMap = {};
      records.forEach(r => {
        const divName = state.lang === 'si' ? r.ds_division_si : r.ds_division_en;
        if (!divMap[divName]) divMap[divName] = { valuation: 0, arrears: 0 };
        divMap[divName].valuation += (r.valuation || 0);
        divMap[divName].arrears += (r.arrears || 0);
      });

      const labels = Object.keys(divMap);
      const valData = labels.map(k => divMap[k].valuation);
      const arrData = labels.map(k => divMap[k].arrears);

      state.chartInstance1 = new Chart(barCtx, {
        type: 'bar',
        data: {
          labels: labels.length > 0 ? labels : ['No Data'],
          datasets: [
            { label: `${categoryCode} Valuation (LKR)`, data: valData, backgroundColor: '#06b6d4' },
            { label: `${categoryCode} Arrears (LKR)`, data: arrData, backgroundColor: '#f43f5e' }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: '#f9fafb' } } },
          scales: {
            x: { ticks: { color: '#9ca3af' } },
            y: { ticks: { color: '#9ca3af' } }
          }
        }
      });
    }

    if (donutCtx) {
      const activeCount = records.filter(r => r.status === 'Active').length;
      const arrearsCount = records.filter(r => r.status === 'Arrears').length;

      state.chartInstance2 = new Chart(donutCtx, {
        type: 'doughnut',
        data: {
          labels: ['Active / Clear', 'In Arrears'],
          datasets: [{
            data: [activeCount || 1, arrearsCount],
            backgroundColor: ['#10b981', '#f43f5e']
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: '#f9fafb' } } }
        }
      });
    }
  }

  // Render Calculator Rate Chart
  function renderCalculatorChart() {
    const ctx = document.getElementById('calcRateChart');
    if (ctx) {
      state.chartInstance1 = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['LTT (Lease)', 'AT (Agri)', 'HT (House)', 'UDT (Unimproved)', 'WT (Water)'],
          datasets: [{
            label: 'Estimated Base Tax Rate per Ha (LKR)',
            data: [45000, 28000, 35000, 60000, 18000],
            backgroundColor: ['#10b981', '#06b6d4', '#f59e0b', '#8b5cf6', '#ec4899']
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: '#f9fafb' } } },
          scales: {
            x: { ticks: { color: '#9ca3af' } },
            y: { ticks: { color: '#9ca3af' } }
          }
        }
      });
    }
  }

  // Global Window Functions
  window.openPaymentModal = () => {
    if (paymentModal) paymentModal.classList.add('active');
  };

  window.closePaymentModal = () => {
    if (paymentModal) paymentModal.classList.remove('active');
  };

  window.savePaymentRecord = () => {
    const amount = Number(document.getElementById('modal-amount').value || 0);
    if (amount > 0) {
      state.data.summary.totalPaid += amount;
      state.data.summary.totalArrears = Math.max(0, state.data.summary.totalArrears - amount);
      closePaymentModal();
      renderPage();
    }
  };

  window.runTaxCalculator = () => {
    const cat = document.getElementById('calc-category').value;
    const extent = Number(document.getElementById('calc-extent').value || 0);
    const years = Number(document.getElementById('calc-years').value || 0);

    const rateMap = { LTT: 45000, AT: 28000, HT: 35000, UDT: 60000, WT: 18000 };
    const baseRate = rateMap[cat] || 35000;

    const baseTax = extent * baseRate;
    const fine = years > 0 ? baseTax * 0.15 * years : 0;
    const total = baseTax + fine;

    document.getElementById('res-tax').textContent = formatLkr(baseTax);
    document.getElementById('res-fine').textContent = formatLkr(fine);
    document.getElementById('res-total').textContent = formatLkr(total);
    document.getElementById('calc-result').style.display = 'block';
  };

  window.exportMatrixCsv = () => {
    let csv = "ID,DS Division,Units,Extent_Ha,Valuation,Paid,Arrears,Fines\n";
    state.data.divisions.forEach(d => {
      csv += `${d.id},"${d.name_en}",${d.units},${d.extent_ha},${d.valuation},${d.paid},${d.total_arrears},${d.fines}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'Ratnapura_Kegalle_Land_Tax_Revenue_2026.csv';
    link.click();
  };

  window.exportCategoryCsv = (categoryCode) => {
    const records = state.data.sampleRecords.filter(r => r.category === categoryCode);
    let csv = "ID,DS Division,GN Division,Owner Name,NIC,Extent_Ha,Valuation,Paid,Arrears,Status\n";
    records.forEach(r => {
      csv += `${r.id},"${r.ds_division_en}","${r.gn_division}","${r.owner_name}",${r.nic},${r.extent_ha},${r.valuation},${r.paid},${r.arrears},${r.status}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${categoryCode}_Land_Tenure_Register.csv`;
    link.click();
  };

  // Kickstart App
  init();
});
