const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

console.log("NAVA SOL website loaded.");
const launchScreen = document.getElementById("launchScreen");
const enterButton = document.getElementById("enterSite");
if (launchScreen && enterButton) {
  enterButton.addEventListener("click", () => {
    launchScreen.classList.add("leaving");
    document.body.classList.remove("intro-active");
    window.setTimeout(() => launchScreen.remove(), 850);
  });
}
