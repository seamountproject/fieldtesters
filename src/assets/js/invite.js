// "Invite a friend" (PRD R-5.6): share the /join/ link through the native share
// sheet, falling back to the clipboard, then to an email draft.

const button = document.querySelector("[data-invite]");

if (button) {
  const label = button.querySelector(".invite-btn-label");
  const notice = document.getElementById("invite-copied");
  const originalLabel = label.textContent;
  const inviteUrl = new URL("join/", location.origin + document.documentElement.dataset.base).href;
  let resetTimer;

  button.addEventListener("click", async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Seamount Field Tester Program",
          text: "Join the Seamount Field Tester program — early access to gear, prototype testing, and field challenges across West Europe.",
          url: inviteUrl,
        });
        return;
      } catch (error) {
        if (error && error.name === "AbortError") return; // the person closed the share sheet
      }
    }
    try {
      await navigator.clipboard.writeText(inviteUrl);
      label.textContent = "Link copied";
      notice.textContent = "Link copied to clipboard";
      notice.style.display = "block";
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        label.textContent = originalLabel;
        notice.textContent = "";
        notice.style.display = "none";
      }, 3000);
    } catch {
      const subject = encodeURIComponent("Seamount Field Tester Program");
      const body = encodeURIComponent(`Join here: ${inviteUrl}`);
      window.location.href = `mailto:?subject=${subject}&body=${body}`;
    }
  });
}
