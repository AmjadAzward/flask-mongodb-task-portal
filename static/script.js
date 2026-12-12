const form = document.getElementById("taskForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");
const dueDateInput = document.getElementById("dueDate");
const submitBtn = document.getElementById("submitBtn");
const submitBtnText = document.getElementById("submitBtnText");
const submitIcon = document.getElementById("submitIcon");
const resetBtn = document.getElementById("resetBtn");
const responseMsg = document.getElementById("responseMsg");
const descCount = document.getElementById("descCount");

const previewTitle = document.getElementById("previewTitle");
const previewDue = document.getElementById("previewDue");
const previewDesc = document.getElementById("previewDesc");
const previewAvatar = document.getElementById("previewAvatar");
const previewName = document.getElementById("previewName");
const previewEmail = document.getElementById("previewEmail");
const sessionList = document.getElementById("sessionList");
const sessionCount = document.getElementById("sessionCount");

const themeToggle = document.getElementById("themeToggle");
const themeLabel = document.getElementById("themeLabel");

const SESSION_KEY = "task_portal_session_items";

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeLabel.textContent = theme === "dark" ? "Light" : "Dark";
    localStorage.setItem("task_portal_theme", theme);
}

const savedTheme = localStorage.getItem("task_portal_theme") || "light";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
});

function getInitials(name) {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "?";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function formatDateDisplay(value) {
    if (!value) return "No due date";
    const parsed = new Date(value + "T00:00:00");
    if (Number.isNaN(parsed.getTime())) return value;
    return parsed.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric"
    });
}

function updateLivePreview() {
    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const titleVal = titleInput.value.trim();
    const descVal = descriptionInput.value.trim();
    const dueVal = dueDateInput.value;

    previewTitle.textContent = titleVal || "Untitled Task";
    previewDesc.textContent = descVal || "Your task description will appear here as you type.";
    previewName.textContent = nameVal || "Assignee Name";
    previewEmail.textContent = emailVal || "email@domain.com";
    previewAvatar.textContent = getInitials(nameVal);
    previewDue.textContent = formatDateDisplay(dueVal);
    descCount.textContent = `${descriptionInput.value.length} / 500`;
}

function setFieldError(input, hasError) {
    const wrapper = input.closest(".field");
    if (wrapper) {
        wrapper.classList.toggle("has-error", hasError);
    }
}

function showBanner(type, message) {
    const iconSvg = type === "success"
        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>';

    responseMsg.className = `response-banner is-visible ${type === "success" ? "is-success" : "is-error"}`;
    responseMsg.innerHTML = `${iconSvg}<span></span>`;
    responseMsg.querySelector("span").textContent = message;
}

function hideBanner() {
    responseMsg.className = "response-banner";
    responseMsg.textContent = "";
}

function setSubmitting(isSubmitting) {
    submitBtn.disabled = isSubmitting;
    submitBtnText.textContent = isSubmitting ? "Submitting..." : "Submit Task";

    const existingSpinner = submitBtn.querySelector(".spinner");
    if (isSubmitting) {
        submitIcon.style.display = "none";
        if (!existingSpinner) {
            const spinner = document.createElement("span");
            spinner.className = "spinner";
            spinner.setAttribute("aria-hidden", "true");
            submitBtn.prepend(spinner);
        }
    } else {
        submitIcon.style.display = "";
        if (existingSpinner) {
            existingSpinner.remove();
        }
    }
}

function loadSessionHistory() {
    try {
        return JSON.parse(sessionStorage.getItem(SESSION_KEY) || "[]");
    } catch {
        return [];
    }
}

function renderSessionHistory() {
    const items = loadSessionHistory();
    sessionCount.textContent = `${items.length} saved`;
    sessionList.innerHTML = "";

    if (items.length === 0) {
        const empty = document.createElement("li");
        empty.className = "history-empty";
        empty.textContent = "Submitted tasks from this browser session will appear here.";
        sessionList.appendChild(empty);
        return;
    }

    items.forEach((item) => {
        const li = document.createElement("li");
        li.className = "history-item";

        const info = document.createElement("div");
        const title = document.createElement("p");
        title.className = "history-item-title";
        title.textContent = item.title;

        const meta = document.createElement("p");
        meta.className = "history-item-meta";
        meta.textContent = `${item.name} - Due ${formatDateDisplay(item.dueDate)}`;

        const badge = document.createElement("span");
        badge.className = "history-badge";
        badge.textContent = "Saved";

        info.appendChild(title);
        info.appendChild(meta);
        li.appendChild(info);
        li.appendChild(badge);
        sessionList.appendChild(li);
    });
}

function addSessionItem(item) {
    const items = loadSessionHistory();
    items.unshift(item);
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(items.slice(0, 6)));
    renderSessionHistory();
}

document.querySelectorAll(".chip-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        const offsetDays = Number(btn.dataset.offset || 0);
        const date = new Date();
        date.setDate(date.getDate() + offsetDays);
        const yyyy = date.getFullYear();
        const mm = String(date.getMonth() + 1).padStart(2, "0");
        const dd = String(date.getDate()).padStart(2, "0");
        dueDateInput.value = `${yyyy}-${mm}-${dd}`;
        setFieldError(dueDateInput, false);
        updateLivePreview();
    });
});

[nameInput, emailInput, titleInput, descriptionInput, dueDateInput].forEach((input) => {
    input.addEventListener("input", () => {
        if (input.value.trim()) {
            setFieldError(input, false);
        }
        updateLivePreview();
    });
});

resetBtn.addEventListener("click", () => {
    form.reset();
    [nameInput, emailInput, titleInput, descriptionInput, dueDateInput].forEach((el) => {
        setFieldError(el, false);
    });
    hideBanner();
    updateLivePreview();
});

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    hideBanner();

    const inputs = [nameInput, emailInput, titleInput, descriptionInput, dueDateInput];
    let firstInvalid = null;

    inputs.forEach((input) => {
        const missing = !input.value.trim();
        const invalidEmail = input === emailInput && !input.checkValidity();
        const bad = missing || invalidEmail;
        setFieldError(input, bad);
        if (bad && !firstInvalid) {
            firstInvalid = input;
        }
    });

    if (firstInvalid) {
        showBanner("error", "Please complete all fields with a valid email address.");
        firstInvalid.focus();
        return;
    }

    const data = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        title: titleInput.value.trim(),
        description: descriptionInput.value.trim(),
        dueDate: dueDateInput.value
    };

    setSubmitting(true);

    try {
        const res = await fetch("/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const contentType = res.headers.get("content-type") || "";
        const result = contentType.includes("application/json")
            ? await res.json()
            : { message: "Unexpected server response. Ensure MongoDB is running." };

        if (!res.ok) {
            showBanner("error", result.message || "Could not submit task.");
            return;
        }

        showBanner("success", result.message || "Task submitted successfully!");
        addSessionItem(data);
        form.reset();
        updateLivePreview();
    } catch {
        showBanner("error", "Unable to reach the server. Check that Flask and MongoDB are running.");
    } finally {
        setSubmitting(false);
    }
});

updateLivePreview();
renderSessionHistory();
