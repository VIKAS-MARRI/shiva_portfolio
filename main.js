/* Page content and everyday interactions. Edit the lists below to change content. */
const $ = (s) => document.querySelector(s);
const art = (a, b, label, id) => `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="320" height="200" fill="url(#${id})"/><g fill="none" stroke="#fff" stroke-opacity=".28">${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="250" cy="40" r="${24 + i * 24}"/>`).join("")}</g><text x="22" y="174" font-family="Anton,Impact" font-size="46" fill="#fff">${label}</text></svg>`;

const projects = [
  { t: "FixMyCity AI Assistant", c: "AI", y: "Python, Vertex AI, Google Cloud, Prompt Engineering", art: art("#7a1f3d", "#161a33", "AI", "g1"), d: "AI-powered civic issue reporting platform with automated complaint categorization and responses, integrated with cloud services and APIs for issue tracking." },
  { t: "SmartSort CV: AI-Powered Waste Classification", c: "AI", y: "Python, Computer Vision", art: art("#0f5c63", "#121a30", "CV", "g2"), d: "Real-time system that sorts waste into recyclable, organic and non-recyclable categories from a live camera feed, with a trained ML model and live dashboard." },
  { t: "Blood Donor Management System", c: "Full Stack", y: "HTML, CSS, JavaScript, MySQL", art: art("#3b2a86", "#10162e", "SQL", "g3"), d: "Full-stack web app to manage donor records with search by blood group, location and availability, secure CRUD operations and a responsive UI to match donors to patients in emergencies." },
];
const wins = [
  ["Real-time waste classification from a live camera feed", "SmartSort CV · trained ML model & live dashboard", "AI / Computer Vision"],
  ["AI civic complaint categorization and automated responses", "FixMyCity AI Assistant · Vertex AI & Google Cloud", "AI / Cloud"],
  ["Blood donor search by blood group, location and availability", "Blood Donor Management System · secure CRUD & responsive UI", "Full Stack"],
  ["Completed Google AI Intensive", "AI Agent and Generative AI development exercises", "AI"],
  ["PIR-sensor automatic light switch for energy efficiency", "Auto-switches lights based on human presence", "IoT"],
  ["Robotic hockey goalkeeper using servo motors and ultrasonic sensors", "Detects and blocks shots with automation & control systems", "Robotics"],
];
const journey = [
  ["Expected 2028", "B.Tech in Computer Science and Engineering", "JNTUH College of Engineering Manthani, Peddapalli", "Courses: Python, MySQL, MEAN Stack basics, Web Development, Git and API testing."],
  ["Program", "Google AI Intensive Coding Program", "Google", "Hands-on AI Agent and Generative AI development exercises."],
  ["Workshops", "Technical Workshops & Project Exposure", "JNTUH Manthani", "Built an automatic PIR light sensor and a robotic hockey goalkeeper; sessions in robotics, sensor integration and automation."],
];
const mini = [
  ["Google AI Intensive completed", "AI Agent & Generative AI"],
  ["SmartSort CV built", "Python & Computer Vision"],
  ["Robotic Goalkeeper prototype", "Servo motors & ultrasonic sensors"],
  ["Active cricket player", "Team strategy and collaboration"],
];
const tools = ["Python", "Java", "C", "HTML", "CSS", "JavaScript", "MySQL", "Git", "VS Code", "REST APIs", "Computer Vision", "Data Structures", "Data Visualization", "Microsoft Office"];

$("#wins").innerHTML = wins.map(([t, s, y], i) => `<li data-l><i>${String(i + 1).padStart(2, "0")}</i><div><b>${t}</b><span>${s}</span></div><em>${y}</em></li>`).join("");
$("#time").innerHTML = journey.map(([y, t, p, d], i) => `<li class="${i ? "" : "open"}" data-l><button aria-expanded="${!i}"><time>${y}</time><div><b>${t}</b><span>${p}</span></div><i>+</i></button><p>${d}</p></li>`).join("");
$("#mini").innerHTML = mini.map(([t, s], i) => `<li data-l><i>0${i + 1}</i><div>${t}<span>${s}</span></div></li>`).join("");
$("#chips").innerHTML = tools.map((t) => `<span data-l>${t}</span>`).join("");
$("#time").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b) b.setAttribute("aria-expanded", b.parentElement.classList.toggle("open"));
});

/* work: tabs, search, view all */
let tab = "All", query = "", showAll = false;
const tabs = ["All", "AI", "Full Stack"];
function drawCards() {
  const found = projects.filter((p) => (tab === "All" || p.c === tab) && (p.t + " " + p.c + " " + p.y).toLowerCase().includes(query));
  const list = showAll || tab !== "All" || query ? found : found.slice(0, 3);
  $("#cards").innerHTML = list.map((p, i) => `<article class="card" tabindex="0" data-l><div class="card__art">${p.art}<small>${p.c.toUpperCase()}</small></div><div class="card__meta"><em>0${i + 1}</em><div><b>${p.t}</b><span>${p.c} / ${p.y}</span></div><i>↗</i></div><p>${p.d} ${p.url ? `<a class="link" href="${p.url}" target="_blank" rel="noopener">Open ↗</a>` : ""}</p></article>`).join("") || `<p class="empty">Nothing matches that search.</p>`;
  $("#all").textContent = showAll ? "Show less −" : `View all (${projects.length}) +`;
  $("#all").hidden = tab !== "All" || !!query || projects.length <= 3;
  $("#tabs").querySelectorAll("button").forEach((b) => b.setAttribute("aria-selected", b.textContent === tab));
}
$("#tabs").innerHTML = tabs.map((t) => `<button role="tab" data-l>${t}</button>`).join("");
$("#tabs").addEventListener("click", (e) => { if (e.target.matches("button")) { tab = e.target.textContent; drawCards(); } });
$("#search").addEventListener("input", (e) => { query = e.target.value.toLowerCase().trim(); drawCards(); });
$("#all").addEventListener("click", () => { showAll = !showAll; drawCards(); });
const openCard = (e) => { const c = e.target.closest(".card"); if (c && !e.target.closest("a")) c.classList.toggle("open"); };
$("#cards").addEventListener("click", openCard);
$("#cards").addEventListener("keydown", (e) => { if (e.key === "Enter") openCard(e); });
drawCards();

/* motion toggle */
$("#motion").addEventListener("click", (e) => {
  const off = document.body.classList.toggle("still");
  e.target.textContent = off ? "Motion off" : "Motion on";
  e.target.setAttribute("aria-pressed", off);
  document.documentElement.style.scrollBehavior = off ? "auto" : "";
});

/* the contact line opens the visitor's mail app */
$("#ask").addEventListener("submit", (e) => {
  e.preventDefault();
  location.href = "mailto:chelpurishivaprasad@gmail.com?subject=Portfolio%20Inquiry&body=" + encodeURIComponent(e.target.msg.value);
});
