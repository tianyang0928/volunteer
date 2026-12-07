// 原生 Canvas 绘制可保存的 PNG；内嵌本地 Logo 避免 file:// 预览时画布被跨域污染。
(() => {
  "use strict";
  const font = '"Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", sans-serif';
  function logoImage() {
    return new Promise(resolve => {
      if (!/^data:image\/jpeg;base64,/.test(window.CERTIFICATE_LOGO_DATA || "")) { resolve(null); return; }
      const image = new Image();
      const timer = setTimeout(() => resolve(null), 5000);
      image.onload = () => { clearTimeout(timer); resolve(image); };
      image.onerror = () => { clearTimeout(timer); resolve(null); };
      image.src = window.CERTIFICATE_LOGO_DATA;
    });
  }
  window.createScoreCertificate = async function (record, config) {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    const logo = await logoImage();
    const canvas = document.createElement("canvas");
    canvas.width = 1080; canvas.height = 1500;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("浏览器不支持图片绘制");
    const primary = /^#[\da-f]{6}$/i.test(config.primaryColor || "") ? config.primaryColor : "#183c29";
    const text = (value, x, y, size, color = primary, weight = 400, align = "center") => {
      ctx.font = `${weight} ${size}px ${font}`; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = "alphabetic";
      ctx.fillText(String(value), x, y);
    };
    const fit = (value, x, y, size, width, color = primary, weight = 600) => {
      while (size > 16) { ctx.font = `${weight} ${size}px ${font}`; if (ctx.measureText(value).width <= width) break; size--; }
      text(value, x, y, size, color, weight);
    };
    const line = (x1, y1, x2, y2, color, width = 1) => { ctx.beginPath(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); };
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, 1080, 1500);
    ctx.fillStyle = primary; ctx.fillRect(0, 0, 1080, 286);
    if (logo) ctx.drawImage(logo, 330, 23, 420, 239);
    else fit(config.eventName, 540, 155, 38, 900, "#ffffff", 700);
    text(config.certificateTitle, 540, 440, 64, primary, 700);
    text(config.certificateSubtitle, 540, 500, 28, "#66766b");
    fit(record.name, 540, 671, 70, 900, primary, 650);
    line(435, 724, 645, 724, "#ccd6cf", 2);
    text(record.score, 540, 964, 182, primary, 700);
    text("分 / 满分 100", 540, 1022, 29, "#66766b");
    text(`答对 ${record.correct} / ${record.total} 题`, 540, 1118, 30, primary, 500);
    text(record.mode === "练习" ? "再次练习" : "本次自测", 540, 1173, 27, "#66766b");
    line(100, 1260, 980, 1260, "#e1e7e2", 2);
    text(`${record.completedAt}（北京时间）`, 540, 1333, 27, "#66766b");
    fit(config.certificateNote, 540, 1425, 26, 940, "#7a877e", 400);
    return { dataUrl: canvas.toDataURL("image/png"), width: canvas.width, height: canvas.height };
  };
})();
