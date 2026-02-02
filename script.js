const pages = {
  page1: document.getElementById("page1"),
  page2: document.getElementById("page2"),
  page3: document.getElementById("page3"),
};

function showPage(pageId) {
  Object.values(pages).forEach(p => p.classList.remove("active"));
  pages[pageId].classList.add("active");
}

// Page 1 buttons -> go to Page 2
document.getElementById("p1Yes").addEventListener("click", () => showPage("page2"));
document.getElementById("p1No").addEventListener("click", () => showPage("page2"));

// Hearts container
const heartsContainer = document.getElementById("hearts");

// Page 2 logic
const p2Yes = document.getElementById("p2Yes");
const p2No = document.getElementById("p2No");

let yesPresses = 0;
const targetPresses = 30;

function spawnHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  const hearts = ["💘","💗","💖","💕","💞","❤️"];
  heart.textContent = hearts[Math.floor(Math.random()*hearts.length)];
  heart.style.left = Math.random()*100 + "vw";
  heart.style.fontSize = (18 + Math.random()*18) + "px";
  heartsContainer.appendChild(heart);
  setTimeout(()=>heart.remove(), 2600);
}

p2Yes.addEventListener("click", () => {
  yesPresses++;
  spawnHeart();
  if (yesPresses >= targetPresses) showPage("page3");
});

// No does nothing
p2No.addEventListener("click", e => e.preventDefault());
