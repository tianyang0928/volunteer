(() => {
  "use strict";

  const app = document.getElementById("app");
  const config = window.SITE_CONFIG || {};
  const questions = window.QUIZ_QUESTIONS;
  // 每次练习独立保存答案；总分由已提交答案计算，不进行累加计分。
  let state = { screen: "home", index: 0, answers: [] };

  function node(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function button(text, className, action) {
    const el = node("button", className, text);
    el.type = "button";
    el.addEventListener("click", action);
    return el;
  }

  function heading(text, level, className) {
    const el = node(level, className, text);
    el.tabIndex = -1;
    return el;
  }

  function showScreen(content, focusTarget) {
    app.replaceChildren(content);
    if (focusTarget) focusTarget.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function localImage(container, path, alt) {
    if (typeof path !== "string" || !path.trim()) return;
    // 仅允许本地相对路径，不加载第三方图片服务。
    if (/^(?:[a-z][a-z\d+.-]*:|[\\/])/i.test(path)) return;
    const img = new Image();
    img.alt = alt;
    img.addEventListener("load", () => {
      container.replaceChildren(img);
      container.removeAttribute("aria-label");
    });
    img.src = path;
  }

  if (typeof config.eventName === "string" && config.eventName.trim()) {
    document.getElementById("event-name").textContent = config.eventName;
  }
  if (/^#[0-9a-f]{6}$/i.test(config.primaryColor || "")) {
    document.documentElement.style.setProperty("--primary", config.primaryColor);
    document.querySelector('meta[name="theme-color"]').content = config.primaryColor;
    // 自动选择深色或白色按钮文字，保证更换浅色主色后仍可辨认。
    const rgb = config.primaryColor.slice(1).match(/../g).map(v => {
      const channel = parseInt(v, 16) / 255;
      return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
    });
    const luminance = rgb[0] * .2126 + rgb[1] * .7152 + rgb[2] * .0722;
    document.documentElement.style.setProperty("--on-primary", luminance > .179 ? "#102119" : "#ffffff");
  }
  localImage(document.getElementById("brand-mark"), config.logoPath, "赛事 Logo");

  function validQuestions(list) {
    const hasText = value => typeof value === "string" && value.trim().length > 0;
    return Array.isArray(list) && list.length > 0 && new Set(list.map(q => q && q.id)).size === list.length &&
      list.every(q => q && hasText(q.id) && hasText(q.category) && hasText(q.title) && hasText(q.scenario) &&
        hasText(q.explanation) && hasText(q.takeaway) && Array.isArray(q.options) && q.options.length >= 2 &&
        q.options.every(o => o && hasText(o.id) && hasText(o.text)) &&
        new Set(q.options.map(o => o.id)).size === q.options.length &&
        q.options.some(o => o.id === q.correctAnswer));
  }

  function renderHome(focus = false) {
    state.screen = "home";
    const page = node("div", "home-page");
    const title = heading("越野赛志愿者岗前自测", "h1", "intro-title");
    page.append(node("p", "section-kicker", "准备上岗 · 从这里开始"), title);
    const hero = node("section", "hero");
    const top = node("div", "hero-top");
    const role = node("div", "role-pill");
    const icon = node("span", "role-icon", "起终");
    icon.setAttribute("aria-label", "起终点岗位图标文字占位");
    localImage(icon, config.roleIconPath, "起终点组岗位图标");
    role.append(icon, node("span", "", "起终点组"));
    top.append(role, node("span", "hero-meta", "TRAIL / VOLUNTEER"));
    const heroTitle = node("h2");
    heroTitle.append("出发之前，", node("br"), node("span", "", "先练一次。"));
    hero.append(top, heroTitle, node("p", "", "把现场经验，变成你的从容。\n用几个真实情境，为这一岗做好准备。"));
    page.append(hero);
    const facts = node("div", "quick-facts");
    [[String(questions.length), "道", "现场情境"], [String(Math.max(1, Math.ceil(questions.length * .65))), "分钟", "预计用时"], ["不限", "次", "随时重练"]].forEach(([value, unit, label]) => {
      const item = node("div");
      const strong = node("strong", "", value);
      strong.append(node("small", "", unit));
      item.append(strong, node("span", "", label));
      facts.append(item);
    });
    const topics = node("section", "home-section");
    const topicsHeading = node("div", "small-heading");
    topicsHeading.append(node("h2", "", "这一岗，练什么？"), node("span", "", "每题单选 · 即时解析"));
    const list = node("ul", "topic-list");
    [...new Set(questions.map(q => q.category))].forEach(topic => list.append(node("li", "", topic)));
    topics.append(topicsHeading, list);
    page.append(facts, topics, button("开始自测", "primary-button", startQuiz), node("p", "button-note", "不用登录，答完即可查看分数与错题"));
    showScreen(page, focus ? title : null);
  }

  function startQuiz() {
    state = { screen: "quiz", index: 0, answers: Array(questions.length).fill(null) };
    renderQuestion();
  }

  function renderQuestion() {
    const index = state.index;
    const q = questions[index];
    const page = node("div", "quiz-page");
    const top = node("div", "quiz-top");
    top.append(node("h1", "", "起终点组 · 岗前自测"), button("重新开始", "text-button", () => {
      if (window.confirm("重新开始会清空本次作答，确定重新练习吗？")) startQuiz();
    }));
    const progress = node("div", "progress");
    progress.setAttribute("role", "progressbar");
    progress.setAttribute("aria-label", "已完成题数");
    progress.setAttribute("aria-valuemin", "0");
    progress.setAttribute("aria-valuemax", String(questions.length));
    progress.setAttribute("aria-valuenow", String(state.answers.filter(Boolean).length));
    questions.forEach((_, n) => progress.append(node("span", n < index ? "complete" : n === index ? "current" : "")));
    const meta = node("div", "question-meta");
    meta.append(node("span", "category", q.category), node("span", "", `第 ${index + 1} / ${questions.length} 题`));
    const title = heading(q.title, "h2", "question-title");
    title.id = "question-title";
    const scenario = node("p", "scenario", q.scenario);
    scenario.id = "question-scenario";
    const form = node("form");
    const fieldset = node("fieldset", "question-fieldset");
    fieldset.setAttribute("aria-describedby", "question-scenario");
    fieldset.append(node("legend", "", "请选择你认为最合适的做法"));
    const options = node("div", "options");
    const optionElements = [];
    let selected = null;
    const submit = node("button", "primary-button", "提交答案");
    submit.type = "submit";
    submit.disabled = true;
    q.options.forEach(option => {
      const label = node("label", "option");
      const input = node("input");
      input.type = "radio";
      input.name = "answer";
      input.value = option.id;
      input.addEventListener("change", () => {
        if (state.answers[index] || state.index !== index) return;
        selected = option.id;
        submit.disabled = false;
      });
      const text = node("span", "option-copy", option.text);
      label.append(input, node("span", "option-letter", option.id), text);
      optionElements.push({ label, input, text, id: option.id });
      options.append(label);
    });
    fieldset.append(options);
    const actions = node("div", "question-actions");
    actions.append(submit, node("p", "button-note", "提交后查看解析，每题只计分一次"));
    const feedback = node("section", "feedback");
    feedback.hidden = true;
    feedback.setAttribute("aria-label", "本题作答反馈");
    form.addEventListener("submit", event => {
      event.preventDefault();
      // 同步锁定本题：即使连续点击、按回车或重复触发 submit，也只记录一次。
      if (!selected || state.screen !== "quiz" || state.index !== index || state.answers[index]) return;
      state.answers[index] = { selected, correct: selected === q.correctAnswer };
      submit.disabled = true;
      fieldset.disabled = true;
      actions.hidden = true;
      progress.setAttribute("aria-valuenow", String(state.answers.filter(Boolean).length));
      progress.children[index].className = "complete";
      optionElements.forEach(({ label, text, id }) => {
        if (id === q.correctAnswer) {
          label.classList.add("is-correct");
          text.append(node("span", "answer-badge", id === selected ? "你的选择 · 正确答案" : "正确答案"));
        } else if (id === selected) {
          label.classList.add("is-wrong");
          text.append(node("span", "answer-badge", "你的选择 · 回顾一下"));
        }
      });
      const correct = state.answers[index].correct;
      if (!correct) feedback.classList.add("wrong");
      const feedbackTitle = heading("", "h3", "feedback-title");
      const symbol = node("span", "status-symbol", correct ? "✓" : "×");
      symbol.setAttribute("aria-hidden", "true");
      feedbackTitle.append(symbol, correct ? "回答正确" : "这题答错了，记住这个细节");
      const tip = node("div", "takeaway");
      tip.append(node("strong", "", "现场记住这一句"), q.takeaway);
      const next = button(index === questions.length - 1 ? "查看自测结果" : "下一题", "primary-button", () => {
        // 防止旧按钮的重复事件跳过下一题。
        if (state.screen !== "quiz" || state.index !== index) return;
        next.disabled = true;
        if (index === questions.length - 1) renderResult();
        else { state.index += 1; renderQuestion(); }
      });
      feedback.append(feedbackTitle, node("p", "", q.explanation), tip, next);
      feedback.hidden = false;
      feedbackTitle.focus({ preventScroll: true });
      feedback.scrollIntoView({ block: "start", behavior: "instant" });
    });
    form.append(fieldset, actions);
    page.append(top, progress, meta, title, scenario, form, feedback);
    showScreen(page, title);
  }

  function renderResult() {
    state.screen = "result";
    const correctCount = state.answers.filter(answer => answer && answer.correct).length;
    const score = Math.round(correctCount / questions.length * 100);
    const wrong = questions.map((question, index) => ({ question, index, answer: state.answers[index] })).filter(item => !item.answer.correct);
    const page = node("div", "result-page");
    const title = heading("这一岗，又多一份把握。", "h1", "result-heading");
    page.append(node("p", "section-kicker", "练习完成 · 带着经验出发"), title);
    const scoreCard = node("section", "score-card");
    scoreCard.setAttribute("aria-label", "本次自测分数");
    const scoreValue = node("p", "score-value", String(score));
    scoreValue.append(node("span", "", "分"));
    scoreCard.append(node("p", "score-caption", "本次自测得分"), scoreValue, node("p", "score-detail", `答对 ${correctCount} / ${questions.length} 题 · 满分 100 分`));
    const message = node("div", "result-message");
    message.append(node("h2", "", wrong.length ? "把遗漏的细节，再记牢一点。" : "全部答对，准备更充分了！"), node("p", "", wrong.length ? "下面是本次错题，看看正确做法，也看看原因。" : "本次没有错题。上岗前，再回顾一下这些现场要点。"));
    const review = node("section", "review-section");
    review.append(node("h2", "", `错题回顾 · ${wrong.length} 题`));
    if (wrong.length) {
      wrong.forEach(({ question: q, index, answer }) => {
        const item = node("article", "review-item");
        const chosen = q.options.find(option => option.id === answer.selected);
        const right = q.options.find(option => option.id === q.correctAnswer);
        item.append(node("span", "category", q.category), node("h3", "", `第 ${index + 1} 题 · ${q.title}`), node("p", "review-context", q.scenario), node("p", "review-wrong", `你的选择 ${chosen.id}：${chosen.text}`), node("p", "review-right", `正确答案 ${right.id}：${right.text}`), node("p", "", `解析：${q.explanation}`));
        review.append(item);
      });
    } else {
      const item = node("article", "review-item");
      questions.forEach(q => item.append(node("p", "", q.takeaway)));
      review.append(item);
    }
    const actions = node("div", "result-actions");
    actions.append(button("重新练习", "primary-button", startQuiz), button("返回首页", "secondary-button", () => renderHome(true)), node("p", "button-note", "得分 = 答对题数 ÷ 总题数 × 100，四舍五入取整数"));
    page.append(scoreCard, message, review, actions);
    showScreen(page, title);
  }

  if (!validQuestions(questions)) {
    const error = node("section", "empty-state");
    error.append(node("h1", "", "题目暂时无法加载"), node("p", "", "请检查 questions.js：至少保留一道题，每题的编号需唯一，正确答案应对应一个选项，题目及解析字段不可为空。保存后刷新重试。"));
    showScreen(error);
    return;
  }
  renderHome();
})();
