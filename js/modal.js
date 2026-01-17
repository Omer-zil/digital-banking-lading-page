export function modalFunctionality() {
  const inviteModal = document.getElementById("inviteModal");
  const openInviteBtns = document.querySelectorAll(
    ".hero button, .top-button, .footer button"
  );
  const closeInviteBtn = document.getElementById("closeInvite");
  const backdrop = document.querySelector(".invite-backdrop");

  // SAFETY CHECK
  if (!inviteModal) return;

  openInviteBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      inviteModal.classList.add("active");
    });
  });

  closeInviteBtn?.addEventListener("click", () => {
    inviteModal.classList.remove("active");
  });

  backdrop?.addEventListener("click", () => {
    inviteModal.classList.remove("active");
  });
}
