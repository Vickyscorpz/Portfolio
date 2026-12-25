(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  // Toast helper
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  };

  // Hero Role Typewriter
  const typingEl = document.getElementById("hero_typing");
  if (typingEl && data.profile.roles.length) {
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    const tick = () => {
      const current = data.profile.roles[roleIdx];
      typingEl.textContent = `> ${current.slice(0, charIdx)}${
        charIdx % 2 === 0 ? "_" : ""
      }`;

      if (!deleting && charIdx < current.length) {
        charIdx += 1;
        setTimeout(tick, 55);
      } else if (!deleting && charIdx === current.length) {
        deleting = true;
        setTimeout(tick, 1700);
      } else if (deleting && charIdx > 0) {
        charIdx -= 1;
        setTimeout(tick, 28);
      } else {
        deleting = false;
        roleIdx = (roleIdx + 1) % data.profile.roles.length;
        setTimeout(tick, 320);
      }
    };
    tick();
  }

  // Interactive Jarvis Terminal
  const termOut = document.getElementById("terminal_output");
  const termForm = document.getElementById("terminal_form");
  const termInput = document.getElementById("terminal_input");
  const termChips = document.getElementById("terminal_chips");
  const focusBtn = document.getElementById("focus_terminal_btn");

  const appendLine = (text, cls = "") => {
    if (!termOut) return;
    const div = document.createElement("div");
    div.className = `term-line ${cls}`.trim();
    div.textContent = text;
    termOut.appendChild(div);
    termOut.scrollTop = termOut.scrollHeight;
  };

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;
    appendLine(`vicky@jarvis:~$ ${cmd}`, "term-prompt");

    if (cmd === "clear") {
      if (termOut) termOut.innerHTML = "";
      return;
    }

    const entry = data.terminalCommands[cmd];
    if (!entry) {
      appendLine(
        `Unknown command "${cmd}". Try: about, experience, growfarm, jarvis, skills, certs, contact, clear`,
        "term-muted"
      );
      return;
    }

    appendLine(entry.tool, "term-tool");
    entry.lines.forEach((line) => appendLine(line));
  };

  if (termForm && termInput) {
    termForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runCommand(termInput.value);
      termInput.value = "";
    });
  }

  if (termChips) {
    termChips.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cmd]");
      if (btn) runCommand(btn.getAttribute("data-cmd"));
    });
  }

  const focusTerminal = () => {
    if (!termInput) return;
    termInput.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => termInput.focus(), 250);
  };

  if (focusBtn) focusBtn.addEventListener("click", focusTerminal);
  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      focusTerminal();
    }
  });

  // GrowFarmVerti Interactive Crop Telemetry
  const cropPills = document.getElementById("crop_pills");
  const updateCropTelemetry = (cropKey) => {
    const c = data.growfarmCrops[cropKey];
    if (!c) return;
    document.getElementById("gf_zone").textContent = c.zone;
    document.getElementById("gf_day").textContent = c.day;
    document.getElementById("gf_temp").textContent = c.temp;
    document.getElementById("gf_humidity").textContent = c.humidity;
    document.getElementById("gf_par").textContent = c.par;
    document.getElementById("gf_flow").textContent = `${c.flow} · ${c.buyback.split(" ")[0]}`;

    document.getElementById("bar_irrigation").style.width = `${c.irrigation}%`;
    document.getElementById("pct_irrigation").textContent = `${c.irrigation}%`;
    document.getElementById("bar_misting").style.width = `${c.misting}%`;
    document.getElementById("pct_misting").textContent = `${c.misting}%`;
    document.getElementById("bar_lights").style.width = `${c.lights}%`;
    document.getElementById("pct_lights").textContent = `${c.lights}%`;
  };

  if (cropPills) {
    cropPills.addEventListener("click", (e) => {
      const pill = e.target.closest("[data-crop]");
      if (!pill) return;
      cropPills.querySelectorAll(".crop-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      updateCropTelemetry(pill.getAttribute("data-crop"));
    });
  }

  // Render & Filter Projects
  const projectsGrid = document.getElementById("projects_grid");
  const projectFilters = document.getElementById("project_filters");

  const renderProjects = (filter = "all") => {
    if (!projectsGrid) return;
    const list =
      filter === "all"
        ? data.projects
        : data.projects.filter((p) => p.category === filter);

    projectsGrid.innerHTML = list
      .map(
        (p) => `
      <article class="project-card">
        <div>
          <div class="project-top">
            <div class="project-icon"><i class="bx ${p.icon}"></i></div>
            <span class="star-badge">${p.stars}</span>
          </div>
          <h3 class="project-title">${p.title}</h3>
          <p class="project-desc">${p.description}</p>
        </div>
        <div>
          <div class="tag-list" style="margin-bottom: 0.9rem;">
            ${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
          <div class="project-links">
            <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="project-link">
              <i class="bx bxl-github"></i> Source Code
            </a>
            ${
              p.live
                ? `<a href="${p.live}" target="_blank" rel="noopener noreferrer" class="project-link" style="color: var(--accent-leaf);">
                    <i class="bx bx-link-external"></i> Live Site
                  </a>`
                : ""
            }
          </div>
        </div>
      </article>
    `
      )
      .join("");
  };

  renderProjects("all");

  if (projectFilters) {
    projectFilters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      projectFilters.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.getAttribute("data-filter"));
    });
  }

  // Render Skills Matrix
  const skillsGrid = document.getElementById("skills_grid");
  if (skillsGrid) {
    skillsGrid.innerHTML = data.skills
      .map(
        (group) => `
      <div class="card">
        <h3 class="skill-group-title">
          <i class="bx ${group.icon}" style="color: var(--accent-ai);"></i>
          <span>${group.group}</span>
        </h3>
        <div class="skill-pills">
          ${group.items.map((item) => `<span class="skill-pill">${item}</span>`).join("")}
        </div>
      </div>
    `
      )
      .join("");
  }

  // Copy-to-Clipboard
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied: ${text}`);
      } catch {
        showToast(text);
      }
    });
  });

  // Contact Form -> mailto composer
  const contactForm = document.getElementById("contact_form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contact_name").value.trim();
      const email = document.getElementById("contact_email").value.trim();
      const message = document.getElementById("contact_message").value.trim();
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
      window.location.href = `mailto:${data.profile.email}?subject=${subject}&body=${body}`;
      showToast("Opening your email client...");
    });
  }
})();
