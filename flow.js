/* ======================================================================
 * flow.js —— 全实验共用的“任务顺序”控制文件
 * 放在网站根目录（与入口 index.html 同级）。
 * 入口页、sjt/、mapping/、inference/、zyts/ 都通过它读取顺序、跳转到下一个任务。
 * ====================================================================== */
(function () {

  // ---- 12 个版本的任务顺序（SJT1/2/3 = 三个情境；MAPPING = 灵活映射；INFERENCE = 灵活推理；ZYTS 固定最后）----
  var VERSIONS = {
     1: ["SJT1", "MAPPING",   "SJT2", "INFERENCE", "SJT3", "ZYTS"],
     2: ["SJT1", "INFERENCE", "SJT2", "MAPPING",   "SJT3", "ZYTS"],
     3: ["SJT1", "MAPPING",   "SJT3", "INFERENCE", "SJT2", "ZYTS"],
     4: ["SJT1", "INFERENCE", "SJT3", "MAPPING",   "SJT2", "ZYTS"],
     5: ["SJT2", "MAPPING",   "SJT1", "INFERENCE", "SJT3", "ZYTS"],
     6: ["SJT2", "INFERENCE", "SJT1", "MAPPING",   "SJT3", "ZYTS"],
     7: ["SJT2", "MAPPING",   "SJT3", "INFERENCE", "SJT1", "ZYTS"],
     8: ["SJT2", "INFERENCE", "SJT3", "MAPPING",   "SJT1", "ZYTS"],
     9: ["SJT3", "MAPPING",   "SJT1", "INFERENCE", "SJT2", "ZYTS"],
    10: ["SJT3", "INFERENCE", "SJT1", "MAPPING",   "SJT2", "ZYTS"],
    11: ["SJT3", "MAPPING",   "SJT2", "INFERENCE", "SJT1", "ZYTS"],
    12: ["SJT3", "INFERENCE", "SJT2", "MAPPING",   "SJT1", "ZYTS"]
  };

  // ---- 每个任务对应的页面（相对于网站根目录）和给被试看的名称 ----
  // 三个情境共用同一个页面 sjt/index.html，页面会根据当前步骤自动判断该呈现哪个情境。
  // ZYTS 的页面地址请按实际情况修改（可以是本站的 zyts/index.html，也可以是外部问卷链接）。
  var TASKS = {
    SJT1:      { path: "sjt/index.html",       label: "情境判断任务" },
    SJT2:      { path: "sjt/index.html",       label: "情境判断任务" },
    SJT3:      { path: "sjt/index.html",       label: "情境判断任务" },
    MAPPING:   { path: "mapping/index.html",   label: "灵活映射任务" },
    INFERENCE: { path: "inference/index.html", label: "灵活推理任务" },
    ZYTS:      { path: "zyts/index.html",      label: "问卷" }
  };

  var q = new URLSearchParams(window.location.search);
  var version = parseInt(q.get("version"), 10);
  var step = parseInt(q.get("step"), 10);
  var valid = !!VERSIONS[version] && step >= 0 && step < VERSIONS[version].length;

  // 从子文件夹里的页面（sjt/、mapping/、inference/、zyts/）跳转时 base 用 "../"；从根目录入口页跳转时用 ""
  function buildUrl(taskKey, version, step, subject, base) {
    return (base === undefined ? "../" : base) + TASKS[taskKey].path +
      "?subject=" + encodeURIComponent(subject) +
      "&version=" + version +
      "&step=" + step;
  }

  window.Flow = {
    VERSIONS: VERSIONS,
    TASKS: TASKS,
    valid: valid,
    subject: q.get("subject") || "",
    version: valid ? version : null,
    step: valid ? step : null,

    // 当前页面应该是哪个任务，如 "SJT2"；链接不完整（例如单独测试页面）时返回 null
    currentTask: function () { return valid ? VERSIONS[version][step] : null; },
    // 当前任务是被试做的第几个（1–6）
    position: function () { return valid ? step + 1 : ""; },
    nextTask: function () { return (valid && step + 1 < VERSIONS[version].length) ? VERSIONS[version][step + 1] : null; },
    hasNext: function () { return this.nextTask() !== null; },
    nextLabel: function () { var t = this.nextTask(); return t ? TASKS[t].label : ""; },

    buildUrl: buildUrl,
    nextUrl: function () {
      return this.hasNext() ? buildUrl(this.nextTask(), version, step + 1, this.subject, "../") : null;
    },
    goNext: function () {
      var u = this.nextUrl();
      if (u) { window.location.href = u; }
    }
  };
})();
