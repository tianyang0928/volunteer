(() => {
  "use strict";
  const config = window.SITE_CONFIG || {};
  const questions = window.QUIZ_QUESTIONS;
  const app = document.getElementById("app");
  let state = { screen: "home", name: "", mode: "自测", index: 0, answers: [], started: 0, finished: 0 };
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const button = (text, cls, action) => {
    const node = el("button", cls, text);
    node.type = "button";
    node.addEventListener("click", action);
    return node;
  };
  const heading = (tag, cls, text) => {
    const node = el(tag, cls, text);
    node.tabIndex = -1;
    return node;
  };
  function show(node, focus) {
    app.replaceChildren(node);
    if (focus) focus.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  function localPath(value) {
    return typeof value === "string" && value.length > 0 && !/^(?:[a-z][a-z\d+.-]*:|[\\/])/i.test(value);
  }
  function asset(path, alt, cls) {
    const node = el("img", cls);
    node.alt = alt;
    if (localPath(path)) node.src = path;
    return node;
  }
  function sourceLink(source) {
    const link = el("a", "source-link", source.label);
    link.href = source.url;
    link.target = "_blank";
    link.rel = "noopener";
    return link;
  }
  if (/^#[\da-f]{6}$/i.test(config.primaryColor || "")) {
    document.documentElement.style.setProperty("--primary", config.primaryColor);
    document.querySelector('meta[name="theme-color"]').content = config.primaryColor;
    const c = config.primaryColor.slice(1).match(/../g).map(x => {
      const v = parseInt(x, 16) / 255;
      return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
    });
    const light = c[0] * .2126 + c[1] * .7152 + c[2] * .0722;
    document.documentElement.style.setProperty("--on-primary", light > .179 ? "#0b1c10" : "#ffffff");
  }
  function validQuestions(list) {
    const text = v => typeof v === "string" && v.trim();
    return Array.isArray(list) && list.length > 0 && list.length <= 10 &&
      new Set(list.map(q => q && q.id)).size === list.length &&
      list.every(q => q && [q.id, q.category, q.title, q.scenario, q.explanation, q.takeaway].every(text) &&
        Array.isArray(q.options) && q.options.length >= 2 && q.options.every(o => o && text(o.id) && text(o.text)) &&
        new Set(q.options.map(o => o.id)).size === q.options.length && q.options.some(o => o.id === q.correctAnswer) &&
        Array.isArray(q.sources) && q.sources.length && q.sources.every(s => s && text(s.label) && text(s.url) && (/^https:\/\//.test(s.url) || localPath(s.url))));
  }
  function renderHome(focus = false) {
    state.screen = "home";
    const page = el("div", "home-page");
    const logo = asset(config.logoPath, config.eventName, "event-logo");
    const content = el("div", "content home-content");
    const titleRow = el("div", "home-title");
    const title = heading("h1", "", "急救跑者自测");
    titleRow.append(title, asset(config.roleIconPath, "", "role-icon"));
    content.append(titleRow, el("p", "intro", `${questions.length} 道情境题 · 约 5–8 分钟`));
    const form = el("form");
    const identity = el("div", "identity");
    const nameLabel = el("label", "", "你的姓名");
    const name = el("input");
    name.name = "runnerName"; name.required = true; name.maxLength = 30; name.autocomplete = "name"; name.placeholder = "用于生成成绩证书"; name.value = state.name;
    name.addEventListener("input", () => name.setCustomValidity(""));
    nameLabel.append(name);
    identity.append(nameLabel);
    const start = el("button", "primary", "开始自测"); start.type = "submit";
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (state.screen !== "home") return;
      if (!name.value.trim()) { name.setCustomValidity("请填写姓名，成绩证书会显示这个名字。"); name.reportValidity(); return; }
      state.name = name.value.trim();
      startQuiz("自测");
    });
    form.append(identity, start, el("p", "help-text", "完成后可保存署名证书，姓名与成绩不自动上传。"));
    const source = sourceLink({label:"自测说明与依据",url:config.sourcesPath});
    source.classList.add("home-source");
    content.append(form, source);
    page.append(logo, content);
    show(page, focus ? title : null);
  }
  function startQuiz(mode) {
    state = { ...state, screen: "quiz", mode, index: 0, answers: Array(questions.length).fill(null), started: Date.now(), finished: 0 };
    renderQuestion();
  }
  function renderQuestion() {
    const round = state;
    const index = state.index;
    const q = questions[index];
    const page = el("div", "content quiz-page");
    const top = el("div", "quiz-header question-meta");
    top.append(el("h1", "sr-only", "急救跑者自测"), el("span", "", `第 ${String(index + 1).padStart(2, "0")} / ${questions.length} 题`), button("重新开始", "text-button", () => {
      if (window.confirm("重新开始会清空本轮答案，是否继续？")) startQuiz("练习");
    }));
    const progress = el("div", "progress");
    progress.setAttribute("role", "progressbar"); progress.setAttribute("aria-label", "已完成题数");
    progress.setAttribute("aria-valuemin", "0"); progress.setAttribute("aria-valuemax", String(questions.length)); progress.setAttribute("aria-valuenow", String(index));
    const fill = el("span"); fill.style.width = `${index / questions.length * 100}%`; progress.append(fill);
    const title = heading("h2", "question-title", q.title);
    const scenario = el("p", "scenario", q.scenario); scenario.id = "scenario";
    const form = el("form");
    const fieldset = el("fieldset"); fieldset.setAttribute("aria-describedby", "scenario");
    fieldset.append(el("legend", "sr-only", "单选题，请选择最合适的一项"));
    const options = el("div", "options");
    let selected = null;
    const submit = el("button", "primary", index === questions.length - 1 ? "完成自测" : "下一题");
    submit.type = "submit"; submit.disabled = true;
    q.options.forEach(option => {
      const label = el("label", "option");
      const input = el("input"); input.type = "radio"; input.name = "answer"; input.value = option.id;
      input.addEventListener("change", () => {
        if (state !== round || state.answers[index]) return;
        selected = option.id; submit.disabled = false;
      });
      label.append(input, el("span", "letter", option.id), el("span", "option-copy", option.text));
      options.append(label);
    });
    fieldset.append(options);
    const actions = el("div", "quiz-actions");
    actions.append(submit, el("p", "help-text", "提交后不可修改，完成后查看解析。"));
    form.append(fieldset, actions);
    form.addEventListener("submit", event => {
      event.preventDefault();
      // 用轮次对象、题号和已提交状态三重检查阻止重复提交及旧页面事件。
      if (!selected || state !== round || state.screen !== "quiz" || state.index !== index || state.answers[index]) return;
      state.answers[index] = { selected, correct: selected === q.correctAnswer };
      submit.disabled = true; fieldset.disabled = true;
      if (index === questions.length - 1) { state.finished = Date.now(); state.screen = "result"; renderResult(); }
      else { state.index += 1; renderQuestion(); }
    });
    page.append(top, progress, title, scenario, form);
    show(page, title);
  }
  function results() {
    const correct = state.answers.filter(a => a && a.correct).length;
    return { correct, score: Math.round(correct / questions.length * 100), wrong: questions.length - correct };
  }
  function elapsed() {
    const seconds = Math.max(0, Math.round((state.finished - state.started) / 1000));
    return `${Math.floor(seconds / 60)}分${String(seconds % 60).padStart(2, "0")}秒`;
  }
  function completedAt() {
    return new Date(state.finished).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai", hour12: false });
  }
  function reviewItem(q, index) {
    const answer = state.answers[index];
    const item = el("details", "review-item");
    item.open = !answer.correct;
    const summary = el("summary");
    summary.append(el("span", `review-status${answer.correct ? " correct" : ""}`, answer.correct ? "答对" : "答错"), el("h3", "", `${index + 1}. ${q.title}`));
    const body = el("div", "review-body");
    const selected = q.options.find(o => o.id === answer.selected);
    const right = q.options.find(o => o.id === q.correctAnswer);
    body.append(el("p", "review-context", q.scenario), el("p", `review-answer${answer.correct ? "" : " wrong"}`, `你的选择 ${selected.id}：${selected.text}`));
    if (!answer.correct) body.append(el("p", "review-answer", `正确答案 ${right.id}：${right.text}`));
    body.append(el("p", "explanation", q.explanation), el("p", "takeaway", q.takeaway));
    q.sources.forEach(s => body.append(sourceLink({label:`依据：${s.label}`,url:s.url})));
    item.append(summary, body);
    return item;
  }
  function renderResult() {
    const round = state;
    const { score, correct, wrong } = results();
    const page = el("div", "content result-page");
    const title = heading("h1", "result-title", `${state.mode}完成`);
    page.append(title);
    const resultText = `${state.name}，本次${state.mode}得分 ${score} 分，答对 ${correct} / ${questions.length} 题。`;
    const resultSummary = el("p", "result-summary", resultText);
    page.append(resultSummary);
    const certificate = el("section", "certificate-panel"); certificate.setAttribute("aria-label", "署名成绩证书图片");
    const image = el("img", "certificate-image"); image.hidden = true;
    image.alt = `${config.eventName}，急救跑者${state.mode}成绩证书。${resultText}完成于${completedAt()}。${config.certificateNote}`;
    const status = el("p", "certificate-status", "正在生成你的成绩证书…"); status.setAttribute("role", "status");
    const controls = el("div", "certificate-actions");
    const download = button("保存证书图片", "primary", () => {
      const link = el("a"); link.href = image.src;
      link.download = `鲲鹏勇士-急救跑者-${round.name.replace(/[\\/:*?"<>|\x00-\x1f]/g, "_")}-${score}分.png`;
      document.body.append(link); link.click(); link.remove();
      status.classList.remove("sr-only");
      status.textContent = "已请求保存。若未下载，可全屏查看后截图。";
    });
    const preview = button("全屏查看", "secondary", () => {
      const dialog = el("dialog", "certificate-dialog"); dialog.setAttribute("aria-label", "成绩证书全屏预览");
      const close = button("关闭预览", "dialog-close", () => dialog.close());
      const fullImage = el("img", "certificate-full-image"); fullImage.src = image.src; fullImage.alt = image.alt;
      dialog.append(close, fullImage, el("p", "", "长按图片保存，或使用手机截图"));
      dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
      dialog.addEventListener("close", () => { dialog.remove(); preview.focus(); });
      document.body.append(dialog); dialog.showModal();
    });
    download.disabled = true; preview.disabled = true;
    const retry = button("重新生成证书", "text-button", () => generateCertificate()); retry.hidden = true;
    controls.append(download, preview);
    certificate.append(image, status, controls, retry, el("p", "help-text", "也可长按图片保存。刷新前请保存证书。"));
    page.append(certificate);
    let generating = false;
    async function generateCertificate() {
      if (generating) return;
      generating = true; retry.hidden = true; status.textContent = "正在生成你的成绩证书…";
      try {
        const output = await window.createScoreCertificate({ name: round.name, mode: round.mode, score, correct, total: questions.length, completedAt: completedAt(), elapsed: elapsed() }, config);
        if (state !== round || state.screen !== "result") return;
        image.src = output.dataUrl; image.width = output.width; image.height = output.height;
        await image.decode(); image.hidden = false;
        download.disabled = false; preview.disabled = false; status.textContent = "证书已生成，可以保存或全屏截图。";
        status.classList.add("sr-only"); resultSummary.classList.add("sr-only");
      } catch {
        if (state !== round || state.screen !== "result") return;
        retry.hidden = false; status.textContent = "证书暂未生成，请重试。你的成绩仍保留在本页。";
        status.classList.remove("sr-only"); resultSummary.classList.remove("sr-only");
      } finally { generating = false; }
    }
    const review = el("details", "review");
    review.append(el("summary", "review-toggle", wrong ? `错题回顾 · ${wrong} 题` : "查看题目解析"));
    const reviewHead = el("div", "review-head");
    const filter = el("div", "review-filter"); filter.setAttribute("aria-label", "解析筛选");
    const list = el("div", "review-list");
    const wrongButton = button(`错题 ${wrong}`, "", () => renderReviews(true));
    const allButton = button(`全部 ${questions.length}`, "", () => renderReviews(false));
    function renderReviews(onlyWrong) {
      wrongButton.setAttribute("aria-pressed", String(onlyWrong)); allButton.setAttribute("aria-pressed", String(!onlyWrong));
      list.replaceChildren();
      questions.forEach((q, i) => { if (!onlyWrong || !state.answers[i].correct) list.append(reviewItem(q, i)); });
      if (onlyWrong && wrong === 0) list.append(el("p", "no-wrong", "本次没有错题，全部答对。点击“全部”可查看每题依据。"));
    }
    filter.append(wrongButton, allButton); reviewHead.append(filter); review.append(reviewHead, list);
    renderReviews(true); page.append(review);
    const actions = el("div", "result-actions");
    actions.append(button("重新练习", "text-button", () => startQuiz("练习")), button("返回首页", "text-button", () => renderHome(true)));
    page.append(actions);
    show(page, title);
    generateCertificate();
  }
  if (!validQuestions(questions)) {
    const error = el("div", "error-panel");
    error.append(el("h1", "", "题库暂时无法加载"), el("p", "", "请检查 questions.js：题量须为1至10题，每题编号唯一，正确答案对应现有选项，解析和依据链接完整。"));
    show(error); return;
  }
  renderHome();
})();
