document.getElementById("year").textContent = new Date().getFullYear();

const shareButton = document.getElementById("shareButton");
const shareStatus = document.getElementById("shareStatus");

shareButton.addEventListener("click", async () => {
  const shareData = {
    title: "SIZLLA",
    text: "Find SIZLLA here",
    url: window.location.href,
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      await navigator.clipboard.writeText(window.location.href);
      shareStatus.textContent = "Link copied";
      window.setTimeout(() => {
        shareStatus.textContent = "Send SIZLLA to a friend";
      }, 2000);
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      shareStatus.textContent = "Unable to share";
    }
  }
});
