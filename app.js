(() => {
  "use strict";

  const STORAGE_KEY = "saiwaicho_bus_guide_state_v2";

  /**
   * 国際興業バス公式データ（2026年6月1日改正）
   * ※遅れ時間・リアルタイム到着予測は公式APIが一般公開されていないため、
   *   推測値や架空の数値は一切生成せず「未確認」「—」と表示し公式ページへ案内します。
   */
  const BUS_STOP = {
    id: "00020165",
    name: "幸町三丁目交差点",
    operator: "国際興業バス",
    coursesUrl: "https://transfer-cloud.navitime.biz/5931bus/courses?busstop=00020165",
    poleMapUrl: "https://transfer-cloud.navitime.biz/5931bus/courses?busstop=00020165#pole-map",
    platforms: {
      "3": {
        number: "3",
        label: "3番のりば",
        heading: "朝13 朝霞駅南口行き",
        routeName: "朝13 朝霞駅南口（緑ヶ丘から）",
        approachingUrl:
          "https://transfer-cloud.navitime.biz/5931bus/approachings?departure-busstop=00020165&pole=000000000420",
        timetableUrl:
          "https://transfer-cloud.navitime.biz/5931bus/courses/timetables?busstop=00020165&course-sequence=0001000409-6",
        timetable: {
          weekday: [
            "06:12", "06:27", "06:41", "06:54",
            "07:07", "07:20", "07:34", "07:49",
            "08:04", "08:19", "08:37", "08:57",
            "09:17", "09:37",
            "10:07", "10:37",
            "11:07", "11:37",
            "12:07", "12:37",
            "13:07", "13:37"
          ],
          saturday: [
            "06:40",
            "07:17", "07:45",
            "08:12", "08:39",
            "09:07", "09:37",
            "10:07", "10:37",
            "11:07", "11:37",
            "12:07", "12:37",
            "13:07", "13:37"
          ],
          holiday: [
            "06:40",
            "07:17", "07:45",
            "08:12", "08:39",
            "09:07", "09:37",
            "10:07", "10:37",
            "11:07", "11:37",
            "12:07", "12:37",
            "13:07", "13:37"
          ]
        },
        stops: [
          { name: "朝霞駅南口", id: "00021312", offset: -7, isBoarding: false, compact: false },
          { name: "朝霞市役所", id: "00021311", offset: -6, isBoarding: false, compact: false },
          { name: "旭通り", id: "00021310", offset: -5, isBoarding: false, compact: true },
          { name: "青葉台公園", id: "00020168", offset: -4, isBoarding: false, compact: true },
          { name: "緑ヶ丘", id: "00020169", offset: -2, isBoarding: false, compact: true },
          { name: "幸町三丁目交差点", id: "00020165", offset: 0, isBoarding: true, compact: true },
          { name: "膝折坂下", id: "00020166", offset: 1, isBoarding: false, compact: false },
          { name: "膝折団地入口", id: "00020167", offset: 2, isBoarding: false, compact: false },
          { name: "末無川", id: "00021307", offset: 3, isBoarding: false, compact: false },
          { name: "膝折町一丁目", id: "00021354", offset: 4, isBoarding: false, compact: false },
          { name: "幸町一丁目（朝霞市）", id: "00021308", offset: 5, isBoarding: false, compact: false },
          { name: "桜ヶ丘（朝霞市）", id: "00021309", offset: 6, isBoarding: false, compact: false },
          { name: "旭通り", id: "00021310", offset: 7, isBoarding: false, compact: false },
          { name: "朝霞市役所", id: "00021311", offset: 7, isBoarding: false, compact: false },
          {
            name: "朝霞駅南口（終点）",
            id: "00021312",
            offset: 13,
            offsetByTime: { "06:12": 12 },
            isBoarding: false,
            compact: false
          }
        ]
      },
      "4": {
        number: "4",
        label: "4番のりば",
        heading: "朝13 緑ヶ丘経由 朝霞駅南口行き",
        routeName: "朝13 緑ヶ丘経由 朝霞駅南口",
        approachingUrl:
          "https://transfer-cloud.navitime.biz/5931bus/approachings?departure-busstop=00020165&pole=000000000421",
        timetableUrl:
          "https://transfer-cloud.navitime.biz/5931bus/courses/timetables?busstop=00020165&course-sequence=0001000255-10",
        timetable: {
          weekday: [
            "14:40",
            "15:10", "15:40",
            "16:10", "16:40",
            "17:10", "17:30", "17:50",
            "18:10", "18:30", "18:45",
            "19:05", "19:25", "19:45",
            "20:05", "20:30", "20:55",
            "21:24", "21:54"
          ],
          saturday: [
            "14:10", "14:40",
            "15:10", "15:40",
            "16:10", "16:40",
            "17:10", "17:40",
            "18:10", "18:40",
            "19:10", "19:40",
            "20:10", "20:40",
            "21:09"
          ],
          holiday: [
            "14:10", "14:40",
            "15:10", "15:40",
            "16:10", "16:40",
            "17:10", "17:40",
            "18:10", "18:40",
            "19:10", "19:40",
            "20:10", "20:40",
            "21:09"
          ]
        },
        stops: [
          { name: "朝霞駅南口", id: "00021312", offset: -10, offsetByTime: { "21:54": -9 }, isBoarding: false, compact: false },
          { name: "朝霞市役所", id: "00021311", offset: -9, offsetByTime: { "21:54": -8 }, isBoarding: false, compact: false },
          { name: "旭通り", id: "00021310", offset: -8, offsetByTime: { "21:54": -7 }, isBoarding: false, compact: false },
          { name: "桜ヶ丘（朝霞市）", id: "00021309", offset: -7, offsetByTime: { "21:54": -6 }, isBoarding: false, compact: false },
          { name: "幸町一丁目（朝霞市）", id: "00021308", offset: -6, offsetByTime: { "21:54": -5 }, isBoarding: false, compact: false },
          { name: "膝折町一丁目", id: "00021354", offset: -5, offsetByTime: { "21:54": -4 }, isBoarding: false, compact: false },
          { name: "末無川", id: "00021307", offset: -4, offsetByTime: { "21:54": -3 }, isBoarding: false, compact: true },
          { name: "膝折団地入口", id: "00020167", offset: -3, offsetByTime: { "21:54": -2 }, isBoarding: false, compact: true },
          { name: "膝折坂下", id: "00020166", offset: -1, isBoarding: false, compact: true },
          { name: "幸町三丁目交差点", id: "00020165", offset: 0, isBoarding: true, compact: true },
          { name: "緑ヶ丘", id: "00020169", offset: 1, isBoarding: false, compact: false },
          { name: "青葉台公園", id: "00020168", offset: 2, isBoarding: false, compact: false },
          { name: "旭通り", id: "00021310", offset: 3, isBoarding: false, compact: false },
          { name: "朝霞市役所", id: "00021311", offset: 3, isBoarding: false, compact: false },
          { name: "朝霞駅南口（終点）", id: "00021312", offset: 10, isBoarding: false, compact: false }
        ]
      }
    }
  };

  const WEEKDAY_NAMES = ["日", "月", "火", "水", "木", "金", "土"];
  const SCHEDULE_LABELS = {
    weekday: "平日ダイヤ",
    saturday: "土曜ダイヤ",
    holiday: "日曜・祝日ダイヤ"
  };

  let state = loadState();
  let selectedBusTime = null;
  let showAllStops = false;
  let scheduleOverride = "auto";
  let deferredInstallPrompt = null;
  let toastTimer = null;

  const el = {
    platformPillBadge: document.getElementById("platform-pill-badge"),
    routeHeading: document.getElementById("route-heading"),
    dateScheduleLine: document.getElementById("date-schedule-line"),
    refreshBtn: document.getElementById("refresh-btn"),
    stopFavoriteBtn: document.getElementById("stop-favorite-btn"),
    stopFavoriteStar: document.getElementById("stop-favorite-star"),
    tab3: document.getElementById("tab-platform-3"),
    tab4: document.getElementById("tab-platform-4"),
    tabFav3: document.getElementById("tab-fav-3"),
    tabFav4: document.getElementById("tab-fav-4"),
    scheduleOverrideSelect: document.getElementById("schedule-override-select"),
    busPillsRow: document.getElementById("bus-pills-row"),
    upcomingEmptyMsg: document.getElementById("upcoming-empty-msg"),
    statusCaption: document.getElementById("status-caption"),
    offlinePill: document.getElementById("offline-pill"),
    liveClock: document.getElementById("live-clock"),
    selectedScheduledLabel: document.getElementById("selected-scheduled-label"),
    countdownMinutes: document.getElementById("countdown-minutes"),
    countdownNote: document.getElementById("countdown-note"),
    linkApproachingInline: document.getElementById("link-approaching-inline"),
    linkApproaching: document.getElementById("link-approaching"),
    linkTimetable: document.getElementById("link-timetable"),
    timelineTimetableLink: document.getElementById("timeline-timetable-link"),
    stopsTimelineList: document.getElementById("stops-timeline-list"),
    toggleAllStopsBtn: document.getElementById("toggle-all-stops-btn"),
    platformFavoriteBtn: document.getElementById("platform-favorite-btn"),
    platformFavoriteLabel: document.getElementById("platform-favorite-label"),
    setDefaultBtn: document.getElementById("set-default-btn"),
    setDefaultLabel: document.getElementById("set-default-label"),
    favoritesCount: document.getElementById("favorites-count"),
    favoritesEmpty: document.getElementById("favorites-empty"),
    favoritesList: document.getElementById("favorites-list"),
    startupModeSelect: document.getElementById("startup-mode-select"),
    fullTimetableSummaryLabel: document.getElementById("full-timetable-summary-label"),
    fullTimetableGrid: document.getElementById("full-timetable-grid"),
    pwaStatusBadge: document.getElementById("pwa-status-badge"),
    installActionArea: document.getElementById("install-action-area"),
    pwaInstallBtn: document.getElementById("pwa-install-btn"),
    protocolWarning: document.getElementById("protocol-warning"),
    toast: document.getElementById("toast")
  };

  function getAutoPlatformByTime(now = new Date()) {
    return now.getHours() >= 14 ? "4" : "3";
  }

  function loadState() {
    const defaults = {
      selectedPlatform: getAutoPlatformByTime(),
      startupMode: "auto",
      stopFavorite: false,
      favoritePlatforms: []
    };
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return defaults;
      }
      const parsed = JSON.parse(raw);
      const startupMode = ["auto", "last", "3", "4"].includes(parsed.startupMode)
        ? parsed.startupMode
        : "auto";
      const savedPlatform = ["3", "4"].includes(parsed.selectedPlatform)
        ? parsed.selectedPlatform
        : "3";
      let initialPlatform = savedPlatform;
      if (startupMode === "auto") {
        initialPlatform = getAutoPlatformByTime();
      } else if (startupMode === "3" || startupMode === "4") {
        initialPlatform = startupMode;
      }
      const favoritePlatforms = Array.isArray(parsed.favoritePlatforms)
        ? parsed.favoritePlatforms.filter((p) => p === "3" || p === "4")
        : [];
      return {
        selectedPlatform: initialPlatform,
        startupMode,
        stopFavorite: Boolean(parsed.stopFavorite),
        favoritePlatforms: Array.from(new Set(favoritePlatforms))
      };
    } catch (_error) {
      return defaults;
    }
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_error) {
      // 保存不可環境ではスキップ
    }
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function timeToMinutes(hhmm) {
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
  }

  function addMinutesToTime(hhmm, offsetMinutes) {
    const total = timeToMinutes(hhmm) + offsetMinutes;
    const h = Math.floor(((total % 1440) + 1440) % 1440 / 60);
    const m = ((total % 60) + 60) % 60;
    return `${pad2(h)}:${pad2(m)}`;
  }

  // 日本の主な祝日判定（2026〜2030年対応）
  function isJapaneseHoliday(date) {
    const y = date.getFullYear();
    const m = date.getMonth() + 1;
    const d = date.getDate();
    const dow = date.getDay();

    const nthMonday = (month, nth) => {
      if (m !== month || dow !== 1) return false;
      return Math.ceil(d / 7) === nth;
    };

    const vernalDay = Math.floor(20.8431 + 0.242194 * (y - 1980) - Math.floor((y - 1980) / 4));
    const autumnDay = Math.floor(23.2488 + 0.242194 * (y - 1980) - Math.floor((y - 1980) / 4));

    const isBaseHoliday = (checkDate) => {
      const cy = checkDate.getFullYear();
      const cm = checkDate.getMonth() + 1;
      const cd = checkDate.getDate();
      const cdow = checkDate.getDay();
      const cNthMon = (month, nth) => cm === month && cdow === 1 && Math.ceil(cd / 7) === nth;

      if (cm === 1 && cd === 1) return true; // 元日
      if (cNthMon(1, 2)) return true; // 成人の日
      if (cm === 2 && cd === 11) return true; // 建国記念の日
      if (cm === 2 && cd === 23) return true; // 天皇誕生日
      if (cm === 3 && cd === vernalDay) return true; // 春分の日
      if (cm === 4 && cd === 29) return true; // 昭和の日
      if (cm === 5 && (cd === 3 || cd === 4 || cd === 5)) return true; // 憲法記念日・みどりの日・こどもの日
      if (cNthMon(7, 3)) return true; // 海の日
      if (cm === 8 && cd === 11) return true; // 山の日
      if (cNthMon(9, 3)) return true; // 敬老の日
      if (cm === 9 && cd === autumnDay) return true; // 秋分の日
      if (cNthMon(10, 2)) return true; // スポーツの日
      if (cm === 11 && (cd === 3 || cd === 23)) return true; // 文化の日・勤労感謝の日
      return false;
    };

    if (isBaseHoliday(date)) return true;

    // 振替休日判定（直前の連続祝日に日曜が含まれる場合）
    if (dow >= 1) {
      for (let back = 1; back <= 4; back += 1) {
        const prev = new Date(y, m - 1, d - back);
        if (!isBaseHoliday(prev)) break;
        if (prev.getDay() === 0) return true;
      }
    }

    // 国民の休日（敬老の日と秋分の日に挟まれた日など）
    const yesterday = new Date(y, m - 1, d - 1);
    const tomorrow = new Date(y, m - 1, d + 1);
    if (isBaseHoliday(yesterday) && isBaseHoliday(tomorrow)) return true;

    void nthMonday;
    return false;
  }

  function getScheduleType(now = new Date()) {
    if (scheduleOverride !== "auto") {
      return scheduleOverride;
    }
    const dow = now.getDay();
    if (dow === 0 || isJapaneseHoliday(now)) {
      return "holiday";
    }
    if (dow === 6) {
      return "saturday";
    }
    return "weekday";
  }

  function isYearEndSpecialPeriod(now = new Date()) {
    const m = now.getMonth() + 1;
    const d = now.getDate();
    return (m === 12 && d >= 29) || (m === 1 && d <= 3);
  }

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.hidden = false;
    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, 2400);
  }

  function getUpcomingTrips(times, now = new Date()) {
    const nowTotalSeconds = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    return times.filter((t) => timeToMinutes(t) * 60 >= nowTotalSeconds - 30);
  }

  function renderHeaderAndClock(now = new Date()) {
    const platform = BUS_STOP.platforms[state.selectedPlatform];
    const scheduleType = getScheduleType(now);
    const month = now.getMonth() + 1;
    const day = now.getDate();
    const dowName = WEEKDAY_NAMES[now.getDay()];

    el.platformPillBadge.textContent = platform.label;
    el.routeHeading.textContent = platform.heading;
    el.dateScheduleLine.textContent = `${month}月${day}日（${dowName}）・${SCHEDULE_LABELS[scheduleType]}`;
    el.liveClock.textContent = `${pad2(now.getHours())}:${pad2(now.getMinutes())}:${pad2(now.getSeconds())}`;

    el.stopFavoriteBtn.setAttribute("aria-pressed", String(state.stopFavorite));
    el.stopFavoriteStar.textContent = state.stopFavorite ? "★" : "☆";

    const is3 = state.selectedPlatform === "3";
    el.tab3.classList.toggle("is-active", is3);
    el.tab4.classList.toggle("is-active", !is3);
    el.tab3.setAttribute("aria-selected", String(is3));
    el.tab4.setAttribute("aria-selected", String(!is3));
    el.tabFav3.textContent = state.favoritePlatforms.includes("3") ? "★" : "";
    el.tabFav4.textContent = state.favoritePlatforms.includes("4") ? "★" : "";

    el.linkApproachingInline.href = platform.approachingUrl;
    el.linkApproaching.href = platform.approachingUrl;
    el.linkTimetable.href = platform.timetableUrl;
    el.timelineTimetableLink.href = platform.timetableUrl;
  }

  function renderUpcomingAndStatus(now = new Date()) {
    const platform = BUS_STOP.platforms[state.selectedPlatform];
    const scheduleType = getScheduleType(now);
    const allTimes = platform.timetable[scheduleType];
    const upcoming = getUpcomingTrips(allTimes, now);

    if (!selectedBusTime || !allTimes.includes(selectedBusTime)) {
      selectedBusTime = upcoming[0] || allTimes[0] || null;
    }

    // 上部3つの便ピル（次の3便を表示。もし選択便が3便以降ならそれも分かるようにする）
    let pills = upcoming.slice(0, 3);
    if (selectedBusTime && !pills.includes(selectedBusTime)) {
      pills = [selectedBusTime, ...upcoming.filter((t) => t !== selectedBusTime)].slice(0, 3);
    }
    if (pills.length === 0) {
      pills = allTimes.slice(-3);
    }

    el.busPillsRow.innerHTML = "";
    pills.forEach((timeStr) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bus-pill" + (timeStr === selectedBusTime ? " is-selected" : "");
      btn.textContent = timeStr;
      btn.addEventListener("click", () => {
        selectedBusTime = timeStr;
        renderAll();
      });
      el.busPillsRow.appendChild(btn);
    });

    if (upcoming.length === 0) {
      el.upcomingEmptyMsg.hidden = false;
      el.upcomingEmptyMsg.textContent =
        state.selectedPlatform === "3"
          ? "3番のりばの本日の運行は終了しました（14時以降は4番のりばをご利用ください）。"
          : "4番のりばの本日の運行は終了しました。";
    } else {
      el.upcomingEmptyMsg.hidden = true;
    }

    // ステータスカード更新
    const isOnline = navigator.onLine;
    el.offlinePill.hidden = isOnline;
    if (!isOnline) {
      el.statusCaption.textContent = "オフライン表示中（公式接近情報の確認には通信が必要です）";
    } else if (isYearEndSpecialPeriod(now)) {
      el.statusCaption.textContent = "年末年始（12/29〜1/3）は特別ダイヤの場合があります。公式で確認してください";
    } else {
      el.statusCaption.textContent = "公式時刻表（2026年6月1日改正）で案内中";
    }

    if (selectedBusTime) {
      el.selectedScheduledLabel.textContent = `定刻 ${selectedBusTime}`;
      const diffMinutes = Math.round(
        (timeToMinutes(selectedBusTime) * 60 -
          (now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds())) /
          60
      );
      if (diffMinutes >= 0) {
        el.countdownMinutes.textContent = String(diffMinutes);
        el.countdownNote.textContent = "定刻まで（遅れは未確認）";
      } else {
        el.countdownMinutes.textContent = "0";
        el.countdownNote.textContent = `定刻 ${selectedBusTime} を過ぎています`;
      }
    } else {
      el.selectedScheduledLabel.textContent = "定刻 --:--";
      el.countdownMinutes.textContent = "--";
      el.countdownNote.textContent = "本日の運行はありません";
    }
  }

  function renderTimeline() {
    const platform = BUS_STOP.platforms[state.selectedPlatform];
    const visibleStops = showAllStops
      ? platform.stops
      : platform.stops.filter((s) => s.compact);

    el.stopsTimelineList.innerHTML = "";
    visibleStops.forEach((stop) => {
      const li = document.createElement("li");
      li.className = "timeline-row" + (stop.isBoarding ? " is-boarding" : "");

      const dot = document.createElement("span");
      dot.className = "timeline-dot";
      dot.setAttribute("aria-hidden", "true");

      const info = document.createElement("div");
      info.className = "timeline-stop-info";

      const nameWrap = document.createElement("div");
      nameWrap.className = "timeline-stop-name-wrap";

      const nameSpan = document.createElement("span");
      nameSpan.className = "timeline-stop-name";
      nameSpan.textContent = stop.name;
      nameWrap.appendChild(nameSpan);

      if (stop.isBoarding) {
        const boardingBadge = document.createElement("span");
        boardingBadge.className = "boarding-badge";
        boardingBadge.textContent = "ここで乗車";
        nameWrap.appendChild(boardingBadge);
      }

      const ttLink = document.createElement("a");
      ttLink.className = "stop-timetable-link";
      ttLink.href = `https://transfer-cloud.navitime.biz/5931bus/courses?busstop=${stop.id}`;
      ttLink.target = "_blank";
      ttLink.rel = "noopener noreferrer";
      ttLink.textContent = "時刻表";

      info.appendChild(nameWrap);
      info.appendChild(ttLink);

      const scheduledCol = document.createElement("span");
      scheduledCol.className = "timeline-time-scheduled";
      if (selectedBusTime) {
        const offset =
          stop.offsetByTime && Object.prototype.hasOwnProperty.call(stop.offsetByTime, selectedBusTime)
            ? stop.offsetByTime[selectedBusTime]
            : stop.offset;
        scheduledCol.textContent = addMinutesToTime(selectedBusTime, offset);
      } else {
        scheduledCol.textContent = "--:--";
      }

      const predictedCol = document.createElement("span");
      predictedCol.className = "timeline-time-predicted";
      predictedCol.textContent = "—";
      predictedCol.title = "リアルタイム予測は公式サイトでご確認ください";

      li.appendChild(dot);
      li.appendChild(info);
      li.appendChild(scheduledCol);
      li.appendChild(predictedCol);
      el.stopsTimelineList.appendChild(li);
    });

    el.toggleAllStopsBtn.textContent = showAllStops
      ? "乗車前後の主な停留所だけ表示に戻す"
      : "始発から終点（朝霞駅南口）まで全部見る";
  }

  function renderFullTimetable(now = new Date()) {
    const platform = BUS_STOP.platforms[state.selectedPlatform];
    const scheduleType = getScheduleType(now);
    const times = platform.timetable[scheduleType];
    const nowMin = now.getHours() * 60 + now.getMinutes();

    el.fullTimetableSummaryLabel.textContent = `${platform.label}・${SCHEDULE_LABELS[scheduleType]}`;
    el.fullTimetableGrid.innerHTML = "";

    times.forEach((timeStr) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isSelected = timeStr === selectedBusTime;
      const isPast = timeToMinutes(timeStr) < nowMin;
      btn.className =
        "tt-chip" +
        (isSelected ? " is-selected" : "") +
        (isPast && !isSelected ? " is-past" : "");
      btn.textContent = timeStr;
      btn.addEventListener("click", () => {
        selectedBusTime = timeStr;
        renderAll();
        showToast(`定刻 ${timeStr} のバスを選択しました`);
      });
      el.fullTimetableGrid.appendChild(btn);
    });
  }

  function renderFavoritesAndSettings() {
    const current = state.selectedPlatform;
    const isPlatFav = state.favoritePlatforms.includes(current);
    const isDefault = state.startupMode === current;

    el.platformFavoriteBtn.setAttribute("aria-pressed", String(isPlatFav));
    el.platformFavoriteBtn.querySelector(".fav-star").textContent = isPlatFav ? "★" : "☆";
    el.platformFavoriteLabel.textContent = isPlatFav
      ? "こののりばはお気に入り済"
      : "こののりばをお気に入り";

    el.setDefaultBtn.setAttribute("aria-pressed", String(isDefault));
    el.setDefaultLabel.textContent = isDefault
      ? "起動時の表示に固定中"
      : "起動時の表示に固定";

    const items = [];
    if (state.stopFavorite) {
      items.push({
        title: `★ ${BUS_STOP.name}（停留所全体）`,
        links: [
          { label: "全のりば一覧 ↗", url: BUS_STOP.coursesUrl, secondary: false },
          { label: "のりば地図 ↗", url: BUS_STOP.poleMapUrl, secondary: true }
        ],
        onRemove: () => {
          state.stopFavorite = false;
          saveState();
          renderAll();
        }
      });
    }
    ["3", "4"].forEach((num) => {
      if (state.favoritePlatforms.includes(num)) {
        const p = BUS_STOP.platforms[num];
        items.push({
          title: `★ ${p.label}：${p.routeName}`,
          links: [
            { label: "接近情報 ↗", url: p.approachingUrl, secondary: false },
            { label: "時刻表 ↗", url: p.timetableUrl, secondary: true }
          ],
          onRemove: () => {
            state.favoritePlatforms = state.favoritePlatforms.filter((id) => id !== num);
            saveState();
            renderAll();
          }
        });
      }
    });

    el.favoritesCount.textContent = `${items.length}件`;
    el.favoritesList.innerHTML = "";
    if (items.length === 0) {
      el.favoritesEmpty.hidden = false;
      el.favoritesList.hidden = true;
    } else {
      el.favoritesEmpty.hidden = true;
      el.favoritesList.hidden = false;
      items.forEach((item) => {
        const li = document.createElement("li");
        li.className = "favorite-item";

        const top = document.createElement("div");
        top.className = "favorite-item-top";
        const title = document.createElement("span");
        title.className = "favorite-item-title";
        title.textContent = item.title;
        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "favorite-remove-btn";
        removeBtn.textContent = "解除";
        removeBtn.addEventListener("click", item.onRemove);
        top.appendChild(title);
        top.appendChild(removeBtn);

        const links = document.createElement("div");
        links.className = "favorite-item-links";
        item.links.forEach((l) => {
          const a = document.createElement("a");
          a.className = l.secondary ? "fav-quick-link is-secondary" : "fav-quick-link";
          a.href = l.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = l.label;
          links.appendChild(a);
        });

        li.appendChild(top);
        li.appendChild(links);
        el.favoritesList.appendChild(li);
      });
    }

    el.startupModeSelect.value = state.startupMode;
  }

  function updatePwaStatusUI() {
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;

    if (window.location.protocol === "file:") {
      el.protocolWarning.hidden = false;
      el.pwaStatusBadge.textContent = "要アプリ起動ファイル";
      el.pwaStatusBadge.classList.remove("is-ready");
      return;
    }

    el.protocolWarning.hidden = true;
    if (isStandalone) {
      el.pwaStatusBadge.textContent = "アプリで起動中";
      el.pwaStatusBadge.classList.add("is-ready");
      el.installActionArea.hidden = true;
    } else if (deferredInstallPrompt) {
      el.pwaStatusBadge.textContent = "追加できます";
      el.pwaStatusBadge.classList.add("is-ready");
      el.installActionArea.hidden = false;
    } else {
      el.pwaStatusBadge.textContent = "ホーム画面追加に対応";
      el.pwaStatusBadge.classList.add("is-ready");
      el.installActionArea.hidden = true;
    }
  }

  function renderAll() {
    const now = new Date();
    renderHeaderAndClock(now);
    renderUpcomingAndStatus(now);
    renderTimeline();
    renderFullTimetable(now);
    renderFavoritesAndSettings();
    updatePwaStatusUI();
  }

  function bindEvents() {
    [el.tab3, el.tab4].forEach((tab) => {
      tab.addEventListener("click", () => {
        const next = tab.dataset.platform;
        if (next === "3" || next === "4") {
          state.selectedPlatform = next;
          selectedBusTime = null;
          saveState();
          renderAll();
        }
      });
    });

    el.refreshBtn.addEventListener("click", () => {
      const now = new Date();
      const upcoming = getUpcomingTrips(
        BUS_STOP.platforms[state.selectedPlatform].timetable[getScheduleType(now)],
        now
      );
      if (upcoming.length > 0 && (!selectedBusTime || timeToMinutes(selectedBusTime) < now.getHours() * 60 + now.getMinutes())) {
        selectedBusTime = upcoming[0];
      }
      renderAll();
      showToast("時刻と次のバスを更新しました（遅れは公式ページでご確認ください）");
    });

    el.scheduleOverrideSelect.addEventListener("change", (event) => {
      scheduleOverride = event.target.value;
      selectedBusTime = null;
      renderAll();
    });

    el.toggleAllStopsBtn.addEventListener("click", () => {
      showAllStops = !showAllStops;
      renderTimeline();
    });

    el.stopFavoriteBtn.addEventListener("click", () => {
      state.stopFavorite = !state.stopFavorite;
      saveState();
      renderAll();
      showToast(state.stopFavorite ? "バス停をお気に入りに登録しました" : "お気に入りを解除しました");
    });

    el.platformFavoriteBtn.addEventListener("click", () => {
      const cur = state.selectedPlatform;
      const exists = state.favoritePlatforms.includes(cur);
      state.favoritePlatforms = exists
        ? state.favoritePlatforms.filter((id) => id !== cur)
        : [...state.favoritePlatforms, cur];
      saveState();
      renderAll();
      showToast(exists ? `${cur}番のりばを解除しました` : `${cur}番のりばをお気に入り登録しました`);
    });

    el.setDefaultBtn.addEventListener("click", () => {
      const cur = state.selectedPlatform;
      if (state.startupMode === cur) {
        state.startupMode = "auto";
        showToast("起動時表示を「時間帯に合わせて自動」に戻しました");
      } else {
        state.startupMode = cur;
        showToast(`起動時は常に${cur}番のりばを表示します`);
      }
      saveState();
      renderAll();
    });

    el.startupModeSelect.addEventListener("change", (event) => {
      const val = event.target.value;
      if (["auto", "last", "3", "4"].includes(val)) {
        state.startupMode = val;
        saveState();
        renderAll();
        showToast("起動設定を保存しました");
      }
    });

    window.addEventListener("online", () => renderAll());
    window.addEventListener("offline", () => renderAll());

    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredInstallPrompt = event;
      updatePwaStatusUI();
    });

    window.addEventListener("appinstalled", () => {
      deferredInstallPrompt = null;
      updatePwaStatusUI();
      showToast("ホーム画面への追加が完了しました");
    });

    el.pwaInstallBtn.addEventListener("click", async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      updatePwaStatusUI();
    });
  }

  function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    if (
      window.location.protocol !== "https:" &&
      window.location.hostname !== "localhost" &&
      window.location.hostname !== "127.0.0.1"
    ) {
      return;
    }
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  bindEvents();
  renderAll();
  registerServiceWorker();

  // 1秒ごとに現在時刻と「あと約〇分」を更新
  setInterval(() => {
    const now = new Date();
    renderHeaderAndClock(now);
    renderUpcomingAndStatus(now);
  }, 1000);
})();
