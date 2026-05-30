const STORAGE_KEY = "construction-credit-ledger-v1";
const CLOUD_CONFIG_KEY = "construction-credit-ledger-cloud";
const CLOUD_TABLE = "app_state";
const CLOUD_ROW_ID = "main";
const DEFAULT_CLOUD_CONFIG = {
  url: "https://ncfzldlxuprptacrytcx.supabase.co",
  anonKey: "sb_publishable_Zg-Yx-WEwsQGjgKFtVc9_Q_yh5P4Ws9",
};
const BID_CATALOG_URL = "bid-items.json";
const VENDOR_CONTACTS_URL = "vendor-contacts.json";

const seedData = {
  projects: [
    {
      id: crypto.randomUUID(),
      name: "青埔住宅新建工程",
      owner: "大城建設",
      contract: 18600000,
      floorArea: 320,
      landCost: 52000000,
      startDate: "2026-04-10",
    },
    {
      id: crypto.randomUUID(),
      name: "台中廠辦整修工程",
      owner: "宏承開發",
      contract: 7200000,
      floorArea: 180,
      landCost: 0,
      startDate: "2026-03-18",
    },
  ],
  vendors: [
    {
      id: crypto.randomUUID(),
      name: "永信鋼筋工程行",
      taxId: "24517839",
      kind: "承包商",
      contact: "陳先生 0912-345-678",
      isPreferred: true,
      isRecommended: true,
      directorNote: "配合度高，估驗資料完整。",
    },
    {
      id: crypto.randomUUID(),
      name: "大城建設",
      taxId: "53482176",
      kind: "業主",
      contact: "王經理",
      isPreferred: false,
      isRecommended: false,
      directorNote: "",
    },
    {
      id: crypto.randomUUID(),
      name: "東和混凝土",
      taxId: "12988431",
      kind: "材料商",
      contact: "林小姐",
      isPreferred: true,
      isRecommended: false,
      directorNote: "叫料準時，價格需再議。",
    },
  ],
  contracts: [],
  contractItems: [],
  vendorItems: [],
  budgetItems: [],
  procurementItems: [],
  dailyReports: [],
  entries: [],
};

seedData.dailyReports = [
  {
    id: crypto.randomUUID(),
    projectId: seedData.projects[0].id,
    date: "2026-05-20",
    weather: "晴",
    crews: [
      { name: "鋼筋班", count: 12 },
      { name: "模板班", count: 8 },
    ],
    crewText: "鋼筋班 12人\n模板班 8人",
    workSummary: "地下室牆柱鋼筋綁紮，材料進場點收。",
    todayIssues: "B2 區鋼筋料號需複核。",
    openIssues: "等待監造確認變更圖。",
    photos: [],
  },
];

seedData.procurementItems = [
  {
    id: crypto.randomUUID(),
    projectId: seedData.projects[0].id,
    kind: "工程發包",
    itemName: "地下室鋼筋綁紮",
    quantity: 20,
    unit: "噸",
    unitPrice: 43000,
    amount: 860000,
    neededDate: "2026-05-01",
    vendorId: seedData.vendors[0].id,
    status: "已發包",
    note: "配合地下室第一期施工。",
  },
  {
    id: crypto.randomUUID(),
    projectId: seedData.projects[1].id,
    kind: "材料採購",
    itemName: "預拌混凝土",
    quantity: 95,
    unit: "m3",
    unitPrice: 4000,
    amount: 380000,
    neededDate: "2026-05-15",
    vendorId: seedData.vendors[2].id,
    status: "已到料/進場",
    note: "第二批進場。",
  },
];

seedData.budgetItems = [
  {
    id: crypto.randomUUID(),
    projectId: seedData.projects[0].id,
    workItem: "地下室鋼筋綁紮",
    plannedQuantity: 120,
    unit: "噸",
    plannedUnitPrice: 43000,
    plannedCost: 5160000,
  },
  {
    id: crypto.randomUUID(),
    projectId: seedData.projects[0].id,
    workItem: "結構體估驗",
    plannedQuantity: 1,
    unit: "式",
    plannedUnitPrice: 1500000,
    plannedCost: 1500000,
  },
  {
    id: crypto.randomUUID(),
    projectId: seedData.projects[1].id,
    workItem: "預拌混凝土",
    plannedQuantity: 680,
    unit: "m3",
    plannedUnitPrice: 4000,
    plannedCost: 2720000,
  },
];

seedData.contracts = [
  {
    id: crypto.randomUUID(),
    projectId: seedData.projects[0].id,
    vendorId: seedData.vendors[0].id,
    workItem: "地下室鋼筋綁紮",
    contractQuantity: 120,
    unit: "噸",
    unitPrice: 43000,
    contractAmount: 5160000,
  },
  {
    id: crypto.randomUUID(),
    projectId: seedData.projects[1].id,
    vendorId: seedData.vendors[2].id,
    workItem: "預拌混凝土",
    contractQuantity: 680,
    unit: "m3",
    unitPrice: 4000,
    contractAmount: 2720000,
  },
];

seedData.contractItems = [
  {
    id: crypto.randomUUID(),
    contractId: seedData.contracts[0].id,
    workItem: "地下室鋼筋綁紮第一階段",
    quantity: 20,
    unit: "噸",
    unitPrice: 43000,
    amount: 860000,
    progressRate: 16.67,
  },
  {
    id: crypto.randomUUID(),
    contractId: seedData.contracts[1].id,
    workItem: "預拌混凝土第 2 批",
    quantity: 95,
    unit: "m3",
    unitPrice: 4000,
    amount: 380000,
    progressRate: 13.97,
  },
];

seedData.entries = [
  {
    id: crypto.randomUUID(),
    date: "2026-05-05",
    dueDate: "2026-06-05",
    type: "payable",
    projectId: seedData.projects[0].id,
    vendorId: seedData.vendors[0].id,
    category: "外包工程",
    invoiceNo: "YG-20260505",
    claimNo: "第 1 期",
    workItem: "地下室鋼筋綁紮",
    quantity: 20,
    unit: "噸",
    unitPrice: 43000,
    progressRate: 35,
    amount: 860000,
    tax: 43000,
    insuranceFee: 2580,
    cleaningRate: 1,
    cleaningFee: 8600,
    cleared: 260000,
    claimDocNo: "",
    approvals: {
      site: true,
      vendor: true,
      finance: false,
      director: false,
      manager: false,
    },
    status: "部分沖帳",
    note: "地下室鋼筋綁紮第一期掛帳",
  },
  {
    id: crypto.randomUUID(),
    date: "2026-05-08",
    dueDate: "2026-06-20",
    type: "receivable",
    projectId: seedData.projects[0].id,
    vendorId: seedData.vendors[1].id,
    category: "業主請款",
    invoiceNo: "AR-260508",
    claimNo: "第 1 期",
    workItem: "結構體估驗",
    quantity: 1,
    unit: "式",
    unitPrice: 1500000,
    progressRate: 18,
    amount: 1500000,
    tax: 75000,
    insuranceFee: 4500,
    cleaningRate: 0.5,
    cleaningFee: 7500,
    cleared: 900000,
    claimDocNo: "AR-260508",
    approvals: {
      site: true,
      vendor: true,
      finance: true,
      director: true,
      manager: false,
    },
    status: "部分沖帳",
    note: "第一期工程估驗款",
  },
  {
    id: crypto.randomUUID(),
    date: "2026-05-16",
    dueDate: "2026-05-26",
    type: "payable",
    projectId: seedData.projects[1].id,
    vendorId: seedData.vendors[2].id,
    category: "材料費",
    invoiceNo: "DH-88921",
    claimNo: "第 2 批",
    workItem: "預拌混凝土",
    quantity: 95,
    unit: "m3",
    unitPrice: 4000,
    progressRate: 42,
    amount: 380000,
    tax: 19000,
    insuranceFee: 1140,
    cleaningRate: 1,
    cleaningFee: 3800,
    cleared: 0,
    claimDocNo: "",
    approvals: {
      site: false,
      vendor: false,
      finance: false,
      director: false,
      manager: false,
    },
    status: "逾期",
    note: "預拌混凝土進場掛帳",
  },
];

seedData.accounts = [
  {
    id: "account-manager",
    name: "系統主管",
    role: "manager",
    projectIds: seedData.projects.map((project) => project.id),
    assignments: seedData.projects.map((project) => ({
      projectId: project.id,
      responsibility: "主管總覽",
    })),
  },
  {
    id: "account-director",
    name: "工地主任",
    role: "director",
    projectIds: [seedData.projects[0].id],
    assignments: [
      {
        projectId: seedData.projects[0].id,
        responsibility: "現場進度、進場時間、施作數量核算",
      },
    ],
  },
  {
    id: "account-procurement",
    name: "採發人員",
    role: "procurement",
    projectIds: [seedData.projects[0].id],
    assignments: [
      {
        projectId: seedData.projects[0].id,
        responsibility: "廠商比價、議價、合約資料準備",
      },
    ],
  },
];

let state = loadState();

const money = new Intl.NumberFormat("zh-TW", {
  style: "currency",
  currency: "TWD",
  maximumFractionDigits: 0,
});

const sections = document.querySelectorAll(".section");
const navItems = document.querySelectorAll(".nav-item");
const entryDialog = document.querySelector("#entry-dialog");
const entryForm = document.querySelector("#entry-form");
const projectForm = document.querySelector("#project-form");
const dailyReportForm = document.querySelector("#daily-report-form");
const budgetItemForm = document.querySelector("#budget-item-form");
const meetingForm = document.querySelector("#meeting-form");
const procurementForm = document.querySelector("#procurement-form");
const contractForm = document.querySelector("#contract-form");
const contractItemForm = document.querySelector("#contract-item-form");
const vendorForm = document.querySelector("#vendor-form");
const vendorItemBulkForm = document.querySelector("#vendor-item-bulk-form");
const searchEntry = document.querySelector("#search-entry");
const typeFilter = document.querySelector("#type-filter");
const projectFilter = document.querySelector("#project-filter");
const accountSelect = document.querySelector("#account-select");
const roleSelect = document.querySelector("#role-select");
const accountForm = document.querySelector("#account-form");
const assignmentForm = document.querySelector("#assignment-form");
const cloudStatus = document.querySelector("#cloud-sync-status");
let editingEntryId = null;
let editingContractId = null;
let editingContractItemId = null;
let editingDailyReportId = null;
let editingBudgetItemId = null;
let editingMeetingId = null;
let editingProcurementId = null;
let editingVendorId = null;
let editingProjectId = null;
let bidCatalogLoaded = false;
let vendorContactsLoaded = false;
let activeProjectDetailId = null;

const roles = {
  site: "現場人員",
  procurement: "採發",
  vendor: "廠商",
    finance: "會計／財務",
  director: "主任",
  manager: "主管",
};

setupCollapsibleForms();

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData));
    return structuredClone(seedData);
  }

  try {
    return JSON.parse(saved);
  } catch {
    return structuredClone(seedData);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function cloudConfig() {
  try {
    return JSON.parse(localStorage.getItem(CLOUD_CONFIG_KEY) || "null") || DEFAULT_CLOUD_CONFIG;
  } catch {
    return DEFAULT_CLOUD_CONFIG;
  }
}

function saveCloudConfig(config) {
  localStorage.setItem(CLOUD_CONFIG_KEY, JSON.stringify(config));
  updateCloudStatus();
}

function updateCloudStatus(message = "") {
  if (!cloudStatus) return;
  const config = cloudConfig();
  cloudStatus.textContent = message || (config?.url && config?.anonKey ? "雲端已設定" : "本機資料");
}

async function supabaseRequest(path, options = {}) {
  const config = cloudConfig();
  if (!config?.url || !config?.anonKey) throw new Error("尚未設定雲端同步");
  const baseUrl = config.url.replace(/\/+$/, "");
  const response = await fetch(`${baseUrl}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: config.anonKey,
      Authorization: `Bearer ${config.anonKey}`,
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `雲端同步失敗：${response.status}`);
  }
  if (response.status === 204) return null;
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

async function pushCloudState() {
  updateCloudStatus("上傳中...");
  await supabaseRequest(`${CLOUD_TABLE}?on_conflict=id`, {
    method: "POST",
    headers: {
      Prefer: "resolution=merge-duplicates,return=minimal",
    },
    body: JSON.stringify([{ id: CLOUD_ROW_ID, data: state, updated_at: new Date().toISOString() }]),
  });
  updateCloudStatus("已上傳雲端");
}

async function pullCloudState() {
  updateCloudStatus("下載中...");
  const rows = await supabaseRequest(`${CLOUD_TABLE}?id=eq.${CLOUD_ROW_ID}&select=data,updated_at`);
  if (!rows?.[0]?.data) {
    updateCloudStatus();
    notify("雲端目前沒有資料，請先按「上傳雲端」。");
    return;
  }
  state = rows[0].data;
  saveState();
  render();
  updateCloudStatus(`已下載雲端 ${String(rows[0].updated_at || "").slice(0, 16).replace("T", " ")}`);
}

function setupCloudSync() {
  const current = cloudConfig() || {};
  const url = window.prompt("請貼上 Supabase Project URL", current.url || "");
  if (url === null) return;
  const anonKey = window.prompt("請貼上 Supabase anon public key", current.anonKey || "");
  if (anonKey === null) return;
  saveCloudConfig({ url: url.trim(), anonKey: anonKey.trim() });
  notify("雲端設定已儲存。第一次使用請先按「上傳雲端」。");
}

async function loadBidCatalog() {
  if (bidCatalogLoaded) return;
  bidCatalogLoaded = true;

  try {
    const response = await fetch(BID_CATALOG_URL);
    if (!response.ok) return;
    const items = await response.json();
    if (importBidCatalog(items)) {
      saveState();
      render();
    }
  } catch {
    // The app can still run without the optional bid catalog file.
  }
}

async function loadVendorContacts() {
  if (vendorContactsLoaded) return;
  vendorContactsLoaded = true;

  try {
    const response = await fetch(VENDOR_CONTACTS_URL);
    if (!response.ok) return;
    const contacts = await response.json();
    if (importVendorContacts(contacts)) {
      saveState();
      render();
    }
  } catch {
    // The app can still run without the optional vendor contact file.
  }
}

function total(entry) {
  return Math.max(
    Number(entry.amount || 0) +
      Number(entry.tax || 0) -
      Number(entry.insuranceFee || 0) -
      Number(entry.cleaningFee || 0),
    0,
  );
}

function businessTax(amount) {
  return Math.round(Number(amount || 0) * 0.05);
}

function claimAmount(quantity, unitPrice) {
  return Math.round(Number(quantity || 0) * Number(unitPrice || 0));
}

function percent(value, totalValue) {
  const total = Number(totalValue || 0);
  if (total <= 0) return null;
  return Math.round((Number(value || 0) / total) * 10000) / 100;
}

function insuranceFee(amount) {
  return Math.round(Number(amount || 0) * 0.003);
}

function cleaningFee(amount, rate) {
  const boundedRate = Math.min(Math.max(Number(rate || 0), 0.1), 3);
  return Math.round(Number(amount || 0) * (boundedRate / 100));
}

function cleared(entry) {
  return Number(entry.cleared || 0);
}

function balance(entry) {
  return Math.max(total(entry) - cleared(entry), 0);
}

function optionalNumber(value) {
  return value === "" || value === null || value === undefined ? null : Number(value);
}

function optionalMoney(value) {
  return value === null || value === undefined || value === "" ? "未設定" : money.format(Number(value || 0));
}

function optionalQuantity(value, unit = "") {
  return value === null || value === undefined || value === ""
    ? "未設定"
    : `${Number(value || 0).toLocaleString("zh-TW")} ${unit}`;
}

function costPerPing(amount, floorArea) {
  const area = Number(floorArea || 0);
  if (area <= 0) return null;
  return Math.round(Number(amount || 0) / area);
}

function isOverdue(entry) {
  return balance(entry) > 0 && entry.dueDate && entry.dueDate < today();
}

function dateFromParts(year, monthIndex, day) {
  const value = new Date(Date.UTC(year, monthIndex, day));
  return value.toISOString().slice(0, 10);
}

function addMonthsToYearMonth(year, monthIndex, offset) {
  const value = new Date(Date.UTC(year, monthIndex + offset, 1));
  return { year: value.getUTCFullYear(), monthIndex: value.getUTCMonth() };
}

function accountingPaymentSchedule(baseDate = today()) {
  const value = new Date(`${baseDate}T00:00:00`);
  const year = value.getFullYear();
  const monthIndex = value.getMonth();
  const cycleOffset = value.getDate() > 25 ? 1 : 0;
  const invoiceMonth = addMonthsToYearMonth(year, monthIndex, cycleOffset);
  const confirmMonth = addMonthsToYearMonth(year, monthIndex, cycleOffset + 1);
  const paymentMonth = addMonthsToYearMonth(year, monthIndex, cycleOffset + 2);
  return {
    invoiceDeadline: dateFromParts(invoiceMonth.year, invoiceMonth.monthIndex, 25),
    paymentConfirmDate: dateFromParts(confirmMonth.year, confirmMonth.monthIndex, 1),
    paymentDate: dateFromParts(paymentMonth.year, paymentMonth.monthIndex, 5),
  };
}

function paymentScheduleLine(entry) {
  const schedule = accountingPaymentSchedule(entry.date || today());
  const invoiceDeadline = entry.invoiceDeadline || schedule.invoiceDeadline;
  const paymentConfirmDate = entry.paymentConfirmDate || schedule.paymentConfirmDate;
  const paymentDate = entry.paymentDate || entry.dueDate || schedule.paymentDate;
  return `收票 ${invoiceDeadline}｜確認 ${paymentConfirmDate}｜支付 ${paymentDate}`;
}

function defaultApprovals() {
  return {
    site: false,
    vendor: false,
    finance: false,
    director: false,
    manager: false,
  };
}

function workflowStatus(entry) {
  const approvals = entry.approvals || defaultApprovals();
  if (!approvals.site) return "待現場確認";
  if (!approvals.vendor) return "待廠商確認";
  if (!approvals.finance) return "待會計分類／製單";
  if (!approvals.director) return "待主任確認";
  if (!approvals.manager) return "待主管核准";
  return "可請款";
}

function workflowSummary(entry) {
  const approvals = entry.approvals || defaultApprovals();
  return [
    ["現場", approvals.site],
    ["廠商", approvals.vendor],
    ["會計", approvals.finance],
    ["主任", approvals.director],
    ["主管", approvals.manager],
  ]
    .map(([label, done]) => `<span class="step ${done ? "done" : ""}">${label}</span>`)
    .join("");
}

function workflowAction(entry) {
  const approvals = entry.approvals || defaultApprovals();
  const role = roleSelect.value;
  if (role === "procurement") return null;
  if (role === "site" && !approvals.site) return ["site", "現場確認"];
  if (role === "vendor" && approvals.site && !approvals.vendor) return ["vendor", "廠商確認"];
  if (role === "finance" && approvals.site && approvals.vendor && !approvals.finance) return ["finance", "會計分類製單"];
  if (role === "director" && approvals.finance && !approvals.director) return ["director", "主任確認"];
  if (role === "manager" && approvals.director && !approvals.manager) return ["manager", "主管核准"];
  return null;
}

function nextClaimDocNo() {
  return `CL-${today().replaceAll("-", "")}-${String(state.entries.length + 1).padStart(3, "0")}`;
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function findProject(id) {
  return state.projects.find((project) => project.id === id);
}

function findVendor(id) {
  return state.vendors.find((vendor) => vendor.id === id);
}

function findMatchingContract(entry) {
  return state.contracts.find((contract) => {
    const sameProject = contract.projectId === entry.projectId;
    const sameVendor = contract.vendorId === entry.vendorId;
    const sameItem = !contract.workItem || contract.workItem === entry.workItem;
    return sameProject && sameVendor && sameItem && contract.contractAmount !== null && contract.contractAmount !== undefined;
  });
}

function paymentProgress(entry) {
  const contract = findMatchingContract(entry);
  if (!contract) return null;
  return percent(Number(entry.amount || 0), contract.contractAmount);
}

function safeFolderName(name) {
  return String(name || "未命名工程")
    .replace(/[\\/:*?"<>|]/g, "-")
    .replace(/\s+/g, " ")
    .trim();
}

function slugId(value) {
  let hash = 0;
  const text = String(value || "");
  for (let index = 0; index < text.length; index += 1) {
    hash = (hash * 31 + text.charCodeAt(index)) >>> 0;
  }
  return hash.toString(36);
}

function render() {
  normalizeState();
  normalizeEntries();
  normalizeProjectScope();
  renderSelectors();
  renderProjectScopeBanner();
  renderDashboard();
  renderEntries();
  renderProjects();
  renderProjectDetail();
  renderDailyReports();
  renderProjectDailyReports();
  renderProjectProgress();
  renderBudgetItems();
  renderProjectMeetings();
  renderProcurement();
  renderContracts();
  renderContractItems();
  renderVendors();
  renderReports();
  updateVendorItemSearch();
  applyRoleUi();
  updateCloudStatus();
  document.querySelector("#entry-count").textContent = `${state.entries.length} 筆掛帳`;
}

function normalizeState() {
  state.accounts ||= structuredClone(seedData.accounts || []);
  state.accounts = state.accounts.map((account) => ({
    ...account,
    projectIds: [...new Set(account.projectIds || [])],
    assignments: account.assignments || [],
  }));
  state.contracts ||= [];
  state.contractItems ||= [];
  state.vendorItems ||= [];
  state.deletedVendorItemSourceIds ||= [];
  state.deletedVendorItemKeys ||= [];
  removePlaceholderVendors();
  state.vendors = dedupeById(state.vendors || []);
  state.budgetItems ||= [];
  state.meetings ||= [];
  state.procurementItems ||= [];
  state.dailyReports ||= [];
  state.procurementItems = state.procurementItems.map((item) => ({
    ...item,
    quoteSummary: item.quoteSummary || "",
    purchaseRecommendation: item.purchaseRecommendation || "",
    workDate: item.workDate || "",
    measuredQuantity: Number(item.measuredQuantity || 0),
    measuredUnit: item.measuredUnit || "",
    accountingNote: item.accountingNote || "",
    status: item.status || "待採發",
  }));
  syncVendorItemsFromContractItems();
  state.projects = state.projects.map((project) => ({
    ...project,
    floorArea: optionalNumber(project.floorArea),
    landCost: optionalNumber(project.landCost),
    status: project.status === "保固中" ? "已完工" : project.status || "進行中",
    permitStatus: project.permitStatus || "未申請",
  }));
  repairAccountProjectAssignments();
}

function dedupeById(items = []) {
  const seen = new Set();
  return items.filter((item) => {
    if (!item?.id) return true;
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

function isPlaceholderVendorName(value) {
  return String(value || "").includes("待詢") || String(value || "").includes("待尋");
}

function removePlaceholderVendors() {
  const placeholderIds = new Set(
    (state.vendors || [])
      .filter((vendor) => isPlaceholderVendorName(vendor.name))
      .map((vendor) => vendor.id),
  );
  if (!placeholderIds.size) return;
  state.vendors = (state.vendors || []).filter((vendor) => !placeholderIds.has(vendor.id));
  state.vendorItems = (state.vendorItems || []).filter((item) => !placeholderIds.has(item.vendorId));
  state.deletedVendorItemSourceIds ||= [];
  state.deletedVendorItemKeys ||= [];
}

function normalizeProjectScope() {
  if (activeProjectDetailId && !canSeeProject(activeProjectDetailId)) {
    activeProjectDetailId = null;
  }
}

function normalizeEntries() {
  state.entries = state.entries.map((entry) => {
    const normalized = {
      ...entry,
      type: entry.type === "income" ? "receivable" : entry.type === "expense" ? "payable" : entry.type,
      tax: Number(entry.tax || businessTax(entry.amount)),
      insuranceFee: Number(entry.insuranceFee || insuranceFee(entry.amount)),
      cleaningRate: Number(entry.cleaningRate || 1),
      cleaningFee: Number(entry.cleaningFee || cleaningFee(entry.amount, entry.cleaningRate || 1)),
      claimNo: entry.claimNo || "",
      claimCategory: entry.claimCategory || (entry.type === "receivable" ? "業主請款" : "廠商請款"),
      workItem: entry.workItem || "",
      quantity: Number(entry.quantity || 0),
      unit: entry.unit || "",
      unitPrice: Number(entry.unitPrice || 0),
      progressRate: paymentProgress(entry) ?? Number(entry.progressRate || 0),
      claimDocNo: entry.claimDocNo || "",
      approvals: { ...defaultApprovals(), ...(entry.approvals || {}) },
      cleared: Number(entry.cleared || 0),
      invoiceDeadline: entry.invoiceDeadline || accountingPaymentSchedule(entry.date).invoiceDeadline,
      paymentConfirmDate: entry.paymentConfirmDate || accountingPaymentSchedule(entry.date).paymentConfirmDate,
      paymentDate: entry.paymentDate || entry.dueDate || accountingPaymentSchedule(entry.date).paymentDate,
      dueDate: entry.dueDate || entry.paymentDate || accountingPaymentSchedule(entry.date).paymentDate,
    };

    if (balance(normalized) === 0) normalized.status = "已結清";
    if (isOverdue(normalized) && normalized.status !== "已結清") normalized.status = "逾期";
    return normalized;
  });
}

function renderSelectors() {
  renderAccountControls();

  const visibleProjects = scopedProjects();
  const projectOptions = visibleProjects
    .map((project) => `<option value="${project.id}">${project.name}</option>`)
    .join("");
  const workableProjectOptions =
    visibleProjects
      .filter(canAddWorkToProject)
      .map((project) => `<option value="${project.id}">${project.name}</option>`)
      .join("") || `<option value="">目前沒有可新增施作項目的進行中工程</option>`;
  const allProjectOptions = state.projects
    .map((project) => `<option value="${project.id}">${project.name}</option>`)
    .join("");
  const vendorOptions = state.vendors
    .map((vendor) => `<option value="${vendor.id}">${vendor.name}</option>`)
    .join("");

  entryForm.elements.projectId.innerHTML = projectOptions;
  entryForm.elements.vendorId.innerHTML = vendorOptions;
  dailyReportForm.elements.projectId.innerHTML = projectOptions;
  budgetItemForm.elements.projectId.innerHTML = workableProjectOptions;
  meetingForm.elements.projectId.innerHTML = projectOptions;
  procurementForm.elements.projectId.innerHTML = projectOptions;
  procurementForm.elements.vendorId.innerHTML = `<option value="">未指定</option>${vendorOptions}`;
  contractForm.elements.projectId.innerHTML = projectOptions;
  contractForm.elements.vendorId.innerHTML = vendorOptions;
  contractItemForm.elements.vendorId.innerHTML = vendorOptions;
  vendorItemBulkForm.elements.vendorId.innerHTML = vendorOptions;
  assignmentForm.elements.projectId.innerHTML = allProjectOptions;
  renderContractSelector();

  const currentProject = projectFilter.value || "all";
  projectFilter.innerHTML = `<option value="all">全部工程</option>${projectOptions}`;
  projectFilter.value = visibleProjects.some((project) => project.id === currentProject)
    ? currentProject
    : "all";
}

function renderAccountControls() {
  const currentAccountId = accountSelect.value || state.accounts[0]?.id || "";
  const accountOptions = state.accounts
    .map((account) => `<option value="${account.id}">${account.name}｜${roles[account.role] || account.role}</option>`)
    .join("");
  accountSelect.innerHTML = accountOptions;
  accountSelect.value = state.accounts.some((account) => account.id === currentAccountId)
    ? currentAccountId
    : state.accounts[0]?.id || "";

  const account = currentAccount();
  if (account?.role && roleSelect.value !== account.role) roleSelect.value = account.role;

  assignmentForm.elements.accountId.innerHTML = accountOptions;
  renderAccountAssignments();
}

function repairAccountProjectAssignments() {
  const projectIds = new Set(state.projects.map((project) => project.id));
  state.accounts.forEach((account) => {
    account.projectIds = [...new Set(account.projectIds || [])].filter((projectId) => projectIds.has(projectId));
    account.assignments = (account.assignments || [])
      .filter((assignment) => projectIds.has(assignment.projectId))
      .filter(
        (assignment, index, rows) =>
          rows.findIndex((row) => row.projectId === assignment.projectId) === index,
      );

    if (!account.projectIds.length && account.role === "manager") {
      account.projectIds = state.projects.map((project) => project.id);
      account.assignments = state.projects.map((project) => ({
        projectId: project.id,
        responsibility: "主管總覽",
      }));
    }

    if (!account.projectIds.length && ["director", "procurement"].includes(account.role) && state.projects[0]) {
      const responsibility =
        account.role === "director"
          ? "進場時間、工程進度、施作數量核算"
          : "廠商比價、議價、合約資料準備";
      account.projectIds = [state.projects[0].id];
      account.assignments = [{ projectId: state.projects[0].id, responsibility }];
    }
  });
}

function currentAccount() {
  return state.accounts.find((account) => account.id === accountSelect.value) || state.accounts[0] || null;
}

function canAccessAllProjects() {
  return roleSelect.value === "manager" || currentAccount()?.role === "manager";
}

function accessibleProjects() {
  const account = currentAccount();
  if (!account) return [];
  if (canAccessAllProjects()) return state.projects;
  if (!account.projectIds?.length) return [];
  const ids = new Set(account.projectIds);
  return state.projects.filter((project) => ids.has(project.id));
}

function activeProject() {
  return activeProjectDetailId ? findProject(activeProjectDetailId) : null;
}

function scopedProjects() {
  const project = activeProject();
  if (project && canSeeProject(project.id)) return [project];
  return accessibleProjects();
}

function scopedProjectIds() {
  return new Set(scopedProjects().map((project) => project.id));
}

function canSeeProject(projectId) {
  return canAccessAllProjects() || accessibleProjects().some((project) => project.id === projectId);
}

function canAddWorkToProject(project) {
  return (project?.status || "進行中") !== "已完工";
}

function renderProjectScopeBanner() {
  const banner = document.querySelector("#project-scope-banner");
  if (!banner) return;
  const project = activeProject();
  if (!project || !canSeeProject(project.id)) {
    banner.hidden = true;
    return;
  }
  banner.hidden = false;
  const warrantySummary = projectWarrantySummary(project.id);
  document.querySelector("#project-scope-name").textContent =
    `${project.name}｜${project.status || "進行中"}｜${project.permitStatus || "未申請"}｜${warrantySummary.label}`;
}

function renderAccountAssignments() {
  const canManage = roleSelect.value === "manager";
  accountForm.querySelectorAll("input, select, button").forEach((field) => {
    field.disabled = !canManage;
  });
  assignmentForm.querySelectorAll("input, select, button").forEach((field) => {
    field.disabled = !canManage;
  });

  document.querySelector("#account-assignment-list").innerHTML =
    state.accounts
      .map((account) => {
        const lines = (account.assignments || [])
          .map((assignment) => {
            const project = findProject(assignment.projectId);
            return `
              <div class="account-assignment-line">
                <span>${project?.name || "未指定工程"}：${assignment.responsibility || "未填負責內容"}</span>
                ${
                  canManage
                    ? `<button class="text-button" data-remove-assignment="${account.id}" data-project-id="${assignment.projectId}">移除</button>`
                    : ""
                }
              </div>
            `;
          })
          .join("");
        return `
          <div class="summary-row">
            <div>
              <strong>${account.name}｜${roles[account.role] || account.role}</strong>
              <div class="account-assignment-lines">${lines || "尚未指派工程"}</div>
            </div>
            ${
              canManage
                ? `<button class="text-button" data-delete-account="${account.id}">刪除帳號</button>`
                : ""
            }
          </div>
        `;
      })
      .join("") || empty("尚未建立帳號");
}

function renderContractSelector() {
  const selectedVendorId = contractItemForm.elements.vendorId.value || state.vendors[0]?.id || "";
  const currentContractId = contractItemForm.elements.contractId.value;
  const vendorContracts = state.contracts.filter((contract) => contract.vendorId === selectedVendorId);
  renderVendorItemSelector(selectedVendorId);
  contractItemForm.elements.contractId.innerHTML =
    vendorContracts
      .map((contract) => {
        const project = findProject(contract.projectId);
        const vendor = findVendor(contract.vendorId);
        return `<option value="${contract.id}">${project?.name || "未指定工程"}｜${vendor?.name || "未指定廠商"}｜${contract.workItem}</option>`;
      })
      .join("") || `<option value="">請先建立此廠商合約</option>`;
  contractItemForm.elements.contractId.value = vendorContracts.some((contract) => contract.id === currentContractId)
    ? currentContractId
    : vendorContracts[0]?.id || "";
  updateContractItemPreview(false);
}

function renderVendorItemSelector(vendorId = contractItemForm.elements.vendorId.value) {
  const currentItemId = contractItemForm.elements.savedVendorItemId?.value || "";
  const items = vendorItemsFor(vendorId);
  if (!contractItemForm.elements.savedVendorItemId) return;

  contractItemForm.elements.savedVendorItemId.innerHTML =
    `<option value="">自行輸入新配合品項</option>` +
    items
      .map((item) => {
        const priceText = Number(item.unitPrice || 0) > 0 ? `｜${money.format(Number(item.unitPrice || 0))}` : "";
        return `<option value="${item.id}">${item.name}${item.unit ? `｜${item.unit}` : ""}${priceText}</option>`;
      })
      .join("");
  contractItemForm.elements.savedVendorItemId.value = items.some((item) => item.id === currentItemId)
    ? currentItemId
    : "";
}

function updateVendorItemSearch() {
  const container = document.querySelector("#vendor-item-search-results");
  const input = contractItemForm.elements.vendorItemSearch;
  if (!container || !input) return;

  const query = normalizeSearchText(input.value);
  if (!query) {
    container.innerHTML = "";
    return;
  }

  const matches = state.vendorItems
    .filter((item) => vendorItemMatches(item, query))
    .slice(0, 80);
  const grouped = Object.values(
    matches.reduce((groups, item) => {
      const vendor = findVendor(item.vendorId);
      const key = item.vendorId || "unknown";
      groups[key] ||= { vendor, items: [] };
      groups[key].items.push(item);
      return groups;
    }, {}),
  )
    .sort((a, b) => {
      const recommended = Number(Boolean(b.vendor?.isRecommended)) - Number(Boolean(a.vendor?.isRecommended));
      if (recommended !== 0) return recommended;
      return a.items[0].unitPrice - b.items[0].unitPrice;
    })
    .slice(0, 8);

  container.innerHTML =
    grouped
      .map(({ vendor, items }) => vendorItemSuggestionCard(vendor, items))
      .join("") || empty("找不到符合的廠商或配合項目");
}

function vendorItemSuggestionCard(vendor, items) {
  const prices = items.map((item) => Number(item.unitPrice || 0)).filter(Boolean);
  const low = prices.length ? Math.min(...prices) : 0;
  const high = prices.length ? Math.max(...prices) : 0;
  const categories = [...new Set(items.map((item) => item.category).filter(Boolean))].join("、");
  const previewItems = items.slice(0, 3).map((item) => item.name).join("、");
  const firstItem = items[0];

  return `
    <article class="suggestion-card">
      <strong>${vendor?.name || "未指定廠商"}</strong>
      ${vendor ? vendorTags(vendor) : ""}
      <span>${categories || vendor?.kind || "未分類"}・${items.length} 個符合品項・參考單價 ${low ? `${money.format(low)}${high !== low ? ` ~ ${money.format(high)}` : ""}` : "未設定"}</span>
      <span>${previewItems}</span>
      <footer>
        <button class="text-button" type="button" data-use-vendor-item="${firstItem.id}">套用此廠商與品項</button>
      </footer>
    </article>
  `;
}

function vendorItemMatches(item, query) {
  return normalizeSearchText(
    `${item.name} ${item.category} ${item.note} ${item.brand} ${findVendor(item.vendorId)?.name || ""}`,
  ).includes(query);
}

function normalizeSearchText(value) {
  return String(value || "").trim().toLowerCase().replace(/\s+/g, "");
}

function renderDashboard() {
  const month = today().slice(0, 7);
  const scopedEntries = selectedEntries();
  const monthEntries = scopedEntries.filter((entry) => entry.date.startsWith(month));
  const monthBooked = sum(monthEntries, total);
  const monthCleared = sum(monthEntries, cleared);
  const openTotal = sum(scopedEntries, balance);
  const overdueTotal = sum(scopedEntries.filter(isOverdue), balance);

  document.querySelector("#month-booked").textContent = money.format(monthBooked);
  document.querySelector("#month-cleared").textContent = money.format(monthCleared);
  document.querySelector("#open-total").textContent = money.format(openTotal);
  document.querySelector("#overdue-total").textContent = money.format(overdueTotal);

  renderProjectBars();
  renderRecentEntries();
  renderWorkQueue();
  renderRoleTasks();
  renderRolePermissions();
}

function renderProjectBars() {
  const rows = scopedProjects().map((project) => {
    const entries = state.entries.filter((entry) => entry.projectId === project.id);
    return { project, open: sum(entries, balance) };
  });
  const max = Math.max(...rows.map((row) => row.open), 1);

  document.querySelector("#project-bars").innerHTML =
    rows
      .sort((a, b) => b.open - a.open)
      .map(
        ({ project, open }) => `
          <div class="bar-row">
            <div class="bar-label">
              <strong>${project.name}</strong>
              <span>${money.format(open)}</span>
            </div>
            <div class="bar-track">
              <div class="bar-fill" style="width: ${(open / max) * 100}%"></div>
            </div>
          </div>
        `,
      )
      .join("") || empty("尚無掛帳資料");
}

function renderRecentEntries() {
  const recent = [...selectedEntries()]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  document.querySelector("#recent-entries").innerHTML =
    recent
      .map((entry) => {
        const project = findProject(entry.projectId);
        const vendor = findVendor(entry.vendorId);
        return `
          <article class="activity-item">
            <div>
              <strong>${entry.note || entry.category}</strong>
              <span>${entry.date}・${project?.name || "未指定"}・${vendor?.name || "未指定"}</span>
            </div>
            <b class="${entry.type === "receivable" ? "amount-income" : "amount-expense"}">
              ${entry.type === "receivable" ? "應收" : "應付"} ${money.format(balance(entry))}
            </b>
          </article>
        `;
      })
      .join("") || empty("還沒有掛帳紀錄");
}

function renderWorkQueue() {
  const queue = selectedEntries()
    .filter((entry) => balance(entry) > 0)
    .filter((entry) => workflowAction(entry) || isOverdue(entry))
    .sort((a, b) => {
      const overdueCompare = Number(isOverdue(b)) - Number(isOverdue(a));
      if (overdueCompare !== 0) return overdueCompare;
      return String(a.dueDate || "").localeCompare(String(b.dueDate || ""));
    })
    .slice(0, 6);

  document.querySelector("#work-queue").innerHTML =
    queue
      .map((entry) => {
        const project = findProject(entry.projectId);
        const vendor = findVendor(entry.vendorId);
        return `
          <article class="activity-item">
            <div>
              <strong>${project?.name || "未指定"}｜${vendor?.name || "未指定"}</strong>
              <span>${entry.claimNo || "未填期別"}・${workflowStatus(entry)}・${paymentScheduleLine(entry)}</span>
            </div>
            <b class="${isOverdue(entry) ? "amount-expense" : "amount-income"}">${money.format(balance(entry))}</b>
          </article>
        `;
      })
      .join("") || empty("目前沒有待處理請款");
}

function renderRoleTasks() {
  const tasks = roleTasks().slice(0, 8);
  document.querySelector("#role-task-list").innerHTML =
    tasks
      .map(
        (task) => `
          <article class="activity-item">
            <div>
              <strong>${task.title}</strong>
              <span>${task.detail}</span>
            </div>
            <b>${task.badge}</b>
          </article>
        `,
      )
      .join("") || empty("目前沒有新增待辦事項");
}

function roleTasks() {
  const role = roleSelect.value;
  const visibleProjectIds = scopedProjectIds();
  const tasks = [];

  state.procurementItems
    .filter((item) => visibleProjectIds.has(item.projectId))
    .forEach((item) => {
      const project = findProject(item.projectId);
      const vendor = findVendor(item.vendorId);
      const base = `${project?.name || "未指定工程"}｜${item.itemName}`;
      const vendorText = vendor?.name ? `｜${vendor.name}` : "";

      if (role === "procurement" && item.status === "待採發") {
        tasks.push({ title: "採發待比價", detail: `${base}${vendorText}`, badge: item.neededDate || "未排程" });
      }
      if (role === "procurement" && item.status === "比價中") {
        tasks.push({ title: "採發需提供比價單", detail: `${base}｜填寫比價紀錄與建議廠商`, badge: "比價中" });
      }
      if (role === "director" && item.status === "待主任確認廠商") {
        tasks.push({ title: "主任待確認廠商", detail: `${base}${vendorText}｜確認採發需求、廠商與數量`, badge: "採發" });
      }
      if (role === "procurement" && item.status === "採發議價中") {
        tasks.push({ title: "採發待議價", detail: `${base}${vendorText}｜與廠商確認價格、條件與合約資料`, badge: "議價" });
      }
      if (role === "manager" && item.status === "待主管確認") {
        tasks.push({ title: "主管待確認採發", detail: `${base}${vendorText}｜確認議價結果並同意準備合約`, badge: "核准" });
      }
      if (role === "procurement" && item.status === "準備合約") {
        tasks.push({ title: "採發待準備合約", detail: `${base}${vendorText}｜整理合約資料與附件`, badge: "合約" });
      }
      if (role === "director" && item.status === "待主任排進場") {
        tasks.push({ title: "主任待排進場", detail: `${base}${vendorText}｜確認進場與施作時間`, badge: item.workDate || "待排" });
      }
      if (role === "director" && item.status === "進場施作中") {
        tasks.push({ title: "主任待追蹤施作", detail: `${base}${vendorText}｜施作完成後核算數量`, badge: "現場" });
      }
      if (role === "director" && item.status === "主任核算數量") {
        tasks.push({ title: "主任待核算數量", detail: `${base}${vendorText}｜填寫實作實算數量後送會計`, badge: "核算" });
      }
      if (role === "finance" && item.status === "待會計計價") {
        tasks.push({ title: "會計待計價", detail: `${base}${vendorText}｜依主任核算數量準備付款`, badge: "計價" });
      }
    });

  selectedEntries().forEach((entry) => {
    const action = workflowAction(entry);
    if (!action) return;
    const project = findProject(entry.projectId);
    const vendor = findVendor(entry.vendorId);
    tasks.push({
      title: action[1],
      detail: `${project?.name || "未指定工程"}｜${vendor?.name || "未指定"}｜${entry.claimCategory || "未分類"}｜${entry.claimNo || "未填期別"}｜${paymentScheduleLine(entry)}`,
      badge: money.format(balance(entry)),
    });
  });

  return tasks;
}

function renderRolePermissions() {
  const permissions = {
    site: ["填寫日報與現場數量", "確認實作實算內容", "送出現場確認"],
    procurement: ["尋找施作廠商", "建立比價紀錄", "與廠商議價", "準備合約資料"],
    vendor: ["確認本次施作與請款內容"],
    finance: ["請款分類", "每月25日前收廠商發票", "下月1日確認款項", "下下月5日支付"],
    director: ["確認現場請款", "確認採發推薦廠商", "排定進場時間", "施作後核算數量"],
    manager: ["最終核准請款", "確認採發議價結果", "同意準備合約"],
  };
  const role = roleSelect.value;
  const taskCount = roleTasks().length;
  document.querySelector("#role-permissions").innerHTML = `
    <div class="summary-row">
      <strong>${roles[role] || "未指定角色"}｜${taskCount} 筆待辦</strong>
      <span>${(permissions[role] || []).join("、")}</span>
    </div>
  `;
}

function applyRoleUi() {
  const role = roleSelect.value;
  setFormAccess(projectForm, ["manager"].includes(role));
  setFormAccess(budgetItemForm, ["manager", "director"].includes(role));
  setFormAccess(meetingForm, ["manager", "director", "procurement", "finance", "site"].includes(role));
  setFormAccess(dailyReportForm, ["manager", "director", "site"].includes(role));
  setFormAccess(procurementForm, ["manager", "procurement", "director", "finance"].includes(role));
  setFormAccess(contractForm, ["manager", "procurement"].includes(role));
  setFormAccess(contractItemForm, ["manager", "director", "procurement"].includes(role));
  setFormAccess(vendorForm, role !== "vendor");
  setFormAccess(accountForm, role === "manager");
  setFormAccess(assignmentForm, role === "manager");
}

function setupCollapsibleForms() {
  document.querySelectorAll("form.panel").forEach((form) => {
    if (form.id === "vendor-form") return;
    const header = form.querySelector(".panel-header");
    if (!header || header.querySelector(".form-toggle")) return;
    form.classList.add("panel-form-collapsed");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "text-button form-toggle";
    button.textContent = "展開";
    button.addEventListener("click", () => {
      const collapsed = form.classList.toggle("panel-form-collapsed");
      button.textContent = collapsed ? "展開" : "收合";
    });
    header.append(button);
  });
}

function setFormAccess(form, canEdit) {
  if (!form) return;
  form.classList.toggle("locked-form", !canEdit);
  form.querySelectorAll("input, select, textarea, button").forEach((field) => {
    field.disabled = !canEdit;
  });
}

function renderEntries() {
  const query = searchEntry.value.trim().toLowerCase();
  const type = typeFilter.value;
  const rows = selectedEntries()
    .filter((entry) => type === "all" || entry.type === type)
    .filter((entry) => {
      const project = findProject(entry.projectId)?.name || "";
      const vendor = findVendor(entry.vendorId)?.name || "";
      return `${project} ${vendor} ${entry.claimNo} ${entry.workItem} ${entry.note} ${entry.category}`
        .toLowerCase()
        .includes(query);
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  document.querySelector("#entry-table").innerHTML =
    rows
      .map((entry) => {
        const project = findProject(entry.projectId);
        const vendor = findVendor(entry.vendorId);
        const amountClass = entry.type === "receivable" ? "amount-income" : "amount-expense";
        const currentProgress = paymentProgress(entry);
        return `
          <tr>
            <td>${entry.date}</td>
            <td><strong>${project?.name || "未指定"}</strong><br><span>${vendor?.name || "未指定"}・${entry.type === "receivable" ? "應收" : "應付"}</span></td>
            <td><strong>${entry.claimNo || "未填期別"}</strong><br><span>${entry.claimCategory || entry.category || "未分類"}・${entry.workItem || entry.category || "-"}</span><br><span>${entry.note || entry.invoiceNo || ""}</span></td>
            <td>${Number(entry.quantity || 0).toLocaleString("zh-TW")} ${entry.unit || ""}<br><span>${money.format(Number(entry.unitPrice || 0))}</span></td>
            <td><strong>${money.format(Number(entry.amount || 0))}</strong><br><span>${currentProgress === null ? "未設定合約" : `出款 ${currentProgress}%`}</span></td>
            <td>稅 ${money.format(Number(entry.tax || 0))}<br><span>保 ${money.format(Number(entry.insuranceFee || 0))} / 清 ${money.format(Number(entry.cleaningFee || 0))}</span></td>
            <td class="${amountClass}"><strong>${money.format(balance(entry))}</strong><br><span>合計 ${money.format(total(entry))} / 已沖 ${money.format(cleared(entry))}</span><br><span>${paymentScheduleLine(entry)}</span></td>
            <td>
              <div class="workflow">
                <strong>${workflowStatus(entry)}</strong>
                <span>${entry.claimDocNo || "尚未製單"}</span>
                <div>${workflowSummary(entry)}</div>
              </div>
              <span class="status-pill ${isOverdue(entry) ? "danger" : ""}">${entry.status}</span>
            </td>
            <td>
              <button class="text-button" data-edit-entry="${entry.id}">調整</button>
              ${workflowButton(entry)}
              <button class="text-button" data-delete-entry="${entry.id}">刪除</button>
            </td>
          </tr>
        `;
      })
      .join("") || `<tr><td colspan="9">${empty("沒有符合條件的掛帳")}</td></tr>`;
}

function workflowButton(entry) {
  const action = workflowAction(entry);
  if (!action) return "";
  const [nextStep, label] = action;
  return `<button class="text-button" data-workflow-step="${nextStep}" data-entry-id="${entry.id}">${label}</button>`;
}

function renderProjects() {
  const projects = scopedProjects();
  const activeProjects = projects.filter((project) =>
    ["規劃中", "進行中", "暫停"].includes(project.status || "進行中"),
  );
  const finishedProjects = projects.filter((project) =>
    (project.status || "進行中") === "已完工",
  );
  const groups = [
    {
      title: "進行中專案",
      subtitle: "規劃中、施工中、暫停工程",
      rows: activeProjects,
    },
    {
      title: "完工／保固專案",
      subtitle: "已完工工程，保固狀態依廠商合約自動顯示",
      rows: finishedProjects,
    },
  ];
  document.querySelector("#project-list").innerHTML =
    projects.length
      ? `<div class="project-board">
          ${groups
            .map((group) => `
        <section class="project-status-group">
          <div class="project-status-heading">
            <div>
              <h3>${group.title}</h3>
              <span>${group.subtitle}</span>
            </div>
            <b>${group.rows.length} 件</b>
          </div>
          <div class="card-list">
            ${group.rows.map(projectCard).join("") || empty("目前沒有專案")}
          </div>
        </section>
      `)
            .join("")}
        </div>`
      : empty("尚未建立工程");
}

function renderProjectDetail() {
  const panel = document.querySelector("#project-detail-panel");
  if (!panel) return;
  const project = activeProjectDetailId ? findProject(activeProjectDetailId) : null;
  if (!project || !canSeeProject(project.id)) {
    panel.hidden = true;
    return;
  }

  const data = projectPackage(project.id);
  const warrantySummary = projectWarrantySummary(project.id);
  panel.hidden = false;
  document.querySelector("#project-detail-title").textContent = project.name;
  document.querySelector("#project-detail-subtitle").textContent = `${project.status || "進行中"}｜${project.permitStatus || "未申請"}｜${warrantySummary.label}｜${project.owner || "未填業主"}｜開工 ${project.startDate || "未填"}`;
  document.querySelector("#project-detail-summary").innerHTML = `
    ${projectDetailMetric("完整預算", money.format(data.summary.fullBudget))}
    ${projectDetailMetric("實際應付", money.format(data.summary.actualPayable))}
    ${projectDetailMetric("未結應付", money.format(data.summary.openPayable))}
    ${projectDetailMetric("採發需求", `${data.procurementItems.length} 筆`)}
    ${projectDetailMetric("保固狀態", warrantySummary.label)}
  `;
  const meetingLines = data.meetings.map((item) => `${formatMeetingTime(item.meetingAt)}｜${item.title}`);
  const dailyLines = data.dailyReports.map((item) => `${item.date}｜${item.workSummary || "未填施作內容"}`);
  const procurementLines = data.procurementItems.map((item) => `${item.status}｜${item.itemName}｜${money.format(Number(item.amount || 0))}`);
  const contractLines = data.contracts.map((item) => {
    const warranty = warrantyStatus(item);
    return `${findVendor(item.vendorId)?.name || "未指定"}｜${item.workItem}｜${optionalMoney(item.contractAmount)}｜保固：${warranty.label}`;
  });
  const entryLines = data.entries.map((item) => `${item.date}｜${item.claimCategory || "未分類"}｜${findVendor(item.vendorId)?.name || "未指定"}｜未結 ${money.format(balance(item))}｜${paymentScheduleLine(item)}`);
  document.querySelector("#project-detail-content").innerHTML = `
    ${projectDetailBlock("會議紀錄", meetingLines)}
    ${projectDetailBlock("每日報表", dailyLines)}
    ${projectDetailBlock("採發需求", procurementLines)}
    ${projectDetailBlock("廠商合約與保固", contractLines)}
    ${projectDetailBlock("請款掛帳", entryLines)}
  `;
}

function projectDetailMetric(label, value) {
  return `<article class="metric"><span>${label}</span><strong>${value}</strong></article>`;
}

function projectDetailBlock(title, lines) {
  const content = lines.length
    ? lines.map((line) => `<span>${escapeHtml(line)}</span>`).join("")
    : `<span class="muted-line">尚無資料</span>`;
  return `
    <section class="panel">
      <div class="panel-header"><h2>${title}</h2></div>
      <div class="summary-list detail-lines">${content}</div>
    </section>
  `;
}

function projectCard(project) {
        const entries = state.entries.filter((entry) => entry.projectId === project.id);
        const budgetItems = state.budgetItems.filter((item) => item.projectId === project.id);
        const procurementItems = state.procurementItems.filter((item) => item.projectId === project.id);
        const plannedCost = sum(budgetItems, (item) => Number(item.plannedCost || 0));
        const procurementBudget = sum(procurementItems, (item) => Number(item.amount || 0));
        const fullBudget = plannedCost + procurementBudget;
        const landCost = Number(project.landCost || 0);
        const totalDevelopmentCost = fullBudget + landCost;
        const actualCost = sum(entries.filter((entry) => entry.type === "payable"), (entry) => Number(entry.amount || 0));
        const payable = sum(entries.filter((entry) => entry.type === "payable"), balance);
        const receivable = sum(entries.filter((entry) => entry.type === "receivable"), balance);
        const variance = fullBudget - actualCost;
        const budgetPerPing = costPerPing(fullBudget, project.floorArea);
        const totalPerPing = costPerPing(totalDevelopmentCost, project.floorArea);
        const actualPerPing = costPerPing(actualCost, project.floorArea);
        const role = roleSelect.value;
        const canEditProject = ["manager", "director"].includes(role);
        const warrantySummary = projectWarrantySummary(project.id);
        const statusActions = canEditProject
          ? `
            <div class="inline-actions">
              <button class="text-button" data-project-status="進行中" data-project-id="${project.id}">進行中</button>
              <button class="text-button" data-project-status="已完工" data-project-id="${project.id}">標記完工</button>
            </div>
          `
          : "";
        return `
          <article class="entity-card project-card-compact">
            <div class="project-card-title">
              <strong>${project.name}</strong>
              <span>${project.status || "進行中"}</span>
            </div>
            <span>${project.owner || "未填業主"}・行政：${project.permitStatus || "未申請"}・保固：${warrantySummary.label}</span>
            <div class="compact-stats">
              <span>預算 <b>${money.format(fullBudget)}</b></span>
              <span>實際 <b>${money.format(actualCost)}</b></span>
              <span>應付 <b>${money.format(payable)}</b></span>
              <span>每坪 <b>${budgetPerPing === null ? "未設定" : money.format(budgetPerPing)}</b></span>
            </div>
            <footer>
              ${statusActions}
              ${
                canEditProject
                  ? `<div class="inline-actions">
                      <button class="text-button" data-project-permit="建照申請中" data-project-id="${project.id}">請建照</button>
                      <button class="text-button" data-project-permit="使照申請中" data-project-id="${project.id}">請使照</button>
                      <button class="text-button" data-project-permit="已取得使照" data-project-id="${project.id}">使照完成</button>
                    </div>`
                  : ""
              }
              ${role === "manager" ? `<button class="text-button" data-edit-project="${project.id}">編輯工程</button>` : ""}
              <button class="primary-button" data-open-project-detail="${project.id}">進入專案</button>
            </footer>
          </article>
        `;
}

function renderBudgetItems() {
  const projectIds = scopedProjectIds();
  document.querySelector("#budget-item-list").innerHTML =
    budgetOverviewRows()
      .filter((item) => projectIds.has(item.projectId))
      .map((item) => {
        const project = findProject(item.projectId);
        const entries = entriesForBudgetItem(item);
        const actualQuantity = sum(entries, (entry) => Number(entry.quantity || 0));
        const actualAmount = sum(entries, (entry) => Number(entry.amount || 0));
        const hasPlannedQuantity = item.plannedQuantity !== null && item.plannedQuantity !== undefined;
        const hasPlannedCost = item.plannedCost !== null && item.plannedCost !== undefined;
        const remainingQuantity = hasPlannedQuantity
          ? Math.max(Number(item.plannedQuantity || 0) - actualQuantity, 0)
          : null;
        const remainingCost = hasPlannedCost ? Math.max(Number(item.plannedCost || 0) - actualAmount, 0) : null;
        return `
          <article class="entity-card contract-card">
            <strong>${project?.name || "未指定工程"}｜${item.workItem}</strong>
            <span>${item.isSynthetic ? "由掛帳自動分類" : `預計 ${optionalQuantity(item.plannedQuantity, item.unit || "")}・單價 ${optionalMoney(item.plannedUnitPrice)}`}</span>
            <div class="contract-stats">
              <span>預計成本 <b>${optionalMoney(item.plannedCost)}</b></span>
              <span>實際數量 <b>${actualQuantity.toLocaleString("zh-TW")} ${item.unit || ""}</b></span>
              <span>實際金額 <b>${money.format(actualAmount)}</b></span>
              <span>剩餘數量 <b>${remainingQuantity === null ? "未設定" : `${remainingQuantity.toLocaleString("zh-TW")} ${item.unit || ""}`}</b></span>
              <span>剩餘成本 <b>${optionalMoney(remainingCost)}</b></span>
            </div>
            ${
              item.isSynthetic
                ? ""
                : `<footer>
                    <button class="text-button" data-edit-budget-item="${item.id}">調整項目</button>
                    <button class="text-button" data-delete-budget-item="${item.id}">刪除項目</button>
                  </footer>`
            }
          </article>
        `;
      })
      .join("") || empty("尚未建立工程施作項目");
}

function renderProjectMeetings() {
  document.querySelector("#project-meeting-list").innerHTML =
    scopedProjects()
      .map((project) => projectMeetingCard(project))
      .filter(Boolean)
      .join("") || empty("尚未建立工程會議紀錄");
}

function projectMeetingCard(project) {
  const meetings = state.meetings
    .filter((meeting) => meeting.projectId === project.id)
    .sort((a, b) => String(b.meetingAt || "").localeCompare(String(a.meetingAt || "")));
  if (!meetings.length) return "";

  return `
    <article class="entity-card contract-card">
      <strong>${project.name}</strong>
      <span>${meetings.length} 筆會議紀錄・最新 ${formatMeetingTime(meetings[0].meetingAt)}</span>
      <div class="vendor-contract-lines">${meetings.map(meetingLine).join("")}</div>
    </article>
  `;
}

function meetingLine(meeting) {
  return `
    <div class="vendor-contract-line">
      <strong>${formatMeetingTime(meeting.meetingAt)}｜${meeting.title}</strong>
      <span>參與人員：${meeting.attendees || "未填"}</span>
      <span>會議內容：${meeting.content || "未填"}</span>
      <span>待辦事項：${meeting.todo || "無"}</span>
      <footer>
        <button class="text-button" data-edit-meeting="${meeting.id}">調整會議</button>
        <button class="text-button" data-delete-meeting="${meeting.id}">刪除會議</button>
      </footer>
    </div>
  `;
}

function formatMeetingTime(value) {
  if (!value) return "未設定時間";
  return String(value).replace("T", " ");
}

function renderDailyReports() {
  const list = document.querySelector("#daily-report-list");
  if (!list) return;
  list.innerHTML =
    scopedProjects()
      .map((project) => dailyReportProjectCard(project))
      .filter(Boolean)
      .join("") || empty("尚未建立每日報表");
}

function renderProjectDailyReports() {
  document.querySelector("#project-daily-report-list").innerHTML =
    scopedProjects()
      .map((project) => projectDailyReportBoard(project))
      .join("") || empty("尚未建立工程");
}

function dailyReportProjectCard(project, limit = null) {
  const reports = state.dailyReports
    .filter((report) => report.projectId === project.id)
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
  if (!reports.length) return "";

  const openIssueCount = reports.filter((report) => String(report.openIssues || "").trim()).length;
  const latestDate = reports[0]?.date || "未設定";
  const visibleReports = limit ? reports.slice(0, limit) : reports;
  return `
    <article class="entity-card contract-card">
      <strong>${project.name}</strong>
      <span>${reports.length} 筆日報・最新 ${latestDate}・未處理問題 ${openIssueCount} 筆</span>
      <div class="vendor-contract-lines">${visibleReports.map(dailyReportLine).join("")}</div>
    </article>
  `;
}

function projectDailyReportBoard(project) {
  const reports = state.dailyReports
    .filter((report) => report.projectId === project.id)
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
  const latestReport = reports[0];
  const totalReportCrew = sum(reports, (report) => sum(report.crews || [], (crew) => Number(crew.count || 0)));
  const photoCount = sum(reports, (report) => (report.photos || []).length);
  const todayIssueCount = reports.filter((report) => String(report.todayIssues || "").trim()).length;
  const openIssueCount = reports.filter((report) => String(report.openIssues || "").trim()).length;

  return `
    <article class="entity-card contract-card project-daily-card">
      <div class="project-daily-header">
        <div>
          <strong>${project.name}</strong>
          <span>最新日報 ${latestReport?.date || "尚未建立"}・${reports.length} 筆紀錄</span>
        </div>
        <span class="status-pill ${openIssueCount ? "danger" : ""}">${openIssueCount ? `${openIssueCount} 筆未處理` : "無未處理問題"}</span>
      </div>
      <div class="contract-stats">
        <span>日報筆數 <b>${reports.length}</b></span>
        <span>累計出工 <b>${totalReportCrew.toLocaleString("zh-TW")} 人次</b></span>
        <span>現場照片 <b>${photoCount.toLocaleString("zh-TW")} 張</b></span>
        <span>今日問題紀錄 <b>${todayIssueCount.toLocaleString("zh-TW")} 筆</b></span>
      </div>
      ${
        reports.length
          ? `<div class="project-daily-groups">
              <section>
                <h3>最新日報</h3>
                ${dailyReportLine(latestReport)}
              </section>
              <section>
                <h3>未處理問題</h3>
                ${dailyReportIssueList(reports, "openIssues", "目前沒有未處理問題")}
              </section>
              <section>
                <h3>日報紀錄</h3>
                <div class="vendor-contract-lines">${reports.slice(0, 6).map(dailyReportSummaryLine).join("")}</div>
              </section>
            </div>`
          : empty("此工程尚未建立每日報表")
      }
    </article>
  `;
}

function dailyReportIssueList(reports, key, emptyMessage) {
  const lines = reports.filter((report) => String(report[key] || "").trim());
  if (!lines.length) return empty(emptyMessage);

  return `
    <div class="vendor-contract-lines">
      ${lines
        .map(
          (report) => `
            <div class="vendor-contract-line">
              <strong>${report.date}</strong>
              <span>${report[key]}</span>
            </div>
          `,
        )
        .join("")}
    </div>
  `;
}

function dailyReportSummaryLine(report) {
  const totalCrew = sum(report.crews || [], (crew) => Number(crew.count || 0));
  const photos = report.photos || [];
  return `
    <div class="vendor-contract-line">
      <strong>${report.date}｜${report.weather || "未填天氣"}</strong>
      <span>出工 ${totalCrew} 人・照片 ${photos.length} 張・今日問題 ${report.todayIssues ? "有" : "無"}・未處理 ${report.openIssues ? "有" : "無"}</span>
      <footer>
        <button class="text-button" data-edit-daily-report="${report.id}">調整日報</button>
        <button class="text-button" data-delete-daily-report="${report.id}">刪除日報</button>
      </footer>
    </div>
  `;
}

function renderProjectProgress() {
  document.querySelector("#project-progress-list").innerHTML =
    scopedProjects().map(projectProgressCard).join("") || empty("尚未建立工程");
}

function projectProgressCard(project) {
  const entries = state.entries.filter((entry) => entry.projectId === project.id);
  const budgetItems = state.budgetItems.filter((item) => item.projectId === project.id);
  const procurementItems = state.procurementItems.filter((item) => item.projectId === project.id);
  const contracts = state.contracts.filter((contract) => contract.projectId === project.id);
  const contractIds = new Set(contracts.map((contract) => contract.id));
  const contractItems = state.contractItems.filter((item) => contractIds.has(item.contractId));
  const reports = state.dailyReports
    .filter((report) => report.projectId === project.id)
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));

  const plannedCost = sum(budgetItems, (item) => Number(item.plannedCost || 0));
  const procurementBudget = sum(procurementItems, (item) => Number(item.amount || 0));
  const fullBudget = plannedCost + procurementBudget;
  const contractAmount = sum(contracts, (contract) => Number(contract.contractAmount || 0));
  const contractItemAmount = sum(contractItems, (item) => Number(item.amount || 0));
  const claimedAmount = sum(entries, (entry) => Number(entry.amount || 0));
  const actualCost = sum(entries.filter((entry) => entry.type === "payable"), (entry) => Number(entry.amount || 0));
  const budgetProgress = fullBudget > 0 ? percent(actualCost, fullBudget) : null;
  const contractProgress = contractAmount > 0 ? percent(contractItemAmount || claimedAmount, contractAmount) : null;
  const latestReport = reports[0];
  const openIssueCount = reports.filter((report) => String(report.openIssues || "").trim()).length;

  return `
    <article class="entity-card contract-card">
      <strong>${project.name}</strong>
      <span>最新日報 ${latestReport?.date || "未建立"}・未處理問題 ${openIssueCount} 筆</span>
      <div class="contract-stats">
        <span>完整預算 <b>${money.format(fullBudget)}</b></span>
        <span>實際成本 <b>${money.format(actualCost)}</b></span>
        <span>預算執行率 <b>${budgetProgress === null ? "未設定" : `${budgetProgress}%`}</b></span>
        <span>合約總額 <b>${contractAmount ? money.format(contractAmount) : "未設定"}</b></span>
        <span>合約進度 <b>${contractProgress === null ? "未設定" : `${contractProgress}%`}</b></span>
        <span>已請款 <b>${money.format(claimedAmount)}</b></span>
      </div>
      <div class="bar-row">
        <div class="bar-label">
          <strong>預算執行率</strong>
          <span>${budgetProgress === null ? "未設定" : `${Math.min(budgetProgress, 100)}%`}</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width: ${budgetProgress === null ? 0 : Math.min(budgetProgress, 100)}%"></div>
        </div>
      </div>
      <div class="bar-row">
        <div class="bar-label">
          <strong>合約進度</strong>
          <span>${contractProgress === null ? "未設定" : `${Math.min(contractProgress, 100)}%`}</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width: ${contractProgress === null ? 0 : Math.min(contractProgress, 100)}%"></div>
        </div>
      </div>
    </article>
  `;
}

function dailyReportLine(report) {
  const totalCrew = sum(report.crews || [], (crew) => Number(crew.count || 0));
  const photos = report.photos || [];
  return `
    <div class="vendor-contract-line">
      <strong>${report.date}｜${report.weather || "未填天氣"}｜上班 ${totalCrew} 人</strong>
      <span>工班：${(report.crews || []).map((crew) => `${crew.name} ${crew.count}人`).join("、") || "未填"}</span>
      <span>今日施作：${report.workSummary || "未填"}</span>
      <span>今日問題：${report.todayIssues || "無"}</span>
      <span>未處理問題：${report.openIssues || "無"}</span>
      <div class="photo-grid">
        ${photos
          .map(
            (photo) => `
              <figure class="photo-card">
                <img src="${photo.data}" alt="${photo.name}" loading="lazy" />
                <figcaption>${photo.name || "現場照片"}</figcaption>
              </figure>
            `,
          )
          .join("")}
      </div>
      <footer>
        <button class="text-button" data-edit-daily-report="${report.id}">調整日報</button>
        <button class="text-button" data-delete-daily-report="${report.id}">刪除日報</button>
      </footer>
    </div>
  `;
}

function renderProcurement() {
  document.querySelector("#procurement-list").innerHTML =
    scopedProjects()
      .map((project) => procurementProjectCard(project))
      .filter(Boolean)
      .join("") || empty("尚未建立採發需求");
}

function procurementProjectCard(project) {
  const items = state.procurementItems
    .filter((item) => item.projectId === project.id)
    .sort((a, b) => String(a.neededDate || "").localeCompare(String(b.neededDate || "")));
  if (!items.length) return "";

  const totalAmount = sum(items, (item) => Number(item.amount || 0));
  const earliestDate = items[0]?.neededDate || "未設定";
  const perPing = costPerPing(totalAmount, project.floorArea);
  const waitingDirector = items.filter((item) =>
    ["待主任確認廠商", "待主任排進場", "主任核算數量"].includes(item.status),
  ).length;
  const waitingManager = items.filter((item) => item.status === "待主管確認").length;
  return `
    <article class="entity-card contract-card">
      <strong>${project.name}</strong>
      <span>${items.length} 筆採發需求・最早需求 ${earliestDate}・坪數 ${project.floorArea ? `${project.floorArea} 坪` : "未設定"}</span>
      <div class="contract-stats">
        <span>預估金額 <b>${money.format(totalAmount)}</b></span>
        <span>採發每坪 <b>${perPing === null ? "未設定" : money.format(perPing)}</b></span>
        <span>待採發 <b>${items.filter((item) => item.status === "待採發").length} 筆</b></span>
        <span>比價/議價 <b>${items.filter((item) => ["比價中", "採發議價中"].includes(item.status)).length} 筆</b></span>
        <span>待主任/主管 <b>${waitingDirector + waitingManager} 筆</b></span>
      </div>
      <div class="vendor-contract-lines">${items.map(procurementItemLine).join("")}</div>
    </article>
  `;
}

function procurementItemLine(item) {
  const vendor = findVendor(item.vendorId);
  const actionButton = procurementApprovalButton(item);
  return `
    <div class="vendor-contract-line">
      <strong>${item.neededDate || "未設定時間"}｜${item.itemName}</strong>
      <span>${item.kind}・${Number(item.quantity || 0).toLocaleString("zh-TW")} ${item.unit || ""}・${money.format(Number(item.amount || 0))}</span>
      <span>建議廠商：${vendor?.name || "未指定"}・狀態：${item.status}</span>
      ${item.workDate ? `<span>預計進場/施作：${item.workDate}</span>` : ""}
      ${item.quoteSummary ? `<span>比價紀錄：${item.quoteSummary}</span>` : ""}
      ${item.purchaseRecommendation ? `<span>採發建議：${item.purchaseRecommendation}</span>` : ""}
      ${Number(item.measuredQuantity || 0) > 0 ? `<span>主任核算：${Number(item.measuredQuantity || 0).toLocaleString("zh-TW")} ${item.measuredUnit || item.unit || ""}</span>` : ""}
      ${item.accountingNote ? `<span>會計計價：${item.accountingNote}</span>` : ""}
      ${item.note ? `<span>${item.note}</span>` : ""}
      <footer>
        <button class="text-button" data-edit-procurement="${item.id}">調整需求</button>
        ${actionButton}
        <button class="text-button" data-delete-procurement="${item.id}">刪除需求</button>
      </footer>
    </div>
  `;
}

function procurementApprovalButton(item) {
  const role = roleSelect.value;
  if (role === "procurement" && item.status === "待採發") {
    return `<button class="text-button" data-procurement-status="比價中" data-procurement-id="${item.id}">開始比價</button>`;
  }
  if (role === "procurement" && item.status === "比價中") {
    return `<button class="text-button" data-procurement-status="待主任確認廠商" data-procurement-id="${item.id}">送主任確認廠商</button>`;
  }
  if (role === "director" && item.status === "待主任確認廠商") {
    return `<button class="text-button" data-procurement-status="採發議價中" data-procurement-id="${item.id}">主任確認廠商</button>`;
  }
  if (role === "procurement" && item.status === "採發議價中") {
    return `<button class="text-button" data-procurement-status="待主管確認" data-procurement-id="${item.id}">議價完成送主管</button>`;
  }
  if (role === "manager" && item.status === "待主管確認") {
    return `<button class="text-button" data-procurement-status="準備合約" data-procurement-id="${item.id}">主管確認</button>`;
  }
  if (role === "procurement" && item.status === "準備合約") {
    return `<button class="text-button" data-procurement-status="待主任排進場" data-procurement-id="${item.id}">合約準備完成</button>`;
  }
  if (role === "director" && item.status === "待主任排進場") {
    return `<button class="text-button" data-procurement-status="進場施作中" data-procurement-id="${item.id}">確認進場時間</button>`;
  }
  if (role === "director" && item.status === "進場施作中") {
    return `<button class="text-button" data-procurement-status="主任核算數量" data-procurement-id="${item.id}">施作完成核算</button>`;
  }
  if (role === "director" && item.status === "主任核算數量") {
    return `<button class="text-button" data-procurement-status="待會計計價" data-procurement-id="${item.id}">送會計計價</button>`;
  }
  if (role === "finance" && item.status === "待會計計價") {
    return `<button class="text-button" data-procurement-status="已轉請款" data-procurement-id="${item.id}">計價完成</button>`;
  }
  return "";
}

function renderContracts() {
  const projectIds = scopedProjectIds();
  const rows = contractOverviewRows().filter((contract) => projectIds.has(contract.projectId));
  const html = rows.map(contractCard).join("") || empty("尚未建立工程廠商合約");
  document.querySelector("#contract-list").innerHTML = html;
  document.querySelector("#project-contract-list").innerHTML = html;
  renderVendorContractSummary(rows);
}

function contractCard(contract) {
  const project = findProject(contract.projectId);
  const vendor = findVendor(contract.vendorId);
  const entries = entriesForContract(contract);
  const claimedAmount = sum(entries, (entry) => Number(entry.amount || 0));
  const hasAmountBudget = contract.contractAmount !== null && contract.contractAmount !== undefined;
  const claimedProgress = hasAmountBudget ? percent(claimedAmount, contract.contractAmount) : null;
  const remainingAmount = hasAmountBudget
    ? Math.max(Number(contract.contractAmount || 0) - claimedAmount, 0)
    : null;
  const pricingNote = contract.pricingNote || (contract.isSynthetic ? "由掛帳自動分類" : "未填計價方式");
  const warranty = warrantyStatus(contract);

  return `
    <article class="entity-card contract-card">
      <strong>${project?.name || "未指定工程"}｜${vendor?.name || "未指定廠商"}</strong>
      <span>${contract.workItem}・${pricingNote}</span>
      <span>保固：${warranty.label}${contract.warrantyNote ? `｜${contract.warrantyNote}` : ""}</span>
      ${contract.fileName ? `<a class="file-link" href="${contract.fileData || "#"}" download="${contract.fileName}">制式合約：${contract.fileName}</a>` : ""}
      <div class="contract-stats">
        <span>合約總價 <b>${optionalMoney(contract.contractAmount)}</b></span>
        <span>已請金額 <b>${money.format(claimedAmount)}</b></span>
        <span>已請比例 <b>${claimedProgress === null ? "未設定" : `${claimedProgress}%`}</b></span>
        <span>剩餘金額 <b>${optionalMoney(remainingAmount)}</b></span>
        <span>請款紀錄 <b>${entries.length} 筆</b></span>
        <span>保固狀態 <b>${warranty.label}</b></span>
      </div>
      ${
        contract.isSynthetic
          ? ""
          : `<footer>
              <button class="text-button" data-edit-contract="${contract.id}">調整合約</button>
              <button class="text-button" data-delete-contract="${contract.id}">刪除合約</button>
            </footer>`
      }
    </article>
  `;
}

function warrantyStatus(contract) {
  if (!contract?.warrantyUntil) return { state: "none", label: "未設定" };
  if (contract.warrantyUntil < today()) return { state: "expired", label: `保固結束（${contract.warrantyUntil}）` };
  return { state: "active", label: `保固中（至 ${contract.warrantyUntil}）` };
}

function projectWarrantySummary(projectId) {
  const warranties = state.contracts
    .filter((contract) => contract.projectId === projectId && contract.warrantyUntil)
    .map((contract) => ({
      contract,
      status: warrantyStatus(contract),
    }));

  if (!warranties.length) return { state: "none", label: "尚未設定" };

  const active = warranties.filter((item) => item.status.state === "active");
  const expired = warranties.filter((item) => item.status.state === "expired");
  const latestDate = warranties
    .map((item) => item.contract.warrantyUntil)
    .sort((a, b) => String(b).localeCompare(String(a)))[0];

  if (active.length && expired.length) {
    return { state: "mixed", label: `保固中 ${active.length} 筆／結束 ${expired.length} 筆（最晚至 ${latestDate}）` };
  }
  if (active.length) {
    return { state: "active", label: `保固中 ${active.length} 筆（最晚至 ${latestDate}）` };
  }
  return { state: "expired", label: `保固結束 ${expired.length} 筆` };
}

function renderContractItems() {
  document.querySelector("#contract-item-list").innerHTML =
    state.vendors
      .map((vendor) => vendorContractItemsCard(vendor))
      .filter(Boolean)
      .join("") || empty("尚未建立合約工作項目");
}

function vendorContractItemsCard(vendor) {
  const projectIds = scopedProjectIds();
  const vendorContracts = state.contracts.filter(
    (contract) => contract.vendorId === vendor.id && projectIds.has(contract.projectId),
  );
  const contractIds = new Set(vendorContracts.map((contract) => contract.id));
  const items = state.contractItems.filter((item) => contractIds.has(item.contractId));
  const reusableItems = vendorItemsFor(vendor.id);
  if (!vendorContracts.length && !items.length) return "";

  const totalAmount = sum(items, (item) => Number(item.amount || 0));
  const totalContractAmount = sum(vendorContracts, (contract) => Number(contract.contractAmount || 0));
  const totalProgress = totalContractAmount > 0 ? percent(totalAmount, totalContractAmount) : null;

  return `
    <article class="entity-card contract-card">
      <strong>${vendor.name}</strong>
      ${vendorTags(vendor)}
      <span>${vendor.kind}・${vendorContracts.length} 筆合約・${items.length} 個合約品項・${reusableItems.length} 個常用品項</span>
      <div class="contract-stats">
        <span>項目合計 <b>${money.format(totalAmount)}</b></span>
        <span>合約總額 <b>${totalContractAmount > 0 ? money.format(totalContractAmount) : "未設定"}</b></span>
        <span>整體進度 <b>${totalProgress === null ? "未設定" : `${totalProgress}%`}</b></span>
      </div>
      ${reusableItems.length ? `<span>此廠商另有 ${reusableItems.length} 個常用品項，可從上方搜尋帶入。</span>` : ""}
      <div class="vendor-contract-lines">${items.map(contractItemCard).join("") || empty("此廠商尚未建立合約品項")}</div>
    </article>
  `;
}

function vendorReusableItemLine(item) {
  return `
    <div class="vendor-contract-line">
      <strong>常用品項：${item.name}</strong>
      <span>${item.category ? `${item.category}・` : ""}${item.unit || "未設定單位"}・參考單價 ${Number(item.unitPrice || 0) > 0 ? money.format(Number(item.unitPrice || 0)) : "未設定"}</span>
      ${item.note ? `<span>${item.note}</span>` : ""}
      <footer>
        <button class="text-button" data-edit-vendor-item="${item.id}">編輯品項</button>
        <button class="text-button" data-delete-vendor-item="${item.id}">刪除品項</button>
      </footer>
    </div>
  `;
}

function contractItemCard(item) {
  const contract = state.contracts.find((value) => value.id === item.contractId);
  const project = contract ? findProject(contract.projectId) : null;
  const vendor = contract ? findVendor(contract.vendorId) : null;
  const progressRate = contract?.contractAmount ? percent(item.amount, contract.contractAmount) : null;
  return `
    <div class="vendor-contract-line">
      <strong>${project?.name || "未指定工程"}｜${vendor?.name || "未指定廠商"}</strong>
      <span>${contract?.workItem || "未指定合約"} / 品項：${item.workItem}</span>
      <div class="contract-stats">
        <span>數量 <b>${Number(item.quantity || 0).toLocaleString("zh-TW")} ${item.unit || ""}</b></span>
        <span>單價 <b>${money.format(Number(item.unitPrice || 0))}</b></span>
        <span>項目金額 <b>${money.format(Number(item.amount || 0))}</b></span>
        <span>合約總價 <b>${optionalMoney(contract?.contractAmount)}</b></span>
        <span>占合約總價 <b>${progressRate === null ? "未設定" : `${progressRate}%`}</b></span>
      </div>
      <footer>
        <button class="text-button" data-edit-contract-item="${item.id}">調整項目</button>
        <button class="text-button" data-delete-contract-item="${item.id}">刪除項目</button>
      </footer>
    </div>
  `;
}

function renderVendorContractSummary(rows) {
  document.querySelector("#vendor-contract-summary").innerHTML =
    state.vendors
      .map((vendor) => ({ vendor, stats: vendorStats(vendor.id, rows) }))
      .filter(({ stats }) => stats.contracts.length)
      .sort(compareVendorsByKindAndPrice)
      .map(({ vendor, stats }) => vendorContractCard(vendor, stats.contracts, stats))
      .join("") || empty("尚無廠商合約統整");
}

function vendorTags(vendor) {
  return `
    <div class="tag-row">
      ${vendor.isPreferred ? '<span class="vendor-tag preferred">好配合</span>' : ""}
      ${vendor.isRecommended ? '<span class="vendor-tag recommended">推薦給公司</span>' : ""}
    </div>
  `;
}

function vendorContractCard(vendor, contracts, stats = vendorStats(vendor.id)) {
  const contractIds = new Set(contracts.map((contract) => contract.id));
  const itemCount = state.contractItems.filter((item) => contractIds.has(item.contractId)).length;
  const reusableItems = vendorItemsFor(vendor.id);
  const itemAmount = sum(
    state.contractItems.filter((item) => contractIds.has(item.contractId)),
    (item) => Number(item.amount || 0),
  );
  const detail = contracts
    .map((contract) => {
      const project = findProject(contract.projectId);
      const contractEntries = entriesForContract(contract);
      const projectClaimed = sum(contractEntries, (entry) => Number(entry.amount || 0));
      return `
        <div class="vendor-contract-line">
          <strong>${project?.name || "未指定工程"}</strong>
          <span>${contract.workItem}・合約 ${optionalMoney(contract.contractAmount)}・已請 ${money.format(projectClaimed)}</span>
        </div>
      `;
    })
    .join("");

  return `
    <article class="entity-card contract-card">
      <strong>${vendor.name}</strong>
      ${vendorTags(vendor)}
      <span>${vendor.kind}・${stats.projectCount} 個工程・${contracts.length} 筆合約/分類・${itemCount} 個配合品項・${reusableItems.length} 個常用品項</span>
      <div class="contract-stats">
        <span>合約總額 <b>${contracts.length ? money.format(stats.contractAmount) : "未設定"}</b></span>
        <span>品項合計 <b>${money.format(itemAmount)}</b></span>
        <span>已請總額 <b>${money.format(stats.claimedAmount)}</b></span>
        <span>未結掛帳 <b>${money.format(stats.openAmount)}</b></span>
      </div>
      ${vendor.directorNote ? `<p class="director-note">主任備註：${vendor.directorNote}</p>` : ""}
      <div class="vendor-contract-lines">${detail || empty("尚無合約資料")}</div>
    </article>
  `;
}

function renderVendors() {
  const projectIds = scopedProjectIds();
  const rows = contractOverviewRows().filter((contract) => projectIds.has(contract.projectId));
  const canEditVendor = roleSelect.value !== "vendor";
  const vendorRows = state.vendors
    .map((vendor) => ({ vendor, stats: vendorStats(vendor.id, rows) }))
    .sort(compareVendorsByKindAndPrice);
  const groupedRows = groupBy(vendorRows, ({ vendor }) => vendor.kind || "未分類");
  document.querySelector("#vendor-list").innerHTML =
    Object.entries(groupedRows)
      .map(([kind, vendors]) => `
        <section class="vendor-kind-group">
          <div class="project-status-heading">
            <div>
              <h3>${kind}</h3>
              <span>同類型廠商集中比較</span>
            </div>
            <b>${vendors.length} 間</b>
          </div>
          <div class="card-list">
            ${vendors
              .map(({ vendor, stats }) => {
                const reusableItems = vendorItemsFor(vendor.id);
                return `
          <article class="entity-card">
            <strong>${vendor.name}</strong>
            ${vendorTags(vendor)}
            <span>${vendor.kind}・統編 ${vendor.taxId || "未填"}</span>
            <footer>
              <span>${vendor.contact || "未填聯絡方式"}</span>
              <span>${vendorUsage(vendor.id)} 筆掛帳</span>
              <span>${stats.contracts.length} 筆合約/分類</span>
              <span>${reusableItems.length} 個常用品項</span>
              <span>合約 ${stats.contracts.length ? money.format(stats.contractAmount) : "未設定"} / 已請 ${money.format(stats.claimedAmount)}</span>
            </footer>
            ${reusableItems.length ? `<div class="vendor-contract-lines">${reusableItems.map(vendorReusableItemLine).join("")}</div>` : ""}
            ${vendor.directorNote ? `<p class="director-note">主任備註：${vendor.directorNote}</p>` : ""}
            ${
              canEditVendor
                ? `<footer>
                    <button class="text-button" data-edit-vendor="${vendor.id}">編輯廠商</button>
                    <button class="text-button" data-delete-vendor="${vendor.id}">刪除廠商</button>
                  </footer>`
                : ""
            }
          </article>
        `;
              })
              .join("")}
          </div>
        </section>
      `)
      .join("") || empty("尚未建立廠商");
}

function vendorStats(vendorId, rows = contractOverviewRows()) {
  const contracts = rows.filter((contract) => contract.vendorId === vendorId);
  const projectIds = scopedProjectIds();
  const entries = state.entries.filter((entry) => entry.vendorId === vendorId && projectIds.has(entry.projectId));
  const usedProjectIds = new Set([...contracts.map((contract) => contract.projectId), ...entries.map((entry) => entry.projectId)]);
  return {
    contracts,
    contractAmount: sum(contracts, (contract) => Number(contract.contractAmount || 0)),
    claimedAmount: sum(entries, (entry) => Number(entry.amount || 0)),
    openAmount: sum(entries, balance),
    projectCount: usedProjectIds.size,
  };
}

function compareVendorsByKindAndPrice(a, b) {
  const kindCompare = String(a.vendor.kind || "").localeCompare(String(b.vendor.kind || ""), "zh-Hant");
  if (kindCompare !== 0) return kindCompare;
  const recommendationCompare = Number(Boolean(b.vendor.isRecommended)) - Number(Boolean(a.vendor.isRecommended));
  if (recommendationCompare !== 0) return recommendationCompare;
  const preferredCompare = Number(Boolean(b.vendor.isPreferred)) - Number(Boolean(a.vendor.isPreferred));
  if (preferredCompare !== 0) return preferredCompare;
  const contractCompare = b.stats.contractAmount - a.stats.contractAmount;
  if (contractCompare !== 0) return contractCompare;
  return b.stats.claimedAmount - a.stats.claimedAmount;
}

function entriesForContract(contract) {
  return state.entries.filter((entry) => {
    const sameProject = entry.projectId === contract.projectId;
    const sameVendor = entry.vendorId === contract.vendorId;
    const sameItem = !contract.workItem || entry.workItem === contract.workItem;
    return sameProject && sameVendor && sameItem;
  });
}

function entriesForBudgetItem(item) {
  return state.entries.filter((entry) => {
    const sameProject = entry.projectId === item.projectId;
    const sameItem = !item.workItem || entry.workItem === item.workItem;
    return sameProject && sameItem;
  });
}

function projectPackage(projectId) {
  const project = findProject(projectId);
  const entries = state.entries.filter((entry) => entry.projectId === projectId);
  const vendorIds = new Set(entries.map((entry) => entry.vendorId));
  state.contracts
    .filter((contract) => contract.projectId === projectId)
    .forEach((contract) => vendorIds.add(contract.vendorId));

  const budgetItems = state.budgetItems.filter((item) => item.projectId === projectId);
  const meetings = state.meetings.filter((meeting) => meeting.projectId === projectId);
  const dailyReports = state.dailyReports.filter((report) => report.projectId === projectId);
  const procurementItems = state.procurementItems.filter((item) => item.projectId === projectId);
  const contracts = state.contracts.filter((contract) => contract.projectId === projectId);
  const contractIds = new Set(contracts.map((contract) => contract.id));
  const contractItems = state.contractItems.filter((item) => contractIds.has(item.contractId));
  const vendors = state.vendors.filter((vendor) => vendorIds.has(vendor.id));
  const vendorItems = state.vendorItems.filter((item) => vendorIds.has(item.vendorId));
  const plannedCost = sum(budgetItems, (item) => Number(item.plannedCost || 0));
  const procurementBudget = sum(procurementItems, (item) => Number(item.amount || 0));
  const fullBudget = plannedCost + procurementBudget;
  const landCost = Number(project?.landCost || 0);
  const totalDevelopmentCost = fullBudget + landCost;
  const actualPayable = sum(entries.filter((entry) => entry.type === "payable"), (entry) => Number(entry.amount || 0));
  const openPayable = sum(entries.filter((entry) => entry.type === "payable"), balance);
  const openReceivable = sum(entries.filter((entry) => entry.type === "receivable"), balance);

  return {
    project,
    summary: {
      exportedAt: new Date().toISOString(),
      plannedCost,
      procurementBudget,
      fullBudget,
      landCost,
      totalDevelopmentCost,
      actualPayable,
      costVariance: fullBudget - actualPayable,
      floorArea: project?.floorArea || null,
      budgetCostPerPing: costPerPing(fullBudget, project?.floorArea),
      totalDevelopmentCostPerPing: costPerPing(totalDevelopmentCost, project?.floorArea),
      actualCostPerPing: costPerPing(actualPayable, project?.floorArea),
      openPayable,
      openReceivable,
      budgetItemCount: budgetItems.length,
      meetingCount: meetings.length,
      dailyReportCount: dailyReports.length,
      procurementItemCount: procurementItems.length,
      contractCount: contracts.length,
      contractItemCount: contractItems.length,
      entryCount: entries.length,
    },
    budgetItems,
    meetings,
    dailyReports,
    procurementItems,
    contracts,
    contractItems,
    vendorItems,
    vendors,
    entries,
  };
}

async function writeJsonFile(directoryHandle, fileName, data) {
  const fileHandle = await directoryHandle.getFileHandle(fileName, { create: true });
  const writable = await fileHandle.createWritable();
  await writable.write(JSON.stringify(data, null, 2));
  await writable.close();
}

async function exportProjectFolder(projectId) {
  const data = projectPackage(projectId);
  if (!data.project) return;
  const folderName = safeFolderName(data.project.name);

  if (!window.showDirectoryPicker) {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${folderName}-工程資料.json`;
    link.click();
    URL.revokeObjectURL(url);
    return;
  }

  const parentDirectory = await window.showDirectoryPicker({ mode: "readwrite" });
  const projectDirectory = await parentDirectory.getDirectoryHandle(folderName, { create: true });
  await writeJsonFile(projectDirectory, "工程基本資料.json", data.project);
  await writeJsonFile(projectDirectory, "工程彙總.json", data.summary);
  await writeJsonFile(projectDirectory, "施作內容與預計成本.json", data.budgetItems);
  await writeJsonFile(projectDirectory, "工程會議紀錄.json", data.meetings);
  await writeJsonFile(projectDirectory, "每日報表.json", data.dailyReports);
  await writeJsonFile(projectDirectory, "採發需求與預計時間.json", data.procurementItems);
  await writeJsonFile(projectDirectory, "工程廠商合約.json", data.contracts);
  await writeJsonFile(projectDirectory, "合約工作項目.json", data.contractItems);
  await writeJsonFile(projectDirectory, "廠商常用品項.json", data.vendorItems);
  await writeJsonFile(projectDirectory, "廠商資料.json", data.vendors);
  await writeJsonFile(projectDirectory, "掛帳與請款明細.json", data.entries);
}

function openProjectExportPage(projectId) {
  const data = projectPackage(projectId);
  if (!data.project) return;

  const page = window.open("", "_blank");
  if (!page) {
    notify("瀏覽器封鎖新分頁，請允許彈出視窗後再試一次。");
    return;
  }

  page.document.open();
  page.document.write(projectExportHtml(data));
  page.document.close();
}

function projectExportHtml(data) {
  const { project, summary } = data;
  const rows = (items, columns) =>
    items.length
      ? items
          .map(
            (item) => `
              <tr>
                ${columns.map((column) => `<td>${escapeHtml(column.value(item))}</td>`).join("")}
              </tr>
            `,
          )
          .join("")
      : `<tr><td colspan="${columns.length}">尚無資料</td></tr>`;
  const table = (title, items, columns) => `
    <section>
      <h2>${escapeHtml(title)}</h2>
      <table>
        <thead><tr>${columns.map((column) => `<th>${escapeHtml(column.label)}</th>`).join("")}</tr></thead>
        <tbody>${rows(items, columns)}</tbody>
      </table>
    </section>
  `;

  return `<!doctype html>
    <html lang="zh-Hant">
      <head>
        <meta charset="utf-8" />
        <title>${escapeHtml(project.name)} 工程資料</title>
        <style>
          body { margin: 32px; color: #1f2937; font-family: "Microsoft JhengHei", Arial, sans-serif; }
          header { display: flex; justify-content: space-between; gap: 16px; align-items: flex-start; border-bottom: 2px solid #111827; padding-bottom: 16px; }
          h1 { margin: 0 0 8px; font-size: 28px; }
          h2 { margin: 28px 0 10px; font-size: 18px; }
          .meta, .summary { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin-top: 16px; }
          .box { border: 1px solid #d1d5db; padding: 10px; border-radius: 6px; }
          .box span { display: block; color: #6b7280; font-size: 12px; }
          .box strong { display: block; margin-top: 4px; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 16px; }
          th, td { border: 1px solid #d1d5db; padding: 8px; text-align: left; vertical-align: top; font-size: 13px; }
          th { background: #f3f4f6; }
          button { border: 1px solid #111827; background: #111827; color: white; border-radius: 6px; padding: 8px 12px; cursor: pointer; }
          @media print { button { display: none; } body { margin: 12mm; } }
        </style>
      </head>
      <body>
        <header>
          <div>
            <h1>${escapeHtml(project.name)}</h1>
            <div>業主：${escapeHtml(project.owner || "未填")}｜開工：${escapeHtml(project.startDate || "未填")}</div>
          </div>
          <button onclick="window.print()">列印 / 另存 PDF</button>
        </header>
        <div class="summary">
          ${summaryBox("完整工程預算", money.format(summary.fullBudget))}
          ${summaryBox("購地成本", money.format(summary.landCost))}
          ${summaryBox("總開發成本", money.format(summary.totalDevelopmentCost))}
          ${summaryBox("實際應付", money.format(summary.actualPayable))}
          ${summaryBox("未結應付", money.format(summary.openPayable))}
          ${summaryBox("未結應收", money.format(summary.openReceivable))}
          ${summaryBox("營造每坪", summary.budgetCostPerPing === null ? "未設定" : money.format(summary.budgetCostPerPing))}
          ${summaryBox("實際每坪", summary.actualCostPerPing === null ? "未設定" : money.format(summary.actualCostPerPing))}
        </div>
        ${table("會議紀錄", data.meetings, [
          { label: "時間", value: (item) => formatMeetingTime(item.meetingAt) },
          { label: "主題", value: (item) => item.title || "" },
          { label: "參與人員", value: (item) => item.attendees || "" },
          { label: "待辦", value: (item) => item.todo || "" },
        ])}
        ${table("採發需求", data.procurementItems, [
          { label: "需求時間", value: (item) => item.neededDate || "" },
          { label: "項目", value: (item) => item.itemName || "" },
          { label: "狀態", value: (item) => item.status || "" },
          { label: "預估金額", value: (item) => money.format(Number(item.amount || 0)) },
        ])}
        ${table("廠商合約", data.contracts, [
          { label: "廠商", value: (item) => findVendor(item.vendorId)?.name || "" },
          { label: "合約項目", value: (item) => item.workItem || "" },
          { label: "計價方式", value: (item) => item.pricingNote || "" },
          { label: "合約總價", value: (item) => optionalMoney(item.contractAmount) },
        ])}
        ${table("請款掛帳", data.entries, [
          { label: "日期", value: (item) => item.date || "" },
          { label: "廠商", value: (item) => findVendor(item.vendorId)?.name || "" },
          { label: "分類/期別/項目", value: (item) => `${item.claimCategory || ""} ${item.claimNo || ""} ${item.workItem || ""}` },
          { label: "會計付款節點", value: (item) => paymentScheduleLine(item) },
          { label: "未結", value: (item) => money.format(balance(item)) },
        ])}
        ${table("每日報表", data.dailyReports, [
          { label: "日期", value: (item) => item.date || "" },
          { label: "天氣", value: (item) => item.weather || "" },
          { label: "今日施作", value: (item) => item.workSummary || "" },
          { label: "未處理問題", value: (item) => item.openIssues || "" },
        ])}
      </body>
    </html>`;
}

function summaryBox(label, value) {
  return `<div class="box"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function notify(message) {
  window.alert(message);
}

function budgetOverviewRows() {
  const explicitRows = state.budgetItems.map((item) => ({ ...item, isSynthetic: false }));
  const explicitKeys = new Set(explicitRows.map((item) => `${item.projectId}|${item.workItem || ""}`));
  const syntheticRows = [];

  state.entries.forEach((entry) => {
    const key = `${entry.projectId}|${entry.workItem || ""}`;
    if (explicitKeys.has(key) || syntheticRows.some((row) => row.key === key)) return;
    syntheticRows.push({
      key,
      isSynthetic: true,
      projectId: entry.projectId,
      workItem: entry.workItem || "未指定施作內容",
      plannedQuantity: null,
      unit: entry.unit || "",
      plannedUnitPrice: null,
      plannedCost: null,
    });
  });

  return [...explicitRows, ...syntheticRows];
}

function contractOverviewRows() {
  const explicitRows = state.contracts.map((contract) => ({ ...contract, isSynthetic: false }));
  const explicitKeys = new Set(
    explicitRows.map((contract) => `${contract.projectId}|${contract.vendorId}|${contract.workItem || ""}`),
  );
  const syntheticRows = [];

  state.entries.forEach((entry) => {
    const key = `${entry.projectId}|${entry.vendorId}|${entry.workItem || ""}`;
    if (explicitKeys.has(key) || syntheticRows.some((row) => row.key === key)) return;
    syntheticRows.push({
      key,
      isSynthetic: true,
      projectId: entry.projectId,
      vendorId: entry.vendorId,
      workItem: entry.workItem || "未指定項目",
      contractQuantity: null,
      unit: entry.unit || "",
      unitPrice: null,
      contractAmount: null,
    });
  });

  return [...explicitRows, ...syntheticRows];
}

function renderReports() {
  const rows = selectedEntries();
  const byCategory = groupBy(rows, (entry) => entry.category);
  document.querySelector("#category-report").innerHTML =
    Object.entries(byCategory)
      .map(([category, entries]) => summaryRow(category, sum(entries, balance)))
      .join("") || empty("尚無科目資料");

  const byStatus = groupBy(rows, (entry) => entry.status);
  document.querySelector("#status-report").innerHTML =
    Object.entries(byStatus)
      .map(([status, entries]) => summaryRow(status, sum(entries, balance)))
      .join("") || empty("尚無掛帳狀態資料");
}

function selectedEntries() {
  const visibleProjectIds = scopedProjectIds();
  const scoped = state.entries.filter((entry) => visibleProjectIds.has(entry.projectId));
  if (projectFilter.value === "all") return scoped;
  return scoped.filter((entry) => entry.projectId === projectFilter.value);
}

function vendorUsage(vendorId) {
  const projectIds = scopedProjectIds();
  return state.entries.filter((entry) => entry.vendorId === vendorId && projectIds.has(entry.projectId)).length;
}

function groupBy(items, callback) {
  return items.reduce((groups, item) => {
    const key = callback(item);
    groups[key] ||= [];
    groups[key].push(item);
    return groups;
  }, {});
}

function sum(items, callback) {
  return items.reduce((value, item) => value + callback(item), 0);
}

function summaryRow(label, value) {
  return `
    <div class="summary-row">
      <strong>${label}</strong>
      <span>${money.format(value)}</span>
    </div>
  `;
}

function empty(message) {
  return `<div class="empty-state">${message}</div>`;
}

function getFormData(form) {
  return Object.fromEntries(new FormData(form).entries());
}

function vendorItemsFor(vendorId) {
  return [...(state.vendorItems || [])]
    .filter((item) => item.vendorId === vendorId)
    .sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "zh-Hant"));
}

function importBidCatalog(items = []) {
  let changed = false;
  state.vendors ||= [];
  state.vendorItems ||= [];

  items.forEach((item) => {
    if (!item?.name || !item?.vendorName) return;
    const vendorName = String(item.vendorName).trim();
    if (isPlaceholderVendorName(vendorName)) return;
    const vendorId = `bid-vendor-${slugId(vendorName)}`;
    const existingVendor = state.vendors.find((vendor) => vendor.id === vendorId || vendor.name === vendorName);
    const vendor =
      existingVendor ||
      {
        id: vendorId,
        name: vendorName,
        taxId: "",
        kind: item.category || "標單廠商",
        contact: "",
        isPreferred: false,
        isRecommended: !vendorName.includes("待詢"),
        directorNote: "由標單自動匯入，可再改成實際合作廠商。",
      };

    if (!existingVendor) {
      state.vendors.push(vendor);
      changed = true;
    }

    const exists = state.vendorItems.some((vendorItem) => vendorItem.sourceId === item.sourceId);
    if (state.deletedVendorItemSourceIds?.includes(item.sourceId)) return;
    if (exists) return;
    state.vendorItems.push({
      id: `bid-item-${slugId(item.sourceId || item.name)}`,
      source: "bid",
      sourceId: item.sourceId || "",
      vendorId: vendor.id,
      category: item.category || "",
      name: item.name,
      unit: item.unit || "",
      quantity: Number(item.quantity || 0),
      unitPrice: 0,
      amount: 0,
      note: item.note || "",
      brand: item.brand || "",
      sourceSheet: item.sourceSheet || "",
      createdAt: new Date().toISOString(),
    });
    changed = true;
  });

  return changed;
}

function importVendorContacts(contacts = []) {
  let changed = false;
  state.vendors ||= [];
  state.vendorItems ||= [];

  contacts.forEach((contact) => {
    if (!contact?.name) return;
    const vendorName = String(contact.name).trim();
    const vendorId = `contact-vendor-${slugId(vendorName)}`;
    const existingVendor = state.vendors.find((vendor) => vendor.id === vendorId || vendor.name === vendorName);
    const contactText = [contact.contactPerson, contact.phone].filter(Boolean).join(" / ");
    const noteText = [contact.note, "由廠商聯絡表匯入"].filter(Boolean).join("；");
    const vendor =
      existingVendor ||
      {
        id: vendorId,
        name: vendorName,
        taxId: "",
        kind: contact.kind || contact.workItem || "廠商",
        contact: contactText,
        isPreferred: false,
        isRecommended: true,
        directorNote: noteText,
      };

    if (existingVendor) {
      if (!existingVendor.contact && contactText) existingVendor.contact = contactText;
      if (!existingVendor.kind && contact.kind) existingVendor.kind = contact.kind;
      if (noteText && !String(existingVendor.directorNote || "").includes(contact.note || "")) {
        existingVendor.directorNote = [existingVendor.directorNote, noteText].filter(Boolean).join("；");
      }
    } else {
      state.vendors.push(vendor);
      changed = true;
    }

    const exists = state.vendorItems.some((vendorItem) => vendorItem.sourceId === contact.sourceId);
    if (state.deletedVendorItemSourceIds?.includes(contact.sourceId)) return;
    if (!exists && contact.workItem) {
      state.vendorItems.push({
        id: `contact-item-${slugId(contact.sourceId || `${vendorName}-${contact.workItem}`)}`,
        source: "contact",
        sourceId: contact.sourceId || "",
        vendorId: vendor.id,
        category: contact.kind || "",
        name: contact.workItem,
        unit: "",
        quantity: 0,
        unitPrice: 0,
        amount: 0,
        note: noteText,
        brand: contact.note || "",
        createdAt: new Date().toISOString(),
      });
      changed = true;
    }
  });

  return changed;
}

function syncVendorItemsFromContractItems() {
  state.vendorItems ||= [];
  state.contractItems.forEach((item) => {
    const contract = state.contracts.find((value) => value.id === item.contractId);
    const vendorId = item.vendorId || contract?.vendorId;
    const name = String(item.workItem || "").trim();
    if (!vendorId || !name) return;
    const itemKey = vendorItemKey(vendorId, name);
    if (state.deletedVendorItemKeys?.includes(itemKey)) return;
    const exists = state.vendorItems.some(
      (vendorItem) =>
        vendorItem.vendorId === vendorId &&
        String(vendorItem.name || "").trim().toLowerCase() === name.toLowerCase(),
    );
    if (exists) return;
    state.vendorItems.push({
      id: crypto.randomUUID(),
      vendorId,
      name,
      unit: item.unit || "",
      unitPrice: 0,
      createdAt: new Date().toISOString(),
    });
  });
}

function vendorItemKey(vendorId, name) {
  return `${vendorId}|${String(name || "").trim().toLowerCase()}`;
}

function upsertVendorItem(values) {
  const vendorId = values.vendorId || "";
  const name = String(values.name || values.workItem || "").trim();
  if (!vendorId || !name) return null;

  const unit = String(values.unit || "").trim();
  const unitPrice = 0;
  const existing = state.vendorItems.find(
    (item) =>
      item.vendorId === vendorId &&
      String(item.name || "").trim().toLowerCase() === name.toLowerCase(),
  );

  if (existing) {
    existing.unit = unit || existing.unit || "";
    existing.unitPrice = 0;
    existing.updatedAt = new Date().toISOString();
    return existing;
  }

  const nextItem = {
    id: crypto.randomUUID(),
    vendorId,
    category: values.category || "",
    name,
    unit,
    unitPrice,
    createdAt: new Date().toISOString(),
  };
  state.vendorItems.push(nextItem);
  return nextItem;
}

function parseBulkVendorItems(text) {
  return String(text || "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split(/[,，\t]/).map((part) => part.trim());
      return {
        name: parts[0] || "",
        category: parts[1] || "",
        unit: parts[2] || "",
        unitPrice: Number(String(parts[3] || "0").replaceAll(",", "")) || 0,
      };
    })
    .filter((item) => item.name);
}

function addDays(date, days) {
  const value = new Date(date);
  value.setDate(value.getDate() + days);
  return value.toISOString().slice(0, 10);
}

function updateFeePreview(shouldUpdateAmount = false) {
  const computedAmount = claimAmount(entryForm.elements.quantity.value, entryForm.elements.unitPrice.value);
  if (shouldUpdateAmount && computedAmount > 0) {
    entryForm.elements.amount.value = computedAmount;
  }

  const amount = entryForm.elements.amount.value;
  const rate = entryForm.elements.cleaningRate.value || 1;
  entryForm.elements.tax.value = businessTax(amount);
  entryForm.elements.insuranceFee.value = insuranceFee(amount);
  entryForm.elements.cleaningFee.value = cleaningFee(amount, rate);
  entryForm.elements.progressRate.value = previewPaymentProgress(amount) ?? 0;
}

function updateAccountingSchedulePreview() {
  const schedule = accountingPaymentSchedule(entryForm.elements.date.value || today());
  entryForm.elements.invoiceDeadline.value = schedule.invoiceDeadline;
  entryForm.elements.paymentConfirmDate.value = schedule.paymentConfirmDate;
  entryForm.elements.paymentDate.value = schedule.paymentDate;
  entryForm.elements.dueDate.value = schedule.paymentDate;
}

function previewPaymentProgress(amount) {
  const contract = findMatchingContract({
    projectId: entryForm.elements.projectId.value,
    vendorId: entryForm.elements.vendorId.value,
    workItem: entryForm.elements.workItem.value,
    amount,
  });
  if (!contract) return null;
  return percent(amount, contract.contractAmount);
}

function updateContractItemPreview(shouldUpdateAmount = false) {
  const computedAmount = claimAmount(
    contractItemForm.elements.quantity.value,
    contractItemForm.elements.unitPrice.value,
  );
  if (shouldUpdateAmount && computedAmount > 0) {
    contractItemForm.elements.amount.value = computedAmount;
  }

  const contract = state.contracts.find((item) => item.id === contractItemForm.elements.contractId.value);
  contractItemForm.elements.progressRate.value = contract?.contractAmount
    ? percent(contractItemForm.elements.amount.value, contract.contractAmount)
    : 0;
}

function applySelectedVendorItem() {
  const item = state.vendorItems.find(
    (value) => value.id === contractItemForm.elements.savedVendorItemId.value,
  );
  if (!item) return;
  contractItemForm.elements.workItem.value = item.name || "";
  contractItemForm.elements.unit.value = item.unit || "";
  contractItemForm.elements.unitPrice.value = Number(item.unitPrice || 0);
  if (Number(contractItemForm.elements.quantity.value || 0) === 0 && Number(item.quantity || 0) > 0) {
    contractItemForm.elements.quantity.value = Number(item.quantity || 0);
  }
  updateContractItemPreview(true);
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.name) {
      resolve(null);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

async function readFilesAsDataUrls(fileList) {
  const files = Array.from(fileList || []);
  const photos = [];
  for (const file of files) {
    const data = file.type.startsWith("image/") ? await resizeImageFile(file) : await readFileAsDataUrl(file);
    if (data) {
      photos.push({ name: file.name, type: file.type, data });
    }
  }
  return photos;
}

function resizeImageFile(file, maxSize = 1280, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
        const width = Math.max(1, Math.round(image.width * scale));
        const height = Math.max(1, Math.round(image.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      image.onerror = () => resolve(reader.result);
      image.src = reader.result;
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function parseCrewText(text) {
  return String(text || "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const match = line.match(/^(.*?)[\s　]*(\d+(?:\.\d+)?)\s*人?$/);
      return {
        name: match ? match[1].trim() || "未命名工班" : line,
        count: match ? Number(match[2]) : 0,
      };
    });
}

function updateBudgetItemCost() {
  const computedCost = claimAmount(
    budgetItemForm.elements.plannedQuantity.value,
    budgetItemForm.elements.plannedUnitPrice.value,
  );
  if (computedCost > 0) {
    budgetItemForm.elements.plannedCost.value = computedCost;
  }
}

function updateProcurementAmount() {
  const computedAmount = claimAmount(procurementForm.elements.quantity.value, procurementForm.elements.unitPrice.value);
  if (computedAmount > 0) {
    procurementForm.elements.amount.value = computedAmount;
  }
}

function resetEntryForm() {
  editingEntryId = null;
  entryForm.reset();
  entryForm.elements.date.value = today();
  updateAccountingSchedulePreview();
  entryForm.elements.tax.value = "0";
  entryForm.elements.insuranceFee.value = "0";
  entryForm.elements.cleaningRate.value = "1";
  entryForm.elements.cleaningFee.value = "0";
  entryForm.elements.cleared.value = "0";
  entryForm.elements.quantity.value = "0";
  entryForm.elements.unitPrice.value = "0";
  entryForm.elements.progressRate.value = "0";
  entryForm.elements.claimCategory.value = "廠商請款";
}

function fillEntryForm(entry) {
  editingEntryId = entry.id;
  Object.entries(entry).forEach(([key, value]) => {
    if (entryForm.elements[key]) entryForm.elements[key].value = value ?? "";
  });
  updateAccountingSchedulePreview();
  entryForm.elements.invoiceDeadline.value = entry.invoiceDeadline || entryForm.elements.invoiceDeadline.value;
  entryForm.elements.paymentConfirmDate.value = entry.paymentConfirmDate || entryForm.elements.paymentConfirmDate.value;
  entryForm.elements.paymentDate.value = entry.paymentDate || entryForm.elements.paymentDate.value;
  entryForm.elements.dueDate.value = entry.dueDate || entryForm.elements.paymentDate.value;
}

function resetBudgetItemForm() {
  editingBudgetItemId = null;
  budgetItemForm.reset();
  budgetItemForm.elements.plannedUnitPrice.value = "0";
}

function resetMeetingForm() {
  editingMeetingId = null;
  meetingForm.reset();
}

function fillMeetingForm(meeting) {
  editingMeetingId = meeting.id;
  Object.entries(meeting).forEach(([key, value]) => {
    if (meetingForm.elements[key]) meetingForm.elements[key].value = value ?? "";
  });
}

function resetDailyReportForm() {
  editingDailyReportId = null;
  dailyReportForm.reset();
  dailyReportForm.elements.date.value = today();
}

function fillDailyReportForm(report) {
  editingDailyReportId = report.id;
  Object.entries(report).forEach(([key, value]) => {
    if (dailyReportForm.elements[key] && key !== "photos") dailyReportForm.elements[key].value = value ?? "";
  });
  dailyReportForm.elements.crewText.value = report.crewText || "";
}

function resetProcurementForm() {
  editingProcurementId = null;
  procurementForm.reset();
  procurementForm.elements.quantity.value = "0";
  procurementForm.elements.unitPrice.value = "0";
  procurementForm.elements.amount.value = "0";
}

function fillProcurementForm(item) {
  editingProcurementId = item.id;
  Object.entries(item).forEach(([key, value]) => {
    if (procurementForm.elements[key]) procurementForm.elements[key].value = value ?? "";
  });
}

function fillBudgetItemForm(item) {
  editingBudgetItemId = item.id;
  Object.entries(item).forEach(([key, value]) => {
    if (budgetItemForm.elements[key]) budgetItemForm.elements[key].value = value ?? "";
  });
}

function resetContractForm() {
  editingContractId = null;
  contractForm.reset();
}

function fillContractForm(contract) {
  editingContractId = contract.id;
  Object.entries(contract).forEach(([key, value]) => {
    if (contractForm.elements[key]) contractForm.elements[key].value = value ?? "";
  });
}

function resetContractItemForm() {
  editingContractItemId = null;
  contractItemForm.reset();
  contractItemForm.elements.vendorId.value = state.vendors[0]?.id || "";
  renderContractSelector();
  contractItemForm.elements.quantity.value = "0";
  contractItemForm.elements.unitPrice.value = "0";
  contractItemForm.elements.amount.value = "0";
  contractItemForm.elements.progressRate.value = "0";
  contractItemForm.elements.saveVendorItem.checked = true;
}

function fillContractItemForm(item) {
  editingContractItemId = item.id;
  const contract = state.contracts.find((value) => value.id === item.contractId);
  if (contract) {
    contractItemForm.elements.vendorId.value = contract.vendorId;
    renderContractSelector();
  }
  Object.entries(item).forEach(([key, value]) => {
    if (contractItemForm.elements[key]) contractItemForm.elements[key].value = value ?? "";
  });
  contractItemForm.elements.savedVendorItemId.value = "";
  contractItemForm.elements.saveVendorItem.checked = true;
  updateContractItemPreview(false);
}

function resetVendorForm() {
  editingVendorId = null;
  vendorForm.reset();
  vendorForm.classList.remove("editing-form");
  vendorForm.querySelector(".panel-header h2").textContent = "新增廠商";
  vendorForm.querySelector('button[type="submit"]').textContent = "加入名冊";
}

function fillVendorForm(vendor) {
  editingVendorId = vendor.id;
  setFormAccess(vendorForm, true);
  vendorForm.classList.remove("locked-form");
  vendorForm.classList.remove("panel-form-collapsed");
  vendorForm.classList.add("editing-form");
  vendorForm.querySelector(".panel-header h2").textContent = "編輯廠商資料";
  const toggle = vendorForm.querySelector(".form-toggle");
  if (toggle) toggle.textContent = "收合";
  Object.entries(vendor).forEach(([key, value]) => {
    if (!vendorForm.elements[key]) return;
    if (vendorForm.elements[key].type === "checkbox") {
      vendorForm.elements[key].checked = Boolean(value);
    } else {
      vendorForm.elements[key].value = value ?? "";
    }
  });
  vendorForm.querySelector('button[type="submit"]').textContent = "儲存廠商";
  vendorItemBulkForm.elements.vendorId.value = vendor.id;
  vendorForm.scrollIntoView({ behavior: "smooth", block: "start" });
}

function showSection(sectionId) {
  navItems.forEach((nav) => nav.classList.toggle("active", nav.dataset.section === sectionId));
  sections.forEach((section) => section.classList.toggle("active", section.id === sectionId));
}

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    if (item.dataset.section === "vendor-editor") resetVendorForm();
    showSection(item.dataset.section);
  });
});

document.querySelectorAll("[data-open-entry]").forEach((button) => {
  button.addEventListener("click", () => {
    resetEntryForm();
    entryDialog.showModal();
  });
});

entryForm.elements.amount.addEventListener("input", () => updateFeePreview(false));
entryForm.elements.quantity.addEventListener("input", () => updateFeePreview(true));
entryForm.elements.unitPrice.addEventListener("input", () => updateFeePreview(true));
entryForm.elements.cleaningRate.addEventListener("input", () => updateFeePreview(false));
entryForm.elements.projectId.addEventListener("change", () => updateFeePreview(false));
entryForm.elements.vendorId.addEventListener("change", () => updateFeePreview(false));
entryForm.elements.workItem.addEventListener("input", () => updateFeePreview(false));
entryForm.elements.date.addEventListener("change", updateAccountingSchedulePreview);

contractItemForm.elements.vendorItemSearch.addEventListener("input", updateVendorItemSearch);
contractItemForm.elements.vendorId.addEventListener("change", renderContractSelector);
contractItemForm.elements.savedVendorItemId.addEventListener("change", applySelectedVendorItem);
contractItemForm.elements.contractId.addEventListener("change", () => updateContractItemPreview(false));
contractItemForm.elements.quantity.addEventListener("input", () => updateContractItemPreview(true));
contractItemForm.elements.unitPrice.addEventListener("input", () => updateContractItemPreview(true));
contractItemForm.elements.amount.addEventListener("input", () => updateContractItemPreview(false));
document.querySelector("#vendor-item-search-results").addEventListener("click", (event) => {
  const button = event.target.closest("[data-use-vendor-item]");
  if (!button) return;

  const item = state.vendorItems.find((value) => value.id === button.dataset.useVendorItem);
  if (!item) return;
  contractItemForm.elements.vendorId.value = item.vendorId;
  renderContractSelector();
  contractItemForm.elements.savedVendorItemId.value = item.id;
  applySelectedVendorItem();
});
budgetItemForm.elements.plannedQuantity.addEventListener("input", updateBudgetItemCost);
budgetItemForm.elements.plannedUnitPrice.addEventListener("input", updateBudgetItemCost);
procurementForm.elements.quantity.addEventListener("input", updateProcurementAmount);
procurementForm.elements.unitPrice.addEventListener("input", updateProcurementAmount);

entryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const values = getFormData(entryForm);
  const tax = Number(values.tax || businessTax(values.amount));
  const insurance = Number(values.insuranceFee || insuranceFee(values.amount));
  const cleanRate = Number(values.cleaningRate || 1);
  const cleanFee = Number(values.cleaningFee || cleaningFee(values.amount, cleanRate));
  const progressRate = previewPaymentProgress(values.amount) ?? 0;
  const schedule = accountingPaymentSchedule(values.date || today());
  const nextEntry = {
    id: editingEntryId || crypto.randomUUID(),
    ...values,
    amount: Number(values.amount),
    claimNo: values.claimNo || "",
    claimCategory: values.claimCategory || (values.type === "receivable" ? "業主請款" : "廠商請款"),
    workItem: values.workItem || "",
    quantity: Number(values.quantity || 0),
    unit: values.unit || "",
    unitPrice: Number(values.unitPrice || 0),
    progressRate,
    claimDocNo: values.claimDocNo || "",
    invoiceDeadline: values.invoiceDeadline || schedule.invoiceDeadline,
    paymentConfirmDate: values.paymentConfirmDate || schedule.paymentConfirmDate,
    paymentDate: values.paymentDate || values.dueDate || schedule.paymentDate,
    dueDate: values.dueDate || values.paymentDate || schedule.paymentDate,
    approvals: editingEntryId
      ? { ...defaultApprovals(), ...(state.entries.find((entry) => entry.id === editingEntryId)?.approvals || {}) }
      : defaultApprovals(),
    tax,
    insuranceFee: insurance,
    cleaningRate: cleanRate,
    cleaningFee: cleanFee,
    cleared: Number(values.cleared || 0),
  };

  if (balance(nextEntry) === 0) nextEntry.status = "已結清";
  if (isOverdue(nextEntry) && nextEntry.status !== "已結清") nextEntry.status = "逾期";

  if (editingEntryId) {
    state.entries = state.entries.map((entry) => (entry.id === editingEntryId ? nextEntry : entry));
  } else {
    state.entries.push(nextEntry);
  }
  editingEntryId = null;
  saveState();
  entryDialog.close();
  render();
});

projectForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const values = getFormData(projectForm);
  const nextProject = {
    id: editingProjectId || crypto.randomUUID(),
    ...values,
    contract: optionalNumber(values.contract),
    floorArea: optionalNumber(values.floorArea),
    landCost: optionalNumber(values.landCost),
    permitStatus: values.permitStatus || "未申請",
  };
  if (editingProjectId) {
    state.projects = state.projects.map((project) => (project.id === editingProjectId ? nextProject : project));
  } else {
    state.projects.push(nextProject);
  }
  editingProjectId = null;
  projectForm.reset();
  projectForm.querySelector('button[type="submit"]').textContent = "建立工程";
  saveState();
  render();
});

dailyReportForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const values = getFormData(dailyReportForm);
  const existingReport = state.dailyReports.find((report) => report.id === editingDailyReportId);
  const photos = await readFilesAsDataUrls(dailyReportForm.elements.photos.files);
  const nextReport = {
    id: editingDailyReportId || crypto.randomUUID(),
    ...values,
    crewText: values.crewText || "",
    crews: parseCrewText(values.crewText),
    photos: photos.length ? photos : existingReport?.photos || [],
  };
  delete nextReport.photos;
  nextReport.photos = photos.length ? photos : existingReport?.photos || [];

  if (editingDailyReportId) {
    state.dailyReports = state.dailyReports.map((report) =>
      report.id === editingDailyReportId ? nextReport : report,
    );
  } else {
    state.dailyReports.push(nextReport);
  }

  resetDailyReportForm();
  saveState();
  render();
});

budgetItemForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const values = getFormData(budgetItemForm);
  const project = findProject(values.projectId);
  if (!project || !canAddWorkToProject(project)) {
    notify("已完工工程不可新增施作項目，請先選擇進行中的工程。");
    return;
  }
  const nextItem = {
    id: editingBudgetItemId || crypto.randomUUID(),
    ...values,
    plannedQuantity: optionalNumber(values.plannedQuantity),
    plannedUnitPrice: optionalNumber(values.plannedUnitPrice),
    plannedCost: optionalNumber(values.plannedCost),
  };

  if (editingBudgetItemId) {
    state.budgetItems = state.budgetItems.map((item) =>
      item.id === editingBudgetItemId ? nextItem : item,
    );
  } else {
    state.budgetItems.push(nextItem);
  }

  resetBudgetItemForm();
  saveState();
  render();
});

meetingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const values = getFormData(meetingForm);
  const nextMeeting = {
    id: editingMeetingId || crypto.randomUUID(),
    ...values,
    attendees: values.attendees || "",
    content: values.content || "",
    todo: values.todo || "",
  };

  if (editingMeetingId) {
    state.meetings = state.meetings.map((meeting) =>
      meeting.id === editingMeetingId ? nextMeeting : meeting,
    );
  } else {
    state.meetings.push(nextMeeting);
  }

  resetMeetingForm();
  saveState();
  render();
});

procurementForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const values = getFormData(procurementForm);
  const nextItem = {
    id: editingProcurementId || crypto.randomUUID(),
    ...values,
    vendorId: values.vendorId || "",
    quantity: Number(values.quantity || 0),
    unitPrice: Number(values.unitPrice || 0),
    amount: Number(values.amount || claimAmount(values.quantity, values.unitPrice)),
    quoteSummary: values.quoteSummary || "",
    purchaseRecommendation: values.purchaseRecommendation || "",
    workDate: values.workDate || "",
    measuredQuantity: Number(values.measuredQuantity || 0),
    measuredUnit: values.measuredUnit || "",
    accountingNote: values.accountingNote || "",
    note: values.note || "",
  };

  if (editingProcurementId) {
    state.procurementItems = state.procurementItems.map((item) =>
      item.id === editingProcurementId ? nextItem : item,
    );
  } else {
    state.procurementItems.push(nextItem);
  }

  resetProcurementForm();
  saveState();
  render();
});

contractForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const values = getFormData(contractForm);
  const existingContract = state.contracts.find((contract) => contract.id === editingContractId);
  const file = contractForm.elements.contractFile.files[0];
  const fileData = await readFileAsDataUrl(file);
  const nextContract = {
    id: editingContractId || crypto.randomUUID(),
    ...values,
    contractQuantity: existingContract?.contractQuantity ?? null,
    unit: existingContract?.unit || "",
    unitPrice: existingContract?.unitPrice ?? null,
    contractAmount: optionalNumber(values.contractAmount),
    pricingNote: values.pricingNote || "",
    warrantyUntil: values.warrantyUntil || "",
    warrantyNote: values.warrantyNote || "",
    fileName: file?.name || existingContract?.fileName || "",
    fileType: file?.type || existingContract?.fileType || "",
    fileData: fileData || existingContract?.fileData || "",
  };
  delete nextContract.contractFile;

  if (editingContractId) {
    state.contracts = state.contracts.map((contract) =>
      contract.id === editingContractId ? nextContract : contract,
    );
  } else {
    state.contracts.push(nextContract);
  }

  resetContractForm();
  saveState();
  render();
});

contractItemForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const values = getFormData(contractItemForm);
  const { savedVendorItemId, saveVendorItem, ...itemValues } = values;
  if (!values.contractId) {
    notify("請先選擇廠商並建立該廠商的工程合約。");
    return;
  }
  const contract = state.contracts.find((item) => item.id === itemValues.contractId);
  const vendorId = contract?.vendorId || itemValues.vendorId;
  const amount = Number(itemValues.amount || claimAmount(itemValues.quantity, itemValues.unitPrice));
  const nextItem = {
    id: editingContractItemId || crypto.randomUUID(),
    ...itemValues,
    vendorId,
    vendorItemId: savedVendorItemId || "",
    quantity: Number(itemValues.quantity || 0),
    unit: itemValues.unit || "",
    unitPrice: Number(itemValues.unitPrice || 0),
    amount,
    progressRate: contract?.contractAmount ? percent(amount, contract.contractAmount) : 0,
  };

  if (editingContractItemId) {
    state.contractItems = state.contractItems.map((item) =>
      item.id === editingContractItemId ? nextItem : item,
    );
  } else {
    state.contractItems.push(nextItem);
  }

  if (saveVendorItem) {
    upsertVendorItem({
      vendorId,
      name: nextItem.workItem,
      unit: nextItem.unit,
      unitPrice: nextItem.unitPrice,
    });
  }

  resetContractItemForm();
  saveState();
  render();
});

vendorForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const values = getFormData(vendorForm);
  const nextVendor = {
    id: editingVendorId || crypto.randomUUID(),
    ...values,
    isPreferred: values.isPreferred === "true",
    isRecommended: values.isRecommended === "true",
    directorNote: values.directorNote || "",
  };

  if (editingVendorId) {
    state.vendors = state.vendors.map((vendor) => (vendor.id === editingVendorId ? nextVendor : vendor));
  } else {
    state.vendors.push(nextVendor);
  }

  resetVendorForm();
  saveState();
  render();
  showSection("vendors");
});

vendorItemBulkForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const values = getFormData(vendorItemBulkForm);
  const items = parseBulkVendorItems(values.itemsText);
  if (!values.vendorId || !items.length) {
    notify("請選擇廠商，並至少輸入一筆常用品項。");
    return;
  }
  items.forEach((item) => upsertVendorItem({ vendorId: values.vendorId, ...item }));
  vendorItemBulkForm.elements.itemsText.value = "";
  saveState();
  render();
  notify(`已新增/更新 ${items.length} 筆常用品項。`);
});

accountForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const values = getFormData(accountForm);
  state.accounts.push({
    id: crypto.randomUUID(),
    name: values.name,
    role: values.role,
    projectIds: [],
    assignments: [],
  });
  accountForm.reset();
  saveState();
  render();
});

assignmentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const values = getFormData(assignmentForm);
  const account = state.accounts.find((item) => item.id === values.accountId);
  if (!account) return;
  account.projectIds ||= [];
  account.assignments ||= [];
  if (!account.projectIds.includes(values.projectId)) account.projectIds.push(values.projectId);
  const existing = account.assignments.find((assignment) => assignment.projectId === values.projectId);
  if (existing) {
    existing.responsibility = values.responsibility || existing.responsibility || "";
  } else {
    account.assignments.push({
      projectId: values.projectId,
      responsibility: values.responsibility || "",
    });
  }
  assignmentForm.reset();
  saveState();
  render();
});

document.querySelector("#account-assignment-list").addEventListener("click", (event) => {
  const removeAssignmentButton = event.target.closest("[data-remove-assignment]");
  if (removeAssignmentButton) {
    const account = state.accounts.find((item) => item.id === removeAssignmentButton.dataset.removeAssignment);
    if (!account) return;
    account.projectIds = (account.projectIds || []).filter(
      (projectId) => projectId !== removeAssignmentButton.dataset.projectId,
    );
    account.assignments = (account.assignments || []).filter(
      (assignment) => assignment.projectId !== removeAssignmentButton.dataset.projectId,
    );
    saveState();
    render();
    return;
  }

  const deleteAccountButton = event.target.closest("[data-delete-account]");
  if (!deleteAccountButton) return;
  const account = state.accounts.find((item) => item.id === deleteAccountButton.dataset.deleteAccount);
  if (!account) return;
  const managerCount = state.accounts.filter((item) => item.role === "manager").length;
  if (account.role === "manager" && managerCount <= 1) {
    notify("至少需要保留一個主管帳號。");
    return;
  }
  state.accounts = state.accounts.filter((item) => item.id !== account.id);
  if (accountSelect.value === account.id) accountSelect.value = state.accounts[0]?.id || "";
  saveState();
  render();
});

document.querySelector("#entry-table").addEventListener("click", (event) => {
  const workflowButton = event.target.closest("[data-workflow-step]");
  if (workflowButton) {
    const entry = state.entries.find((item) => item.id === workflowButton.dataset.entryId);
    if (!entry) return;
    const step = workflowButton.dataset.workflowStep;
    entry.approvals = { ...defaultApprovals(), ...(entry.approvals || {}) };
    entry.approvals[step] = true;
    if (step === "finance" && !entry.claimDocNo) {
      entry.claimDocNo = nextClaimDocNo();
    }
    saveState();
    render();
    return;
  }

  const editButton = event.target.closest("[data-edit-entry]");
  if (editButton) {
    const entry = state.entries.find((item) => item.id === editButton.dataset.editEntry);
    if (!entry) return;
    fillEntryForm(entry);
    entryDialog.showModal();
    return;
  }

  const deleteButton = event.target.closest("[data-delete-entry]");
  if (!deleteButton) return;
  state.entries = state.entries.filter((entry) => entry.id !== deleteButton.dataset.deleteEntry);
  saveState();
  render();
});

function handleContractListClick(event) {
  const editButton = event.target.closest("[data-edit-contract]");
  if (editButton) {
    const contract = state.contracts.find((item) => item.id === editButton.dataset.editContract);
    if (!contract) return;
    fillContractForm(contract);
    return;
  }

  const deleteButton = event.target.closest("[data-delete-contract]");
  if (!deleteButton) return;
  state.contracts = state.contracts.filter((contract) => contract.id !== deleteButton.dataset.deleteContract);
  resetContractForm();
  saveState();
  render();
}

document.querySelector("#contract-list").addEventListener("click", handleContractListClick);
document.querySelector("#project-contract-list").addEventListener("click", handleContractListClick);

document.querySelector("#contract-item-list").addEventListener("click", (event) => {
  const editButton = event.target.closest("[data-edit-contract-item]");
  if (editButton) {
    const item = state.contractItems.find((value) => value.id === editButton.dataset.editContractItem);
    if (!item) return;
    fillContractItemForm(item);
    return;
  }

  const deleteButton = event.target.closest("[data-delete-contract-item]");
  if (!deleteButton) return;
  state.contractItems = state.contractItems.filter((item) => item.id !== deleteButton.dataset.deleteContractItem);
  resetContractItemForm();
  saveState();
  render();
});

document.querySelector("#vendor-list").addEventListener("click", (event) => {
  const editItemButton = event.target.closest("[data-edit-vendor-item]");
  if (editItemButton) {
    editVendorItem(editItemButton.dataset.editVendorItem);
    return;
  }

  const deleteItemButton = event.target.closest("[data-delete-vendor-item]");
  if (deleteItemButton) {
    deleteVendorItem(deleteItemButton.dataset.deleteVendorItem);
    return;
  }

  const editButton = event.target.closest("[data-edit-vendor]");
  if (editButton) {
    const vendor = state.vendors.find((item) => item.id === editButton.dataset.editVendor);
    if (!vendor) return;
    fillVendorForm(vendor);
    showSection("vendor-editor");
    return;
  }

  const deleteButton = event.target.closest("[data-delete-vendor]");
  if (!deleteButton) return;
  const vendor = state.vendors.find((item) => item.id === deleteButton.dataset.deleteVendor);
  if (!vendor) return;
  const inUseCount =
    state.entries.filter((entry) => entry.vendorId === vendor.id).length +
    state.contracts.filter((contract) => contract.vendorId === vendor.id).length +
    state.procurementItems.filter((item) => item.vendorId === vendor.id).length;
  const message = inUseCount
    ? `${vendor.name} 已有 ${inUseCount} 筆工程/請款資料，刪除後舊資料會顯示未指定廠商。確定刪除？`
    : `確定刪除 ${vendor.name}？`;
  if (!window.confirm(message)) return;
  state.vendors = state.vendors.filter((item) => item.id !== vendor.id);
  state.vendorItems = (state.vendorItems || []).filter((item) => item.vendorId !== vendor.id);
  saveState();
  render();
});

function editVendorItem(itemId) {
  const item = state.vendorItems.find((value) => value.id === itemId);
  if (!item) return;
  const name = window.prompt("常用品項名稱", item.name || "");
  if (name === null) return;
  const category = window.prompt("類別", item.category || "");
  if (category === null) return;
  const unit = window.prompt("單位", item.unit || "");
  if (unit === null) return;
  const unitPriceText = window.prompt("參考單價", String(Number(item.unitPrice || 0)));
  if (unitPriceText === null) return;
  item.name = name.trim() || item.name;
  item.category = category.trim();
  item.unit = unit.trim();
  item.unitPrice = Number(unitPriceText || 0);
  item.updatedAt = new Date().toISOString();
  saveState();
  render();
}

function deleteVendorItem(itemId) {
  const item = state.vendorItems.find((value) => value.id === itemId);
  if (!item) return;
  if (!window.confirm(`確定刪除常用品項「${item.name}」？`)) return;
  state.deletedVendorItemSourceIds ||= [];
  state.deletedVendorItemKeys ||= [];
  if (item.sourceId && !state.deletedVendorItemSourceIds.includes(item.sourceId)) {
    state.deletedVendorItemSourceIds.push(item.sourceId);
  }
  const itemKey = vendorItemKey(item.vendorId, item.name);
  if (!state.deletedVendorItemKeys.includes(itemKey)) state.deletedVendorItemKeys.push(itemKey);
  state.vendorItems = state.vendorItems.filter((value) => value.id !== item.id);
  saveState();
  render();
}

document.querySelector("#open-vendor-editor").addEventListener("click", () => {
  resetVendorForm();
  showSection("vendor-editor");
});

document.querySelector("#setup-cloud-sync").addEventListener("click", setupCloudSync);

document.querySelector("#push-cloud-sync").addEventListener("click", async () => {
  try {
    await pushCloudState();
    notify("本機資料已上傳到雲端。");
  } catch (error) {
    updateCloudStatus();
    notify(`上傳失敗：${error.message}`);
  }
});

document.querySelector("#pull-cloud-sync").addEventListener("click", async () => {
  if (!window.confirm("下載雲端資料會覆蓋目前這台裝置的本機資料，確定下載？")) return;
  try {
    await pullCloudState();
    notify("已下載雲端資料。");
  } catch (error) {
    updateCloudStatus();
    notify(`下載失敗：${error.message}`);
  }
});

document.querySelector("#budget-item-list").addEventListener("click", (event) => {
  const editButton = event.target.closest("[data-edit-budget-item]");
  if (editButton) {
    const item = state.budgetItems.find((budgetItem) => budgetItem.id === editButton.dataset.editBudgetItem);
    if (!item) return;
    fillBudgetItemForm(item);
    return;
  }

  const deleteButton = event.target.closest("[data-delete-budget-item]");
  if (!deleteButton) return;
  state.budgetItems = state.budgetItems.filter((item) => item.id !== deleteButton.dataset.deleteBudgetItem);
  resetBudgetItemForm();
  saveState();
  render();
});

document.querySelector("#project-meeting-list").addEventListener("click", (event) => {
  const editButton = event.target.closest("[data-edit-meeting]");
  if (editButton) {
    const meeting = state.meetings.find((item) => item.id === editButton.dataset.editMeeting);
    if (!meeting) return;
    fillMeetingForm(meeting);
    return;
  }

  const deleteButton = event.target.closest("[data-delete-meeting]");
  if (!deleteButton) return;
  state.meetings = state.meetings.filter((meeting) => meeting.id !== deleteButton.dataset.deleteMeeting);
  resetMeetingForm();
  saveState();
  render();
});

function handleDailyReportAction(event) {
  const editButton = event.target.closest("[data-edit-daily-report]");
  if (editButton) {
    const report = state.dailyReports.find((item) => item.id === editButton.dataset.editDailyReport);
    if (!report) return;
    fillDailyReportForm(report);
    return;
  }

  const deleteButton = event.target.closest("[data-delete-daily-report]");
  if (!deleteButton) return;
  state.dailyReports = state.dailyReports.filter((report) => report.id !== deleteButton.dataset.deleteDailyReport);
  resetDailyReportForm();
  saveState();
  render();
}

document.querySelector("#daily-report-list")?.addEventListener("click", handleDailyReportAction);
document.querySelector("#project-daily-report-list").addEventListener("click", handleDailyReportAction);

document.querySelector("#procurement-list").addEventListener("click", (event) => {
  const statusButton = event.target.closest("[data-procurement-status]");
  if (statusButton) {
    const item = state.procurementItems.find((value) => value.id === statusButton.dataset.procurementId);
    if (!item) return;
    item.status = statusButton.dataset.procurementStatus;
    saveState();
    render();
    return;
  }

  const editButton = event.target.closest("[data-edit-procurement]");
  if (editButton) {
    const item = state.procurementItems.find((value) => value.id === editButton.dataset.editProcurement);
    if (!item) return;
    fillProcurementForm(item);
    return;
  }

  const deleteButton = event.target.closest("[data-delete-procurement]");
  if (!deleteButton) return;
  state.procurementItems = state.procurementItems.filter((item) => item.id !== deleteButton.dataset.deleteProcurement);
  resetProcurementForm();
  saveState();
  render();
});

document.querySelector("#project-list").addEventListener("click", (event) => {
  const statusButton = event.target.closest("[data-project-status]");
  if (statusButton) {
    const project = findProject(statusButton.dataset.projectId);
    if (!project) return;
    project.status = statusButton.dataset.projectStatus;
    if (activeProjectDetailId === project.id) renderProjectDetail();
    saveState();
    render();
    return;
  }

  const permitButton = event.target.closest("[data-project-permit]");
  if (permitButton) {
    const project = findProject(permitButton.dataset.projectId);
    if (!project) return;
    project.permitStatus = permitButton.dataset.projectPermit;
    saveState();
    render();
    return;
  }

  const editButton = event.target.closest("[data-edit-project]");
  if (editButton) {
    const project = findProject(editButton.dataset.editProject);
    if (!project) return;
    editingProjectId = project.id;
    projectForm.elements.name.value = project.name || "";
    projectForm.elements.owner.value = project.owner || "";
    projectForm.elements.contract.value = project.contract ?? "";
    projectForm.elements.floorArea.value = project.floorArea ?? "";
    projectForm.elements.landCost.value = project.landCost ?? "";
    projectForm.elements.startDate.value = project.startDate || "";
    projectForm.elements.status.value = project.status || "進行中";
    projectForm.elements.permitStatus.value = project.permitStatus || "未申請";
    projectForm.querySelector('button[type="submit"]').textContent = "儲存工程";
    projectForm.classList.remove("panel-form-collapsed");
    projectForm.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  const detailButton = event.target.closest("[data-open-project-detail]");
  if (!detailButton) return;
  activeProjectDetailId = detailButton.dataset.openProjectDetail;
  projectFilter.value = "all";
  render();
  document.querySelector("#project-detail-panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelector("#close-project-detail").addEventListener("click", () => {
  activeProjectDetailId = null;
  render();
});

document.querySelector("#clear-project-scope").addEventListener("click", () => {
  activeProjectDetailId = null;
  render();
  document.querySelector('[data-section="projects"]')?.click();
});

document.querySelector("#export-json").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `工程案掛帳-${today()}.json`;
  link.click();
  URL.revokeObjectURL(url);
});

searchEntry.addEventListener("input", renderEntries);
typeFilter.addEventListener("change", renderEntries);
projectFilter.addEventListener("change", renderDashboard);
roleSelect.addEventListener("change", render);
accountSelect.addEventListener("change", render);

render();
loadBidCatalog();
loadVendorContacts();
