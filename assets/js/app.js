(function () {
  const storage = {
    participant: "gifective.participant",
    details: "gifective.details",
    responses: "gifective.responses",
    noticeAccepted: "gifective.noticeAccepted"
  };

  const fallbackStimulus = "assets/gifs/sample-reaction.gif";
  const trials = [
    { id: "12f31lpt5QGIWQ", metric: "pleasure", src: "https://media.giphy.com/media/12f31lpt5QGIWQ/giphy.gif" },
    { id: "l6P0GVe4S3mAE", metric: "pleasure", src: "https://media.giphy.com/media/l6P0GVe4S3mAE/giphy.gif" },
    { id: "DyNkr3cZgBWCI", metric: "disgust", src: "https://media.giphy.com/media/DyNkr3cZgBWCI/giphy.gif" },
    { id: "QEclThAw6HjBS", metric: "disgust", src: "https://media.giphy.com/media/QEclThAw6HjBS/giphy.gif" },
    { id: "6MhFm3LXoVQn6", metric: "disgust", src: "https://media.giphy.com/media/6MhFm3LXoVQn6/giphy.gif" },
    { id: "12qogXnmccuga4", metric: "disgust", src: "https://media.giphy.com/media/12qogXnmccuga4/giphy.gif" },
    { id: "4YGHghupBy2Aw", metric: "happiness", src: "https://media.giphy.com/media/4YGHghupBy2Aw/giphy.gif" },
    { id: "2SC7Ue2B9OdRm", metric: "happiness", src: "https://media.giphy.com/media/2SC7Ue2B9OdRm/giphy.gif" },
    { id: "tGWGdTIwnLOw0", metric: "happiness", src: "https://media.giphy.com/media/tGWGdTIwnLOw0/giphy.gif" },
    { id: "W3hdeQrGv6mqs", metric: "happiness", src: "https://media.giphy.com/media/W3hdeQrGv6mqs/giphy.gif" },
    { id: "V0IvQncc1Ut9e", metric: "pride", src: "https://media.giphy.com/media/V0IvQncc1Ut9e/giphy.gif" },
    { id: "12eHTgKMw6Ocgw", metric: "pride", src: "https://media.giphy.com/media/12eHTgKMw6Ocgw/giphy.gif" },
    { id: "12BVra7wmax12E", metric: "pleasure", src: "https://media.giphy.com/media/12BVra7wmax12E/giphy.gif" },
    { id: "2Wv76xVF415S0", metric: "pleasure", src: "https://media.giphy.com/media/2Wv76xVF415S0/giphy.gif" },
    { id: "j4LLz8zhCXQoU", metric: "pleasure", src: "https://media.giphy.com/media/j4LLz8zhCXQoU/giphy.gif" },
    { id: "s9ndWpnpML4KA", metric: "pleasure", src: "https://media.giphy.com/media/s9ndWpnpML4KA/giphy.gif" },
    { id: "RclRc1LK6niU0", metric: "excitement", src: "https://media.giphy.com/media/RclRc1LK6niU0/giphy.gif" },
    { id: "mzyZMTBJSKnzq", metric: "excitement", src: "https://media.giphy.com/media/mzyZMTBJSKnzq/giphy.gif" },
    { id: "rsBVkMZABjup2", metric: "happiness", src: "https://media.giphy.com/media/rsBVkMZABjup2/giphy.gif" },
    { id: "132ZLaGcyQrUoE", metric: "happiness", src: "https://media.giphy.com/media/132ZLaGcyQrUoE/giphy.gif" },
    { id: "6rBc4u6R8sN32", metric: "embarrassment", src: "https://media.giphy.com/media/6rBc4u6R8sN32/giphy.gif" },
    { id: "rZSbXMHGq61cA", metric: "embarrassment", src: "https://media.giphy.com/media/rZSbXMHGq61cA/giphy.gif" },
    { id: "11KgddPnJzcipW", metric: "surprise", src: "https://media.giphy.com/media/11KgddPnJzcipW/giphy.gif" },
    { id: "NUVK9yTjYVGBa", metric: "surprise", src: "https://media.giphy.com/media/NUVK9yTjYVGBa/giphy.gif" },
    { id: "AyJ1zHGG7g4dq", metric: "sadness", src: "https://media.giphy.com/media/AyJ1zHGG7g4dq/giphy.gif" },
    { id: "8mN9zChg5KbE4", metric: "sadness", src: "https://media.giphy.com/media/8mN9zChg5KbE4/giphy.gif" },
    { id: "TrSqUougSkFO0", metric: "pleasure", src: "https://media.giphy.com/media/TrSqUougSkFO0/giphy.gif" },
    { id: "TVguaCSDWPTLq", metric: "pleasure", src: "https://media.giphy.com/media/TVguaCSDWPTLq/giphy.gif" },
    { id: "2QpH5Khv9ooec", metric: "fear", src: "https://media.giphy.com/media/2QpH5Khv9ooec/giphy.gif" },
    { id: "BcVzio5hKnY3e", metric: "fear", src: "https://media.giphy.com/media/BcVzio5hKnY3e/giphy.gif" },
    { id: "UolmMP8IZhrlS", metric: "fear", src: "https://media.giphy.com/media/UolmMP8IZhrlS/giphy.gif" },
    { id: "WoYwgrfZP4yw8", metric: "fear", src: "https://media.giphy.com/media/WoYwgrfZP4yw8/giphy.gif" },
    { id: "7pvxsElPIkqHK", metric: "embarrassment", src: "https://media.giphy.com/media/7pvxsElPIkqHK/giphy.gif" },
    { id: "gjX5FKaQf0pMc", metric: "embarrassment", src: "https://media.giphy.com/media/gjX5FKaQf0pMc/giphy.gif" }
  ];

  const getJson = (key, fallback) => {
    try {
      return JSON.parse(window.localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  };

  const setJson = (key, value) => {
    window.localStorage.setItem(key, JSON.stringify(value));
  };

  const showMessage = (form, message) => {
    const target = form?.querySelector("[data-form-message]");
    if (target) {
      target.textContent = message;
    }
  };

  const initNotice = () => {
    const banner = document.querySelector("[data-notice-banner]");
    const accept = document.querySelector("[data-accept-notice]");
    if (!banner || !accept) {
      return;
    }

    if (window.localStorage.getItem(storage.noticeAccepted) === "true") {
      banner.hidden = true;
      return;
    }

    accept.addEventListener("click", () => {
      window.localStorage.setItem(storage.noticeAccepted, "true");
      banner.hidden = true;
    });
  };

  const initParticipantForm = () => {
    const form = document.querySelector("#participant-form");
    if (!form) {
      return;
    }

    const idInput = form.querySelector("#participant-id");
    const existing = getJson(storage.participant, {});
    if (existing.id) {
      idInput.value = existing.id;
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const id = idInput.value.trim();
      if (!id) {
        showMessage(form, "Enter a participant ID to continue.");
        idInput.focus();
        return;
      }

      setJson(storage.participant, { id });
      window.location.href = form.getAttribute("action");
    });
  };

  const initConsentForm = () => {
    const form = document.querySelector("#consent-form");
    if (!form) {
      return;
    }

    const checkbox = form.querySelector("#consent-accepted");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!checkbox.checked) {
        showMessage(form, "Confirm consent before continuing.");
        checkbox.focus();
        return;
      }

      setJson(storage.details, { ...getJson(storage.details, {}), consentAccepted: true });
      window.location.href = form.getAttribute("action");
    });
  };

  const initDetailsForm = () => {
    const form = document.querySelector("#details-form");
    if (!form) {
      return;
    }

    const age = form.querySelector("#age");
    const gender = form.querySelector("#gender");
    const existing = getJson(storage.details, {});
    if (existing.age) {
      age.value = existing.age;
    }
    if (existing.gender) {
      gender.value = existing.gender;
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const ageValue = Number(age.value);
      if (!Number.isInteger(ageValue) || ageValue < 1 || ageValue > 120) {
        showMessage(form, "Enter a valid age from 1 to 120.");
        age.focus();
        return;
      }
      if (!gender.value) {
        showMessage(form, "Select a gender option to continue.");
        gender.focus();
        return;
      }

      setJson(storage.details, {
        ...existing,
        age: ageValue,
        gender: gender.value
      });
      window.location.href = form.getAttribute("action");
    });
  };

  const currentTrialIndex = () => {
    const params = new URLSearchParams(window.location.search);
    const raw = Number(params.get("trial") || "0");
    if (!Number.isInteger(raw) || raw < 0 || raw >= trials.length) {
      return 0;
    }
    return raw;
  };

  const enableRatings = (form) => {
    form.querySelectorAll("[data-rating-slider]").forEach((slider) => {
      slider.disabled = false;
    });
    const button = form.querySelector("[data-next-trial]");
    if (button) {
      button.disabled = false;
    }
    showMessage(form, "Move the sliders, then continue.");
  };

  const initExperiment = () => {
    const form = document.querySelector("#rating-form");
    const countdown = document.querySelector("[data-countdown]");
    const countdownLabel = document.querySelector("[data-countdown-label]");
    const image = document.querySelector("[data-stimulus-image]");
    const trialLabel = document.querySelector("[data-trial-label]");
    if (!form || !countdown || !image || !trialLabel) {
      return;
    }

    const index = currentTrialIndex();
    const trial = trials[index];
    let remaining = index === 0 ? 5 : 3;

    trialLabel.textContent = `Trial ${index + 1} of ${trials.length}`;
    countdown.textContent = String(remaining);
    image.src = trial.src;
    image.alt = `GIF stimulus ${index + 1}`;
    image.addEventListener("error", () => {
      image.src = fallbackStimulus;
      image.alt = `Fallback GIF stimulus ${index + 1}`;
    }, { once: true });

    const nextButton = form.querySelector("[data-next-trial]");
    if (nextButton && index === trials.length - 1) {
      nextButton.textContent = "Finish";
    }

    const timer = window.setInterval(() => {
      remaining -= 1;
      countdown.textContent = String(Math.max(remaining, 0));

      if (remaining <= 0) {
        window.clearInterval(timer);
        countdown.hidden = true;
        if (countdownLabel) {
          countdownLabel.textContent = "Rate this GIF";
        }
        image.hidden = false;
        enableRatings(form);
      }
    }, 1000);

    form.querySelectorAll("[data-rating-slider]").forEach((slider) => {
      const output = form.querySelector(`[data-output="${slider.name}"]`);
      const sync = () => {
        if (output) {
          output.textContent = slider.value;
        }
      };
      slider.addEventListener("input", sync);
      sync();
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const participant = getJson(storage.participant, {});
      const details = getJson(storage.details, {});
      const responses = getJson(storage.responses, []);
      const response = {
        participantId: participant.id || "",
        age: details.age || "",
        gender: details.gender || "",
        stimulusId: trial.id,
        metric: trial.metric,
        valence: form.elements.valence.value,
        arousal: form.elements.arousal.value,
        recordedAt: new Date().toISOString()
      };

      responses.push(response);
      setJson(storage.responses, responses);

      const nextIndex = index + 1;
      if (nextIndex < trials.length) {
        window.location.href = `experiment.html?trial=${nextIndex}`;
        return;
      }

      window.location.href = form.getAttribute("action");
    });
  };

  const escapeCsv = (value) => {
    const text = String(value ?? "");
    if (/[",\n]/.test(text)) {
      return `"${text.replaceAll('"', '""')}"`;
    }
    return text;
  };

  const initSummary = () => {
    const summary = document.querySelector("[data-response-summary]");
    if (!summary) {
      return;
    }

    const participant = getJson(storage.participant, {});
    const responses = getJson(storage.responses, []);
    const latest = responses.at(-1) || {};

    const participantTarget = summary.querySelector("[data-summary-participant]");
    const valenceTarget = summary.querySelector("[data-summary-valence]");
    const arousalTarget = summary.querySelector("[data-summary-arousal]");

    participantTarget.textContent = participant.id || "Not recorded";
    valenceTarget.textContent = latest.valence || "Not recorded";
    arousalTarget.textContent = latest.arousal || "Not recorded";

    const download = document.querySelector("[data-download-responses]");
    if (download) {
      download.disabled = responses.length === 0;
      download.addEventListener("click", () => {
        const fields = ["participantId", "age", "gender", "stimulusId", "metric", "valence", "arousal", "recordedAt"];
        const csvRows = [
          fields.join(","),
          ...responses.map((response) => fields.map((field) => escapeCsv(response[field])).join(","))
        ];
        const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "gifective-responses.csv";
        link.click();
        URL.revokeObjectURL(url);
      });
    }

    const reset = document.querySelector("[data-reset-experiment]");
    if (reset) {
      reset.addEventListener("click", () => {
        window.localStorage.removeItem(storage.responses);
        window.location.href = "index.html";
      });
    }
  };

  initNotice();
  initParticipantForm();
  initConsentForm();
  initDetailsForm();
  initExperiment();
  initSummary();
})();
