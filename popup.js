/* =====================================================
   PS SALES COCKPIT — Popup Logic
   ===================================================== */

(function () {
  "use strict";

  // ---------- Helpers ----------
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function openUrl(url) {
    if (!url) return;
    try {
      if (typeof chrome !== "undefined" && chrome.tabs && chrome.tabs.create) {
        chrome.tabs.create({ url });
      } else {
        window.open(url, "_blank", "noopener,noreferrer");
      }
    } catch (e) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }

  function showToast(message) {
    const el = $("#toast");
    el.textContent = message;
    el.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add("hidden"), 1800);
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast("Prompt kopiert"),
        () => showToast("Kopieren fehlgeschlagen")
      );
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); showToast("Prompt kopiert"); }
      catch (e) { showToast("Kopieren fehlgeschlagen"); }
      document.body.removeChild(ta);
    }
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  // ---------- Tab Navigation ----------
  function initTabs() {
    $$(".tab").forEach(btn => {
      btn.addEventListener("click", () => {
        const tab = btn.dataset.tab;
        $$(".tab").forEach(t => t.classList.toggle("active", t === btn));
        $$(".panel").forEach(p => p.classList.toggle("active", p.id === "panel-" + tab));
      });
    });
  }

  // ---------- Dashboard ----------
  function renderSystems() {
    const gSystems   = $("#grid-systems");
    const gReporting = $("#grid-reporting");
    gSystems.innerHTML   = SALES_SYSTEMS.map(toolCard).join("");
    gReporting.innerHTML = REPORTING_SYSTEMS.map(toolCard).join("");
    bindDataUrls(gSystems);
    bindDataUrls(gReporting);
  }

  function toolCard(t) {
    const statusClass = "status-" + t.status;
    return `
      <button class="tool-card" data-url="${escapeHtml(t.url)}" title="${escapeHtml(t.name)}">
        <span class="tool-icon">${escapeHtml(t.code)}</span>
        <span class="tool-body">
          <span class="tool-name">${escapeHtml(t.short || t.name)}</span>
          <span class="tool-status ${statusClass}">${escapeHtml(t.statusLabel)}</span>
        </span>
      </button>`;
  }

  function bindDataUrls(root) {
    $$("[data-url]", root).forEach(el => {
      el.addEventListener("click", () => openUrl(el.dataset.url));
    });
  }

  // ---------- Sales KI ----------
  function renderKiTools() {
    const g = $("#grid-ki-tools");
    g.innerHTML = KI_TOOLS.map(toolCard).join("");
    bindDataUrls(g);
  }

  let promptState = { search: "", cat: "all" };

  function renderPrompts() {
    const list = $("#prompt-list");
    const q = promptState.search.trim().toLowerCase();
    const cat = promptState.cat;

    const filtered = SALES_PROMPTS.filter(p => {
      const catOk = cat === "all" || p.category === cat;
      const hay = (p.title + " " + p.description + " " + p.categoryLabel).toLowerCase();
      const qOk = !q || hay.includes(q);
      return catOk && qOk;
    });

    if (!filtered.length) {
      list.innerHTML = `<div class="info-card">Keine Prompts für diese Filter gefunden.</div>`;
      return;
    }

    list.innerHTML = filtered.map(p => {
      const targetClass = "target-" + p.target;
      const targetLabel = p.target === "agent"
        ? "Data Agent"
        : p.target === "researcher"
          ? "Researcher"
          : "Copilot Chat";
      return `
        <div class="prompt-card" data-id="${escapeHtml(p.id)}">
          <div class="prompt-head">
            <span class="prompt-cat">${escapeHtml(p.categoryLabel.toUpperCase())}</span>
            <span class="prompt-target ${targetClass}">→ ${escapeHtml(targetLabel)}</span>
          </div>
          <div class="prompt-title">${escapeHtml(p.title)}</div>
          <div class="prompt-desc">${escapeHtml(p.description)}</div>
          <div class="prompt-actions">
            <button class="btn-sm btn-sm-primary" data-action="open" data-id="${escapeHtml(p.id)}">In ${escapeHtml(targetLabel)} öffnen</button>
            <button class="btn-sm" data-action="copy" data-id="${escapeHtml(p.id)}">Prompt kopieren</button>
          </div>
        </div>`;
    }).join("");

    $$("[data-action]", list).forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.dataset.id;
        const action = btn.dataset.action;
        const prompt = SALES_PROMPTS.find(p => p.id === id);
        if (!prompt) return;
        if (action === "copy") {
          copyToClipboard(prompt.prompt);
        } else if (action === "open") {
          handlePromptOpen(prompt);
        }
      });
    });
  }

  function handlePromptOpen(prompt) {
    // Copy to clipboard so user can paste into target tool
    copyToClipboard(prompt.prompt);
    // Route to the correct target: copilot / agent / researcher
    const routes = {
      copilot:    "https://copilot.microsoft.com/",
      agent:      "https://m365.cloud.microsoft/?auth=2",
      researcher: "https://m365.cloud.microsoft/?auth=2"
    };
    const url = routes[prompt.target] || routes.copilot;
    openUrl(url);
  }

  function initPromptSearch() {
    $("#prompt-search").addEventListener("input", (e) => {
      promptState.search = e.target.value;
      renderPrompts();
    });
    $$("#prompt-chips .chip").forEach(chip => {
      chip.addEventListener("click", () => {
        $$("#prompt-chips .chip").forEach(c => c.classList.toggle("active", c === chip));
        promptState.cat = chip.dataset.cat;
        renderPrompts();
      });
    });
  }

  // ---------- Flows ----------
  function renderFlows() {
    const list = $("#flow-list");
    list.innerHTML = SALES_FLOWS.map(f => `
      <div class="flow-card">
        <div class="flow-icon">${escapeHtml(f.code)}</div>
        <div class="flow-body">
          <div class="flow-title">${escapeHtml(f.title)}</div>
          <div class="flow-desc">${escapeHtml(f.description)}</div>
        </div>
        <button class="flow-btn" data-flow-id="${escapeHtml(f.id)}">START</button>
      </div>
    `).join("");

    $$("[data-flow-id]", list).forEach(btn => {
      btn.addEventListener("click", () => {
        const flow = SALES_FLOWS.find(f => f.id === btn.dataset.flowId);
        if (!flow) return;
        const mailto = "mailto:" + encodeURIComponent(AUTOMATION_EMAIL) +
          "?subject=" + encodeURIComponent(flow.subject) +
          "&body="    + encodeURIComponent(flow.body);
        openUrl(mailto);
        showToast('Flow „' + flow.title + '" gestartet');
      });
    });
  }

  // ---------- Kunden (Top 20) ----------
  let customerSearch = "";

  function renderCustomers() {
    const list = $("#customer-list");
    const q = customerSearch.trim().toLowerCase();
    const filtered = TOP_CUSTOMERS.filter(c =>
      !q || (c.name + " " + c.sector + " " + c.region + " " + c.segment).toLowerCase().includes(q)
    );

    if (!filtered.length) {
      list.innerHTML = `<div class="info-card">Keine Kunden gefunden.</div>`;
      return;
    }

    list.innerHTML = filtered.map(c => `
      <button class="customer-item" data-msd-id="${escapeHtml(c.msdId)}">
        <span class="customer-rank">${c.rank}</span>
        <span class="customer-body">
          <span class="customer-name">${escapeHtml(c.name)}</span>
          <span class="customer-meta">${escapeHtml(c.sector)} · ${escapeHtml(c.region)} · ${escapeHtml(c.segment.toUpperCase())}</span>
        </span>
        <span class="customer-chev">›</span>
      </button>
    `).join("");

    $$("[data-msd-id]", list).forEach(btn => {
      btn.addEventListener("click", () => showCustomerDetail(btn.dataset.msdId));
    });
  }

  function initCustomerSearch() {
    $("#kunde-search").addEventListener("input", (e) => {
      customerSearch = e.target.value;
      renderCustomers();
    });
    $("#btn-back-kunden").addEventListener("click", () => {
      $("#kunden-detail-view").classList.add("hidden");
      $("#kunden-list-view").classList.remove("hidden");
    });
  }

  function showCustomerDetail(msdId) {
    const c = TOP_CUSTOMERS.find(x => x.msdId === msdId);
    if (!c) return;
    const msdUrl = CUSTOMER_SOURCES.msdBase + encodeURIComponent(c.msdId);
    const sharepointUrl = CUSTOMER_SOURCES.sharepointBase;

    $("#customer-detail").innerHTML = `
      <div class="detail-card">
        <div class="detail-name">#${c.rank} · ${escapeHtml(c.name)}</div>
        <div class="detail-sector">${escapeHtml(c.sector)} · ${escapeHtml(c.region)}</div>
        <div class="detail-info">
          Strategischer Top-20-Account, betreut durch <strong>${escapeHtml(c.owner)}</strong>.
          Segment-Klassifizierung: <strong>${escapeHtml(c.segment)}</strong>.
          Die vollständigen Grobinformationen werden live aus Microsoft Dynamics 365 sowie dem
          AI-HUB-SharePoint geladen.
        </div>
        <div class="detail-kpis">
          <div class="kpi">
            <div class="kpi-label">ARR</div>
            <div class="kpi-value">${escapeHtml(c.arr)}</div>
          </div>
          <div class="kpi">
            <div class="kpi-label">YoY-Wachstum</div>
            <div class="kpi-value">${escapeHtml(c.growth)}</div>
          </div>
          <div class="kpi">
            <div class="kpi-label">Segment</div>
            <div class="kpi-value">${escapeHtml(c.segment)}</div>
          </div>
          <div class="kpi">
            <div class="kpi-label">Account Owner</div>
            <div class="kpi-value">${escapeHtml(c.owner)}</div>
          </div>
        </div>
      </div>

      <div class="detail-card">
        <div class="detail-sector">Grobinformationen abrufen</div>
        <div class="detail-actions">
          <button class="btn-sm btn-sm-primary" data-url="${escapeHtml(msdUrl)}">In Microsoft Dynamics öffnen</button>
          <button class="btn-sm" data-url="${escapeHtml(sharepointUrl)}">AI-HUB SharePoint</button>
          <button class="btn-sm" id="btn-customer-research">Researcher-Tiefenanalyse</button>
        </div>
      </div>
    `;

    bindDataUrls($("#customer-detail"));
    const rBtn = $("#btn-customer-research");
    if (rBtn) {
      rBtn.addEventListener("click", () => {
        const tpl = SALES_PROMPTS.find(p => p.id === "kunden-tiefenanalyse");
        if (tpl) {
          const filled = tpl.prompt.replace("[KUNDE]", c.name);
          copyToClipboard(filled);
        }
        openUrl("https://m365.cloud.microsoft/?auth=2");
      });
    }

    $("#kunden-list-view").classList.add("hidden");
    $("#kunden-detail-view").classList.remove("hidden");
  }

  // ---------- Fokus (Jahre) ----------
  let activeYear = SALES_FOCUS[SALES_FOCUS.length - 1].year;

  function renderYears() {
    const wrap = $("#year-tabs");
    wrap.innerHTML = SALES_FOCUS.map(f => `
      <button class="year-btn ${f.year === activeYear ? "active" : ""}" data-year="${escapeHtml(f.year)}">${escapeHtml(f.year)}</button>
    `).join("");
    $$(".year-btn", wrap).forEach(btn => {
      btn.addEventListener("click", () => {
        activeYear = btn.dataset.year;
        renderYears();
        renderFocusCard();
      });
    });
  }

  function renderFocusCard() {
    const f = SALES_FOCUS.find(x => x.year === activeYear);
    if (!f) return;
    $("#focus-card").innerHTML = `
      <div class="focus-heading">${escapeHtml(f.year)} · ${escapeHtml(f.headline)}</div>
      <div class="focus-subheading">${escapeHtml(f.subheadline)}</div>

      <div class="focus-block">
        <div class="focus-label">Strategische Prioritäten</div>
        <ul class="focus-list">
          ${f.priorities.map(p => `<li>${escapeHtml(p)}</li>`).join("")}
        </ul>
      </div>

      <div class="focus-block">
        <div class="focus-label">Budget</div>
        <div class="focus-budget">${escapeHtml(f.budget)}</div>
      </div>

      <div class="focus-block">
        <div class="focus-label">Leitplanken-KPIs</div>
        <div class="focus-text">${escapeHtml(f.kpis)}</div>
      </div>
    `;
  }

  // ---------- Global bindings ----------
  function initGlobal() {
    $("#btn-refresh").addEventListener("click", () => {
      renderAll();
      showToast("Aktualisiert");
    });
    $("#btn-footer-hub").addEventListener("click", () => {
      openUrl("https://tuev-sued.sharepoint.com/sites/AIHUB");
    });
    // Workspace pills on dashboard
    $$(".workspace-card [data-url]").forEach(el => {
      el.addEventListener("click", () => openUrl(el.dataset.url));
    });
    // Link cards
    $$(".link-card[data-url]").forEach(el => {
      el.addEventListener("click", () => openUrl(el.dataset.url));
    });
  }

  function renderAll() {
    renderSystems();
    renderKiTools();
    renderPrompts();
    renderFlows();
    renderCustomers();
    renderYears();
    renderFocusCard();
  }

  // ---------- Init ----------
  document.addEventListener("DOMContentLoaded", () => {
    initTabs();
    initGlobal();
    initPromptSearch();
    initCustomerSearch();
    renderAll();
  });
})();
