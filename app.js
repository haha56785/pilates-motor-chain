const movements = [
  {
    name: "Hundred",
    category: "核心",
    chain: "混合鏈",
    level: "入門",
    breathing: "鼻吸準備；分段吐氣 5 拍，肋骨向內收，保持頸肩放鬆。",
    flow: "呼吸啟動 -> 肋骨收束 -> 腹橫肌 -> 骨盆穩定 -> 四肢拍動。",
    common: "肋骨外翻、頸部前伸、憋氣",
    fix: "降低頭頸高度；手臂縮小拍幅；提醒後頸延長。",
  },
  {
    name: "Roll Up",
    category: "核心",
    chain: "開放鏈",
    level: "基礎",
    breathing: "吸氣延長脊柱；吐氣由胸椎到腰椎逐節捲起，避免甩動。",
    flow: "呼吸 -> 腹部內收 -> 脊柱逐節屈曲 -> 髖屈協助。",
    common: "骨盆後傾不足、頸部前伸、憋氣",
    fix: "膝微彎；手扶大腿；放慢吐氣節奏。",
  },
  {
    name: "Swan Prep",
    category: "拉",
    chain: "開放鏈",
    level: "基礎",
    breathing: "吸氣胸椎延展；吐氣保持下肋收，肩胛向後下滑。",
    flow: "腳背與骨盆接地 -> 腹部托住腰椎 -> 胸椎伸展 -> 頭頂延長。",
    common: "腰椎代償、聳肩、肋骨外翻",
    fix: "縮小高度；先做肩胛設定；提醒胸骨向前不是腰往下折。",
  },
  {
    name: "Bridge",
    category: "腿",
    chain: "閉鎖鏈",
    level: "入門",
    breathing: "吸氣準備；吐氣由尾骨開始捲起，吸氣停留，吐氣逐節放下。",
    flow: "足底三點 -> 腿後側/臀部 -> 骨盆後傾 -> 脊柱逐節離地。",
    common: "膝內夾、腰椎代償、足弓塌陷",
    fix: "膝間夾球；降低高度；提醒腳跟向地面推。",
  },
  {
    name: "Side Kick",
    category: "腿",
    chain: "開放鏈",
    level: "基礎",
    breathing: "吸氣腿前擺；吐氣腿後伸，肋骨與骨盆保持堆疊。",
    flow: "側腰支撐 -> 骨盆穩定 -> 髖關節擺動 -> 腳跟延伸。",
    common: "骨盆前傾、腰椎代償、肋骨外翻",
    fix: "縮小腿擺幅；靠牆對齊；提醒腰側保持長。",
  },
  {
    name: "Plank",
    category: "核心",
    chain: "閉鎖鏈",
    level: "基礎",
    breathing: "吸氣擴張背側肋；吐氣拉長腹部，保持自然呼吸不中斷。",
    flow: "手掌推地 -> 肩胛穩定 -> 肋骨收束 -> 骨盆中立 -> 腳跟後推。",
    common: "聳肩、腰椎代償、憋氣、手腕壓力",
    fix: "改前臂或膝跪；提醒地板推開；縮短停留秒數。",
  },
  {
    name: "Pilates Push Up",
    category: "推",
    chain: "閉鎖鏈",
    level: "進階",
    breathing: "下降吸氣，推起吐氣；吐氣時肋骨收、肩胛穩定。",
    flow: "手掌 -> 前鋸肌/胸推 -> 核心抗伸展 -> 腿後線延伸。",
    common: "聳肩、腰椎代償、手腕壓力",
    fix: "改斜板或膝跪；先練肩胛伏地挺身；減少次數。",
  },
  {
    name: "Rowing Prep",
    category: "拉",
    chain: "開放鏈",
    level: "基礎",
    breathing: "吸氣坐骨紮根；吐氣手肘向後，肩胛滑入後下口袋。",
    flow: "坐骨 -> 核心拉長 -> 肩胛後下 -> 手肘帶動拉。",
    common: "聳肩、肋骨外翻、頸部前伸",
    fix: "降低彈力帶阻力；先練肩胛滑動；提醒胸口寬不挺肋。",
  },
  {
    name: "Swimming Prep",
    category: "整合",
    chain: "開放鏈",
    level: "基礎",
    breathing: "吸氣延長對側手腳；吐氣肋骨收住，骨盆不搖晃。",
    flow: "下腹托住 -> 對側手腳延伸 -> 背側鏈啟動 -> 頭頂與腳尖拉長。",
    common: "腰椎代償、頸部前伸、憋氣",
    fix: "手腳分段練；頭額墊毛巾；縮小抬高幅度。",
  },
  {
    name: "Teaser Prep",
    category: "核心",
    chain: "開放鏈",
    level: "進階",
    breathing: "吸氣延展；吐氣腹部向內上提，腿與脊柱同時找平衡。",
    flow: "呼吸 -> 深層核心 -> 骨盆平衡 -> 髖屈控制 -> 脊柱拉長。",
    common: "骨盆後傾不足、頸部前伸、憋氣",
    fix: "手扶大腿；單腳版本；降低腿高度。",
  },
];

const compensations = {
  "聳肩": {
    cue: "吸氣時肩放寬；吐氣把地板推遠，肩胛往後下口袋滑。",
    fix: "降低手臂高度、減少阻力、先練肩胛設定。",
  },
  "肋骨外翻": {
    cue: "吐氣時下肋像拉上拉鍊，胸骨柔和下沉。",
    fix: "減少動作幅度、回到仰躺呼吸、放慢吐氣。",
  },
  "骨盆前傾": {
    cue: "吐氣讓恥骨和肚臍互相靠近，腰椎保持長。",
    fix: "屈膝、降低腿高度、加強骨盆鐘擺覺察。",
  },
  "骨盆後傾": {
    cue: "吸氣拉長尾骨，吐氣只收下腹不夾死臀部。",
    fix: "手扶骨盆、縮小捲曲幅度、慢速逐節練習。",
  },
  "腰椎代償": {
    cue: "把動作變小，吐氣先穩住肋骨和骨盆再移動四肢。",
    fix: "降低高度、改支撐版本、先找胸椎或髖活動度。",
  },
  "膝內夾": {
    cue: "腳掌三點壓地，膝蓋朝第二腳趾方向推。",
    fix: "彈力圈外推、減少深度、鏡子回饋。",
  },
  "足弓塌陷": {
    cue: "大拇趾根、小趾根、腳跟三點平均壓地。",
    fix: "赤腳找足弓、縮小站姿動作、加足底覺察。",
  },
  "頸部前伸": {
    cue: "後腦勺向遠方拉，視線柔和看膝蓋或地面。",
    fix: "頭部放下、墊毛巾、手托後腦。",
  },
  "憋氣": {
    cue: "先吐氣再動作，動作最費力處用長吐氣完成。",
    fix: "降階、減少停留、用數拍呼吸。",
  },
  "手腕壓力": {
    cue: "指根推地，手掌像吸盤，胸口離開地板。",
    fix: "改拳/前臂/斜板，檢查肩在手腕正上方。",
  },
};

const storageKey = "pilates-motor-chain-records";
const $ = (selector) => document.querySelector(selector);

const state = {
  records: JSON.parse(localStorage.getItem(storageKey) || "[]"),
};

function today() {
  return new Date().toISOString().slice(0, 10);
}

function save() {
  localStorage.setItem(storageKey, JSON.stringify(state.records));
}

function movementByName(name) {
  return movements.find((movement) => movement.name === name) || movements[0];
}

function populateSelects() {
  $("#movementSelect").innerHTML = movements
    .map((movement) => `<option value="${movement.name}">${movement.name}</option>`)
    .join("");
  $("#compSelect").innerHTML = Object.keys(compensations)
    .map((name) => `<option value="${name}">${name}</option>`)
    .join("");
  $("#dateInput").value = today();
}

function updateCues() {
  const movement = movementByName($("#movementSelect").value);
  const comp = compensations[$("#compSelect").value];

  $("#selectedCategory").textContent = movement.category;
  $("#chainBadge").textContent = movement.chain;
  $("#breathingCue").textContent = movement.breathing;
  $("#flowCue").textContent = movement.flow;
  $("#compCue").textContent = comp.cue;
  $("#fixCue").textContent = comp.fix;
}

function renderCards() {
  const filter = $("#categoryFilter").value;
  const filtered = filter === "全部" ? movements : movements.filter((item) => item.category === filter);

  $("#movementCards").innerHTML = filtered
    .map(
      (movement) => `
        <article class="movement-card">
          <strong>${movement.name}</strong>
          <div class="tag-row">
            <span class="tag">${movement.category}</span>
            <span class="tag">${movement.chain}</span>
            <span class="tag">${movement.level}</span>
          </div>
          <p>${movement.flow}</p>
          <p>常見代償：${movement.common}</p>
        </article>
      `,
    )
    .join("");
}

function renderRecords() {
  const filter = $("#filterSelect").value;
  const records = filter === "全部" ? state.records : state.records.filter((record) => record.status === filter);

  if (records.length === 0) {
    $("#recordsBody").innerHTML = `<tr><td class="empty-row" colspan="9">目前沒有紀錄</td></tr>`;
  } else {
    $("#recordsBody").innerHTML = records
      .map((record) => {
        const originalIndex = state.records.findIndex((item) => item.id === record.id);
        return `
          <tr>
            <td>${record.date}</td>
            <td>${record.student}</td>
            <td>${record.movement}</td>
            <td>${record.category}</td>
            <td>${record.compensation}</td>
            <td>${record.flowScore}</td>
            <td>${record.status}</td>
            <td>${record.compCue}</td>
            <td><button class="mini-btn" data-delete="${originalIndex}" type="button">刪除</button></td>
          </tr>
        `;
      })
      .join("");
  }

  const total = state.records.length;
  const warning = state.records.filter((record) => record.status === "需提醒").length;
  const breathIssue = state.records.filter((record) => record.breath !== "順").length;
  const avg = total
    ? (state.records.reduce((sum, record) => sum + Number(record.flowScore || 0), 0) / total).toFixed(1)
    : "0";

  $("#totalCount").textContent = total;
  $("#warningCount").textContent = warning;
  $("#avgFlow").textContent = avg;
  $("#breathIssue").textContent = breathIssue;
}

function addRecord(event) {
  event.preventDefault();
  const movement = movementByName($("#movementSelect").value);
  const compName = $("#compSelect").value;
  const comp = compensations[compName];
  const breath = $("#breathSelect").value;

  state.records.unshift({
    id: crypto.randomUUID(),
    date: $("#dateInput").value,
    student: $("#studentInput").value.trim(),
    movement: movement.name,
    category: movement.category,
    chain: movement.chain,
    sets: $("#setsInput").value.trim(),
    breath,
    compensation: compName,
    flowScore: $("#flowScore").value,
    compCue: comp.cue,
    fix: comp.fix,
    mediaUrl: $("#mediaInput").value.trim(),
    status: breath === "順" ? $("#statusSelect").value : "需提醒",
  });

  save();
  renderRecords();
  $("#entryForm").reset();
  $("#dateInput").value = today();
  $("#flowScore").value = 3;
  $("#flowReadout").textContent = "3";
  updateCues();
}

function exportCsv() {
  const headers = ["日期", "學生", "動作", "分類", "動力鏈", "組數/次數", "呼吸", "代償", "流向自評", "狀態", "提醒", "調整", "媒體網址"];
  const rows = state.records.map((record) => [
    record.date,
    record.student,
    record.movement,
    record.category,
    record.chain,
    record.sets,
    record.breath,
    record.compensation,
    record.flowScore,
    record.status,
    record.compCue,
    record.fix,
    record.mediaUrl,
  ]);
  const csv = [headers, ...rows]
    .map((row) => row.map((cell) => `"${String(cell ?? "").replaceAll('"', '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([`\ufeff${csv}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "皮拉提斯動力鏈學生紀錄.csv";
  link.click();
  URL.revokeObjectURL(url);
}

function bindEvents() {
  $("#movementSelect").addEventListener("change", updateCues);
  $("#compSelect").addEventListener("change", updateCues);
  $("#flowScore").addEventListener("input", (event) => {
    $("#flowReadout").textContent = event.target.value;
  });
  $("#entryForm").addEventListener("submit", addRecord);
  $("#filterSelect").addEventListener("change", renderRecords);
  $("#categoryFilter").addEventListener("change", renderCards);
  $("#exportBtn").addEventListener("click", exportCsv);
  $("#resetBtn").addEventListener("click", () => {
    if (!confirm("確定清空所有紀錄？")) return;
    state.records = [];
    save();
    renderRecords();
  });
  $("#recordsBody").addEventListener("click", (event) => {
    const button = event.target.closest("[data-delete]");
    if (!button) return;
    state.records.splice(Number(button.dataset.delete), 1);
    save();
    renderRecords();
  });
}

populateSelects();
bindEvents();
updateCues();
renderCards();
renderRecords();
