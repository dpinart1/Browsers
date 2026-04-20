/* global chrome, window, document */
(function () {
  "use strict";

  const D = window.SALES_DATA;
  const STORAGE_KEY = "ps_sales_cockpit_settings";

  const DEFAULT_SETTINGS = {
    defaultAi: "copilot-m365",
    automationInbox: D.AUTOMATION_INBOX_DEFAULT,
    roxtraUrl: D.ROXTRA_DEFAULT_URL
  };

  // ------------------------------------------------------------------
  // Storage helpers
  // ------------------------------------------------------------------
  function loadSettings() {
    return new Promise((resolve) => {
      if (chrome && chrome.storage && chrome.storage.local) {
        chrome.storage.local.get(STORAGE_KEY, (res) => {
          resolve({ ...DEFAULT_SETTINGS, ...(res && res[STORAGE_KEY]) });
        });
      } else {
        try {
          const raw = window.localStorage.getItem(STORAGE_KEY);
          resolve({ ...DEFAULT_SETTINGS, ...(raw ? JSON.parse(raw) : {}) });
        } catch (e) {
          resolve({ ...DEFAULT_SETTINGS });
        }
      }
    });
  }

  function saveSettings(settings) {
    return new Promise((resolve) => {
      if (chrome && chrome.storage && chrome.storage.local) {
        chrome.storage.local.set({ [STORAGE_KEY]: settings }, resolve);
      } else {
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
        } catch (e) {
          // ignore
        }
        resolve();
      }
    });
  }

  let SETTINGS = { ...DEFAULT_SETTINGS };

  // ------------------------------------------------------------------
  // Generic helpers
  // ------------------------------------------------------------------
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach((k) => {
        if (k === "class") node.className = attrs[k];
        else if (k === "html") node.innerHTML = attrs[k];
        else if (k === "text") node.textContent = attrs[k];
        else if (k.startsWith("on") && typeof attrs[k] === "function") {
          node.addEventListener(k.slice(2), attrs[k]);
        } else if (attrs[k] !== undefined && attrs[k] !== null) {
          node.setAttribute(k, attrs[k]);
        }
      });
    }
    if (children) {
      (Array.isArray(children) ? children : [children]).forEach((c) => {
        if (c == null) return;
        node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
      });
    }
    return node;
  }

  function openTab(url) {
    if (!url) return;
    if (chrome && chrome.tabs && chrome.tabs.create) {
      chrome.tabs.create({ url });
    } else {
      window.open(url, "_blank", "noopener");
    }
  }

  function copyToClipboard(text) {
    return navigator.clipboard.writeText(text).catch(() => {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) { /* noop */ }
      document.body.removeChild(ta);
    });
  }

  function urlForTarget(target) {
    switch (target) {
      case "copilot-web":  return D.COPILOT_WEB;
      case "researcher":   return D.RESEARCHER_AGENT;
      case "analyst":      return D.ANALYST_AGENT;
      case "copilot-m365":
      default:             return D.COPILOT_M365;
    }
  }

  function targetLabel(target) {
    switch (target) {
      case "copilot-web":  return "COPILOT WEB";
      case "researcher":   return "RESEARCHER AGENT";
      case "analyst":      return "ANALYST AGENT";
      case "copilot-m365":
      default:             return "M365 COPILOT";
    }
  }

  // ------------------------------------------------------------------
  // Tabs
  // ------------------------------------------------------------------
  function initTabs() {
    const tabs = document.querySelectorAll(".tab");
    const panels = document.querySelectorAll(".panel");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.tab;
        tabs.forEach((t) => t.classList.toggle("tab--active", t === tab));
        panels.forEach((p) =>
          p.classList.toggle("panel--active", p.dataset.panel === target)
        );
      });
    });
  }

  // ------------------------------------------------------------------
  // Tile rendering (platforms, reporting, KI tools)
  // ------------------------------------------------------------------
  function renderTiles(containerId, items) {
    const root = document.getElementById(containerId);
    if (!root) return;
    root.innerHTML = "";
    items.forEach((item) => {
      const statusClass =
        item.statusType === "internal"
          ? "tile__status--internal"
          : item.statusType === "external"
          ? "tile__status--external"
          : "tile__status--neutral";

      const tile = el(
        "button",
        {
          class: "tile",
          type: "button",
          title: stripHtml(item.name),
          onclick: () => {
            const url = item.settingsKey ? SETTINGS[item.settingsKey] : item.url;
            openTab(url);
          }
        },
        [
          el("span", { class: "tile__icon", text: item.letter }),
          el("span", { class: "tile__body" }, [
            el("span", { class: "tile__name", html: item.name }),
            el("span", { class: "tile__status " + statusClass, text: item.status })
          ])
        ]
      );
      root.appendChild(tile);
    });
  }

  function stripHtml(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return tmp.textContent || "";
  }

  // ------------------------------------------------------------------
  // Prompt library
  // ------------------------------------------------------------------
  let activeCategory = "Alle";

  function renderFilterChips() {
    const root = document.getElementById("prompt-filter");
    if (!root) return;
    root.innerHTML = "";
    D.PROMPT_CATEGORIES.forEach((cat) => {
      const chip = el(
        "button",
        {
          class: "chip" + (cat === activeCategory ? " chip--active" : ""),
          type: "button",
          html: cat,
          onclick: () => {
            activeCategory = cat;
            renderFilterChips();
            renderPrompts();
          }
        }
      );
      root.appendChild(chip);
    });
  }

  function renderPrompts() {
    const root = document.getElementById("prompt-list");
    if (!root) return;
    root.innerHTML = "";
    const stripped = stripHtml(activeCategory).trim().toLowerCase();
    const items = D.PROMPT_LIBRARY.filter((p) => {
      if (stripped === "alle") return true;
      return stripHtml(p.category).trim().toLowerCase() === stripped;
    });

    items.forEach((p) => {
      const card = el("div", { class: "prompt-card" }, [
        el("div", { class: "prompt-card__head" }, [
          el("div", null, [
            el("div", { class: "prompt-card__category", html: p.category }),
            el("div", { class: "prompt-card__title", html: p.title })
          ]),
          el("span", { class: "prompt-card__target", text: targetLabel(p.target) })
        ]),
        el("pre", { class: "prompt-card__body", text: p.prompt }),
        el("div", { class: "prompt-card__actions" }, [
          el("button", {
            class: "btn btn--primary",
            type: "button",
            text: "Im Tool oeffnen",
            onclick: () => {
              copyToClipboard(p.prompt).then(() => openTab(urlForTarget(p.target)));
            }
          }),
          el("button", {
            class: "btn",
            type: "button",
            text: "Prompt kopieren",
            onclick: (ev) => {
              copyToClipboard(p.prompt).then(() => {
                ev.target.textContent = "Kopiert!";
                setTimeout(() => (ev.target.textContent = "Prompt kopieren"), 1400);
              });
            }
          })
        ])
      ]);
      root.appendChild(card);
    });
  }

  // ------------------------------------------------------------------
  // Sales Flows
  // ------------------------------------------------------------------
  function renderFlows() {
    const root = document.getElementById("flow-list");
    if (!root) return;
    root.innerHTML = "";
    D.SALES_FLOWS.forEach((flow) => {
      const subject = encodeURIComponent(flow.subject);
      const body = encodeURIComponent(flow.body || "");
      const mailHref =
        "mailto:" + SETTINGS.automationInbox +
        "?subject=" + subject +
        "&body=" + body;

      const card = el("div", { class: "flow-card" }, [
        el("h3", { class: "flow-card__title" }, [
          document.createTextNode(stripHtml(flow.title)),
          el("span", { class: "flow-card__tag", text: flow.tag })
        ]),
        el("p", { class: "flow-card__desc", html: flow.description }),
        el("a", {
          class: "btn btn--primary flow-card__action",
          href: mailHref,
          text: "Flow per Mail starten"
        })
      ]);
      root.appendChild(card);
    });
  }

  // ------------------------------------------------------------------
  // TOP 20 Kunden
  // ------------------------------------------------------------------
  function renderCustomers(filterText) {
    const list = document.getElementById("customer-list");
    if (!list) return;
    list.innerHTML = "";
    const q = (filterText || "").trim().toLowerCase();
    const items = D.TOP_CUSTOMERS.filter((c) => {
      if (!q) return true;
      return (
        stripHtml(c.name).toLowerCase().includes(q) ||
        stripHtml(c.industry).toLowerCase().includes(q) ||
        stripHtml(c.region).toLowerCase().includes(q)
      );
    });

    items.forEach((c) => {
      const row = el(
        "li",
        {
          class: "customer-row",
          onclick: () => showCustomer(c.id)
        },
        [
          el("div", null, [
            el("div", { class: "customer-row__name", html: c.name }),
            el("div", { class: "customer-row__meta", html:
              c.industry + " &middot; " + c.region + " &middot; " + c.revenue })
          ]),
          el("span", { class: "customer-row__rank", text: "#" + c.rank })
        ]
      );
      list.appendChild(row);
    });
  }

  function showCustomer(id) {
    const c = D.TOP_CUSTOMERS.find((x) => x.id === id);
    if (!c) return;
    document.getElementById("kunden-overview").classList.add("hidden");
    const detail = document.getElementById("kunden-detail");
    const content = document.getElementById("kunden-detail-content");
    content.innerHTML = "";

    const sharepointUrl =
      D.SHAREPOINT_AI_HUB + "?accountId=" + encodeURIComponent(c.id);
    const msdUrl =
      "https://dynamics.microsoft.com/de-de/sales/overview/?account=" +
      encodeURIComponent(stripHtml(c.name));

    const wrap = el("div", { class: "customer-detail" }, [
      el("h3", { html: c.name }),
      el("p", { class: "industry", html: c.industry + " &middot; " + c.region }),
      el("div", { class: "kpi-grid" }, [
        kpi("UMSATZ YTD", c.revenue),
        kpi("RANG TOP 20", "#" + c.rank),
        kpi("REGION", c.region)
      ]),
      el("div", { class: "detail-section" }, [
        el("h4", { text: "Strategischer Fokus" }),
        el("p", { html: c.focus })
      ]),
      el("div", { class: "detail-section" }, [
        el("h4", { text: "Naechste Schritte" }),
        el("ul", null, [
          el("li", { text: "QBR mit Buying Center planen" }),
          el("li", { text: "Account-Plan aktualisieren (Refresh-Flow)" }),
          el("li", { text: "Cross-/Upsell-Hypothesen mit Analyst Agent validieren" })
        ])
      ]),
      el("div", { class: "detail-actions" }, [
        el("button", {
          class: "btn btn--primary",
          type: "button",
          text: "In MSD oeffnen",
          onclick: () => openTab(msdUrl)
        }),
        el("button", {
          class: "btn",
          type: "button",
          text: "Account-Plan (SharePoint)",
          onclick: () => openTab(sharepointUrl)
        }),
        el("button", {
          class: "btn",
          type: "button",
          text: "Kunden-Briefing (Researcher)",
          onclick: () => {
            const tpl = D.PROMPT_LIBRARY.find((p) => p.id === "p01");
            if (tpl) {
              const filled = tpl.prompt.replace(
                /\{Kundenname\}/g,
                stripHtml(c.name)
              );
              copyToClipboard(filled).then(() => openTab(D.RESEARCHER_AGENT));
            } else {
              openTab(D.RESEARCHER_AGENT);
            }
          }
        }),
        el("button", {
          class: "btn",
          type: "button",
          text: "Account-Plan-Refresh starten",
          onclick: () => {
            const flow = D.SALES_FLOWS.find((f) => f.id === "account-plan-refresh");
            if (!flow) return;
            const subject = encodeURIComponent(flow.subject);
            const body = encodeURIComponent(
              flow.body.replace(/\{Kundenname\}/g, stripHtml(c.name))
            );
            window.location.href =
              "mailto:" + SETTINGS.automationInbox +
              "?subject=" + subject +
              "&body=" + body;
          }
        })
      ])
    ]);

    content.appendChild(wrap);
    detail.classList.remove("hidden");
  }

  function kpi(label, value) {
    return el("div", { class: "kpi" }, [
      el("div", { class: "kpi__label", text: label }),
      el("div", { class: "kpi__value", text: value })
    ]);
  }

  function initCustomerSearch() {
    const search = document.getElementById("kunden-search");
    if (search) {
      search.addEventListener("input", () => renderCustomers(search.value));
    }
    const back = document.getElementById("kunden-back");
    if (back) {
      back.addEventListener("click", () => {
        document.getElementById("kunden-detail").classList.add("hidden");
        document.getElementById("kunden-overview").classList.remove("hidden");
      });
    }
  }

  // ------------------------------------------------------------------
  // Sales Fokus
  // ------------------------------------------------------------------
  let activeYear = null;

  function renderYears() {
    const grid = document.getElementById("year-grid");
    if (!grid) return;
    grid.innerHTML = "";
    if (!activeYear && D.SALES_FOCUS.length > 0) {
      activeYear = D.SALES_FOCUS[0].year;
    }
    D.SALES_FOCUS.forEach((entry) => {
      const btn = el("button", {
        class: "year-btn" + (entry.year === activeYear ? " year-btn--active" : ""),
        type: "button",
        text: String(entry.year),
        onclick: () => {
          activeYear = entry.year;
          renderYears();
          renderFocusDetail();
        }
      });
      grid.appendChild(btn);
    });
    renderFocusDetail();
  }

  function renderFocusDetail() {
    const root = document.getElementById("focus-detail");
    if (!root) return;
    const entry = D.SALES_FOCUS.find((e) => e.year === activeYear);
    if (!entry) {
      root.innerHTML = "";
      return;
    }
    root.innerHTML = "";
    root.appendChild(el("h3", { html: "GJ " + entry.year + " &mdash; " + entry.headline }));
    root.appendChild(el("span", { class: "focus-budget", html: entry.budget }));
    const ul = el("ul");
    entry.bullets.forEach((b) => ul.appendChild(el("li", { html: b })));
    root.appendChild(ul);
  }

  // ------------------------------------------------------------------
  // Settings
  // ------------------------------------------------------------------
  function initSettings() {
    const defAi = document.getElementById("default-ai");
    const inbox = document.getElementById("automation-inbox");
    const roxtra = document.getElementById("roxtra-url");
    const save = document.getElementById("save-settings");
    const hint = document.getElementById("settings-hint");

    if (defAi) defAi.value = SETTINGS.defaultAi;
    if (inbox) inbox.value = SETTINGS.automationInbox;
    if (roxtra) roxtra.value = SETTINGS.roxtraUrl;

    if (save) {
      save.addEventListener("click", () => {
        SETTINGS = {
          defaultAi: defAi.value,
          automationInbox: inbox.value.trim() || D.AUTOMATION_INBOX_DEFAULT,
          roxtraUrl: roxtra.value.trim() || D.ROXTRA_DEFAULT_URL
        };
        saveSettings(SETTINGS).then(() => {
          if (hint) {
            hint.textContent = "Einstellungen gespeichert.";
            setTimeout(() => (hint.textContent = ""), 1800);
          }
          applyDynamicLinks();
          renderFlows();
        });
      });
    }
  }

  function applyDynamicLinks() {
    const roxtraLink = document.getElementById("link-roxtra");
    if (roxtraLink) roxtraLink.href = SETTINGS.roxtraUrl;
  }

  // ------------------------------------------------------------------
  // Bootstrap
  // ------------------------------------------------------------------
  document.addEventListener("DOMContentLoaded", () => {
    loadSettings().then((s) => {
      SETTINGS = s;
      initTabs();
      renderTiles("dashboard-grid", D.PLATFORMS);
      renderTiles("reporting-grid", D.REPORTING);
      renderTiles("ki-tools-grid", D.KI_TOOLS);
      renderFilterChips();
      renderPrompts();
      renderFlows();
      renderCustomers("");
      initCustomerSearch();
      renderYears();
      initSettings();
      applyDynamicLinks();

      const checkPill = document.querySelector('[data-action="open-msd"]');
      if (checkPill) {
        checkPill.addEventListener("click", () => openTab(D.PLATFORMS[0].url));
      }
    });
  });
})();
