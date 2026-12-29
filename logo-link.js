(() => {
  const logoSelector = "a:has(img.nav-logo)"

  function updateLogoLink() {
    const chinese = /^\/zh(?:\/|$)/.test(location.pathname)
    const href = chinese ? "https://customeow.io/zh-cn/" : "https://customeow.io/"
    document.querySelectorAll(logoSelector).forEach((link) => {
      link.href = href
      link.setAttribute("aria-label", chinese ? "定制喵官网" : "CustoMeow website")
    })
  }

  // Mintlify updates this attribute when navigating without a page reload.
  new MutationObserver(updateLogoLink).observe(document.documentElement, {
    attributeFilter: ["data-current-path"],
  })
  updateLogoLink()

  // Mintlify's logo menu opens docs.json's fixed URL instead of the anchor's href.
  document.addEventListener("click", (event) => {
    const item = event.target.closest('[role="menuitem"]')
    if (item?.textContent.trim() !== "Open link in new tab") return
    const menu = item.closest('[role="menu"]')
    if (!menu?.textContent.includes("Open logo in new tab")) return

    const logo = document.querySelector(logoSelector)
    if (!logo || logo.pathname !== "/zh-cn/") return
    event.preventDefault()
    event.stopPropagation()
    window.open(logo.href, "_blank", "noopener,noreferrer")
    item.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }))
  }, true)
})()
