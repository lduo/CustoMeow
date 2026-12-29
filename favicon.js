(() => {
  const root = document.documentElement
  if (document.getElementById("customeow-favicon")) return
  const icon = document.createElement("link")
  icon.id = "customeow-favicon"
  icon.rel = "icon"
  icon.type = "image/svg+xml"
  icon.sizes = "any"

  function updateIcon() {
    const href = root.classList.contains("dark") ? "/favicon-dark.svg" : "/favicon.svg"
    if (icon.getAttribute("href") !== href) icon.href = href

    // Keep the document theme ahead of Mintlify's system-based icons after navigation.
    const icons = document.head.querySelectorAll('link[rel~="icon"]')
    if (icons[icons.length - 1] !== icon) document.head.append(icon)
  }

  updateIcon()
  const observer = new MutationObserver(updateIcon)
  observer.observe(root, { attributeFilter: ["class"] })
  // Mintlify can insert its default icons after the new article has rendered.
  observer.observe(document.head, { childList: true })
})()
