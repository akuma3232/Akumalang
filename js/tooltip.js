function bindAkumalangTooltips() {
  const tooltip = document.getElementById("tooltip");
  if (!tooltip) return;
  const buttons = document.querySelectorAll(".bt");

  buttons.forEach(btn => {
    if (btn.dataset.tipBound === "1") return;
    btn.dataset.tipBound = "1";

    const text = btn.dataset.tip || btn.title || "";
    if (btn.title) {
      btn.dataset.tip = btn.title;
      btn.removeAttribute("title");
    }

    function showTooltip() {
      if (!text) return;
      tooltip.textContent = text;
      tooltip.style.display = "block";
      const rect = btn.getBoundingClientRect();
      tooltip.style.left = (window.scrollX + rect.left + rect.width / 2 - tooltip.offsetWidth / 2) + "px";
      tooltip.style.top = (window.scrollY + rect.bottom + 6) + "px";
      tooltip.style.opacity = 1;
    }

    function hideTooltip() {
      tooltip.style.display = "none";
      tooltip.style.opacity = 0;
    }

    btn.addEventListener("mouseenter", showTooltip);
    btn.addEventListener("mouseleave", hideTooltip);
    btn.addEventListener("focus", showTooltip);
    btn.addEventListener("blur", hideTooltip);
  });
}

window.bindAkumalangTooltips = bindAkumalangTooltips;
document.addEventListener("DOMContentLoaded", bindAkumalangTooltips);