function initWikiSearch() {
  const searchInput = document.getElementById('wikiSearch') as HTMLInputElement | null;
  const menuLinks = document.querySelectorAll<HTMLAnchorElement>('.sidebar-link');
  if (!searchInput) return;

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();
    menuLinks.forEach((link) => {
      const parentLi = link.parentElement;
      if (!parentLi) return;
      const matched = !query || (link.textContent || '').toLowerCase().includes(query);
      parentLi.style.display = matched ? '' : 'none';
    });
  });
}

function initSidebarToggle() {
  const toggleBtn = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('wikiSidebar');
  if (!toggleBtn || !sidebar) return;

  const setOpen = (open: boolean) => {
    sidebar.classList.toggle('open', open);
    toggleBtn.setAttribute('aria-expanded', String(open));
  };

  toggleBtn.addEventListener('click', () => {
    setOpen(!sidebar.classList.contains('open'));
  });

  sidebar.querySelectorAll('.sidebar-link').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
}

function initScrollHighlight() {
  const sections = document.querySelectorAll<HTMLElement>('article.wiki-content section[id]');
  const navLinks = document.querySelectorAll<HTMLAnchorElement>('.sidebar-link');
  if (sections.length === 0 || navLinks.length === 0) return;

  let scheduled = false;

  const highlight = () => {
    scheduled = false;
    const atBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 2;
    let currentId = sections[0].id;

    if (atBottom) {
      currentId = sections[sections.length - 1].id;
    } else {
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= 150) {
          currentId = section.id;
        }
      });
    }

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(highlight);
  });

  highlight();
}

initWikiSearch();
initSidebarToggle();
initScrollHighlight();
