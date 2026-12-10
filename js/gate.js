// NDA password screen. This signals confidentiality; it is not real security.
{
  const KEY = "la-nda-ok";
  const PASS = "showcase";
  const gate = document.getElementById("gate");
  const content = document.getElementById("protected");
  const form = gate.querySelector("form");
  const input = gate.querySelector("input");
  const error = gate.querySelector(".error");

  const unlock = () => {
    gate.hidden = true;
    content.hidden = false;
  };

  let remembered = false;
  try { remembered = sessionStorage.getItem(KEY) === "1"; } catch (e) {}
  if (remembered) unlock(); else input.focus();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (input.value.trim().toLowerCase() === PASS) {
      try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
      unlock();
      window.scrollTo(0, 0);
    } else {
      error.textContent = "That password didn't work. Try again.";
      input.select();
    }
  });
}
