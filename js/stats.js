/* ============================================================
   I LIKE EXAM — Real Stats & Rank Helper (Supabase-ready)
   - Bina Supabase ke: local browser (localStorage) me marks,
     cutoff status, attempted date aur attempts save hote hain.
   - Free Supabase URL + Anon Key neeche dalte hi ASLI:
       • Note Views ("kitne logon ne notes padha")
       • Test Attempts ("kitne logon ne exam diya")
       • Real Rank ("936/13382 Rank")
     poori website par automatically chalu ho jayega!
   Setup instructions: supabase_schema.sql dekhein.
   ============================================================ */
(function () {
  var CFG = window.ILE_STATS_CONFIG = Object.assign({
    supabaseUrl: "https://uudejykstehzbewbdbes.supabase.co",
    supabaseAnonKey: "sb_publishable_hwjGRsmCXM8jjIdaBFyYFQ_sX8lDw9Y",
    defaultCutoffPct: 60   // Default cutoff % (60% = 6/10 marks)
  }, window.ILE_STATS_CONFIG || {});

  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var CID_KEY = "ile:cid";
  var CACHE = { notes: {}, tests: {} };

  function enabled() {
    return !!(CFG.supabaseUrl && CFG.supabaseAnonKey && /^https:\/\//i.test(CFG.supabaseUrl));
  }

  function clientId() {
    try {
      var id = localStorage.getItem(CID_KEY);
      if (!id) {
        id = "u-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
        localStorage.setItem(CID_KEY, id);
      }
      return id;
    } catch (e) {
      return "anon";
    }
  }

  function formatDate(ts) {
    var d = ts ? new Date(ts) : new Date();
    var day = d.getDate();
    return MONTHS[d.getMonth()] + " " + (day < 10 ? "0" + day : day);
  }

  function formatNum(n) {
    return Number(n || 0).toLocaleString("en-IN");
  }

  function getLocalAttempt(key) {
    try {
      var raw = localStorage.getItem("ile:att:" + key);
      if (raw) return JSON.parse(raw);
      var b = localStorage.getItem("ile:best:test:" + key);
      if (b) {
        var j = JSON.parse(b);
        return { score: j.score, total: j.total, bestScore: j.score, bestTotal: j.total, date: null, count: 1 };
      }
    } catch (e) { }
    return null;
  }

  function saveLocalAttempt(key, score, total, extra) {
    var prev = getLocalAttempt(key) || { count: 0, bestScore: -1, bestTotal: total };
    var bestScore = prev.bestScore, bestTotal = prev.bestTotal;
    if (bestScore < 0 || (score / total) >= (bestScore / (bestTotal || total))) {
      bestScore = score;
      bestTotal = total;
    }
    var rec = Object.assign({
      score: score,
      total: total,
      bestScore: bestScore,
      bestTotal: bestTotal,
      date: Date.now(),
      count: (prev.count || 0) + 1
    }, extra || {});
    try { localStorage.setItem("ile:att:" + key, JSON.stringify(rec)); } catch (e) { }
    return rec;
  }

  function markNoteReadLocal(noteId) {
    try {
      var key = "ile:read:" + noteId;
      var n = parseInt(localStorage.getItem(key) || "0", 10) || 0;
      localStorage.setItem(key, String(n + 1));
      return n + 1;
    } catch (e) { return 1; }
  }

  function rpc(fn, body) {
    if (!enabled() || typeof fetch !== "function") return Promise.resolve(null);
    var url = CFG.supabaseUrl.replace(/\/+$/, "") + "/rest/v1/rpc/" + fn;
    var headers = {
      "Content-Type": "application/json",
      "apikey": CFG.supabaseAnonKey
    };
    if (/^eyJ/.test(CFG.supabaseAnonKey)) headers["Authorization"] = "Bearer " + CFG.supabaseAnonKey;
    return fetch(url, {
      method: "POST",
      headers: headers,
      body: JSON.stringify(body || {})
    }).then(function (r) {
      if (!r.ok) return null;
      return r.json();
    }).catch(function () { return null; });
  }

  function recordNoteView(noteId) {
    markNoteReadLocal(noteId);
    if (!enabled()) return Promise.resolve(null);
    var sKey = "ile:nv:" + noteId;
    var already = false;
    try { already = !!sessionStorage.getItem(sKey); if (!already) sessionStorage.setItem(sKey, "1"); } catch (e) { }
    var p = already ? rpc("ile_get_note_views", { p_note_id: noteId }) : rpc("ile_record_note_view", { p_note_id: noteId, p_client_id: clientId() });
    return p.then(function (res) {
      if (res != null && typeof res === "number") { CACHE.notes[noteId] = res; return res; }
      if (res && typeof res.views === "number") { CACHE.notes[noteId] = res.views; return res.views; }
      return null;
    });
  }

  function getNoteViews(noteId) {
    if (CACHE.notes[noteId] != null) return Promise.resolve(CACHE.notes[noteId]);
    if (!enabled()) return Promise.resolve(null);
    return rpc("ile_get_note_views", { p_note_id: noteId }).then(function (res) {
      if (res != null && typeof res === "number") { CACHE.notes[noteId] = res; return res; }
      return null;
    });
  }

  function recordTestAttempt(testKey, score, total) {
    var local = saveLocalAttempt(testKey, score, total);
    if (!enabled()) return Promise.resolve({ local: local, remote: null });
    return rpc("ile_record_test_attempt", {
      p_test_key: testKey,
      p_client_id: clientId(),
      p_score: score,
      p_total: total
    }).then(function (res) {
      if (res && typeof res === "object") {
        CACHE.tests[testKey] = res;
        saveLocalAttempt(testKey, score, total, {
          remoteAttempts: res.attempts,
          remoteRank: res.rank
        });
        return { local: getLocalAttempt(testKey), remote: res };
      }
      return { local: local, remote: null };
    });
  }

  function getTestStats(testKey, score, total) {
    if (!enabled()) return Promise.resolve(null);
    return rpc("ile_get_test_stats", {
      p_test_key: testKey,
      p_score: typeof score === "number" ? score : null,
      p_total: typeof total === "number" ? total : null
    }).then(function (res) {
      if (res && typeof res === "object") {
        CACHE.tests[testKey] = res;
        return res;
      }
      return null;
    });
  }

  function getCutoffPct(customPct) {
    return (typeof customPct === "number" && customPct > 0 && customPct <= 100) ? customPct : CFG.defaultCutoffPct;
  }

  window.STATS = {
    enabled: enabled,
    clientId: clientId,
    formatDate: formatDate,
    formatNum: formatNum,
    getCutoffPct: getCutoffPct,
    getLocalAttempt: getLocalAttempt,
    saveLocalAttempt: saveLocalAttempt,
    recordNoteView: recordNoteView,
    getNoteViews: getNoteViews,
    recordTestAttempt: recordTestAttempt,
    getTestStats: getTestStats,
    cache: CACHE
  };
})();
