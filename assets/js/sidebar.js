(() => {
  const dataElement = document.getElementById("nav-data");
  const treeElement = document.getElementById("nav-tree");
  if (!dataElement || !treeElement) return;

  let pages;
  try {
    pages = JSON.parse(dataElement.textContent);
  } catch (error) {
    console.error("Could not read page navigation.", error);
    return;
  }

  const cleanPath = (path) => {
    const decoded = decodeURI(path || "/").replace(/index\.html$/, "");
    const trimmed = decoded.replace(/\/+$/, "");
    return trimmed || "/";
  };

  const currentPath = cleanPath(window.location.pathname);
  const filenameOrder = new Intl.Collator(undefined, {
    numeric: true,
    sensitivity: "base"
  });
  const root = { children: new Map(), page: null, path: "/", orderPath: "" };

  pages.forEach((page) => {
    const path = cleanPath(page.url);
    const segments = path.split("/").filter(Boolean);
    let node = root;
    let accumulated = "";

    segments.forEach((segment) => {
      accumulated += `/${segment}`;
      if (!node.children.has(segment)) {
        node.children.set(segment, {
          children: new Map(),
          page: null,
          path: accumulated,
          orderPath: page.path || page.url
        });
      }
      node = node.children.get(segment);
      if (!node.orderPath || filenameOrder.compare(page.path || page.url, node.orderPath) < 0) {
        node.orderPath = page.path || page.url;
      }
    });

    node.page = page;
  });

  const labelFromSegment = (segment) =>
    decodeURIComponent(segment)
      .replace(/[-_]+/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());

  function renderNodes(parent, container) {
    [...parent.children.entries()]
      .sort((a, b) => filenameOrder.compare(a[1].orderPath, b[1].orderPath))
      .forEach(([segment, node]) => {
        const item = document.createElement("li");
        item.className = "nav-item";

        const row = document.createElement("div");
        row.className = "nav-row";

        const hasChildren = node.children.size > 0;
        const isCurrent = node.page && cleanPath(node.page.url) === currentPath;
        const isAncestor = currentPath.startsWith(node.path + "/");
        const label = node.page?.title || labelFromSegment(segment);

        if (node.page) {
          const link = document.createElement("a");
          link.href = node.page.url;
          link.textContent = label;
          link.className = "nav-link";
          if (isCurrent) {
            link.classList.add("is-active");
            link.setAttribute("aria-current", "page");
          }
          row.appendChild(link);
        } else {
          const text = document.createElement("span");
          text.className = "nav-label";
          text.textContent = label;
          row.appendChild(text);
        }

        if (hasChildren) {
          const toggle = document.createElement("button");
          toggle.type = "button";
          toggle.className = "nav-toggle";
          toggle.setAttribute("aria-label", `Toggle ${label}`);
          toggle.textContent = "›";
          toggle.setAttribute("aria-expanded", String(isAncestor || isCurrent));
          row.appendChild(toggle);
          item.appendChild(row);

          const childList = document.createElement("ul");
          childList.className = "nav-children";
          childList.hidden = !(isAncestor || isCurrent);
          renderNodes(node, childList);
          item.appendChild(childList);

          toggle.addEventListener("click", () => {
            const expanded = toggle.getAttribute("aria-expanded") === "true";
            toggle.setAttribute("aria-expanded", String(!expanded));
            childList.hidden = expanded;
          });
        } else {
          item.appendChild(row);
        }

        container.appendChild(item);
      });
  }

  renderNodes(root, treeElement);

    const breadcrumb = document.getElementById("breadcrumb");
  if (breadcrumb && currentPath !== "/") {
    const parts = currentPath.split("/").filter(Boolean);
    let path = "";

    parts.forEach((part, index) => {
      path += `/${part}`;

      const page = pages.find(
        (candidate) => cleanPath(candidate.url) === path
      );

      if (index > 0) {
        const separator = document.createElement("span");
        separator.textContent = "/";
        separator.setAttribute("aria-hidden", "true");
        breadcrumb.appendChild(separator);
      }

      if (page) {
        const link = document.createElement("a");
        link.href = page.url;
        link.textContent = page.title;
        link.className = "breadcrumb-link";

        if (index === parts.length - 1) {
          link.classList.add("is-current");
          link.setAttribute("aria-current", "page");
        }

        breadcrumb.appendChild(link);
      } else {
        const crumb = document.createElement("span");
        crumb.textContent = labelFromSegment(part);
        breadcrumb.appendChild(crumb);
      }
    });
  }

  const menuButton = document.querySelector(".mobile-menu-button");
  const sidebar = document.getElementById("sidebar");
  if (menuButton && sidebar) {
    menuButton.addEventListener("click", () => {
      const open = sidebar.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(open));
    });
  }
})();
