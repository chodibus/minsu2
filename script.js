const taskForm = document.querySelector("#taskForm");
const subjectInput = document.querySelector("#subjectInput");
const taskInput = document.querySelector("#taskInput");
const timeInput = document.querySelector("#timeInput");
const taskList = document.querySelector("#taskList");
const emptyMessage = document.querySelector("#emptyMessage");
const progressText = document.querySelector("#progressText");
const progressFill = document.querySelector("#progressFill");
const today = document.querySelector("#today");
const timerDisplay = document.querySelector("#timerDisplay");
const timerMinutes = document.querySelector("#timerMinutes");
const startTimer = document.querySelector("#startTimer");
const pauseTimer = document.querySelector("#pauseTimer");
const resetTimer = document.querySelector("#resetTimer");

let tasks = [];
let timerSeconds = 25 * 60;
let timerId = null;

today.textContent = new Date().toLocaleDateString("ko-KR", {
  year: "numeric",
  month: "long",
  day: "numeric",
  weekday: "long"
});

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const task = {
    id: Date.now(),
    subject: subjectInput.value.trim(),
    title: taskInput.value.trim(),
    time: timeInput.value,
    done: false
  };

  tasks.push(task);
  taskForm.reset();
  subjectInput.focus();
  renderTasks();
});

startTimer.addEventListener("click", () => {
  if (timerId !== null) {
    return;
  }

  if (timerSeconds <= 0) {
    setTimerFromInput();
  }

  timerId = setInterval(() => {
    timerSeconds -= 1;
    updateTimerDisplay();

    if (timerSeconds <= 0) {
      clearTimer();
      alert("타이머가 끝났습니다!");
    }
  }, 1000);
});

pauseTimer.addEventListener("click", clearTimer);

resetTimer.addEventListener("click", () => {
  clearTimer();
  setTimerFromInput();
});

timerMinutes.addEventListener("change", () => {
  if (timerId === null) {
    setTimerFromInput();
  }
});

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = `task-item${task.done ? " done" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.className = "task-check";
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const content = document.createElement("div");

    const title = document.createElement("p");
    title.className = "task-title";
    title.textContent = task.title;

    const meta = document.createElement("p");
    meta.className = "task-meta";
    meta.textContent = `${task.subject}${task.time ? ` · ${task.time}` : ""}`;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.type = "button";
    deleteButton.textContent = "X";
    deleteButton.setAttribute("aria-label", "계획 삭제");
    deleteButton.addEventListener("click", () => deleteTask(task.id));

    content.append(title, meta);
    item.append(checkbox, content, deleteButton);
    taskList.appendChild(item);
  });

  updateProgress();
}

function toggleTask(id) {
  tasks = tasks.map((task) => {
    if (task.id === id) {
      return { ...task, done: !task.done };
    }

    return task;
  });

  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  renderTasks();
}

function updateProgress() {
  const total = tasks.length;
  const done = tasks.filter((task) => task.done).length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  progressText.textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;
  emptyMessage.style.display = total === 0 ? "block" : "none";
}

function setTimerFromInput() {
  const minutes = Number(timerMinutes.value);
  const safeMinutes = Math.min(Math.max(minutes || 25, 1), 180);

  timerMinutes.value = safeMinutes;
  timerSeconds = safeMinutes * 60;
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const minutes = Math.floor(timerSeconds / 60);
  const seconds = timerSeconds % 60;

  timerDisplay.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function clearTimer() {
  clearInterval(timerId);
  timerId = null;
}

renderTasks();
updateTimerDisplay();
