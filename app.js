const classes = {
  sprout: { name: "Sprout Mon/Wed 4:00", students: ["Amy Kim", "Leo Park", "Mina Choi", "Joon Lee", "Ella Han"] },
  buds: { name: "Buds Tue/Thu 5:30", students: ["Jayden Kim", "Sofia Lee", "Noah Park", "Emma Choi", "Liam Jung", "Mia Kang"] },
  burst: { name: "Burst Sat 10:00", students: ["Daniel Yoo", "Ava Shin", "Ryan Moon", "Grace Baek"] }
};

const workbooks = {
  "Reading Sprout A1": {
    missionGoal: 10,
    missionDuration: "1주일",
    missionLabel: "1 week",
    books: [
      { title: "I See", week: 1, themes: ["daily words", "sight", "family"] },
      { title: "I Like", week: 2, themes: ["preference", "food", "school"] },
      { title: "Can Go", week: 3, themes: ["movement", "places", "confidence"] }
    ]
  },
  "Reading Buds B3": {
    missionGoal: 20,
    missionDuration: "1주일",
    missionLabel: "1 week",
    books: [
      { title: "My First Dive", week: 1, themes: ["courage", "water", "challenge"] },
      { title: "Who is Taller?", week: 2, themes: ["comparison", "friends", "growth"] },
      { title: "Penny's Special Birthday Wish", week: 3, themes: ["birthday", "family", "wish"] }
    ]
  },
  "Reading Burst A2": {
    missionGoal: 30,
    missionDuration: "1주일",
    missionLabel: "1 week",
    books: [
      { title: "Jim Learns About Clouds", week: 1, themes: ["weather", "science", "curiosity"] },
      { title: "Kites and Stars", week: 2, themes: ["sky", "family", "dream"] },
      { title: "Nate Tries Again", week: 3, themes: ["persistence", "sports", "confidence"] }
    ]
  },
  "Reading Summit C1": {
    missionGoal: 40,
    missionDuration: "5주",
    missionLabel: "5 weeks",
    books: [
      { title: "The Hidden Trail", week: 1, themes: ["adventure", "map", "problem solving"] },
      { title: "A City Under Glass", week: 2, themes: ["city", "future", "science"] },
      { title: "The Debate Club", week: 3, themes: ["opinion", "teamwork", "confidence"] },
      { title: "River Rescue", week: 4, themes: ["nature", "responsibility", "courage"] },
      { title: "Letters from Mars", week: 5, themes: ["space", "communication", "curiosity"] }
    ]
  }
};

const erLibrary = [
  { title: "Brave Splash", theme: "courage", note: "First attempts and water confidence" },
  { title: "Under the Blue Pool", theme: "water", note: "Simple nonfiction-style water words" },
  { title: "Try One More Time", theme: "challenge", note: "Growth mindset story" },
  { title: "Cloud Watchers", theme: "weather", note: "Weather vocabulary extension" },
  { title: "The Little Scientist", theme: "science", note: "Observation and question prompts" },
  { title: "Why Is the Sky Bright?", theme: "curiosity", note: "Question-led reading mission" },
  { title: "My Family Party", theme: "family", note: "Family event and feelings" },
  { title: "A Wish for Today", theme: "wish", note: "Making and explaining wishes" },
  { title: "Friends Grow Together", theme: "friends", note: "Friendship comparison theme" },
  { title: "Big, Bigger, Biggest", theme: "comparison", note: "Comparative language practice" },
  { title: "I Can Do It", theme: "confidence", note: "Confidence-building reader" },
  { title: "Moving Around Town", theme: "movement", note: "Action verbs and places" },
  { title: "Trail Map Mystery", theme: "adventure", note: "Adventure extension for Week 1" },
  { title: "Find the Missing Map", theme: "map", note: "Map-reading vocabulary mission" },
  { title: "Solve It Together", theme: "problem solving", note: "Problem-solving story prompt" },
  { title: "Future City Lab", theme: "future", note: "Future city nonfiction reader" },
  { title: "Speak Up Team", theme: "opinion", note: "Opinion and discussion practice" },
  { title: "Message from Space", theme: "space", note: "Space communication reading mission" }
];

const state = { classId: "buds", workbook: "Reading Buds B3", selected: new Set(classes.buds.students), confirmed: false, editing: false };

const $ = (selector) => document.querySelector(selector);
const els = {
  classButton: $("#classButton"), classMenu: $("#classMenu"), className: $("#className"),
  workbookButton: $("#workbookButton"), workbookMenu: $("#workbookMenu"), workbookName: $("#workbookName"),
  studentList: $("#studentList"), selectedCount: $("#selectedCount"), irCount: $("#irCount"),
  statusBadge: $("#statusBadge"), assignedBooks: $("#assignedBooks"), recommendedBooks: $("#recommendedBooks"),
  planTitle: $("#planTitle"), missionGoal: $("#missionGoal"), missionDuration: $("#missionDuration"), missionBadge: $("#missionBadge"),
  editorPanel: $("#editorPanel"), goalInput: $("#goalInput"), durationInput: $("#durationInput"), bookEditList: $("#bookEditList")
};

function init() {
  renderMenus();
  render();
  els.classButton.addEventListener("click", () => toggleMenu(els.classMenu));
  els.workbookButton.addEventListener("click", () => toggleMenu(els.workbookMenu));
  $("#selectAllButton").addEventListener("click", () => { state.selected = new Set(classes[state.classId].students); state.confirmed = false; render(); });
  $("#clearSelectionButton").addEventListener("click", () => { state.selected = new Set(); state.confirmed = false; render(); });
  $("#confirmButton").addEventListener("click", () => { state.confirmed = true; state.editing = false; render(); });
  $("#modifyButton").addEventListener("click", () => { state.confirmed = false; state.editing = !state.editing; render(); });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".dropdown")) document.querySelectorAll(".dd-menu").forEach((menu) => menu.classList.remove("open"));
  });
}

function toggleMenu(menu) {
  document.querySelectorAll(".dd-menu").forEach((item) => { if (item !== menu) item.classList.remove("open"); });
  menu.classList.toggle("open");
}

function renderMenus() {
  els.classMenu.innerHTML = Object.entries(classes).map(([id, item]) => `
    <div class="dd-item ${id === state.classId ? "sel" : ""}" data-class="${id}">
      <div class="t">${item.name}</div><div class="s">${item.students.length} students</div>
    </div>`).join("");
  els.workbookMenu.innerHTML = Object.keys(workbooks).map((name) => `
    <div class="dd-item ${name === state.workbook ? "sel" : ""}" data-workbook="${name}">
      <div class="t">${name}</div><div class="s">${workbooks[name].books.map((book) => book.title).join(" · ")}</div>
    </div>`).join("");
  els.classMenu.querySelectorAll("[data-class]").forEach((item) => item.addEventListener("click", () => {
    state.classId = item.dataset.class;
    state.selected = new Set(classes[state.classId].students);
    state.confirmed = false;
    renderMenus(); render(); els.classMenu.classList.remove("open");
  }));
  els.workbookMenu.querySelectorAll("[data-workbook]").forEach((item) => item.addEventListener("click", () => {
    state.workbook = item.dataset.workbook;
    state.confirmed = false;
    state.editing = false;
    renderMenus(); render(); els.workbookMenu.classList.remove("open");
  }));
}

function render() {
  const classData = classes[state.classId];
  const workbook = workbooks[state.workbook];
  els.className.textContent = classData.name;
  els.workbookName.textContent = state.workbook;
  els.selectedCount.textContent = state.selected.size;
  els.irCount.textContent = workbook.books.length;
  els.planTitle.textContent = `${state.workbook} curriculum`;
  els.statusBadge.textContent = state.confirmed ? "Confirmed" : "Preset loaded";
  els.missionGoal.textContent = `${workbook.missionGoal}권`;
  els.missionDuration.textContent = workbook.missionDuration;
  els.missionBadge.textContent = workbook.missionLabel;
  renderStudents(classData.students);
  renderAssignedBooks(workbook.books);
  renderRecommendations(workbook.books);
  renderEditor(workbook);
}

function renderEditor(workbook) {
  els.editorPanel.hidden = !state.editing;
  if (!state.editing) return;

  els.goalInput.value = workbook.missionGoal;
  els.durationInput.value = workbook.missionDuration;
  els.bookEditList.innerHTML = workbook.books.map((book, index) => `
    <label class="field book-field">
      <span>Week ${book.week} 배정 도서</span>
      <input type="text" value="${book.title}" data-book-index="${index}">
    </label>`).join("");

  els.goalInput.onchange = () => {
    workbook.missionGoal = Math.max(1, Number(els.goalInput.value) || workbook.missionGoal);
    state.confirmed = false;
    render();
  };
  els.durationInput.onchange = () => {
    workbook.missionDuration = els.durationInput.value.trim() || "1주일";
    workbook.missionLabel = workbook.missionDuration;
    state.confirmed = false;
    render();
  };
  els.bookEditList.querySelectorAll("[data-book-index]").forEach((input) => {
    input.addEventListener("change", () => {
      const book = workbook.books[Number(input.dataset.bookIndex)];
      book.title = input.value.trim() || book.title;
      state.confirmed = false;
      renderMenus();
      render();
    });
  });
}

function renderStudents(students) {
  els.studentList.innerHTML = students.map((name) => {
    const checked = state.selected.has(name);
    return `<label class="student ${checked ? "" : "muted"}">
      <input type="checkbox" ${checked ? "checked" : ""} data-student="${name}">
      <span class="avatar-sm">${name.slice(0, 1)}</span>
      <span><b>${name}</b></span>
      <span class="workbook-chip">${state.workbook.replace("Reading ", "")}</span>
    </label>`;
  }).join("");
  els.studentList.querySelectorAll("input").forEach((input) => input.addEventListener("change", () => {
    if (input.checked) state.selected.add(input.dataset.student); else state.selected.delete(input.dataset.student);
    state.confirmed = false;
    render();
  }));
}

function renderAssignedBooks(books) {
  els.assignedBooks.innerHTML = `
    <div class="book-head"><span>Schedule</span><span>Assigned book</span><span>Themes</span><span>Status</span></div>
    ${books.map((book) => `<div class="book-row">
      <span class="week">Week ${book.week}</span>
      <span><b>${book.title}</b></span>
      <span class="theme-list">${book.themes.map((theme) => `<i class="theme">${theme}</i>`).join("")}</span>
      <span class="lvltag">Auto assigned</span>
    </div>`).join("")}
  `;
}

function renderRecommendations(books) {
  const themes = books.flatMap((book) => book.themes).slice(0, 3);
  const recs = themes.map((theme) => erLibrary.find((book) => book.theme === theme) || erLibrary.find((book) => book.theme === themes[0]));
  els.recommendedBooks.innerHTML = recs.map((book) => `<div class="recommend">
    <span class="badge">${book.theme}</span>
    <b>${book.title}</b>
    <small>${book.note}</small>
  </div>`).join("");
}

init();
