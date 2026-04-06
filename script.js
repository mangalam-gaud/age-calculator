class AgeOrbitApp {
    constructor() {
        this.form = document.getElementById("age-form");
        this.birthdateInput = document.getElementById("birthdate");
        this.openPickerButton = document.getElementById("open-picker-btn");
        this.birthDayInput = document.getElementById("birth-day");
        this.birthMonthInput = document.getElementById("birth-month");
        this.birthYearInput = document.getElementById("birth-year");
        this.errorText = document.getElementById("form-error");
        this.resultPanel = document.getElementById("result-panel");
        this.todayButton = document.getElementById("today-btn");
        this.clearButton = document.getElementById("clear-btn");
        this.speakAgeButton = document.getElementById("speak-age-btn");
        this.systemDateTime = document.getElementById("system-datetime");
        this.clockNote = document.getElementById("clock-note");
        this.appRoot = document.getElementById("app-root");
        this.pageSkeleton = document.getElementById("page-skeleton");

        this.modeDateButton = document.getElementById("mode-date");
        this.modeManualButton = document.getElementById("mode-manual");
        this.dateGroup = document.getElementById("date-group");
        this.manualGroup = document.getElementById("manual-group");
        this.languageSelect = document.getElementById("language-select");

        this.fieldErrors = {
            day: document.getElementById("error-day"),
            month: document.getElementById("error-month"),
            year: document.getElementById("error-year")
        };

        this.fields = {
            years: document.getElementById("age-years"),
            months: document.getElementById("age-months"),
            days: document.getElementById("age-days"),
            hours: document.getElementById("age-hours"),
            minutes: document.getElementById("age-minutes"),
            seconds: document.getElementById("age-seconds"),
            milliseconds: document.getElementById("age-ms"),
            totalMonths: document.getElementById("total-months"),
            totalWeeks: document.getElementById("total-weeks"),
            totalDays: document.getElementById("total-days"),
            totalHours: document.getElementById("total-hours"),
            totalMinutes: document.getElementById("total-minutes"),
            totalSeconds: document.getElementById("total-seconds"),
            nextBirthday: document.getElementById("next-birthday"),
            lifeProgress: document.getElementById("life-progress"),
            lifeProgressLabel: document.getElementById("life-progress-label"),
            ageStage: document.getElementById("age-stage"),
            generationLabel: document.getElementById("generation-label")
        };

        this.birthdate = null;
        this.latestExact = null;
        this.systemTimer = null;
        this.liveAnimationId = null;
        this.liveLastRenderMs = 0;
        this.inputMode = "date";
        this.currentLanguage = "en";
        this.locale = "en-IN";

        this.translations = {
            en: {
                heroEyebrow: "MANGAUD Interactive Time Explorer",
                heroTitle: "MANGAUD Age Calculator",
                heroCopy: "Calculate your exact age in years, months, days, all totals, and watch it update live down to milliseconds.",
                calculatorTitle: "Enter Date of Birth",
                modeDate: "Date Picker",
                modeManual: "Manual",
                birthDateLabel: "Birth date",
                openCalendar: "Open Calendar",
                calendarHint: "If calendar does not open, switch to Manual mode.",
                manualHint: "Enter Day Month Year if picker is unavailable.",
                languageLabel: "Language",
                calculate: "Calculate",
                useToday: "Use Today",
                reset: "Reset",
                speakAge: "Speak Age",
                snapshotTitle: "Your Age Snapshot",
                identityTitle: "Age Identity",
                ageStage: "Age Stage",
                generation: "Generation",
                years: "Years",
                months: "Months",
                days: "Days",
                hours: "Hours",
                minutes: "Minutes",
                seconds: "Seconds",
                milliseconds: "Milliseconds",
                totalTimeLived: "Total Time Lived",
                totalMonths: "Total months",
                totalWeeks: "Total weeks",
                totalDays: "Total days",
                totalHours: "Total hours",
                totalMinutes: "Total minutes",
                totalSeconds: "Total seconds",
                nextBirthday: "Next Birthday",
                lifeProgress: "Life Progress (90 yrs)",
                systemTime: "System time",
                paused: "Live updates are paused.",
                runningPrefix: "Live updates are running. System now:",
                left: "left",
                voiceNotReady: "Please calculate age first.",
                bandChild: "Child",
                bandTeen: "Teenager",
                bandAdult: "Adult",
                bandSenior: "Senior",
                genAlpha: "Gen Alpha",
                genZ: "Gen Z",
                genY: "Millennial",
                genX: "Gen X",
                boomer: "Baby Boomer",
                silent: "Silent Generation",
                genBeta: "Gen Beta",
                speechUnsupported: "Speech is not supported in this browser.",
                errPickDate: "Please select your birth date.",
                errManualComplete: "Enter complete Day, Month and Year.",
                errInvalidDate: "Invalid date. Enter a real calendar date.",
                errFutureDate: "Birth date cannot be in the future.",
                errUnsupportedPicker: "Date picker is not supported in this browser. Use Manual mode.",
                rangeDay: "1-31 only",
                rangeMonth: "1-12 only",
                rangeYearPrefix: "1900-"
            },
            hi: {
                heroEyebrow: "MANGAUD इंटरएक्टिव टाइम एक्सप्लोरर",
                heroTitle: "MANGAUD एज कैलकुलेटर",
                heroCopy: "अपनी सटीक उम्र वर्ष, महीने, दिन और कुल समय में देखें, और इसे मिलीसेकंड तक लाइव अपडेट होते देखें।",
                calculatorTitle: "जन्म तिथि दर्ज करें",
                modeDate: "कैलेंडर",
                modeManual: "मैनुअल",
                birthDateLabel: "जन्म तिथि",
                openCalendar: "कैलेंडर खोलें",
                calendarHint: "यदि कैलेंडर न खुले, तो मैनुअल मोड चुनें।",
                manualHint: "यदि पिकर उपलब्ध नहीं है, तो दिन महीना वर्ष दर्ज करें।",
                languageLabel: "भाषा",
                calculate: "गणना करें",
                useToday: "आज की तारीख",
                reset: "रीसेट",
                speakAge: "उम्र सुनें",
                snapshotTitle: "आपकी उम्र का स्नैपशॉट",
                identityTitle: "आयु पहचान",
                ageStage: "आयु चरण",
                generation: "पीढ़ी",
                years: "वर्ष",
                months: "महीने",
                days: "दिन",
                hours: "घंटे",
                minutes: "मिनट",
                seconds: "सेकंड",
                milliseconds: "मिलीसेकंड",
                totalTimeLived: "कुल जिया हुआ समय",
                totalMonths: "कुल महीने",
                totalWeeks: "कुल सप्ताह",
                totalDays: "कुल दिन",
                totalHours: "कुल घंटे",
                totalMinutes: "कुल मिनट",
                totalSeconds: "कुल सेकंड",
                nextBirthday: "अगला जन्मदिन",
                lifeProgress: "जीवन प्रगति (90 वर्ष)",
                systemTime: "सिस्टम समय",
                paused: "लाइव अपडेट रुके हुए हैं।",
                runningPrefix: "लाइव अपडेट चल रहे हैं। सिस्टम समय:",
                left: "शेष",
                voiceNotReady: "पहले उम्र की गणना करें।",
                bandChild: "बच्चा",
                bandTeen: "किशोर",
                bandAdult: "वयस्क",
                bandSenior: "वरिष्ठ",
                genAlpha: "जनरेशन अल्फा",
                genZ: "जनरेशन ज़ी",
                genY: "मिलेनियल",
                genX: "जनरेशन एक्स",
                boomer: "बेबी बूमर",
                silent: "साइलेंट जनरेशन",
                genBeta: "जनरेशन बीटा",
                speechUnsupported: "इस ब्राउज़र में आवाज़ सुविधा समर्थित नहीं है।",
                errPickDate: "कृपया अपनी जन्म तिथि चुनें।",
                errManualComplete: "दिन, महीना और वर्ष पूरा दर्ज करें।",
                errInvalidDate: "अमान्य तिथि। सही कैलेंडर तिथि दर्ज करें।",
                errFutureDate: "जन्म तिथि भविष्य की नहीं हो सकती।",
                errUnsupportedPicker: "इस ब्राउज़र में डेट पिकर समर्थित नहीं है। मैनुअल मोड का उपयोग करें।",
                rangeDay: "केवल 1-31",
                rangeMonth: "केवल 1-12",
                rangeYearPrefix: "1900-"
            }
        };

        this.initialize();
    }

    initialize() {
        this.setLanguage("en");
        this.syncInputMaxWithSystemDate();
        this.setInputMode("date");
        this.setupDatePickerSupport();
        this.refreshSystemDateTime();
        this.systemTimer = window.setInterval(() => this.refreshSystemDateTime(), 1000);

        this.form.addEventListener("submit", (event) => {
            event.preventDefault();
            this.calculateAndStart();
        });

        this.modeDateButton.addEventListener("click", () => this.setInputMode("date"));
        this.modeManualButton.addEventListener("click", () => this.setInputMode("manual"));

        if (this.speakAgeButton) {
            this.speakAgeButton.addEventListener("click", () => this.speakCurrentAge());
        }

        this.languageSelect.addEventListener("change", () => {
            this.setLanguage(this.languageSelect.value);
            this.refreshSystemDateTime();
            this.render();
        });

        if (this.openPickerButton) {
            this.openPickerButton.addEventListener("click", () => {
                this.birthdateInput.focus();
                this.openNativeDatePicker();
            });
        }

        this.birthdateInput.addEventListener("change", () => {
            const value = this.birthdateInput.value;
            if (!value) {
                this.clearFieldErrors();
                return;
            }

            this.syncManualFieldsFromDate(value);
            this.clearFieldErrors();
            this.clearGeneralError();
            this.inputMode = "date";
            this.updateModeUI();
        });

        this.birthdateInput.addEventListener("focus", () => {
            this.openNativeDatePicker();
        });

        [this.birthDayInput, this.birthMonthInput, this.birthYearInput].forEach((input) => {
            input.addEventListener("input", () => {
                this.inputMode = "manual";
                this.updateModeUI();
                this.clearGeneralError();
                const manualValidation = this.validateManualFields(false);

                if (!manualValidation.isComplete || !manualValidation.isValid) {
                    this.birthdateInput.value = "";
                }

                if (manualValidation.isComplete && manualValidation.isValid) {
                    const parsed = this.parseManualDateInputs();
                    if (!Number.isNaN(parsed.getTime())) {
                        this.birthdateInput.value = this.formatDateForInput(parsed);
                    }
                }
            });

            input.addEventListener("blur", () => {
                this.validateManualFields(true);
            });
        });

        this.todayButton.addEventListener("click", () => {
            const today = new Date();
            const todayStr = this.formatDateForInput(today);
            this.birthdateInput.value = todayStr;
            this.syncManualFieldsFromDate(todayStr);
            this.syncInputMaxWithSystemDate();
            this.inputMode = "date";
            this.updateModeUI();
            this.clearFieldErrors();
            this.calculateAndStart();
        });

        this.clearButton.addEventListener("click", () => {
            this.stopLiveLoop();
            this.birthdate = null;
            this.birthdateInput.value = "";
            this.birthDayInput.value = "";
            this.birthMonthInput.value = "";
            this.birthYearInput.value = "";
            this.clearFieldErrors();
            this.clearGeneralError();
            this.resultPanel.classList.add("hidden");
            if (this.clockNote) {
                this.clockNote.textContent = this.t("paused");
            }
        });

        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                this.stopLiveLoop();
            } else if (this.birthdate) {
                this.startLiveLoop();
                this.render();
            }
        });

        window.addEventListener("beforeunload", () => {
            this.stopLiveLoop();
            this.stopSystemTimer();
        });

        window.addEventListener("load", () => {
            this.hideSkeleton();
        });

        window.setTimeout(() => this.hideSkeleton(), 1200);
    }

    setLanguage(language) {
        this.currentLanguage = language === "hi" ? "hi" : "en";
        this.locale = this.currentLanguage === "hi" ? "hi-IN" : "en-IN";
        this.languageSelect.value = this.currentLanguage;
        this.applyTranslations();
    }

    t(key) {
        const dict = this.translations[this.currentLanguage] || this.translations.en;
        return dict[key] || key;
    }

    applyTranslations() {
        const nodes = document.querySelectorAll("[data-i18n]");
        nodes.forEach((node) => {
            const key = node.getAttribute("data-i18n");
            node.textContent = this.t(key);
        });

        if (this.clockNote && !this.birthdate) {
            this.clockNote.textContent = this.t("paused");
        }

        if (this.birthdate && this.latestExact) {
            this.updateIdentityCard(this.latestExact);
        }

        this.refreshSystemDateTime();
    }

    setInputMode(mode) {
        this.inputMode = mode;
        this.updateModeUI();
    }

    updateModeUI() {
        const isDate = this.inputMode === "date";

        this.modeDateButton.classList.toggle("active", isDate);
        this.modeManualButton.classList.toggle("active", !isDate);

        this.modeDateButton.setAttribute("aria-selected", String(isDate));
        this.modeManualButton.setAttribute("aria-selected", String(!isDate));

        this.dateGroup.classList.toggle("hidden", !isDate);
        this.manualGroup.classList.toggle("hidden", isDate);
    }

    setupDatePickerSupport() {
        const detector = document.createElement("input");
        detector.setAttribute("type", "date");
        const supportsNativeDate = detector.type === "date";

        if (!supportsNativeDate) {
            this.setInputMode("manual");
            this.modeDateButton.disabled = true;
            this.modeDateButton.setAttribute("aria-disabled", "true");
            this.invalidateInput(this.t("errUnsupportedPicker"));
        }
    }

    openNativeDatePicker() {
        if (typeof this.birthdateInput.showPicker === "function") {
            try {
                this.birthdateInput.showPicker();
            } catch (error) {
                // Some browsers block showPicker outside direct trusted gestures.
            }
        }
    }

    hideSkeleton() {
        if (this.pageSkeleton) {
            this.pageSkeleton.classList.add("hidden");
        }
        if (this.appRoot) {
            this.appRoot.classList.remove("app-hidden");
        }
    }

    calculateAndStart() {
        let selectedDate = new Date("invalid");

        if (this.inputMode === "date") {
            const value = this.birthdateInput.value.trim();
            if (!value) {
                this.invalidateInput(this.t("errPickDate"));
                return;
            }
            selectedDate = this.parseInputDate(value);
        } else {
            const validation = this.validateManualFields(true);
            if (!validation.isComplete) {
                this.invalidateInput(this.t("errManualComplete"));
                return;
            }
            if (!validation.isValid) {
                this.invalidateInput(this.t("errInvalidDate"));
                return;
            }
            selectedDate = this.parseManualDateInputs();
            if (!Number.isNaN(selectedDate.getTime())) {
                this.birthdateInput.value = this.formatDateForInput(selectedDate);
            }
        }

        const now = new Date();
        if (Number.isNaN(selectedDate.getTime())) {
            this.invalidateInput(this.t("errInvalidDate"));
            return;
        }

        if (selectedDate > now) {
            this.invalidateInput(this.t("errFutureDate"));
            return;
        }

        this.clearGeneralError();
        this.birthdate = selectedDate;
        this.resultPanel.classList.remove("hidden");
        this.syncInputMaxWithSystemDate();

        this.render();
        this.startLiveLoop();
    }

    validateManualFields(showErrors) {
        const errors = { day: "", month: "", year: "" };

        const dayValue = this.birthDayInput.value.trim();
        const monthValue = this.birthMonthInput.value.trim();
        const yearValue = this.birthYearInput.value.trim();

        const isComplete = Boolean(dayValue && monthValue && yearValue);

        const day = Number(dayValue);
        const month = Number(monthValue);
        const year = Number(yearValue);
        const nowYear = new Date().getFullYear();

        if (dayValue && (!Number.isInteger(day) || day < 1 || day > 31)) {
            errors.day = this.t("rangeDay");
        }
        if (monthValue && (!Number.isInteger(month) || month < 1 || month > 12)) {
            errors.month = this.t("rangeMonth");
        }
        if (yearValue && (!Number.isInteger(year) || year < 1900 || year > nowYear)) {
            errors.year = `${this.t("rangeYearPrefix")}${nowYear}`;
        }

        if (isComplete && !errors.day && !errors.month && !errors.year) {
            const parsed = this.parseDateParts(year, month, day);
            if (Number.isNaN(parsed.getTime())) {
                errors.day = this.t("errInvalidDate");
            }
        }

        if (showErrors) {
            this.fieldErrors.day.textContent = errors.day;
            this.fieldErrors.month.textContent = errors.month;
            this.fieldErrors.year.textContent = errors.year;
        }

        const isValid = !errors.day && !errors.month && !errors.year;
        return { isComplete, isValid };
    }

    clearFieldErrors() {
        this.fieldErrors.day.textContent = "";
        this.fieldErrors.month.textContent = "";
        this.fieldErrors.year.textContent = "";
    }

    invalidateInput(message) {
        this.errorText.textContent = message;
        this.stopLiveLoop();
        this.birthdate = null;
        this.resultPanel.classList.add("hidden");
    }

    clearGeneralError() {
        this.errorText.textContent = "";
    }

    startLiveLoop() {
        this.stopLiveLoop();
        this.liveLastRenderMs = 0;

        const tick = (timestamp) => {
            if (!this.birthdate) {
                return;
            }

            if (!document.hidden && (this.liveLastRenderMs === 0 || timestamp - this.liveLastRenderMs >= 50)) {
                this.render();
                this.liveLastRenderMs = timestamp;
            }

            this.liveAnimationId = window.requestAnimationFrame(tick);
        };

        this.liveAnimationId = window.requestAnimationFrame(tick);
    }

    stopLiveLoop() {
        if (this.liveAnimationId !== null) {
            window.cancelAnimationFrame(this.liveAnimationId);
            this.liveAnimationId = null;
        }
    }

    render() {
        if (!this.birthdate) {
            return;
        }

        const now = new Date();
        const diffMs = now.getTime() - this.birthdate.getTime();
        if (diffMs < 0) {
            return;
        }

        const exact = this.getCalendarDiff(this.birthdate, now);
        const totalSeconds = Math.floor(diffMs / 1000);
        const totalMinutes = Math.floor(totalSeconds / 60);
        const totalHours = Math.floor(totalMinutes / 60);
        const totalDays = Math.floor(totalHours / 24);

        if (this.clockNote) {
            this.clockNote.textContent = `${this.t("runningPrefix")} ${this.formatSystemDateTime(now)}`;
        }

        this.fields.years.textContent = String(exact.years);
        this.fields.months.textContent = String(exact.months);
        this.fields.days.textContent = String(exact.days);
        this.fields.hours.textContent = this.pad(exact.hours);
        this.fields.minutes.textContent = this.pad(exact.minutes);
        this.fields.seconds.textContent = this.pad(exact.seconds);
        this.fields.milliseconds.textContent = String(exact.milliseconds).padStart(3, "0");

        this.fields.totalMonths.textContent = this.formatNumber(exact.years * 12 + exact.months + exact.days / 30.4375, 2);
        this.fields.totalWeeks.textContent = this.formatNumber(totalDays / 7, 2);
        this.fields.totalDays.textContent = this.formatNumber(totalDays);
        this.fields.totalHours.textContent = this.formatNumber(totalHours);
        this.fields.totalMinutes.textContent = this.formatNumber(totalMinutes);
        this.fields.totalSeconds.textContent = this.formatNumber(totalSeconds);

        this.updateBirthdayMeta(now);
        this.updateTheme(exact.years);
        this.updateLifeProgress(exact, 90);
        this.updateIdentityCard(exact);
        this.latestExact = exact;
    }

    getAgeBand(years) {
        if (years >= 60) return "senior";
        if (years >= 20) return "adult";
        if (years >= 13) return "teen";
        return "child";
    }

    getBandLabel(band) {
        const keyMap = {
            child: "bandChild",
            teen: "bandTeen",
            adult: "bandAdult",
            senior: "bandSenior"
        };

        return this.t(keyMap[band]);
    }

    getGenerationLabel(birthYear) {
        if (birthYear >= 2025) return this.t("genBeta");
        if (birthYear >= 2013) return this.t("genAlpha");
        if (birthYear >= 1997) return this.t("genZ");
        if (birthYear >= 1981) return this.t("genY");
        if (birthYear >= 1965) return this.t("genX");
        if (birthYear >= 1946) return this.t("boomer");
        return this.t("silent");
    }

    updateIdentityCard(exact) {
        if (!this.birthdate || !this.fields.ageStage || !this.fields.generationLabel) {
            return;
        }

        const band = this.getAgeBand(exact.years);
        const generation = this.getGenerationLabel(this.birthdate.getFullYear());

        this.fields.ageStage.textContent = this.getBandLabel(band);
        this.fields.generationLabel.textContent = generation;
    }

    buildSpeechText(exact) {
        const band = this.getAgeBand(exact.years);
        const bandLabel = this.getBandLabel(band);
        const generation = this.getGenerationLabel(this.birthdate.getFullYear());

        if (this.currentLanguage === "hi") {
            return `आप ${bandLabel} श्रेणी में हैं। आपकी पीढ़ी ${generation} है। आपकी उम्र ${exact.years} वर्ष, ${exact.months} महीने, ${exact.days} दिन है।`;
        }

        return `You are a ${bandLabel}. Your generation is ${generation}. Your age is ${exact.years} years, ${exact.months} months, and ${exact.days} days.`;
    }

    speakCurrentAge() {
        if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
            this.invalidateInput(this.t("speechUnsupported"));
            return;
        }

        if (!this.birthdate || !this.latestExact) {
            this.invalidateInput(this.t("voiceNotReady"));
            return;
        }

        const utterance = new SpeechSynthesisUtterance(this.buildSpeechText(this.latestExact));
        const band = this.getAgeBand(this.latestExact.years);

        utterance.lang = this.currentLanguage === "hi" ? "hi-IN" : "en-IN";
        const chosenVoice = this.pickVoiceForCurrentLanguage();
        if (chosenVoice) {
            utterance.voice = chosenVoice;
        }

        if (this.currentLanguage === "hi") {
            // Keep Hindi output consistently deeper for a male-like tone.
            utterance.pitch = 0.86;
            utterance.rate = 0.94;
        } else {
            if (band === "child") {
                utterance.pitch = 1.2;
                utterance.rate = 1.05;
            } else if (band === "teen") {
                utterance.pitch = 1.1;
                utterance.rate = 1.02;
            } else if (band === "adult") {
                utterance.pitch = 1.0;
                utterance.rate = 1.0;
            } else {
                utterance.pitch = 0.95;
                utterance.rate = 0.95;
            }
        }

        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utterance);
    }

    pickVoiceForCurrentLanguage() {
        if (!("speechSynthesis" in window)) {
            return null;
        }

        const voices = window.speechSynthesis.getVoices();
        if (!voices || voices.length === 0) {
            return null;
        }

        const maleHints = [
            "male", "man", "david", "mark", "ravi", "amit", "raj", "arjun", "hemant", "vivek", "aditya"
        ];
        const femaleHints = [
            "female", "woman", "heera", "kalpana", "zira", "hazel", "susan", "sara", "priya", "anita"
        ];

        const isLikelyMale = (voice) => {
            const name = (voice.name || "").toLowerCase();
            return maleHints.some((hint) => name.includes(hint));
        };
        const isLikelyFemale = (voice) => {
            const name = (voice.name || "").toLowerCase();
            return femaleHints.some((hint) => name.includes(hint));
        };

        const langPrefix = this.currentLanguage === "hi" ? "hi" : "en";
        const exactLang = this.currentLanguage === "hi" ? "hi-in" : "en-in";

        const exactLangVoices = voices.filter((voice) => {
            const lang = (voice.lang || "").toLowerCase();
            return lang.startsWith(exactLang);
        });

        const primaryLangVoices = voices.filter((voice) => {
            const lang = (voice.lang || "").toLowerCase();
            return lang.startsWith(langPrefix);
        });

        const maleExact = exactLangVoices.find(isLikelyMale);
        if (maleExact) {
            return maleExact;
        }

        const malePrimary = primaryLangVoices.find(isLikelyMale);
        if (malePrimary) {
            return malePrimary;
        }

        const nonFemaleExact = exactLangVoices.find((voice) => !isLikelyFemale(voice));
        if (nonFemaleExact) {
            return nonFemaleExact;
        }

        const nonFemalePrimary = primaryLangVoices.find((voice) => !isLikelyFemale(voice));
        if (nonFemalePrimary) {
            return nonFemalePrimary;
        }

        return exactLangVoices[0] || primaryLangVoices[0] || null;
    }

    getCalendarDiff(fromDate, toDate) {
        const from = new Date(fromDate.getTime());
        const to = new Date(toDate.getTime());

        let years = to.getFullYear() - from.getFullYear();
        let months = to.getMonth() - from.getMonth();
        let days = to.getDate() - from.getDate();
        let hours = to.getHours() - from.getHours();
        let minutes = to.getMinutes() - from.getMinutes();
        let seconds = to.getSeconds() - from.getSeconds();
        let milliseconds = to.getMilliseconds() - from.getMilliseconds();

        if (milliseconds < 0) {
            milliseconds += 1000;
            seconds -= 1;
        }
        if (seconds < 0) {
            seconds += 60;
            minutes -= 1;
        }
        if (minutes < 0) {
            minutes += 60;
            hours -= 1;
        }
        if (hours < 0) {
            hours += 24;
            days -= 1;
        }
        if (days < 0) {
            const previousMonthDate = new Date(to.getFullYear(), to.getMonth(), 0);
            days += previousMonthDate.getDate();
            months -= 1;
        }
        if (months < 0) {
            months += 12;
            years -= 1;
        }

        return { years, months, days, hours, minutes, seconds, milliseconds };
    }

    updateBirthdayMeta(now) {
        const nextBirthday = this.getNextBirthdayDate(now);
        const diff = this.getCalendarDiff(now, nextBirthday);
        const label = `${diff.months}m ${diff.days}d ${this.pad(diff.hours)}h ${this.pad(diff.minutes)}m ${this.t("left")}`;
        this.fields.nextBirthday.textContent = label;
    }

    getNextBirthdayDate(now) {
        const currentYearBirthday = this.buildBirthdayDate(now.getFullYear());
        if (currentYearBirthday > now) {
            return currentYearBirthday;
        }
        return this.buildBirthdayDate(now.getFullYear() + 1);
    }

    buildBirthdayDate(year) {
        const birthMonth = this.birthdate.getMonth();
        const birthDay = this.birthdate.getDate();

        if (birthMonth === 1 && birthDay === 29 && !this.isLeapYear(year)) {
            return new Date(year, 1, 28, 0, 0, 0, 0);
        }

        return new Date(year, birthMonth, birthDay, 0, 0, 0, 0);
    }

    isLeapYear(year) {
        return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    }

    updateLifeProgress(exact, targetYears) {
        const currentAge = exact.years + exact.months / 12 + exact.days / 365.25;
        const percent = Math.max(0, Math.min(100, (currentAge / targetYears) * 100));

        this.fields.lifeProgress.style.width = `${percent.toFixed(2)}%`;
        this.fields.lifeProgressLabel.textContent = `${percent.toFixed(2)}%`;
    }

    updateTheme(years) {
        let theme = "child";
        if (years >= 13 && years < 20) {
            theme = "teen";
        } else if (years >= 20 && years < 60) {
            theme = "adult";
        } else if (years >= 60) {
            theme = "senior";
        }
        document.body.dataset.ageTheme = theme;
    }

    pad(value) {
        return String(value).padStart(2, "0");
    }

    formatNumber(value, fractionDigits = 0) {
        return new Intl.NumberFormat(this.locale, {
            maximumFractionDigits: fractionDigits,
            minimumFractionDigits: fractionDigits
        }).format(value);
    }

    formatDateForInput(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    }

    parseInputDate(value) {
        const isoDatePattern = /^\d{4}-\d{2}-\d{2}$/;
        if (!isoDatePattern.test(value)) {
            return new Date("invalid");
        }

        const parts = value.split("-").map((part) => Number(part));
        if (parts.length !== 3 || parts.some((part) => Number.isNaN(part))) {
            return new Date("invalid");
        }

        const [year, month, day] = parts;
        return this.parseDateParts(year, month, day);
    }

    parseDateParts(year, month, day) {
        const nowYear = new Date().getFullYear();
        if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) {
            return new Date("invalid");
        }

        if (month < 1 || month > 12 || day < 1 || day > 31 || year < 1900 || year > nowYear) {
            return new Date("invalid");
        }

        const parsedDate = new Date(year, month - 1, day, 0, 0, 0, 0);
        const isSameCalendarDate =
            parsedDate.getFullYear() === year &&
            parsedDate.getMonth() === month - 1 &&
            parsedDate.getDate() === day;

        if (!isSameCalendarDate) {
            return new Date("invalid");
        }

        return parsedDate;
    }

    parseManualDateInputs() {
        const day = Number(this.birthDayInput.value);
        const month = Number(this.birthMonthInput.value);
        const year = Number(this.birthYearInput.value);

        if ([day, month, year].some((part) => Number.isNaN(part))) {
            return new Date("invalid");
        }

        return this.parseDateParts(year, month, day);
    }

    syncManualFieldsFromDate(value) {
        const parsed = this.parseInputDate(value);
        if (Number.isNaN(parsed.getTime())) {
            return;
        }

        this.birthDayInput.value = String(parsed.getDate());
        this.birthMonthInput.value = String(parsed.getMonth() + 1);
        this.birthYearInput.value = String(parsed.getFullYear());
    }

    syncInputMaxWithSystemDate() {
        const now = new Date();
        this.birthdateInput.max = this.formatDateForInput(now);
        this.birthYearInput.max = String(now.getFullYear());
    }

    refreshSystemDateTime() {
        if (!this.systemDateTime) {
            return;
        }

        const now = new Date();
        this.systemDateTime.textContent = `${this.t("systemTime")}: ${this.formatSystemDateTime(now)}`;
    }

    formatSystemDateTime(date) {
        return new Intl.DateTimeFormat(this.locale, {
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true
        }).format(date);
    }

    stopSystemTimer() {
        if (this.systemTimer !== null) {
            clearInterval(this.systemTimer);
            this.systemTimer = null;
        }
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new AgeOrbitApp();
});
