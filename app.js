const moods = [
  {
    id: "bright",
    name: "最高",
    description: "このまま行こう！",
    tone: "#ef6b63",
    icon: "😀",
    messages: [
      "いい流れが来ています。今日はその軽さを少しだけ形にしよう。",
      "気分が明るい日は、未来の自分に小さな贈り物を残せます。"
    ],
    quotes: [
      {
        text: "いい日は、未来の自分に手紙を書ける日。",
        source: "Mood Spark"
      },
      {
        text: "勢いは使い切るものではなく、育てていくもの。",
        source: "Mood Spark"
      }
    ],
    missions: [
      "今日の自分が褒められたいことを1つメモする。",
      "後回しにしていた小さな用事を1つだけ終わらせる。",
      "好きな曲を1曲流して、最初の30秒で体をほぐす。"
    ]
  },
  {
    id: "steady",
    name: "まあまあ",
    description: "穏やかに進もう",
    tone: "#3fb99f",
    icon: "🙂",
    messages: [
      "派手じゃなくて大丈夫。安定している日は、静かに強いです。",
      "今日は積み上げ向きの日。小さく始めれば十分です。"
    ],
    quotes: [
      {
        text: "静かな前進は、あとからちゃんと景色を変える。",
        source: "Mood Spark"
      },
      {
        text: "今日の一歩は、目立たなくても道になる。",
        source: "Mood Spark"
      }
    ],
    missions: [
      "今いちばん簡単に片づくことを1つ選んで着手する。",
      "机か画面の見える範囲を3分だけ整える。",
      "今日やることを1つだけ短い言葉で決める。"
    ]
  },
  {
    id: "tired",
    name: "疲れた",
    description: "回復を優先しよう",
    tone: "#52a8d8",
    icon: "😮‍💨",
    messages: [
      "まずは肩の力を少し抜こう。進む前に戻る力を作っていい。",
      "疲れている自分を責めなくて大丈夫。今日はやさしい一歩でいこう。"
    ],
    quotes: [
      {
        text: "休むことは、止まることではなく戻ってくる準備。",
        source: "Mood Spark"
      },
      {
        text: "やさしく整えた一日は、明日の力を少し残してくれる。",
        source: "Mood Spark"
      }
    ],
    missions: [
      "水を一口飲んで、深呼吸を3回する。",
      "首と肩をゆっくり10秒ずつ回す。",
      "通知を1つだけ閉じて、目を20秒休ませる。"
    ]
  },
  {
    id: "uneasy",
    name: "不安",
    description: "少しずつ進もう",
    tone: "#8d7ad8",
    icon: "🫤",
    messages: [
      "全部決めなくていい。次の一歩だけなら、今の自分にも選べます。",
      "不安は情報を集めたがっているサイン。小さく見える化しよう。"
    ],
    quotes: [
      {
        text: "遠くまで見えない日は、足元を明るくすればいい。",
        source: "Mood Spark"
      },
      {
        text: "不安の中でも、次の一手だけは小さく選べる。",
        source: "Mood Spark"
      }
    ],
    missions: [
      "気になっていることを1行だけ書き出す。",
      "今コントロールできることを1つだけ丸で囲むつもりで選ぶ。",
      "3分タイマーを想像して、最初の動作だけ決める。"
    ]
  },
  {
    id: "low",
    name: "落ち込み",
    description: "自分を責めずに行こう",
    tone: "#d96c97",
    icon: "😞",
    messages: [
      "今日は大きく変えなくていい。自分を雑に扱わないことが一歩です。",
      "沈んでいる日にも、できることは小さく残っています。そこからでいい。"
    ],
    quotes: [
      {
        text: "暗い日にも、自分を見捨てないという明るさがある。",
        source: "Mood Spark"
      },
      {
        text: "戻る速さより、戻ろうとするやさしさを大事にする。",
        source: "Mood Spark"
      }
    ],
    missions: [
      "自分に言いすぎている言葉を1つ、少しやわらかく言い換える。",
      "部屋の中で触れて気持ちいいものを1つ見つける。",
      "今日できていることを、どんなに小さくても1つ認める。"
    ]
  },
  {
    id: "focus",
    name: "集中したい",
    description: "集中の入り口へ🔥",
    tone: "#f0c84b",
    icon: "😎",
    messages: [
      "3分だけ、目の前のことに入ろう。始めるための助走は短くていい。",
      "集中は気合いより入口づくり。最初の一手を軽くしよう。"
    ],
    quotes: [
      {
        text: "集中は長い時間ではなく、最初の扉を開けることから始まる。",
        source: "Mood Spark"
      },
      {
        text: "ひとつに決めた瞬間、世界は少し静かになる。",
        source: "Mood Spark"
      }
    ],
    missions: [
      "やることを1つに絞り、最初の動作だけ始める。",
      "画面上の不要なタブを1つ閉じる。",
      "3分だけ触るつもりで、必要なファイルや道具を開く。"
    ]
  }
];

const storageKey = "mood-spark-history";
const diaryKey = "mood-spark-diary";
const dailyQuotes = moods.flatMap((mood) => mood.quotes.map((quote) => ({ ...quote, moodName: mood.name })));
let selectedMood = null;
let missionIndex = 0;
let calendarDate = new Date();
let selectedCalendarKey = todayKey();

const moodGrid = document.querySelector("#moodGrid");
const homePanel = document.querySelector("#homePanel");
const sparkPanel = document.querySelector("#sparkPanel");
const completePanel = document.querySelector("#completePanel");
const selectedMoodLabel = document.querySelector("#selectedMoodLabel");
const sparkMessage = document.querySelector("#sparkMessage");
const sparkToken = document.querySelector("#sparkToken");
const missionText = document.querySelector("#missionText");
const homeQuoteText = document.querySelector("#homeQuoteText");
const homeQuoteSource = document.querySelector("#homeQuoteSource");
const quoteText = document.querySelector("#quoteText");
const quoteSource = document.querySelector("#quoteSource");
const completeCopy = document.querySelector("#completeCopy");
const historyList = document.querySelector("#historyList");
const diaryInput = document.querySelector("#diaryInput");
const diaryStatus = document.querySelector("#diaryStatus");
const calendarTitle = document.querySelector("#calendarTitle");
const calendarGrid = document.querySelector("#calendarGrid");
const calendarDetail = document.querySelector("#calendarDetail");

function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) ?? [];
  } catch {
    return [];
  }
}

function saveHistory(history) {
  localStorage.setItem(storageKey, JSON.stringify(history));
}

function getDiary() {
  try {
    return JSON.parse(localStorage.getItem(diaryKey)) ?? {};
  } catch {
    return {};
  }
}

function saveDiaryEntries(entries) {
  localStorage.setItem(diaryKey, JSON.stringify(entries));
}

function todayKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function dateKeyFromParts(year, monthIndex, day) {
  const month = String(monthIndex + 1).padStart(2, "0");
  const date = String(day).padStart(2, "0");
  return `${year}-${month}-${date}`;
}

function formatDate(dateKey) {
  const date = new Date(`${dateKey}T00:00:00`);
  return new Intl.DateTimeFormat("ja-JP", {
    month: "numeric",
    day: "numeric",
    weekday: "short"
  }).format(date);
}

function pickIndex(length, offset = 0) {
  const seed = todayKey()
    .split("")
    .reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return (seed + offset) % length;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };
    return entities[char];
  });
}

function renderHomeQuote() {
  const quote = dailyQuotes[pickIndex(dailyQuotes.length)];

  homeQuoteText.textContent = quote.text;
  homeQuoteSource.textContent = `Mood Spark / ${quote.moodName}`;
}

function renderDiary() {
  const diary = getDiary();
  const note = diary[todayKey()] ?? "";

  diaryInput.value = note;
  diaryStatus.textContent = note ? "今日のメモを保存済みです。" : "180文字まで保存できます。";
}

function renderMoods() {
  moodGrid.innerHTML = moods
    .map(
      (mood) => `
        <button class="mood-card" style="--tone: ${mood.tone}" data-mood="${mood.id}" type="button">
          <span class="mood-icon" aria-hidden="true">${mood.icon}</span>
          <span>
            <span class="mood-name">${mood.name}</span>
            <span class="mood-description">${mood.description}</span>
          </span>
        </button>
      `
    )
    .join("");
}

function renderSpark() {
  if (!selectedMood) return;

  const message = selectedMood.messages[pickIndex(selectedMood.messages.length)];
  const mission = selectedMood.missions[missionIndex % selectedMood.missions.length];
  const quote = selectedMood.quotes[missionIndex % selectedMood.quotes.length];

  selectedMoodLabel.textContent = `Today's Spark / ${selectedMood.name}`;
  sparkMessage.textContent = message;
  missionText.textContent = mission;
  quoteText.textContent = quote.text;
  quoteSource.textContent = quote.source;
  sparkPanel.style.setProperty("--tone", selectedMood.tone);
  completePanel.style.setProperty("--tone", selectedMood.tone);
  sparkToken.style.setProperty("--tone", selectedMood.tone);

  homePanel.classList.add("is-hidden");
  completePanel.classList.add("is-hidden");
  sparkPanel.classList.remove("is-hidden");
}

function renderHistory() {
  const history = getHistory().slice(0, 7);

  if (history.length === 0) {
    historyList.innerHTML = '<p class="empty-history">まだ記録はありません。今日の気分から始めましょう。</p>';
    return;
  }

  historyList.innerHTML = history
    .map(
      (entry) => `
        <article class="history-item" style="--tone: ${entry.tone}">
          <div>
            <p class="history-title">${formatDate(entry.date)} / ${entry.moodName}</p>
            <p class="history-meta">${entry.mission}</p>
            ${entry.note ? `<p class="history-note">${escapeHtml(entry.note)}</p>` : ""}
          </div>
          <span class="history-swatch" aria-hidden="true"></span>
        </article>
      `
    )
    .join("");
}

function renderCalendar() {
  const historyByDate = new Map(getHistory().map((entry) => [entry.date, entry]));
  const year = calendarDate.getFullYear();
  const monthIndex = calendarDate.getMonth();
  const firstDay = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const weekdays = ["日", "月", "火", "水", "木", "金", "土"];
  const today = todayKey();

  calendarTitle.textContent = new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "long"
  }).format(calendarDate);

  const weekdayCells = weekdays.map((day) => `<div class="calendar-weekday">${day}</div>`);
  const blankCells = Array.from({ length: firstDay }, () => '<div class="calendar-blank" aria-hidden="true"></div>');
  const dayCells = Array.from({ length: daysInMonth }, (_, index) => {
    const day = index + 1;
    const key = dateKeyFromParts(year, monthIndex, day);
    const entry = historyByDate.get(key);
    const classes = ["calendar-day", entry ? "has-entry" : "", key === today ? "is-today" : ""]
      .filter(Boolean)
      .join(" ");
    const label = entry ? `${day}日 ${entry.moodName} ${entry.mission}` : `${day}日 記録なし`;

    return `
      <button
        class="${classes}"
        style="--tone: ${entry?.tone ?? "#ffffff"}"
        title="${escapeHtml(label)}"
        aria-label="${escapeHtml(label)}"
        data-date="${key}"
        type="button"
      >${day}</button>
    `;
  });

  calendarGrid.innerHTML = [...weekdayCells, ...blankCells, ...dayCells].join("");
  renderCalendarDetail(selectedCalendarKey);
}

function renderCalendarDetail(dateKey) {
  const entry = getHistory().find((item) => item.date === dateKey);
  const diary = getDiary();
  const note = entry?.note ?? diary[dateKey] ?? "";
  const dateLabel = formatDate(dateKey);

  if (!entry && !note) {
    calendarDetail.innerHTML = `
      <p class="calendar-detail-date">${dateLabel}</p>
      <p class="calendar-detail-note">この日の記録はまだありません。</p>
    `;
    return;
  }

  calendarDetail.innerHTML = `
    <p class="calendar-detail-date">${dateLabel}</p>
    ${entry ? `<p class="calendar-detail-mood">${escapeHtml(entry.moodName)} / ${escapeHtml(entry.mission)}</p>` : ""}
    <p class="calendar-detail-note">${note ? escapeHtml(note) : "メモはまだありません。"}</p>
  `;
}

function completeMission() {
  if (!selectedMood) return;

  const entry = {
    date: todayKey(),
    moodId: selectedMood.id,
    moodName: selectedMood.name,
    tone: selectedMood.tone,
    mission: selectedMood.missions[missionIndex % selectedMood.missions.length],
    note: diaryInput.value.trim()
  };
  const history = getHistory().filter((item) => item.date !== entry.date);

  saveHistory([entry, ...history]);
  completeCopy.textContent = `${entry.mission} その小さな完了、ちゃんと今日の力になっています。`;

  sparkPanel.classList.add("is-hidden");
  completePanel.classList.remove("is-hidden");
  renderCalendar();
  renderHistory();
}

function resetToday() {
  const history = getHistory().filter((item) => item.date !== todayKey());
  const diary = getDiary();
  delete diary[todayKey()];
  saveHistory(history);
  saveDiaryEntries(diary);
  showHome();
  renderDiary();
  renderCalendar();
  renderHistory();
}

function showHome() {
  selectedMood = null;
  missionIndex = 0;
  sparkPanel.classList.add("is-hidden");
  completePanel.classList.add("is-hidden");
  homePanel.classList.remove("is-hidden");
}

function saveDiary() {
  const diary = getDiary();
  const note = diaryInput.value.trim();
  const history = getHistory();
  const todayEntry = history.find((entry) => entry.date === todayKey());

  if (note) {
    diary[todayKey()] = note;
  } else {
    delete diary[todayKey()];
  }

  if (todayEntry) {
    todayEntry.note = note;
    saveHistory(history);
    renderCalendar();
    renderHistory();
  }

  saveDiaryEntries(diary);
  diaryStatus.textContent = note ? "保存しました。" : "今日のメモを空にしました。";
}

moodGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-mood]");
  if (!button) return;

  selectedMood = moods.find((mood) => mood.id === button.dataset.mood);
  missionIndex = pickIndex(selectedMood.missions.length);
  renderSpark();
});

document.querySelector("#changeSpark").addEventListener("click", () => {
  missionIndex += 1;
  renderSpark();
});

document.querySelector("#completeMission").addEventListener("click", completeMission);
document.querySelector("#backHome").addEventListener("click", showHome);
document.querySelector("#resetToday").addEventListener("click", resetToday);
document.querySelector("#saveDiary").addEventListener("click", saveDiary);
document.querySelector("#prevMonth").addEventListener("click", () => {
  calendarDate = new Date(calendarDate.getFullYear(), calendarDate.getMonth() - 1, 1);
  renderCalendar();
});
document.querySelector("#nextMonth").addEventListener("click", () => {
  calendarDate = new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 1);
  renderCalendar();
});
calendarGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-date]");
  if (!button) return;

  selectedCalendarKey = button.dataset.date;
  renderCalendarDetail(selectedCalendarKey);
});

renderHomeQuote();
renderMoods();
renderDiary();
renderCalendar();
renderHistory();
