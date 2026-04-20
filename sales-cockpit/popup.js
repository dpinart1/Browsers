/* PS Sales Cockpit - popup logic */

(function () {
  "use strict";

  // --- utilities ---------------------------------------------------------

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function openUrl(url) {
    if (!url) return;
    try {
      if (typeof chrome !== "undefined" && chrome.tabs && chrome.tabs.create) {
        chrome.tabs.create({ url });
      } else {
        window.open(url, "_blank", "noopener");
      }
    } catch (e) {
      window.open(url, "_blank", "noopener");
    }
  }

  function buildMailto(to, subject, body) {
    const parts = [];
    if (subject) parts.push("subject=" + encodeURIComponent(subject));
    if (body) parts.push("body=" + encodeURIComponent(body));
    const q = parts.length ? "?" + parts.join("&") : "";
    return "mailto:" + encodeURIComponent(to).replace(/%40/g, "@") + q;
  }

  function toast(message) {
    let t = $(".toast");
    if (!t) {
      t = document.createElement("div");
      t.className = "toast";
      document.body.appendChild(t);
    }
    t.textContent = message;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("show"), 1600);
  }

  async function copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      toast("In Zwischenablage kopiert");
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); toast("In Zwischenablage kopiert"); }
      catch (err) { toast("Kopieren nicht moeglich"); }
      document.body.removeChild(ta);
    }
  }

  // --- tabs --------------------------------------------------------------

  function initTabs() {
    $$(".tab").forEach(tab => {
      tab.addEventListener("click", () => {
        const id = tab.dataset.tab;
        $$(".tab").forEach(t => t.classList.toggle("active", t === tab));
        $$(".panel").forEach(p => p.classList.toggle("active", p.id === "tab-" + id));
      });
    });
  }

  // --- tool cards --------------------------------------------------------

  function renderToolGrid(containerId, items) {
    const host = document.getElementById(containerId);
    if (!host) return;
    host.innerHTML = "";
    items.forEach(item => {
      const card = document.createElement("a");
      card.className = "tool-card";
      card.href = item.url || "#";
      card.target = "_blank";
      card.rel = "noopener";
      card.innerHTML =
        '<div class="ic">' + item.initial + '</div>' +
        '<div class="tc-body">' +
          '<div class="tc-title">' + item.name + '</div>' +
          '<div class="tc-status ' + (item.statusClass || "") + '">' + item.status + '</div>' +
        '</div>';
      card.addEventListener("click", (ev) => {
        ev.preventDefault();
        openUrl(item.url);
      });
      host.appendChild(card);
    });
  }

  // --- prompt library ----------------------------------------------------

  const PROMPT_TARGET_LABEL = {
    copilot:    { label: "COPILOT CHAT",   cls: "copilot" },
    agent:      { label: "DATA AGENT",     cls: "agent" },
    researcher: { label: "RESEARCHER",     cls: "researcher" }
  };

  function targetUrlForPrompt(target) {
    switch (target) {
      case "agent":      return SALES_LINKS.copilot_data_agent;
      case "researcher": return SALES_LINKS.copilot_researcher;
      case "copilot":
      default:           return SALES_LINKS.copilot_chat;
    }
  }

  function renderPrompts(filter) {
    const host = $("#prompt-list");
    host.innerHTML = "";
    const items = !filter || filter === "all"
      ? SALES_PROMPTS
      : SALES_PROMPTS.filter(p => p.category === filter);

    if (items.length === 0) {
      host.innerHTML = '<div class="info-block"><p>Keine Prompts in dieser Kategorie.</p></div>';
      return;
    }

    items.forEach(p => {
      const target = PROMPT_TARGET_LABEL[p.target] || PROMPT_TARGET_LABEL.copilot;
      const card = document.createElement("div");
      card.className = "prompt-card";
      card.innerHTML =
        '<div class="prompt-head">' +
          '<div class="prompt-title">' + p.title + '</div>' +
          '<span class="prompt-target ' + target.cls + '">' + target.label + '</span>' +
        '</div>' +
        '<div class="prompt-meta">' + p.categoryLabel + '</div>' +
        '<div class="prompt-body">' + p.prompt.replace(/\n/g, "<br>") + '</div>' +
        '<div class="prompt-actions">' +
          '<button class="btn btn-primary" data-act="open">In KI oeffnen</button>' +
          '<button class="btn" data-act="copy">Prompt kopieren</button>' +
          '<button class="btn" data-act="toggle">Mehr</button>' +
        '</div>';

      card.querySelector('[data-act="open"]').addEventListener("click", async () => {
        await copyToClipboard(p.prompt);
        openUrl(targetUrlForPrompt(p.target));
      });
      card.querySelector('[data-act="copy"]').addEventListener("click", () => copyToClipboard(p.prompt));
      const toggleBtn = card.querySelector('[data-act="toggle"]');
      toggleBtn.addEventListener("click", () => {
        card.classList.toggle("expanded");
        toggleBtn.textContent = card.classList.contains("expanded") ? "Weniger" : "Mehr";
      });

      host.appendChild(card);
    });
  }

  function initPromptFilters() {
    $$(".prompt-filters .chip").forEach(chip => {
      chip.addEventListener("click", () => {
        $$(".prompt-filters .chip").forEach(c => c.classList.toggle("active", c === chip));
        renderPrompts(chip.dataset.filter);
      });
    });
  }

  // --- flows -------------------------------------------------------------

  function renderFlows() {
    const host = $("#flow-list");
    host.innerHTML = "";
    SALES_FLOWS.forEach(f => {
      const card = document.createElement("div");
      card.className = "flow-card";
      card.innerHTML =
        '<div class="flow-icon">' + f.icon + '</div>' +
        '<div class="flow-body">' +
          '<h3>' + f.title + '</h3>' +
          '<p>' + f.description + '</p>' +
          '<button class="btn btn-primary">' + f.action.label + '</button>' +
        '</div>';
      card.querySelector("button").addEventListener("click", () => {
        if (f.action.type === "mailto") {
          const url = buildMailto(f.action.to, f.action.subject, f.action.body);
          openUrl(url);
        } else if (f.action.type === "url") {
          openUrl(f.action.url);
        }
      });
      host.appendChild(card);
    });
  }

  // --- customers ---------------------------------------------------------

  function customerBadge(name) {
    const clean = name.replace(/&amp;/g, "&").replace(/[^A-Za-z0-9 ]/g, "").trim();
    const parts = clean.split(/\s+/).filter(Boolean);
    return (parts[0] ? parts[0][0] : "?").toUpperCase();
  }

  function renderCustomerList(filterText) {
    const host = $("#customer-list");
    host.innerHTML = "";
    const q = (filterText || "").toLowerCase().trim();
    const items = q
      ? TOP20_CUSTOMERS.filter(c =>
          c.name.toLowerCase().includes(q) ||
          c.segment.toLowerCase().includes(q) ||
          c.region.toLowerCase().includes(q))
      : TOP20_CUSTOMERS;

    if (items.length === 0) {
      host.innerHTML = '<div class="info-block"><p>Kein Treffer.</p></div>';
      return;
    }

    items.forEach(c => {
      const row = document.createElement("div");
      row.className = "customer-row";
      row.innerHTML =
        '<div class="cr-left">' +
          '<div class="cr-badge">' + customerBadge(c.name) + '</div>' +
          '<div class="cr-info">' +
            '<div class="cr-name">' + c.name + '</div>' +
            '<div class="cr-meta">' + c.segment + ' &middot; ' + c.region + ' &middot; Prio ' + c.priority + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="cr-right">&rsaquo;</div>';
      row.addEventListener("click", () => showCustomerDetail(c));
      host.appendChild(row);
    });
  }

  function showCustomerDetail(c) {
    $("#kunden-list-view").classList.add("hidden");
    $("#kunden-detail-view").classList.remove("hidden");

    const host = $("#customer-detail");
    host.className = "customer-detail";
    host.innerHTML =
      '<h2>' + c.name + '</h2>' +
      '<div class="cd-meta">' + c.segment + ' &middot; ' + c.region + ' &middot; HQ ' + c.hq + '</div>' +
      '<dl>' +
        '<dt>Umsatz</dt><dd>' + c.revenue + '</dd>' +
        '<dt>Account Owner</dt><dd>' + c.owner + '</dd>' +
        '<dt>Account Stage</dt><dd>' + c.stage + '</dd>' +
        '<dt>Prioritaet</dt><dd>' + c.priority + '</dd>' +
        '<dt>Strategische Notiz</dt><dd>' + c.note + '</dd>' +
      '</dl>' +
      '<div class="cd-actions">' +
        '<button class="btn btn-primary" data-a="msd">In Dynamics 365 oeffnen</button>' +
        '<button class="btn" data-a="sp">SharePoint-Kundenakte</button>' +
        '<button class="btn" data-a="research">Deep-Research starten</button>' +
        '<button class="btn" data-a="brief">Kurz-Briefing mit Copilot</button>' +
      '</div>';

    host.querySelector('[data-a="msd"]').addEventListener("click", () => {
      const url = SALES_LINKS.msd + "main.aspx?pagetype=entitylist&etn=account&search=" + encodeURIComponent(c.name.replace(/&amp;/g, "&"));
      openUrl(url);
    });
    host.querySelector('[data-a="sp"]').addEventListener("click", () => {
      const url = SALES_LINKS.sharepoint_customers + "/Forms/AllItems.aspx?q=" + encodeURIComponent(c.name.replace(/&amp;/g, "&"));
      openUrl(url);
    });
    host.querySelector('[data-a="research"]').addEventListener("click", async () => {
      const prompt = "Erstelle ein 360-Grad-Kundenprofil zu " + c.name.replace(/&amp;/g, "&") +
        " (" + c.segment.replace(/&amp;/g, "&") + ", HQ " + c.hq + "). " +
        "Abschnitte: Unternehmensueberblick, strategische Prioritaeten (12 Monate), juengste M&A-Aktivitaeten, " +
        "Regulatorik, Tech-Stack-Hinweise, Pain-Points und Chancen fuer uns, Quellen-Liste. Zitate mit Quellen.";
      await copyToClipboard(prompt);
      openUrl(SALES_LINKS.copilot_researcher);
    });
    host.querySelector('[data-a="brief"]').addEventListener("click", async () => {
      const prompt = "Erstelle ein pragnantes Kurz-Briefing (1 Seite) zu " + c.name.replace(/&amp;/g, "&") +
        " fuer ein Sales-Meeting. Quellen: PS AI HUB, MSD, SharePoint-Kundenakte. Inklusive Stakeholder, " +
        "juengste Aktivitaeten, offene Opportunities und 3 Gespraechshaken.";
      await copyToClipboard(prompt);
      openUrl(SALES_LINKS.copilot_chat);
    });
  }

  function initCustomers() {
    $("#customer-back").addEventListener("click", () => {
      $("#kunden-detail-view").classList.add("hidden");
      $("#kunden-list-view").classList.remove("hidden");
    });
    $("#customer-search").addEventListener("input", (e) => renderCustomerList(e.target.value));
  }

  // --- sales focus -------------------------------------------------------

  function renderYearTabs(activeYear) {
    const host = $("#year-tabs");
    host.innerHTML = "";
    SALES_FOCUS.forEach(f => {
      const btn = document.createElement("button");
      btn.className = "year-btn" + (f.year === activeYear ? " active" : "");
      btn.textContent = f.year;
      btn.addEventListener("click", () => {
        renderYearTabs(f.year);
        renderFocusCard(f.year);
      });
      host.appendChild(btn);
    });
  }

  function renderFocusCard(year) {
    const f = SALES_FOCUS.find(x => x.year === year) || SALES_FOCUS[0];
    const host = $("#focus-card");
    host.innerHTML =
      '<h3>' + f.theme + '</h3>' +
      '<div class="focus-kpis">' +
        '<div class="kpi"><div class="kpi-label">Sales-Budget</div><div class="kpi-value">' + f.budget + '</div></div>' +
        '<div class="kpi"><div class="kpi-label">Wachstum</div><div class="kpi-value">' + f.growth + '</div></div>' +
      '</div>' +
      '<div class="focus-section-title">Fokusbereiche</div>' +
      '<ul class="focus-list">' + f.focusAreas.map(a => '<li>' + a + '</li>').join("") + '</ul>' +
      '<div class="focus-section-title">Leit-KPIs</div>' +
      '<ul class="focus-list">' + f.kpis.map(a => '<li>' + a + '</li>').join("") + '</ul>';
  }

  // --- init --------------------------------------------------------------

  document.addEventListener("DOMContentLoaded", () => {
    initTabs();

    renderToolGrid("grid-systems",   SYSTEM_TOOLS);
    renderToolGrid("grid-analytics", ANALYTICS_TOOLS);
    renderToolGrid("grid-knowledge", KNOWLEDGE_TOOLS);
    renderToolGrid("grid-ai-tools",  AI_TOOLS);

    renderPrompts("all");
    initPromptFilters();

    renderFlows();

    renderCustomerList("");
    initCustomers();

    renderYearTabs(SALES_FOCUS_DEFAULT_YEAR);
    renderFocusCard(SALES_FOCUS_DEFAULT_YEAR);
  });
})();
