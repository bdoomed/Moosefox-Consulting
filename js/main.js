document.getElementById("year").textContent = new Date().getFullYear();

// The button stays hidden where copying can't work.
if (navigator.clipboard) {
  const button = document.getElementById("copy-email");
  const status = document.getElementById("copy-status");
  button.hidden = false;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("hello@moosefox.com");
      status.textContent = "Copied. Paste it wherever you write email.";
    } catch {
      status.textContent = "Couldn’t copy. Select the address above instead.";
    }
  });
}
