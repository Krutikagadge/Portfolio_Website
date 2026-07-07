(function () {
  'use strict';

  const header = document.getElementById('siteHeader');
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('primaryNav');
  const navLinks = nav ? Array.from(nav.querySelectorAll('a[href^="#"]')) : [];
  const sections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  // --- Mobile nav toggle ---
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (nav.classList.contains('is-open')) {
          nav.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // --- Sticky header shadow on scroll ---
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // --- Active-link highlighting via IntersectionObserver ---
  if ('IntersectionObserver' in window && sections.length) {
    const linkBySection = new Map();
    navLinks.forEach(link => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) linkBySection.set(target.id, link);
    });

    const activeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const link = linkBySection.get(entry.target.id);
        if (!link) return;
        if (entry.isIntersecting) {
          navLinks.forEach(l => l.classList.remove('is-active'));
          link.classList.add('is-active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(section => activeObserver.observe(section));
  }

  // --- Scroll reveal ---
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(el => revealObserver.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  // --- Skill chip icons ---
  // Tiny inline-SVG icon set. All paths use stroke="currentColor" so they adapt to theme.
  const chipIcons = (() => {
    const wrap = (inner) =>
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
    return {
      sparkle:  wrap('<path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l3 3M16 16l3 3M5 19l3-3M16 8l3-3"/>'),
      brain:    wrap('<path d="M12 5a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0-3 3 3 3 0 0 0 1.3 2.5A3 3 0 0 0 3 13a3 3 0 0 0 3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3M12 5a3 3 0 0 1 3-3 3 3 0 0 1 3 3 3 3 0 0 1 3 3 3 3 0 0 1-1.3 2.5A3 3 0 0 1 21 13a3 3 0 0 1-3 3 3 3 0 0 1-3 3 3 3 0 0 1-3-3M12 5v14"/>'),
      cloud:    wrap('<path d="M17.5 19a4.5 4.5 0 1 0-1.4-8.8 6 6 0 0 0-11.6 1.7A4 4 0 0 0 6 19z"/>'),
      code:     wrap('<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>'),
      database: wrap('<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v6c0 1.7 4 3 9 3s9-1.3 9-3V5"/><path d="M3 11v6c0 1.7 4 3 9 3s9-1.3 9-3v-6"/>'),
      lightning:wrap('<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>'),
      network:  wrap('<circle cx="12" cy="12" r="2"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 7l3 3M17 7l-3 3M7 17l3-3M17 17l-3-3"/>'),
      chart:    wrap('<path d="M3 3v18h18"/><rect x="7" y="13" width="3" height="5"/><rect x="12" y="9" width="3" height="9"/><rect x="17" y="5" width="3" height="13"/>'),
      table:    wrap('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>'),
      users:    wrap('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>'),
      folder:   wrap('<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>'),
      api:      wrap('<path d="M10 14a3.5 3.5 0 0 0 5 0l4-4a3.5 3.5 0 0 0-5-5l-1 1"/><path d="M14 10a3.5 3.5 0 0 0-5 0l-4 4a3.5 3.5 0 0 0 5 5l1-1"/>'),
      git:      wrap('<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><line x1="6" y1="9" x2="6" y2="21"/>'),
      terminal: wrap('<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>'),
      window:   wrap('<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="2" y1="8" x2="22" y2="8"/><circle cx="5" cy="5.5" r=".6" fill="currentColor"/><circle cx="7.5" cy="5.5" r=".6" fill="currentColor"/><circle cx="10" cy="5.5" r=".6" fill="currentColor"/>'),
      cycle:    wrap('<path d="M21 12a9 9 0 1 1-3-6.7"/><polyline points="21 4 21 10 15 10"/>'),
      search:   wrap('<circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.5" y2="16.5"/>'),
      wand:     wrap('<path d="M3 21l9-9M14 5l2 2M19 5l2 2M19 12l2 2M14 12l2 2"/>'),
      bot:      wrap('<rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="9" cy="13" r="1" fill="currentColor"/><circle cx="15" cy="13" r="1" fill="currentColor"/><path d="M12 7V3M9 3h6"/>')
    };
  })();

  // Skill name (case-insensitive) → icon key
  const chipIconMap = {
    // Concepts
    'ai agents':         'bot',
    'generative ai':     'sparkle',
    'llm applications':  'sparkle',
    'prompt engineering':'wand',
    'rag':               'search',
    'vector databases':  'database',
    'vector db':         'database',
    'machine learning':  'brain',
    'nlp':               'brain',
    'deep learning':     'brain',
    // Cloud & automation
    'microsoft azure':   'cloud',
    'azure openai':      'sparkle',
    'copilot studio':    'bot',
    'power automate':    'lightning',
    'multi-agent systems':'network',
    'agentic ai':        'bot',
    // Programming
    'python':            'code',
    'sql':               'database',
    'c':                 'code',
    'c++':               'code',
    // Data
    'power bi':          'chart',
    'ms excel':          'table',
    'excel':             'table',
    'pandas':            'table',
    'numpy':             'table',
    'matplotlib':        'chart',
    'seaborn':           'chart',
    // Project-specific
    'gcn':               'network',
    'gat':               'network',
    'networkx':          'network',
    'pytorch geometric': 'network',
    'streamlit':         'chart',
    // Dev & platforms
    'microsoft teams':   'users',
    'ms teams':          'users',
    'sharepoint':        'folder',
    'rest apis':         'api',
    'github':            'git',
    'linux':             'terminal',
    'windows':           'window',
    'agile':             'cycle'
  };

  // Brand-logo map (Iconify CDN).
  //   `path`  → Iconify resource (set/name) — multicolor brands use logos: set
  //   `light` / `dark` → only for monochrome icons that need explicit color (hex without #)
  const logo  = (path) => ({ path });
  const mono  = (path, light, dark) => ({ path, light, dark });
  const brandIconMap = {
    // Multicolor logos (look correct on both themes)
    'python':              logo('logos:python'),
    'c':                   logo('logos:c'),
    'c++':                 logo('logos:c-plusplus'),
    'microsoft azure':     logo('logos:microsoft-azure'),
    'azure openai':        logo('logos:openai'),
    'pandas':              logo('logos:pandas'),
    'numpy':               logo('logos:numpy'),
    'pytorch geometric':   logo('logos:pytorch-icon'),
    'streamlit':           logo('logos:streamlit'),
    'microsoft teams':     logo('logos:microsoft-teams'),
    'ms teams':            logo('logos:microsoft-teams'),
    'power bi':            logo('logos:microsoft-power-bi'),
    'windows':             logo('logos:microsoft-windows'),
    'linux':               logo('logos:tux'),
    'ms excel':            logo('vscode-icons:file-type-excel'),
    'excel':               logo('vscode-icons:file-type-excel'),

    // Monochrome — recolor on theme toggle (181717 = github black, e8ecf2 = soft white)
    'github':              mono('simple-icons:github', '181717', 'e8ecf2'),
    'sharepoint':          mono('mdi:microsoft-sharepoint', '0078D4', '4DABCF'),
    'power automate':      mono('mdi:microsoft', '0066FF', '60A5FA'),
    'copilot studio':      mono('mdi:robot-outline', '0b1220', 'e8ecf2'),
    'agentic ai':          mono('mdi:robot-outline', '0b1220', 'e8ecf2')
  };

  const activeTheme = () =>
    document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';

  const buildBrandUrl = (b, theme) => {
    const base = `https://api.iconify.design/${b.path}.svg`;
    if (b.light !== undefined) {
      const color = theme === 'light' ? b.light : b.dark;
      return `${base}?color=%23${color}`;
    }
    return base;
  };

  document.querySelectorAll('.chips li').forEach(li => {
    const label = li.textContent.trim();
    const key = label.toLowerCase();
    const b = brandIconMap[key];

    if (b) {
      const wrapper = document.createElement('span');
      wrapper.className = 'chip-icon brand';
      const img = document.createElement('img');
      img.src = buildBrandUrl(b, activeTheme());
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.dataset.path = b.path;
      if (b.light !== undefined) {
        img.dataset.themed = '1';
        img.dataset.light = b.light;
        img.dataset.dark = b.dark;
      }
      // CDN failure → fall back to abstract inline icon if mapped.
      img.onerror = () => {
        const fallbackKey = chipIconMap[key];
        if (fallbackKey && chipIcons[fallbackKey]) {
          wrapper.classList.remove('brand');
          wrapper.innerHTML = chipIcons[fallbackKey];
        } else {
          wrapper.remove();
        }
      };
      wrapper.appendChild(img);
      li.textContent = '';
      li.appendChild(wrapper);
      li.appendChild(document.createTextNode(label));
      return;
    }

    const iconKey = chipIconMap[key];
    if (!iconKey || !chipIcons[iconKey]) return;
    const wrapper = document.createElement('span');
    wrapper.className = 'chip-icon';
    wrapper.innerHTML = chipIcons[iconKey];
    li.textContent = '';
    li.appendChild(wrapper);
    li.appendChild(document.createTextNode(label));
  });

  // Re-color themed monochrome icons on theme toggle. Multicolor logos are left alone.
  window.__refreshBrandIcons = (theme) => {
    document.querySelectorAll('.chip-icon.brand img[data-themed="1"]').forEach(img => {
      const color = theme === 'light' ? img.dataset.light : img.dataset.dark;
      img.src = `https://api.iconify.design/${img.dataset.path}.svg?color=%23${color}`;
    });
  };

  // --- Agent network diagram ---
  const agentMount = document.getElementById('agentNetwork');
  if (agentMount) {
    const agents = [
      { name: 'Leave',        desc: 'Handles leave applications, approvals, and balance queries via Teams.' },
      { name: 'Welfare',      desc: 'Manages employee welfare programs, benefits, and grievance routing.' },
      { name: 'Recruitment',  desc: 'Coordinates candidate screening, interview scheduling, and offers.' },
      { name: 'Onboarding',   desc: 'Guides new joiners through first-day workflows and document collection.' },
      { name: 'Resignation',  desc: 'Processes resignations with notice-period logic and exit clearances.' },
      { name: 'Performance',  desc: 'Tracks reviews, goals, and 360° feedback cycles.' },
      { name: 'Learning',     desc: 'Curates training content and tracks completion across cohorts.' },
      { name: 'Transfer',     desc: 'Handles relocation requests, approvals, and policy lookups.' }
    ];

    const svgNs = 'http://www.w3.org/2000/svg';
    const size = 600;
    const cx = size / 2;
    const cy = size / 2;
    const routerR = 46;
    const nodeR = 34;
    const orbit = 220;

    const svg = document.createElementNS(svgNs, 'svg');
    svg.setAttribute('viewBox', `0 0 ${size} ${size}`);
    svg.setAttribute('aria-hidden', 'true');

    // Lines (router -> each agent). Drawn first so nodes sit on top.
    const lines = [];
    agents.forEach((agent, i) => {
      const angle = (-Math.PI / 2) + (i * (2 * Math.PI / agents.length));
      const x = cx + orbit * Math.cos(angle);
      const y = cy + orbit * Math.sin(angle);
      agent._pos = { x, y, angle };
      const line = document.createElementNS(svgNs, 'line');
      line.setAttribute('class', 'agent-link');
      line.setAttribute('x1', cx);
      line.setAttribute('y1', cy);
      line.setAttribute('x2', x);
      line.setAttribute('y2', y);
      line.style.animationDelay = `${i * -0.4}s`;
      svg.appendChild(line);
      lines.push(line);
    });

    // Traveling message dots (one per spoke, staggered)
    agents.forEach((agent, i) => {
      const dot = document.createElementNS(svgNs, 'circle');
      dot.setAttribute('r', 3.2);
      dot.setAttribute('class', 'agent-pulse');
      const animateMotion = document.createElementNS(svgNs, 'animateMotion');
      animateMotion.setAttribute('dur', '3.5s');
      animateMotion.setAttribute('repeatCount', 'indefinite');
      animateMotion.setAttribute('begin', `${i * 0.45}s`);
      // Path: from agent node toward router center (M agent -> L router)
      animateMotion.setAttribute('path', `M ${agent._pos.x} ${agent._pos.y} L ${cx} ${cy}`);
      const keepAlive = document.createElementNS(svgNs, 'animate');
      keepAlive.setAttribute('attributeName', 'opacity');
      keepAlive.setAttribute('values', '0;1;1;0');
      keepAlive.setAttribute('keyTimes', '0;0.1;0.85;1');
      keepAlive.setAttribute('dur', '3.5s');
      keepAlive.setAttribute('repeatCount', 'indefinite');
      keepAlive.setAttribute('begin', `${i * 0.45}s`);
      dot.appendChild(animateMotion);
      dot.appendChild(keepAlive);
      svg.appendChild(dot);
    });

    // Router (center)
    const ring = document.createElementNS(svgNs, 'circle');
    ring.setAttribute('cx', cx);
    ring.setAttribute('cy', cy);
    ring.setAttribute('r', routerR);
    ring.setAttribute('class', 'agent-router-ring');
    svg.appendChild(ring);

    const routerG = document.createElementNS(svgNs, 'g');
    routerG.setAttribute('class', 'agent-router');
    routerG.setAttribute('tabindex', '0');
    routerG.setAttribute('role', 'button');
    routerG.setAttribute('aria-label', 'Router agent — central orchestrator');
    routerG.dataset.name = 'Router';
    routerG.dataset.desc = 'Central orchestrator. Classifies user intent and dispatches each request to the right specialist agent.';
    const routerCircle = document.createElementNS(svgNs, 'circle');
    routerCircle.setAttribute('cx', cx);
    routerCircle.setAttribute('cy', cy);
    routerCircle.setAttribute('r', routerR);
    const routerLabel = document.createElementNS(svgNs, 'text');
    routerLabel.setAttribute('x', cx);
    routerLabel.setAttribute('y', cy + 4);
    routerLabel.textContent = 'Router';
    routerG.appendChild(routerCircle);
    routerG.appendChild(routerLabel);
    svg.appendChild(routerG);

    // Specialist agent nodes
    const nodeGroups = [];
    agents.forEach((agent, i) => {
      const g = document.createElementNS(svgNs, 'g');
      g.setAttribute('class', 'agent-node');
      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'button');
      g.setAttribute('aria-label', `${agent.name} agent — ${agent.desc}`);
      g.dataset.name = agent.name;
      g.dataset.desc = agent.desc;
      g.dataset.index = i;
      const c = document.createElementNS(svgNs, 'circle');
      c.setAttribute('cx', agent._pos.x);
      c.setAttribute('cy', agent._pos.y);
      c.setAttribute('r', nodeR);
      const t = document.createElementNS(svgNs, 'text');
      t.setAttribute('x', agent._pos.x);
      t.setAttribute('y', agent._pos.y + 4);
      t.textContent = agent.name;
      g.appendChild(c);
      g.appendChild(t);
      svg.appendChild(g);
      nodeGroups.push(g);
    });

    agentMount.appendChild(svg);

    // Tooltip
    const tooltip = document.createElement('div');
    tooltip.className = 'agent-tooltip';
    tooltip.id = 'agentTooltip';
    agentMount.appendChild(tooltip);

    const showTooltip = (node) => {
      const name = node.dataset.name;
      const desc = node.dataset.desc;
      if (!name) return;
      tooltip.innerHTML = `<strong>${name} Agent</strong>${desc}`;
      // Position over the node's circle in pixel space.
      const circle = node.querySelector('circle');
      const rect = svg.getBoundingClientRect();
      const mountRect = agentMount.getBoundingClientRect();
      const ctmPoint = svg.createSVGPoint();
      ctmPoint.x = parseFloat(circle.getAttribute('cx'));
      ctmPoint.y = parseFloat(circle.getAttribute('cy'));
      const screen = ctmPoint.matrixTransform(circle.getScreenCTM());
      tooltip.style.left = (screen.x - mountRect.left) + 'px';
      tooltip.style.top = (screen.y - mountRect.top - 40) + 'px';
      tooltip.classList.add('is-visible');
      node.classList.add('is-active');
    };
    const hideTooltip = (node) => {
      tooltip.classList.remove('is-visible');
      if (node) node.classList.remove('is-active');
    };

    [routerG, ...nodeGroups].forEach(node => {
      node.addEventListener('mouseenter', () => showTooltip(node));
      node.addEventListener('mouseleave', () => hideTooltip(node));
      node.addEventListener('focus', () => showTooltip(node));
      node.addEventListener('blur', () => hideTooltip(node));
      node.addEventListener('click', (e) => {
        e.preventDefault();
        if (node.classList.contains('is-active')) {
          hideTooltip(node);
        } else {
          [routerG, ...nodeGroups].forEach(n => n.classList.remove('is-active'));
          showTooltip(node);
        }
      });
    });
  }

  // --- Hero terminal animation ---
  const terminalBody = document.getElementById('terminalBody');
  if (terminalBody) {
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const script = [
      { type: 'prompt', text: 'whoami' },
      { type: 'info', text: 'Krutika Gadge — Applied AI Engineer' },
      { type: 'muted', text: '@ Click2Cloud · Nagpur, IN' },
      { type: 'blank' },
      { type: 'prompt', text: 'deploy --agent zenith-bank' },
      { type: 'ok', text: '10+ agents online' },
      { type: 'ok', text: 'router-orchestration ready' },
      { type: 'ok', text: 'workflows: -40% manual effort' },
      { type: 'blank' },
      { type: 'prompt', text: 'run eval --suite biofarma' },
      { type: 'muted', text: 'running 100+ test cases…' },
      { type: 'ok', text: 'evaluation complete · 0 hallucinations' },
      { type: 'blank' },
      { type: 'prompt', text: 'status' },
      { type: 'info', text: 'available for hire ✦' }
    ];

    const renderStatic = () => {
      terminalBody.innerHTML = '';
      script.forEach(step => {
        const el = document.createElement('span');
        el.className = 't-line t-' + step.type;
        el.textContent = step.type === 'blank' ? '' : step.text;
        terminalBody.appendChild(el);
      });
    };

    if (reduceMotion) {
      renderStatic();
    } else {
      const sleep = (ms) => new Promise(r => setTimeout(r, ms));
      let stopped = false;

      const typeLine = async (line, cursor) => {
        if (line.type === 'blank') {
          const blank = document.createElement('span');
          blank.className = 't-line t-blank';
          terminalBody.insertBefore(blank, cursor);
          await sleep(80);
          return;
        }
        const el = document.createElement('span');
        el.className = 't-line t-' + line.type;
        terminalBody.insertBefore(el, cursor);
        const speed = line.type === 'prompt' ? 35 : 14;
        for (let i = 0; i < line.text.length && !stopped; i++) {
          el.textContent += line.text[i];
          await sleep(speed + Math.random() * 25);
        }
        await sleep(line.type === 'prompt' ? 300 : 120);
      };

      const run = async () => {
        while (!stopped) {
          terminalBody.innerHTML = '';
          const cursor = document.createElement('span');
          cursor.className = 't-cursor';
          terminalBody.appendChild(cursor);
          for (const step of script) {
            if (stopped) break;
            await typeLine(step, cursor);
          }
          await sleep(3500);
        }
      };

      // Start once the terminal scrolls into view (saves CPU off-screen).
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach(e => {
            if (e.isIntersecting) {
              io.disconnect();
              run();
            }
          });
        }, { threshold: 0.1 });
        io.observe(terminalBody);
      } else {
        run();
      }
    }
  }

  // --- Footer year ---
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // --- Theme toggle (light/dark) ---
  const themeToggle = document.getElementById('themeToggle');
  const themeMeta = document.getElementById('themeColorMeta');
  const root = document.documentElement;

  const themeColor = { dark: '#0b0d12', light: '#ffffff' };

  function currentTheme() {
    return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function applyTheme(theme, persist) {
    if (theme === 'light') {
      root.setAttribute('data-theme', 'light');
    } else {
      root.removeAttribute('data-theme');
    }
    if (themeMeta) themeMeta.setAttribute('content', themeColor[theme]);
    if (themeToggle) {
      const next = theme === 'light' ? 'dark' : 'light';
      themeToggle.setAttribute('aria-label', 'Switch to ' + next + ' mode');
    }
    if (persist) {
      try { localStorage.setItem('theme', theme); } catch (e) { /* ignore */ }
    }
    if (typeof window.__refreshBrandIcons === 'function') {
      window.__refreshBrandIcons(theme);
    }
  }

  // Sync meta + aria-label to whatever theme the inline init script set.
  applyTheme(currentTheme(), false);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      applyTheme(currentTheme() === 'light' ? 'dark' : 'light', true);
    });
  }

  // --- "Ask my resume" chat widget ---
  const chatToggle = document.getElementById('chatToggle');
  const chatPanel = document.getElementById('chatPanel');
  const chatClose = document.getElementById('chatClose');
  const chatMessages = document.getElementById('chatMessages');
  const chatSuggestions = document.getElementById('chatSuggestions');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');

  if (chatToggle && chatPanel && chatMessages) {
    // Knowledge base. Each intent has trigger keywords and a reply (with optional cite).
    const intents = [
      {
        keys: ['who', 'about', 'summary', 'introduce', 'yourself', 'krutika', 'bio', 'profile'],
        reply: "I'm Krutika Gadge — an Applied AI Engineer at Click2Cloud. I build AI agents, multi-agent systems, and RAG applications for enterprise automation, mostly with Microsoft Copilot Studio, Azure OpenAI, and Power Automate.",
        cite: 'Resume · Summary'
      },
      {
        keys: ['multi-agent', 'multi agent', 'agents', 'agentic', 'orchestration', 'router'],
        reply: "I've built and shipped 10+ AI agents in production. The biggest is the Zenith Bank system — a router-orchestrated multi-agent setup that handles HR workflows (Leave, Welfare, Recruitment, and more). Each specialist agent owns a domain; the router classifies the intent and dispatches.",
        cite: 'Project · Zenith Bank'
      },
      {
        keys: ['zenith', 'bank', 'enterprise', 'hr automation', 'workflow'],
        reply: "Zenith Bank — Enterprise AI Automation. I led coordination and built a 10+ agent system with router-based orchestration. We automated Leave, Welfare, and Recruitment workflows, integrated Microsoft Teams + SharePoint + SQL, and orchestrated everything with Power Automate. Reduced manual effort by 40%.",
        cite: 'Project · Zenith Bank · Click2Cloud'
      },
      {
        keys: ['biofarma', 'evaluation', 'hallucination', 'testing', 'eval'],
        reply: "Biofarma AI Evaluation Framework — an agentic chatbot testing system. I evaluated an enterprise chatbot across 100+ test cases to surface hallucinations, context drift, and quality gaps. Built a multi-agent eval system, a RAG-based Q&A prototype, and an Excel dashboard for issue tracking.",
        cite: 'Project · Biofarma'
      },
      {
        keys: ['fraud', 'fraudnet', 'graph', 'gnn', 'gcn', 'gat', 'streamlit', 'detection'],
        reply: "FraudNet — graph-based financial fraud detection on 600K+ transaction and identity records. I designed heterogeneous graph models using GCN and GAT in PyTorch Geometric, combined them with ML in an ensemble for higher accuracy, and built an interactive Streamlit dashboard for real-time fraud-ring visualization.",
        cite: 'Project · FraudNet'
      },
      {
        keys: ['rag', 'retrieval', 'vector', 'embedding', 'knowledge'],
        reply: "Yes — I've implemented RAG pipelines for enterprise knowledge retrieval, including vector database systems at Click2Cloud. The Biofarma project also includes a RAG-based Q&A prototype on top of a vector database.",
        cite: 'Experience · Click2Cloud · Biofarma'
      },
      {
        keys: ['copilot studio', 'copilot', 'power automate', 'microsoft', 'teams', 'sharepoint'],
        reply: "Copilot Studio is my home base. I build agents there, integrate with Microsoft Teams and SharePoint as the surface, and use Power Automate for flow orchestration. Most of my production agents at Click2Cloud sit on this stack.",
        cite: 'Skills · Experience'
      },
      {
        keys: ['azure', 'openai', 'ai search', 'sql', 'cloud'],
        reply: "On Azure I work with Azure OpenAI (LLM calls), AI Search (vector + keyword retrieval), and Azure SQL. All three are wired together in the Zenith Bank system.",
        cite: 'Experience · Click2Cloud'
      },
      {
        keys: ['skills', 'tech', 'stack', 'technology', 'tools'],
        reply: "Core: AI Agents, Generative AI, LLMs, Prompt Engineering, RAG, Vector Databases, ML, NLP, Deep Learning. Cloud: Azure, Azure OpenAI, Copilot Studio, Power Automate. Languages: Python, SQL, C/C++. Data: Power BI, Pandas, NumPy, Matplotlib, Seaborn.",
        cite: 'Resume · Skills'
      },
      {
        keys: ['experience', 'work', 'job', 'click2cloud', 'click 2 cloud', 'intern', 'current'],
        reply: "I'm currently an AI/ML Intern at Click2Cloud in Nagpur (Dec 2025 – present). I engineer AI agents and multi-agent systems, build RAG solutions, integrate Azure services, and lead the agent development for the Zenith Bank project.",
        cite: 'Experience · Click2Cloud'
      },
      {
        keys: ['education', 'college', 'university', 'degree', 'btech', 'b.tech', 'cgpa', 'symbiosis'],
        reply: "B.Tech in Computer Science & Engineering at Symbiosis Institute of Technology, Nagpur (2022 – 2026). Current CGPA: 8.50 / 10.",
        cite: 'Resume · Education'
      },
      {
        keys: ['publication', 'patent', 'research', 'paper', 'invention', 'quantum', 'ijisae'],
        reply: "I co-authored a research paper, \"Quantum Computing Threats,\" published in IJISAE (Jan 2024), examining risks quantum computing poses to blockchain security. I also co-invented a patent (No. 202521126632, issued Jan 2026) on a graph-based system for detecting financial fraud using heterogeneous, temporally-aware transaction networks.",
        cite: 'Publications & Patents'
      },
      {
        keys: ['flipkart', 'grid', 'achievement', 'award', 'hackathon', 'competition'],
        reply: "National Semi-Finalist in Flipkart GRiD 7.0 (2025) — Flipkart's flagship tech challenge. Also led the agent work on the Zenith Bank AI project and volunteered with the Avabodh Foundation, reaching 200+ people for the Beggar-Free India initiative.",
        cite: 'Resume · Achievements'
      },
      {
        keys: ['contact', 'email', 'reach', 'hire', 'available', 'opportunity'],
        reply: "I'm open to AI/ML engineering roles and collaborations. Email: krutikargadge29@gmail.com · Phone: +91 80101 76616. LinkedIn and GitHub are in the contact section below.",
        cite: 'Contact'
      },
      {
        keys: ['python', 'sql', 'c++', 'language', 'programming'],
        reply: "Python is my primary language for ML and agent work. I also use SQL day-to-day (Azure SQL + data pipelines), and have foundations in C and C++ from coursework.",
        cite: 'Skills'
      },
      {
        keys: ['best', 'favorite', 'proudest', 'impressive', 'show'],
        reply: "If I had to pick one — the Zenith Bank multi-agent system. It's the most ambitious in scope (10+ agents, real enterprise integrations) and the result is measurable: 40% less manual effort. Open the Architecture section above to see the agent mesh.",
        cite: 'Project · Zenith Bank'
      }
    ];

    const fallback = "Hmm, I don't have a confident answer for that — try one of the suggested questions below, or ask about a specific project (Zenith Bank, Biofarma, FraudNet), her skills, education, publications, or how to get in touch.";

    const suggestionsInitial = [
      'Tell me about her multi-agent work',
      'What did she build at Click2Cloud?',
      'Show me her best project',
      'Does she have any publications or patents?'
    ];

    const classify = (text) => {
      const q = text.toLowerCase();
      let best = { intent: null, score: 0 };
      intents.forEach(intent => {
        let score = 0;
        intent.keys.forEach(k => {
          if (q.includes(k)) score += k.length; // longer matches weigh more
        });
        if (score > best.score) best = { intent, score };
      });
      return best.intent;
    };

    const addMessage = (role, text, cite) => {
      const el = document.createElement('div');
      el.className = 'chat-msg ' + role;
      el.textContent = text;
      if (cite) {
        const c = document.createElement('span');
        c.className = 'chat-cite';
        c.textContent = 'Source: ' + cite;
        el.appendChild(c);
      }
      chatMessages.appendChild(el);
      chatMessages.scrollTop = chatMessages.scrollHeight;
      return el;
    };

    const showTyping = () => {
      const t = document.createElement('div');
      t.className = 'chat-typing';
      t.id = 'chatTyping';
      t.setAttribute('aria-label', 'Assistant is typing');
      t.innerHTML = '<span></span><span></span><span></span>';
      chatMessages.appendChild(t);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    };
    const hideTyping = () => {
      const t = document.getElementById('chatTyping');
      if (t) t.remove();
    };

    const renderSuggestions = (items) => {
      chatSuggestions.innerHTML = '';
      items.forEach(s => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = s;
        b.addEventListener('click', () => {
          chatInput.value = s;
          handleSubmit();
        });
        chatSuggestions.appendChild(b);
      });
    };

    const handleSubmit = () => {
      const text = chatInput.value.trim();
      if (!text) return;
      addMessage('user', text);
      chatInput.value = '';
      renderSuggestions([]);
      showTyping();
      const delay = 600 + Math.random() * 600;
      setTimeout(() => {
        hideTyping();
        const intent = classify(text);
        if (intent) {
          addMessage('bot', intent.reply, intent.cite);
        } else {
          addMessage('bot', fallback);
          renderSuggestions(suggestionsInitial);
        }
      }, delay);
    };

    let opened = false;
    const openChat = () => {
      chatPanel.hidden = false;
      chatToggle.setAttribute('aria-expanded', 'true');
      setTimeout(() => chatInput.focus(), 50);
      if (!opened) {
        opened = true;
        showTyping();
        setTimeout(() => {
          hideTyping();
          addMessage('bot', "Hi! I'm a small chatbot trained on Krutika's resume. Ask me about her projects, skills, experience, publications, or just say hi.");
          renderSuggestions(suggestionsInitial);
        }, 700);
      }
    };
    const closeChat = () => {
      chatPanel.hidden = true;
      chatToggle.setAttribute('aria-expanded', 'false');
    };

    chatToggle.addEventListener('click', () => {
      if (chatPanel.hidden) openChat();
      else closeChat();
    });
    if (chatClose) chatClose.addEventListener('click', closeChat);
    if (chatForm) {
      chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleSubmit();
      });
    }

    // Close on Escape when input is focused
    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeChat();
    });
  }

  // --- Command palette (Cmd/Ctrl + K) ---
  const cmdk = document.getElementById('cmdk');
  const cmdkInput = document.getElementById('cmdkInput');
  const cmdkList = document.getElementById('cmdkList');
  const cmdkTrigger = document.getElementById('cmdkTrigger');
  const cmdkShortcut = document.getElementById('cmdkShortcut');

  if (cmdk && cmdkInput && cmdkList) {
    const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
    if (cmdkShortcut) cmdkShortcut.textContent = isMac ? '⌘K' : 'Ctrl K';

    const icons = {
      nav: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>',
      download: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M6 11l6 6 6-6M5 21h14"/></svg>',
      copy: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
      external: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M10 14 21 3M21 14v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h6"/></svg>',
      theme: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
      chat: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>'
    };

    const commands = [
      { title: 'Go to About',           hint: 'Top of about section', icon: icons.nav, run: () => location.hash = '#about' },
      { title: 'Go to Skills',          hint: 'Skill toolkit',        icon: icons.nav, run: () => location.hash = '#skills' },
      { title: 'Go to Experience',      hint: 'Click2Cloud timeline', icon: icons.nav, run: () => location.hash = '#experience' },
      { title: 'Go to Projects',        hint: 'Selected work',        icon: icons.nav, run: () => location.hash = '#projects' },
      { title: 'Go to Architecture',    hint: 'Multi-agent diagram',  icon: icons.nav, run: () => location.hash = '#architecture' },
      { title: 'Go to Education',       hint: 'B.Tech CSE',           icon: icons.nav, run: () => location.hash = '#education' },
      { title: 'Go to Publications',    hint: 'Research & patents',   icon: icons.nav, run: () => location.hash = '#publications' },
      { title: 'Go to Achievements',    hint: 'Awards & leadership',  icon: icons.nav, run: () => location.hash = '#achievements' },
      { title: 'Go to Contact',         hint: 'Get in touch',         icon: icons.nav, run: () => location.hash = '#contact' },
      { title: 'Download resume',       hint: 'PDF (latest)',         icon: icons.download, run: () => {
          const a = document.createElement('a');
          a.href = 'assets/Krutika_Gadge_Resume.pdf';
          a.download = '';
          a.click();
      } },
      { title: 'Copy email',            hint: 'krutikargadge29@gmail.com', icon: icons.copy, run: async () => {
          try { await navigator.clipboard.writeText('krutikargadge29@gmail.com'); } catch (e) { /* ignore */ }
      } },
      { title: 'Open LinkedIn',         hint: 'New tab',              icon: icons.external, run: () => window.open('https://www.linkedin.com/in/krutika-gadge-3034bb272/', '_blank', 'noopener') },
      { title: 'Open GitHub',           hint: 'New tab',              icon: icons.external, run: () => window.open('https://github.com/Krutikagadge', '_blank', 'noopener') },
      { title: 'Toggle theme',          hint: 'Light / dark',         icon: icons.theme, run: () => themeToggle && themeToggle.click() },
      { title: 'Ask my resume',         hint: 'Open AI chat',         icon: icons.chat, run: () => {
          const chatBtn = document.getElementById('chatToggle');
          if (chatBtn) chatBtn.click();
      } }
    ];

    let activeIndex = 0;
    let filtered = commands.slice();

    const score = (q, text) => {
      q = q.toLowerCase();
      text = text.toLowerCase();
      if (!q) return 1;
      if (text.includes(q)) return 2;
      let qi = 0;
      for (let i = 0; i < text.length && qi < q.length; i++) {
        if (text[i] === q[qi]) qi++;
      }
      return qi === q.length ? 1 : 0;
    };

    const render = () => {
      cmdkList.innerHTML = '';
      if (!filtered.length) {
        const empty = document.createElement('li');
        empty.className = 'cmdk-empty';
        empty.textContent = 'No matches.';
        empty.setAttribute('role', 'presentation');
        cmdkList.appendChild(empty);
        return;
      }
      filtered.forEach((cmd, i) => {
        const li = document.createElement('li');
        li.setAttribute('role', 'option');
        li.setAttribute('aria-selected', String(i === activeIndex));
        li.dataset.index = i;
        li.innerHTML = `
          <span class="cmdk-icon">${cmd.icon}</span>
          <span class="cmdk-content">
            <span class="cmdk-title"></span>
            <span class="cmdk-hint"></span>
          </span>
        `;
        li.querySelector('.cmdk-title').textContent = cmd.title;
        li.querySelector('.cmdk-hint').textContent = cmd.hint;
        li.addEventListener('mousemove', () => {
          activeIndex = i;
          updateSelection();
        });
        li.addEventListener('click', () => execute(i));
        cmdkList.appendChild(li);
      });
    };

    const updateSelection = () => {
      cmdkList.querySelectorAll('li[role="option"]').forEach((li, i) => {
        li.setAttribute('aria-selected', String(i === activeIndex));
      });
      const selected = cmdkList.querySelector('li[aria-selected="true"]');
      if (selected) selected.scrollIntoView({ block: 'nearest' });
    };

    const filter = (q) => {
      const scored = commands
        .map(cmd => ({ cmd, s: Math.max(score(q, cmd.title), score(q, cmd.hint) - 0.1) }))
        .filter(x => x.s > 0)
        .sort((a, b) => b.s - a.s);
      filtered = scored.map(x => x.cmd);
      activeIndex = 0;
      render();
    };

    const execute = (i) => {
      const cmd = filtered[i];
      if (!cmd) return;
      close();
      // Delay so the close animation finishes and modal isn't blocking focus on the target.
      setTimeout(() => cmd.run(), 60);
    };

    const open = () => {
      cmdk.hidden = false;
      cmdk.setAttribute('aria-hidden', 'false');
      document.body.classList.add('cmdk-open');
      cmdkInput.value = '';
      filter('');
      setTimeout(() => cmdkInput.focus(), 10);
    };
    const close = () => {
      cmdk.hidden = true;
      cmdk.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('cmdk-open');
    };

    if (cmdkTrigger) cmdkTrigger.addEventListener('click', open);
    cmdk.addEventListener('click', (e) => {
      if (e.target.dataset.cmdkClose !== undefined) close();
    });

    cmdkInput.addEventListener('input', (e) => filter(e.target.value));
    cmdkInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeIndex = Math.min(activeIndex + 1, filtered.length - 1);
        updateSelection();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeIndex = Math.max(activeIndex - 1, 0);
        updateSelection();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        execute(activeIndex);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        close();
      }
    });

    document.addEventListener('keydown', (e) => {
      const isCmdK = (e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K');
      if (isCmdK) {
        e.preventDefault();
        if (cmdk.hidden) open();
        else close();
      }
    });
  }

  // Follow OS preference if the user hasn't made an explicit choice.
  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const listener = (e) => {
      let stored = null;
      try { stored = localStorage.getItem('theme'); } catch (err) { /* ignore */ }
      if (!stored) applyTheme(e.matches ? 'light' : 'dark', false);
    };
    if (mq.addEventListener) mq.addEventListener('change', listener);
    else if (mq.addListener) mq.addListener(listener);
  }
})();
