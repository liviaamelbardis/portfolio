// Click a case study image to see it larger. Uses data-full when present.
{
  const imgs = document.querySelectorAll(".cs figure img");
  if (imgs.length) {
    const dlg = document.createElement("dialog");
    dlg.className = "lightbox";
    dlg.setAttribute("aria-label", "Enlarged image");
    dlg.innerHTML = '<p class="hint">Esc or click to close</p><button class="close" type="button" aria-label="Close">×</button><div class="stage"><img alt=""></div>';
    document.body.appendChild(dlg);
    const big = dlg.querySelector("img");
    const close = () => dlg.close();
    dlg.querySelector(".close").addEventListener("click", close);
    big.addEventListener("click", close);
    dlg.querySelector(".stage").addEventListener("click", (e) => { if (e.target === e.currentTarget) close(); });
    dlg.addEventListener("close", () => { big.removeAttribute("src"); });

    imgs.forEach((img) => {
      img.classList.add("zoomable");
      img.tabIndex = 0;
      img.setAttribute("role", "button");
      const open = () => {
        big.src = img.dataset.full || img.currentSrc || img.src;
        big.alt = img.alt;
        if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
      };
      img.addEventListener("click", open);
      img.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });
  }
}
