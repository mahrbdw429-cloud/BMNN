// ========== الإعدادات المسبقة للدول ==========
const PRESETS = {
  eg: { currency: "EGP", socialRate: 11, taxRate: 10 },
  sa: { currency: "SAR", socialRate: 9.75, taxRate: 0 },
  ae: { currency: "AED", socialRate: 5, taxRate: 0 },
  custom: { currency: "USD", socialRate: 0, taxRate: 0 }
};

// ========== قاموس اللغتين ==========
const I18N = {
  ar: {
    appTitle: "حاسبة الرواتب الصافية",
    appSubtitle: "احسب صافي راتبك والضرائب والتأمينات بدقة واحترافية",
    inputSectionTitle: "بيانات الراتب والنظام",
    instantBadge: "تحديث فوري",
    countryLabel: "الدولة / النظام",
    countryEG: "مصر (EGP) - نظام تقديري",
    countrySA: "السعودية (SAR) - التأمينات",
    countryAE: "الإمارات (AED) - بدون ضريبة دخل",
    countryCustom: "نظام مخصص (تحديد النسب يدوياً)",
    periodLabel: "دورة الراتب",
    monthly: "شهري",
    annual: "سنوي",
    grossSalaryLabel: "الراتب الأساسي الإجمالي",
    socialRateLabel: "التأمينات الاجتماعية (%)",
    taxRateLabel: "ضريبة الدخل التقديرية (%)",
    presetNoteEG: "* النسب في الأنظمة الجاهزة تقديرية ويمكنك تعديلها بحرية في أي وقت.",
    allowancesTitle: "البدلات والمكافآت (+)",
    deductionsTitle: "خصومات واستقطاعات إضافية (-)",
    addBtn: "+ إضافة",
    netSalaryLabel: "صافي الراتب المستلم",
    annualEquivalent: "المقابل السنوي:",
    breakdownTitle: "تحليل توزيع الراتب",
    takeHomeShort: "صافي",
    legendNet: "صافي الراتب",
    legendGross: "الإجمالي مع البدلات",
    legendSocial: "التأمينات",
    legendTax: "الضرائب",
    legendOther: "خصومات أخرى",
    copySummary: "نسخ الملخص",
    printReport: "طباعة التقرير",
    resetAll: "إعادة ضبط",
    deductedWord: "مستقطع",
    itemPlaceholder: "اسم البند (مثال: مواصلات)",
    amountPlaceholder: "القيمة",
    fixedOpt: "مبلغ ثابت",
    percentOpt: "نسبة %",
    copiedMsg: "تم نسخ ملخص الراتب بنجاح!",
    resetMsg: "تمت إعادة ضبط الحاسبة."
  },
  en: {
    appTitle: "Net Salary Calculator",
    appSubtitle: "Calculate your take-home pay, taxes, and deductions accurately",
    inputSectionTitle: "Salary & System Details",
    instantBadge: "Live Update",
    countryLabel: "Country / System",
    countryEG: "Egypt (EGP) - Estimated",
    countrySA: "Saudi Arabia (SAR) - GOSI",
    countryAE: "UAE (AED) - Zero Income Tax",
    countryCustom: "Custom System (Manual Rates)",
    periodLabel: "Pay Cycle",
    monthly: "Monthly",
    annual: "Annual",
    grossSalaryLabel: "Base Gross Salary",
    socialRateLabel: "Social Insurance (%)",
    taxRateLabel: "Estimated Income Tax (%)",
    presetNoteEG: "* Preset rates are estimates and can be freely adjusted at any time.",
    allowancesTitle: "Allowances & Bonuses (+)",
    deductionsTitle: "Extra Deductions (-)",
    addBtn: "+ Add",
    netSalaryLabel: "Take-Home Net Salary",
    annualEquivalent: "Annual Equivalent:",
    breakdownTitle: "Salary Breakdown",
    takeHomeShort: "Net",
    legendNet: "Net Salary",
    legendGross: "Total Gross",
    legendSocial: "Social Ins.",
    legendTax: "Income Tax",
    legendOther: "Other Ded.",
    copySummary: "Copy Summary",
    printReport: "Print Report",
    resetAll: "Reset All",
    deductedWord: "deducted",
    itemPlaceholder: "Item name (e.g. Transport)",
    amountPlaceholder: "Amount",
    fixedOpt: "Fixed",
    percentOpt: "Percent %",
    copiedMsg: "Salary summary copied to clipboard!",
    resetMsg: "Calculator has been reset."
  }
};

// ========== الحالة والعناصر ==========
let currentLang = localStorage.getItem("salary_lang") || "ar";
let currentTheme = localStorage.getItem("salary_theme") || "dark";
let lastNetAnimated = 0;

const el = {
  html: document.documentElement,
  langToggle: document.getElementById("langToggle"),
  themeToggle: document.getElementById("themeToggle"),
  countrySelect: document.getElementById("countrySelect"),
  periodSelect: document.getElementById("periodSelect"),
  grossSalary: document.getElementById("grossSalary"),
  socialRate: document.getElementById("socialRate"),
  taxRate: document.getElementById("taxRate"),
  currencyUnit: document.getElementById("currencyUnit"),
  netCurrency: document.getElementById("netCurrency"),
  allowancesList: document.getElementById("allowancesList"),
  deductionsList: document.getElementById("deductionsList"),
  addAllowanceBtn: document.getElementById("addAllowanceBtn"),
  addDeductionBtn: document.getElementById("addDeductionBtn"),
  netSalaryValue: document.getElementById("netSalaryValue"),
  annualNetValue: document.getElementById("annualNetValue"),
  effectiveRatePill: document.getElementById("effectiveRatePill"),
  netPercentCenter: document.getElementById("netPercentCenter"),
  valNet: document.getElementById("valNet"),
  valTotalGross: document.getElementById("valTotalGross"),
  valSocial: document.getElementById("valSocial"),
  valTax: document.getElementById("valTax"),
  valOtherDed: document.getElementById("valOtherDed"),
  segNet: document.getElementById("segNet"),
  segSocial: document.getElementById("segSocial"),
  segTax: document.getElementById("segTax"),
  segOther: document.getElementById("segOther"),
  copyBtn: document.getElementById("copyBtn"),
  printBtn: document.getElementById("printBtn"),
  resetBtn: document.getElementById("resetBtn"),
  toast: document.getElementById("toast")
};

// ========== أدوات مساعدة ==========
function formatNum(num) {
  return Math.round(num).toLocaleString(currentLang === "ar" ? "ar-EG" : "en-US");
}

function showToast(msg) {
  el.toast.textContent = msg;
  el.toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.toast.classList.remove("show"), 2600);
}

// أنيميشن عدّاد الأرقام
function animateNumber(targetEl, from, to, duration = 450) {
  const startTime = performance.now();
  function frame(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = from + (to - from) * eased;
    targetEl.textContent = formatNum(current);
    if (progress < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// ========== تطبيق الثيم واللغة ==========
function applyTheme(theme) {
  currentTheme = theme;
  el.html.setAttribute("data-theme", theme);
  localStorage.setItem("salary_theme", theme);
}

function applyLanguage(lang) {
  currentLang = lang;
  const isAr = lang === "ar";
  el.html.lang = lang;
  el.html.dir = isAr ? "rtl" : "ltr";
  el.langToggle.querySelector(".btn-text").textContent = isAr ? "EN" : "AR";

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (I18N[lang][key]) node.textContent = I18N[lang][key];
  });

  // تحديث نصوص الحقول الديناميكية
  document.querySelectorAll(".dyn-name").forEach((inp) => {
    inp.placeholder = I18N[lang].itemPlaceholder;
  });
  document.querySelectorAll(".dyn-val").forEach((inp) => {
    inp.placeholder = I18N[lang].amountPlaceholder;
  });
  document.querySelectorAll(".dyn-type").forEach((sel) => {
    sel.options[0].textContent = I18N[lang].fixedOpt;
    sel.options[1].textContent = I18N[lang].percentOpt;
  });

  localStorage.setItem("salary_lang", lang);
  calculate();
}

// ========== إضافة صفوف البدلات والخصومات ==========
function addDynamicRow(container, defaultName = "", defaultVal = "", defaultType = "fixed") {
  const row = document.createElement("div");
  row.className = "dynamic-row";
  row.innerHTML = `
    <input type="text" class="dyn-name" placeholder="${I18N[currentLang].itemPlaceholder}" value="${defaultName}" />
    <input type="number" class="dyn-val" min="0" step="10" placeholder="${I18N[currentLang].amountPlaceholder}" value="${defaultVal}" />
    <select class="dyn-type">
      <option value="fixed" ${defaultType === "fixed" ? "selected" : ""}>${I18N[currentLang].fixedOpt}</option>
      <option value="percent" ${defaultType === "percent" ? "selected" : ""}>${I18N[currentLang].percentOpt}</option>
    </select>
    <button type="button" class="remove-btn" aria-label="Remove">×</button>
  `;

  row.querySelector(".remove-btn").addEventListener("click", () => {
    row.style.opacity = "0";
    row.style.transform = "scale(0.95)";
    setTimeout(() => {
      row.remove();
      calculate();
    }, 180);
  });

  row.querySelectorAll("input, select").forEach((input) => {
    input.addEventListener("input", calculate);
  });

  container.appendChild(row);
  calculate();
}

function sumDynamicList(container, baseGross) {
  let total = 0;
  container.querySelectorAll(".dynamic-row").forEach((row) => {
    const val = parseFloat(row.querySelector(".dyn-val").value) || 0;
    const type = row.querySelector(".dyn-type").value;
    total += type === "percent" ? (baseGross * val) / 100 : val;
  });
  return total;
}

// ========== الحساب الرئيسي وتحديث المخطط الدائري ==========
function calculate() {
  const country = el.countrySelect.value;
  const currency = PRESETS[country]?.currency || "USD";
  el.currencyUnit.textContent = currency;
  el.netCurrency.textContent = currency;

  const baseGross = Math.max(0, parseFloat(el.grossSalary.value) || 0);
  const socialRate = Math.max(0, parseFloat(el.socialRate.value) || 0);
  const taxRate = Math.max(0, parseFloat(el.taxRate.value) || 0);

  const allowances = sumDynamicList(el.allowancesList, baseGross);
  const extraDeductions = sumDynamicList(el.deductionsList, baseGross);

  const totalGross = baseGross + allowances;
  const socialAmount = (totalGross * socialRate) / 100;
  const taxableIncome = Math.max(0, totalGross - socialAmount);
  const taxAmount = (taxableIncome * taxRate) / 100;
  const totalDeductions = socialAmount + taxAmount + extraDeductions;
  const netSalary = Math.max(0, totalGross - totalDeductions);

  const isMonthly = el.periodSelect.value === "monthly";
  const annualNet = isMonthly ? netSalary * 12 : netSalary;
  const deductedPct = totalGross > 0 ? Math.min(100, (totalDeductions / totalGross) * 100) : 0;
  const netPct = totalGross > 0 ? Math.max(0, 100 - deductedPct) : 0;

  // تحديث الأرقام مع أنيميشن العدّاد
  animateNumber(el.netSalaryValue, lastNetAnimated, netSalary);
  lastNetAnimated = netSalary;

  el.annualNetValue.textContent = `${formatNum(annualNet)} ${currency}`;
  el.effectiveRatePill.textContent = `${deductedPct.toFixed(1)}% ${I18N[currentLang].deductedWord}`;
  el.netPercentCenter.textContent = `${Math.round(netPct)}%`;

  el.valNet.textContent = `${formatNum(netSalary)} ${currency}`;
  el.valTotalGross.textContent = `${formatNum(totalGross)} ${currency}`;
  el.valSocial.textContent = `${formatNum(socialAmount)} ${currency}`;
  el.valTax.textContent = `${formatNum(taxAmount)} ${currency}`;
  el.valOtherDed.textContent = `${formatNum(extraDeductions)} ${currency}`;

  // تحديث المخطط الدائري (SVG Donut)
  const r = 70;
  const circumference = 2 * Math.PI * r;
  const segments = [
    { el: el.segNet, val: netSalary },
    { el: el.segSocial, val: socialAmount },
    { el: el.segTax, val: taxAmount },
    { el: el.segOther, val: extraDeductions }
  ];

  let offset = 0;
  segments.forEach((seg) => {
    const ratio = totalGross > 0 ? seg.val / totalGross : 0;
    const len = ratio * circumference;
    seg.el.style.strokeDasharray = `${len} ${circumference}`;
    seg.el.style.strokeDashoffset = `${-offset}`;
    offset += len;
  });
}

// ========== الأحداث ==========
el.langToggle.addEventListener("click", () => {
  applyLanguage(currentLang === "ar" ? "en" : "ar");
});

el.themeToggle.addEventListener("click", () => {
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

el.countrySelect.addEventListener("change", () => {
  const preset = PRESETS[el.countrySelect.value];
  if (preset) {
    el.socialRate.value = preset.socialRate;
    el.taxRate.value = preset.taxRate;
  }
  calculate();
});

[el.periodSelect, el.grossSalary, el.socialRate, el.taxRate].forEach((input) => {
  input.addEventListener("input", calculate);
});

el.addAllowanceBtn.addEventListener("click", () => addDynamicRow(el.allowancesList));
el.addDeductionBtn.addEventListener("click", () => addDynamicRow(el.deductionsList));

el.copyBtn.addEventListener("click", () => {
  const currency = PRESETS[el.countrySelect.value]?.currency || "USD";
  const summary =
    currentLang === "ar"
      ? `ملخص الراتب:\n- الإجمالي مع البدلات: ${el.valTotalGross.textContent}\n- التأمينات: ${el.valSocial.textContent}\n- الضرائب: ${el.valTax.textContent}\n- خصومات أخرى: ${el.valOtherDed.textContent}\n- الصافي: ${el.netSalaryValue.textContent} ${currency}`
      : `Salary Summary:\n- Total Gross: ${el.valTotalGross.textContent}\n- Social Insurance: ${el.valSocial.textContent}\n- Income Tax: ${el.valTax.textContent}\n- Other Deductions: ${el.valOtherDed.textContent}\n- Net Salary: ${el.netSalaryValue.textContent} ${currency}`;

  navigator.clipboard.writeText(summary).then(() => showToast(I18N[currentLang].copiedMsg));
});

el.printBtn.addEventListener("click", () => window.print());

el.resetBtn.addEventListener("click", () => {
  el.countrySelect.value = "eg";
  el.periodSelect.value = "monthly";
  el.grossSalary.value = 15000;
  el.socialRate.value = PRESETS.eg.socialRate;
  el.taxRate.value = PRESETS.eg.taxRate;
  el.allowancesList.innerHTML = "";
  el.deductionsList.innerHTML = "";
  calculate();
  showToast(I18N[currentLang].resetMsg);
});

// ========== التشغيل الأولي ==========
applyTheme(currentTheme);
applyLanguage(currentLang);