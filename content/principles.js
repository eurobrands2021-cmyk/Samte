/* ============================================================
   Content model — "سبع سنابل" (Seven Spikes)
   ------------------------------------------------------------
   The whole site renders from this single structured model.
   It is deliberately shaped so that later phases can be added
   WITHOUT a structural rewrite (§4.3, §10):

     • Entry A ("Testaments"): read `order` + each principle's
       `testament` / `title` / `geo`.
     • Entry B ("Living Map"): read each principle's `geo.country`
       to place it on the Africa map.
     • i18n (§3): every human-readable string lives under a
       language key (`ar` for now). A future `en` / `fr` sibling
       object slots in beside it — no markup changes required.

   Phase 1 (§5): only Principle #6 is fully authored. The other
   six are intentional stubs — present to prove the model carries
   all seven, but not built out. Nothing here is fabricated:
   unbuilt fields are `null`, never guessed (§9).
   ============================================================ */

window.SEVEN_SPIKES = {
  lang: "ar",

  meta: {
    ar: {
      siteName: "سبع سنابل",
      dedication: "تخليدًا لذكرى الدكتور عبدالرحمن حمود السميط",
      org: "جمعية العون المباشر",
    },
  },

  /* Qur'anic anchor of the whole concept (§4.1). Scripture,
     attributed — shown as the metaphor, never as decoration. */
  verse: {
    ar: {
      text: "كَمَثَلِ حَبَّةٍ أَنبَتَتْ سَبْعَ سَنَابِلَ",
      ref: "سورة البقرة ٢٦١",
    },
  },

  /* Testament order (Entry A). Geographic roots per PRD §4.2. */
  order: ["01", "02", "03", "04", "05", "06", "07"],

  principles: {
    "01": { built: false, ar: { title: "العلم قبل العمل" }, geo: { root: "مالاوي", country: "MW" } },
    "02": { built: false, ar: { title: "الأخلاق قبل الدعوة" }, geo: { root: "مدغشقر", country: "MG" } },
    "03": { built: false, ar: { title: "التمكين لا الإحسان" }, geo: { root: "كينيا وتنزانيا", country: "KE" } },
    "04": { built: false, ar: { title: "البساطة والوضوح" }, geo: { root: null, country: null } },
    "05": { built: false, ar: { title: "الأمانة في كل قِرش" }, geo: { root: null, country: null } },

    /* ---- The one fully-built principle for this phase ---- */
    "06": {
      built: true,
      index: 6,
      indexAr: "٦",

      ar: {
        eyebrow: "الوصيّة السادسة",
        ordinal: "السنبلة السادسة",
        title: "السعادة في العطاء",

        /* 1–2 lines of narrator context, no more (§4.4). */
        context:
          "في قلب الأدغال الإفريقية، سُئل الطبيبُ الذي ترك عيادته عن السعادة؛ فجاء جوابُه شهادةً حيّةً على مبدأٍ عاشه، لا شعارًا رفعه.",
      },

      geo: { root: "الأدغال الإفريقية", country: null, note: "المقطع الذي نملك تسجيله الصوتي" },

      /* PRIMARY EVIDENCE — the real recording (§5, §7.4, §8, §10).
         `src` is null until the actual audio file is attached to
         the build. When null, the player shows a clearly-labelled
         "pending" state. NEVER substitute TTS/synthetic voice. To
         activate: drop the file in /assets/audio and set `src`. */
      audio: {
        src: null, // e.g. "assets/audio/principle-06.m4a"
        ar: {
          label: "الدليل الأوّليّ — تسجيل صوتيّ",
          title: "من مقابلة مع الدكتور عبدالرحمن السميط",
          pending: "التسجيل الصوتيّ الأصليّ قيد الإرفاق بهذا النموذج.",
          transcriptLabel: "نصّ التسجيل",
        },
        /* Transcript exactly as cleared in the PRD (§8) — nothing
           extended beyond it (§9). Segmented for the interviewer
           interjection. Serves audio accessibility. */
        transcript: [
          {
            speaker: "sumait",
            ar: "أنا شخصٌ عاديّ، مثلي مثل كلّ مواطنٍ أو مقيمٍ في هذه الأرض الطيّبة، أرض العرب والمسلمين، يبحث عن السعادة. وغالبيّة الناس تبحث عن السعادة في المال؛ يظنّون أنّهم كلّما زادت أموالُهم، صاروا أسعد.",
          },
          { speaker: "interviewer", ar: "هل وجدتَها هنا، في الأدغال؟" },
          { speaker: "sumait", ar: "أنا أعتقد أنّي، أنا وزوجتي وأولادي، وجدنا السعادةَ هنا." },
        ],
      },

      /* Direct, sourced quote — verbatim, ≤15 words, attributed
         (§5, §9). Pulled from the cleared transcript above. */
      quote: {
        kind: "verbatim",
        ar: {
          text: "أنا أعتقد أنّي، أنا وزوجتي وأولادي، وجدنا السعادةَ هنا.",
          source: "الدكتور عبدالرحمن السميط — من التسجيل الصوتيّ",
        },
      },

      /* "Live Now" strip — deferred (§5, §7.4, §11). The UI slot
         exists but carries NO data until a verified, dated source
         from Direct Aid Society is available. Never fabricated. */
      liveNow: {
        available: false,
        ar: {
          label: "شريط «الآن»",
          note: "بانتظار مصدر بياناتٍ موثّقٍ ومؤرَّخٍ من جمعية العون المباشر.",
        },
      },

      /* Photography slot (§6.5). No stock/AI ever. Correct ratio,
         edge-touching, flat Tier-3 secondary fill until a real
         Direct Aid Society archive image is supplied. */
      photo: {
        available: false,
        ratio: "4 / 5",
        fill: "#F8D09B", // Tier-3 secondary (wheat/sand); black text only
        ar: { note: "صورة من أرشيف جمعية العون المباشر — قيد التزويد" },
      },

      /* Back-link to the spike/map views. Target need not exist
         yet (§5). */
      backlink: { href: null, ar: { label: "إلى السنابل السبع" } },
    },

    "07": { built: false, ar: { title: "الاستمرار حتى اليقين" }, geo: { root: "الكويت", country: "KW" } },
  },
};
