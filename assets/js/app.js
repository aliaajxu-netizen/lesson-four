(function () {
  "use strict";

  const STORAGE_KEY = "madrasati-unit-one-lesson-four-v1";
  const activities = window.SOURCE_ACTIVITIES || [];
  const meta = window.SOURCE_METADATA || {};
  const root = document.getElementById("app");

  const initialState = () => ({
    version: 1,
    view: "home",
    started: false,
    submitted: false,
    current: 0,
    student: { name: "", school: "", branch: "علمي" },
    timer: { minutes: 0, endAt: null, expired: false },
    answers: {},
    checked: {},
    activeInputId: "",
    theme: "light",
    submittedAt: ""
  });

  let state = loadState();
  let clock = null;

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && saved.version === 1) {
        return {
          ...initialState(),
          ...saved,
          view: "home",
          student: { ...initialState().student, ...(saved.student || {}) },
          timer: { ...initialState().timer, ...(saved.timer || {}) },
          answers: saved.answers || {},
          checked: saved.checked || {}
        };
      }
    } catch (error) {
      console.warn("Saved attempt could not be restored.", error);
    }
    return initialState();
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function clearClock() {
    if (clock) window.clearInterval(clock);
    clock = null;
  }

  function esc(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function normalize(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/[‘’]/g, "'")
      .replace(/[‐‑–—]/g, "-")
      .replace(/\s+/g, " ")
      .trim();
  }

  function digits(value, decimals = 0) {
    return Number(value).toFixed(decimals);
  }

  function currentActivity() {
    return activities[state.current] || activities[0];
  }

  function allComponents() {
    return activities.flatMap((activity) => activity.components || []);
  }

  function answerValue(id) {
    return state.answers[id] || "";
  }

  function componentCorrect(component) {
    const accepted = component.answers || [component.answer];
    return accepted.some((answer) => normalize(answerValue(component.id)) === normalize(answer));
  }

  function activityAnswered(activity) {
    return activity.components.filter((component) => normalize(answerValue(component.id))).length;
  }

  function activityComplete(activity) {
    return activity.components.every((component) => normalize(answerValue(component.id)));
  }

  function answeredCount() {
    return allComponents().filter((component) => normalize(answerValue(component.id))).length;
  }

  function completion() {
    const total = allComponents().length;
    return total ? Math.round((answeredCount() / total) * 100) : 0;
  }

  function allComplete() {
    return activities.every(activityComplete);
  }

  function remainingSeconds() {
    if (!state.timer.endAt || state.submitted) return 0;
    return Math.max(0, Math.ceil((state.timer.endAt - Date.now()) / 1000));
  }

  function timeText(seconds) {
    return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  }

  function gradeFor(score) {
    if (score < 50) return "Fail";
    if (score < 60) return "Acceptable";
    if (score < 70) return "Average";
    if (score < 80) return "Good";
    if (score < 90) return "Very Good";
    return "Excellent";
  }

  function results() {
    let score = 0;
    let maximum = 0;
    const activitiesResult = activities.map((activity) => {
      const components = activity.components.map((component) => {
        const correct = componentCorrect(component);
        const earned = correct ? component.maxMarks : 0;
        score += earned;
        maximum += component.maxMarks;
        return { component, correct, earned };
      });
      return { activity, components };
    });
    score = Number(score.toFixed(2));
    maximum = Number(maximum.toFixed(2));
    return {
      score,
      maximum,
      percentage: maximum ? Number(((score / maximum) * 100).toFixed(2)) : 0,
      activitiesResult
    };
  }

  function header() {
    return `
      <header class="site-header">
        <button type="button" class="brand" data-action="home" aria-label="العودة إلى الرئيسية">
          <span class="brand-emblem" aria-hidden="true">م</span>
          <span class="brand-copy">
            <strong>منصة مدرسي</strong>
            <small dir="ltr">Interactive Source Activities</small>
          </span>
        </button>
        <div class="header-actions">
          ${state.started && !state.submitted ? '<button type="button" class="header-home" data-action="home">الرئيسية</button>' : ''}
          <button type="button" class="theme-toggle" data-action="theme" aria-label="تبديل المظهر">
            <span aria-hidden="true">${state.theme === "dark" ? "☀" : "◐"}</span>
            <span>${state.theme === "dark" ? "Light" : "Dark"}</span>
          </button>
        </div>
      </header>
    `;
  }

  function metadataChip() {
    return `
      <div class="source-chip">
        <span>الوحدة</span><bdi dir="ltr" class="english">${esc(meta.unit)}</bdi>
        <i aria-hidden="true"></i>
        <span>الدرس</span><bdi dir="ltr" class="english">${esc(meta.lesson)}</bdi>
      </div>
    `;
  }

  function sourcePreview() {
    return activities.map((activity, index) => `
      <div class="preview-row">
        <bdi class="preview-number" dir="ltr">${digits(index + 1)}</bdi>
        <div>
          <strong>${esc(activity.sourceExerciseLabel)}</strong>
          <small dir="ltr">${activity.components.length} items</small>
        </div>
      </div>
    `).join("");
  }

  function renderHome() {
    clearClock();
    const resumable = state.started && !state.submitted;
    root.innerHTML = `
      ${header()}
      <main class="home-layout">
        <section class="welcome-panel">
          <div class="welcome-topline">
            ${metadataChip()}
            <span class="source-only">Source-only</span>
          </div>
          <div class="welcome-content">
            <span class="welcome-kicker">Interactive English Activities</span>
            <h1><bdi class="english" dir="ltr">Unit One</bdi><br><bdi class="english" dir="ltr">Lesson 4</bdi></h1>
            <p>أنشطة تفاعلية مستقلة مبنية على محتوى المصدر المرفق فقط.</p>
          </div>
          <div class="source-stats">
            <div><span>Pages</span><bdi dir="ltr" class="numeric">${digits(meta.totalPages)}</bdi></div>
            <div><span>Activities</span><bdi dir="ltr" class="numeric">${digits(meta.totalActivities)}</bdi></div>
            <div><span>Total Marks</span><bdi dir="ltr" class="numeric">${digits(meta.totalMarks, 2)}</bdi></div>
          </div>
          <div class="welcome-orbit" aria-hidden="true"><i></i><b></b><span></span></div>
        </section>
        <section class="launch-panel">
          <div class="panel-heading">
            <div>
              <span class="eyebrow">Student Setup</span>
              <h2>${resumable ? "استئناف المحاولة" : "بيانات الطالب"}</h2>
            </div>
            ${resumable ? `<span class="resume-pill"><bdi dir="ltr" class="numeric">${digits(answeredCount())} / ${digits(allComponents().length)}</bdi></span>` : ''}
          </div>
          <div class="student-form">
            <label class="field-block"><span>اسم الطالب</span><input id="student-name" type="text" value="${esc(state.student.name)}" placeholder="اكتب الاسم" autocomplete="name"></label>
            <label class="field-block"><span>اسم المدرسة</span><input id="school-name" type="text" value="${esc(state.student.school)}" placeholder="اكتب اسم المدرسة"></label>
          </div>
          <div class="choice-row">
            <div class="choice-block"><span>الفرع</span><div class="choice-buttons">
              <button type="button" data-branch="علمي" class="${state.student.branch === "علمي" ? "selected" : ""}">علمي</button>
              <button type="button" data-branch="أدبي" class="${state.student.branch === "أدبي" ? "selected" : ""}">أدبي</button>
            </div></div>
            <div class="choice-block"><span>المؤقت</span><div class="choice-buttons timer-buttons">
              ${[["0", "بدون مؤقت"], ["10", "10 دقائق"], ["20", "20 دقيقة"], ["30", "30 دقيقة"], ["45", "45 دقيقة"], ["60", "60 دقيقة"]].map(([value, label]) => `<button type="button" data-timer="${value}" class="${String(state.timer.minutes) === value ? "selected" : ""}">${label}</button>`).join("")}
            </div></div>
          </div>
          <p id="home-error" class="form-error" hidden></p>
          <div class="launch-actions">
            ${resumable
              ? '<button type="button" class="main-action" data-action="resume">استئناف الاختبار <span aria-hidden="true">←</span></button><button type="button" class="secondary-action" data-action="restart">بدء محاولة جديدة</button>'
              : state.submitted
                ? '<button type="button" class="main-action" data-action="results">عرض النتيجة</button><button type="button" class="secondary-action" data-action="restart">بدء محاولة جديدة</button>'
                : '<button type="button" class="main-action" data-action="start">ابدأ الاختبار <span aria-hidden="true">←</span></button>'}
          </div>
          <div class="activity-preview">${sourcePreview()}</div>
        </section>
      </main>
    `;
  }

  function activityTitle(activity) {
    return esc(activity.sourceExerciseLabel || "");
  }

  function inputClass(id) {
    const activity = currentActivity();
    if (!state.checked[activity.id] && !state.submitted) return "";
    const component = activity.components.find((part) => part.id === id);
    if (!component || !normalize(answerValue(id))) return "";
    return componentCorrect(component) ? "correct" : "wrong";
  }

  function answerInput(part, extraClass = "") {
    const disabled = state.submitted ? "disabled" : "";
    return `<span class="inline-answer ${inputClass(part.id)}"><input class="answer-input ${extraClass}" data-answer-id="${esc(part.id)}" value="${esc(answerValue(part.id))}" maxlength="${Math.max(12, Number(part.width || 10) + 4)}" size="${Math.max(2, Number(part.width || 8))}" aria-label="Answer" ${disabled}></span>`;
  }

  function renderSegments(segments) {
    return segments.map((part) => typeof part === "string" ? esc(part) : answerInput(part)).join("");
  }

  function renderOrderActivity(activity) {
    return `
      <div class="ordering-list" dir="ltr" lang="en">
        ${activity.items.map((item) => `
          <article class="source-item order-item">
            <bdi class="item-number numeric" dir="ltr">${digits(item.number)}</bdi>
            <div class="item-body">
              <p class="source-line">${esc(item.sourceText)}</p>
              <div class="order-answer">${answerInput({ id: item.id, width: Math.min(42, item.answer.length) }, "order-input")}</div>
            </div>
          </article>
        `).join("")}
      </div>
    `;
  }

  function renderWordBoxes(activity) {
    if (!activity.wordBoxes) return "";
    return `
      <div class="word-boxes" dir="ltr" lang="en">
        ${activity.wordBoxes.map((box, groupIndex) => `
          <section class="word-box">
            <div class="word-box-grid">
              ${box.words.map((word) => `<button type="button" class="word-chip" data-action="bank-word" data-word="${esc(word.replace(" (x2)", ""))}" data-bank="${groupIndex}">${esc(word)}</button>`).join("")}
            </div>
          </section>
        `).join("")}
      </div>
      <p class="tap-guide" dir="ltr">Select an answer field, then tap a word from the box.</p>
    `;
  }

  function renderSegmentActivity(activity) {
    return `
      ${renderWordBoxes(activity)}
      <div class="activity-list" dir="ltr" lang="en">
        ${activity.items.map((item) => `
          <article class="source-item">
            <bdi class="item-number numeric" dir="ltr">${digits(item.number)}</bdi>
            <div class="sentence-content">${renderSegments(item.segments)}</div>
          </article>
        `).join("")}
      </div>
    `;
  }

  function renderBody(activity) {
    if (activity.type === "ordering") return renderOrderActivity(activity);
    return renderSegmentActivity(activity);
  }

  function feedback(activity) {
    const checked = state.checked[activity.id] || state.submitted;
    if (!checked) return "";
    const correct = activity.components.filter(componentCorrect).length;
    return `<div class="activity-feedback ${correct === activity.components.length ? "all-correct" : "has-errors"}" dir="ltr">${digits(correct)} / ${digits(activity.components.length)} Correct</div>`;
  }

  function renderRail() {
    return `
      <aside class="exam-rail">
        <section class="progress-card">
          <span class="rail-label">Progress</span>
          <div class="progress-number"><bdi class="numeric" dir="ltr">${digits(completion())}</bdi><span>%</span></div>
          <div class="progress-line"><i style="width:${completion()}%"></i></div>
          <div class="progress-summary"><span>Answered</span><bdi class="numeric" dir="ltr">${digits(answeredCount())} / ${digits(allComponents().length)}</bdi></div>
          ${state.timer.endAt ? `<div class="timer-box"><span>Time</span><bdi class="timer-value numeric" dir="ltr">${timeText(remainingSeconds())}</bdi></div>` : ""}
        </section>
        <section class="rail-nav">
          <div class="rail-title"><span>Activities</span><bdi class="numeric" dir="ltr">${digits(activities.length)}</bdi></div>
          <div class="activity-switches">
            ${activities.map((activity, index) => `<button type="button" class="activity-switch ${index === state.current ? "active" : ""} ${activityComplete(activity) ? "complete" : ""}" data-action="go" data-index="${index}"><span>${digits(index + 1)}</span><small>${esc(activity.sourceExerciseLabel)}</small></button>`).join("")}
          </div>
        </section>
        <button type="button" class="rail-review" data-action="review">مراجعة الإجابات</button>
        <button type="button" class="rail-home" data-action="home">العودة إلى الرئيسية</button>
      </aside>
    `;
  }

  function renderExam() {
    const activity = currentActivity();
    root.innerHTML = `
      ${header()}
      <main class="exam-layout">
        <section class="exam-main">
          <div class="exam-context">
            ${metadataChip()}
            <div class="exam-counter" dir="ltr"><span>Activity</span><bdi class="numeric">${digits(state.current + 1)} / ${digits(activities.length)}</bdi></div>
          </div>
          <section class="activity-surface">
            <div class="activity-hero">
              <div class="activity-source"><span class="source-label">Source Activity</span><strong class="source-name">${activityTitle(activity)}</strong></div>
              <div class="page-meta" dir="ltr"><span>PDF Page</span><bdi class="numeric">${digits(activity.sourcePage)}</bdi></div>
            </div>
            ${activity.sourceInstruction ? `<div class="instruction-ribbon english" dir="ltr">${esc(activity.sourceInstruction)}</div>` : ""}
            <div class="activity-content">${renderBody(activity)}</div>
            <div class="activity-footer">
              ${feedback(activity)}
              <button type="button" class="check-button" data-action="check">تحقق من الإجابات</button>
            </div>
          </section>
          <div class="exam-navigation">
            <button type="button" class="back-button" data-action="previous" ${state.current === 0 ? "disabled" : ""}>السابق</button>
            ${state.current === activities.length - 1 ? '<button type="button" class="submit-button" data-action="review">مراجعة الإجابات</button>' : '<button type="button" class="next-button" data-action="next">التالي</button>'}
          </div>
        </section>
        ${renderRail()}
      </main>
    `;
    startClock();
  }

  function renderReview() {
    clearClock();
    root.innerHTML = `
      ${header()}
      <main class="review-layout">
        <section class="review-card">
          <div class="panel-heading"><div><span class="eyebrow">Review</span><h1>مراجعة الإجابات</h1></div><div class="review-total" dir="ltr"><span>Completed</span><bdi class="numeric">${digits(answeredCount())} / ${digits(allComponents().length)}</bdi></div></div>
          <div class="review-list">
            ${activities.map((activity, index) => `
              <article class="review-item">
                <div class="review-item-main"><bdi class="review-index numeric" dir="ltr">${digits(index + 1)}</bdi><div><strong>${esc(activity.sourceExerciseLabel)}</strong><small dir="ltr">${digits(activityAnswered(activity))} / ${digits(activity.components.length)} answered</small></div></div>
                <div class="review-item-actions"><span class="review-state ${activityComplete(activity) ? "completed" : "pending"}">${activityComplete(activity) ? "Completed" : "Incomplete"}</span><button type="button" class="open-button" data-action="go" data-index="${index}">فتح</button></div>
              </article>
            `).join("")}
          </div>
          <div class="review-footer">
            <p class="review-message ${allComplete() ? "ready" : ""}">${allComplete() ? "All required answers are complete." : "أكمل جميع الإجابات قبل تسليم الاختبار."}</p>
            <div class="review-buttons"><button type="button" class="secondary-action" data-action="back-exam">السابق</button><button type="button" class="main-action" data-action="submit" ${allComplete() ? "" : "disabled"}>تسليم الاختبار</button></div>
          </div>
        </section>
      </main>
    `;
  }

  function resultActivity(entry, index) {
    const earned = Number(entry.components.reduce((sum, item) => sum + item.earned, 0).toFixed(2));
    const max = Number(entry.components.reduce((sum, item) => sum + item.component.maxMarks, 0).toFixed(2));
    return `
      <article class="result-activity">
        <div class="result-activity-head"><div><bdi class="result-index numeric" dir="ltr">${digits(index + 1)}</bdi><strong>${esc(entry.activity.sourceExerciseLabel)}</strong></div><div dir="ltr"><span>Correct Marks</span><bdi class="numeric">${digits(earned, 2)} / ${digits(max, 2)}</bdi></div></div>
        <div class="result-components" dir="ltr" lang="en">
          ${entry.components.map(({ component, correct }) => `
            <div class="result-component ${correct ? "is-correct" : "is-wrong"}">
              <span class="result-state">${correct ? "Correct" : "Incorrect"}</span>
              <div><small>Your answer</small><bdi>${esc(answerValue(component.id) || "—")}</bdi></div>
              ${correct ? "" : `<div><small>Correct answer</small><bdi>${esc(component.answer)}</bdi></div>`}
              <bdi class="result-marks numeric">${digits(correct ? component.maxMarks : 0, 2)} / ${digits(component.maxMarks, 2)}</bdi>
            </div>
          `).join("")}
        </div>
      </article>
    `;
  }

  function certificate(data, grade) {
    if (data.score < 50) return "";
    const date = new Date(state.submittedAt || Date.now());
    const codeSeed = `${state.student.name}|${state.student.school}|${data.score}|${date.toISOString()}`;
    let hash = 0;
    for (let i = 0; i < codeSeed.length; i += 1) hash = ((hash * 31) + codeSeed.charCodeAt(i)) >>> 0;
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const dateText = `${String(date.getDate()).padStart(2, "0")} ${months[date.getMonth()]} ${date.getFullYear()}`;
    return `
      <section id="certificate" class="certificate">
        <div class="certificate-top"><div><p>جمهورية العراق</p><p>وزارة التربية</p><p>منصة مدرسي</p></div><bdi>Achievement</bdi></div>
        <div class="certificate-body">
          <span>Certificate of Learning</span><h2>شهادة إنجاز تعليمية</h2><p>تُمنح إلى</p><h3>${esc(state.student.name || "—")}</h3>
          <div class="certificate-score" dir="ltr"><small>Score</small><strong>${digits(data.score, 2)} / 100.00</strong></div>
          <div class="certificate-grid">
            <div><small>School Name</small><bdi>${esc(state.student.school || "—")}</bdi></div><div><small>Grade Level</small><bdi>${esc(meta.gradeLevel)}</bdi></div>
            <div><small>Branch</small><bdi>${esc(state.student.branch)}</bdi></div><div><small>Unit</small><bdi dir="ltr">${esc(meta.unit)}</bdi></div>
            <div><small>Lesson</small><bdi dir="ltr">${esc(meta.lesson)}</bdi></div><div><small>Percentage</small><bdi dir="ltr">${digits(data.percentage, 2)}%</bdi></div>
            <div><small>Grade</small><bdi dir="ltr">${grade}</bdi></div><div><small>Status</small><bdi dir="ltr">Pass</bdi></div>
            <div><small>Issue Date</small><bdi dir="ltr">${dateText}</bdi></div><div><small>Verification Code</small><bdi dir="ltr">MD-${date.getFullYear()}-${hash.toString(36).toUpperCase().slice(-5).padStart(5, "0")}</bdi></div>
          </div>
          <p class="certificate-note">وثيقة تعليمية صادرة من منصة مدرسي وليست وثيقة حكومية رسمية.</p>
        </div>
      </section>
    `;
  }

  function renderResults(message = "") {
    clearClock();
    const data = results();
    const grade = gradeFor(data.score);
    const status = data.score >= 50 ? "Pass" : "Fail";
    root.innerHTML = `
      ${header()}
      <main class="results-layout">
        ${message ? `<div class="timeout-notice">${esc(message)}</div>` : ""}
        <section class="result-hero"><div><span class="eyebrow">Results</span><h1>نتيجة الاختبار</h1><p>تم التصحيح اعتماداً على الإجابات الظاهرة صراحةً في المصدر.</p></div><div class="score-orb" dir="ltr"><small>Score</small><strong>${digits(data.score, 2)}</strong><span>/ 100.00</span></div></section>
        <section class="result-metrics"><div><small>Score</small><bdi class="numeric" dir="ltr">${digits(data.score, 2)} / ${digits(data.maximum, 2)}</bdi></div><div><small>Percentage</small><bdi class="numeric" dir="ltr">${digits(data.percentage, 2)}%</bdi></div><div><small>Grade</small><bdi dir="ltr">${grade}</bdi></div><div><small>Status</small><bdi dir="ltr">${status}</bdi></div></section>
        ${certificate(data, grade)}
        ${data.score >= 50 ? '<div class="certificate-actions no-print"><button type="button" class="secondary-action" data-action="print">طباعة الشهادة</button><button type="button" class="main-action" data-action="save-pdf">حفظ الشهادة PDF</button></div>' : ""}
        <section class="results-detail"><div class="panel-heading"><div><span class="eyebrow">Source Activity Analysis</span><h2>تفصيل الإجابات</h2></div><bdi class="numeric" dir="ltr">${digits(activities.length)} Activities</bdi></div>${data.activitiesResult.map(resultActivity).join("")}</section>
        <div class="results-footer no-print"><button type="button" class="secondary-action" data-action="home">العودة إلى الرئيسية</button></div>
      </main>
    `;
  }

  function checkCurrent() {
    const activity = currentActivity();
    state.checked[activity.id] = true;
    saveState();
    renderExam();
  }

  function updateInlineStates() {
    const activity = currentActivity();
    document.querySelectorAll(".inline-answer").forEach((node) => {
      const input = node.querySelector("[data-answer-id]");
      if (!input) return;
      const component = activity.components.find((part) => part.id === input.dataset.answerId);
      node.classList.remove("correct", "wrong");
      if ((state.checked[activity.id] || state.submitted) && component && normalize(answerValue(component.id))) {
        node.classList.add(componentCorrect(component) ? "correct" : "wrong");
      }
    });
    document.querySelectorAll(".progress-number bdi").forEach((node) => node.textContent = digits(completion()));
    document.querySelectorAll(".progress-line i").forEach((node) => node.style.width = `${completion()}%`);
    document.querySelectorAll(".progress-summary bdi").forEach((node) => node.textContent = `${digits(answeredCount())} / ${digits(allComponents().length)}`);
  }

  function startTimer() {
    clearClock();
    if (!state.timer.endAt || state.submitted) return;
    updateTimer();
    clock = window.setInterval(updateTimer, 1000);
  }

  function updateTimer() {
    const seconds = remainingSeconds();
    document.querySelectorAll(".timer-value").forEach((node) => node.textContent = timeText(seconds));
    if (state.timer.endAt && seconds <= 0 && !state.submitted && !state.timer.expired) {
      state.timer.expired = true;
      submit(true);
    }
  }

  function submit(forced = false) {
    if (!forced && !allComplete()) {
      renderReview();
      return;
    }
    state.submitted = true;
    state.submittedAt = new Date().toISOString();
    saveState();
    renderResults(forced ? "تم تسليم الاختبار تلقائياً لانتهاء الوقت." : "");
  }

  function startAttempt(resume = false) {
    const name = document.getElementById("student-name")?.value.trim() || "";
    const school = document.getElementById("school-name")?.value.trim() || "";
    const error = document.getElementById("home-error");
    if (!name || !school) {
      error.hidden = false;
      error.textContent = "يرجى كتابة اسم الطالب واسم المدرسة.";
      return;
    }
    state.student.name = name;
    state.student.school = school;
    state.started = true;
    state.submitted = false;
    state.view = "exam";
    state.timer.expired = false;
    if (!resume || !state.timer.endAt) state.timer.endAt = state.timer.minutes ? Date.now() + (state.timer.minutes * 60 * 1000) : null;
    saveState();
    renderExam();
  }

  function restart() {
    const theme = state.theme;
    const student = { ...state.student };
    const timerMinutes = state.timer.minutes;
    state = initialState();
    state.theme = theme;
    state.student = student;
    state.timer.minutes = timerMinutes;
    saveState();
    renderHome();
  }

  function handleClick(event) {
    const target = event.target.closest("[data-action], [data-branch], [data-timer]");
    if (!target) return;

    if (target.dataset.branch) {
      state.student.branch = target.dataset.branch;
      saveState();
      renderHome();
      return;
    }

    if (target.dataset.timer !== undefined) {
      state.timer.minutes = Number(target.dataset.timer);
      state.timer.endAt = null;
      state.timer.expired = false;
      saveState();
      renderHome();
      return;
    }

    const action = target.dataset.action;
    if (!action) return;

    if (action === "theme") {
      state.theme = state.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = state.theme;
      saveState();
      if (state.view === "exam") renderExam();
      else if (state.view === "review") renderReview();
      else if (state.view === "results") renderResults();
      else renderHome();
      return;
    }

    if (action === "home") {
      state.view = "home";
      saveState();
      renderHome();
      return;
    }

    if (action === "start") { startAttempt(false); return; }
    if (action === "resume") { startAttempt(true); return; }
    if (action === "restart") { restart(); return; }
    if (action === "results") { state.view = "results"; renderResults(); return; }

    if (action === "previous") {
      state.current = Math.max(0, state.current - 1);
      state.view = "exam";
      saveState();
      renderExam();
      return;
    }

    if (action === "next") {
      state.current = Math.min(activities.length - 1, state.current + 1);
      state.view = "exam";
      saveState();
      renderExam();
      return;
    }

    if (action === "go") {
      state.current = Number(target.dataset.index);
      state.view = "exam";
      saveState();
      renderExam();
      return;
    }

    if (action === "check") { checkCurrent(); return; }
    if (action === "review") { state.view = "review"; saveState(); renderReview(); return; }
    if (action === "back-exam") { state.view = "exam"; saveState(); renderExam(); return; }
    if (action === "submit") { submit(false); return; }

    if (action === "bank-word") {
      if (!state.activeInputId || state.submitted) return;
      state.answers[state.activeInputId] = target.dataset.word;
      state.activeInputId = "";
      saveState();
      renderExam();
      return;
    }

    if (action === "print" || action === "save-pdf") {
      window.print();
    }
  }

  function handleInput(event) {
    const input = event.target.closest("[data-answer-id]");
    if (!input || state.submitted) return;
    state.answers[input.dataset.answerId] = input.value;
    saveState();
    updateInlineStates();
  }

  function handleFocus(event) {
    const input = event.target.closest("[data-answer-id]");
    if (!input || state.submitted) return;
    state.activeInputId = input.dataset.answerId;
    saveState();
  }

  function initialize() {
    document.documentElement.dataset.theme = state.theme;
    document.addEventListener("click", handleClick);
    document.addEventListener("input", handleInput);
    document.addEventListener("focusin", handleFocus);
    renderHome();
  }

  initialize();
}());
