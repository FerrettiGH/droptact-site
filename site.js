"use strict";

const navigation = document.querySelector("#navigation");
const toggle = document.querySelector(".nav-toggle");
const closeMenu = () => toggle.setAttribute("aria-expanded", "false");

toggle.addEventListener("click", () => {
  const isOpen = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!isOpen));
});
navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    closeMenu();
    toggle.focus();
  }
});

const russianSamples = {
  images: {
    files: "Фото лекции.jpg + График.png",
    actions: [
      ["Подготовить фото", "В приложении можно выбрать JPG, PNG или WebP."],
      ["Сжать", "В приложении можно задать качество и предельное разрешение."],
      ["Конспект в PDF", "В приложении получится PDF из двух страниц."]
    ]
  },
  pdf: {
    files: "Документ 1.pdf + Документ 2.pdf",
    actions: [["Объединить PDF", "В приложении документы будут собраны в заданном порядке."]]
  },
  audio: {
    files: "Учебный тон.wav + Учебный тон.flac",
    actions: [
      ["Конвертировать в MP3", "В приложении можно выбрать битрейт и сохранить отдельный MP3 для каждого файла."],
      ["Конвертировать без потерь", "Для совместимых 16- и 24-битных PCM WAV и FLAC приложение сохраняет звуковые отсчёты."]
    ]
  }
};

const englishSamples = {
  images: {
    files: "Lecture photo.jpg + Chart.png",
    actions: [
      ["Convert image", "In the app, choose JPG, PNG, or WebP."],
      ["Compress", "In the app, set the quality and resolution limits."],
      ["Create PDF", "The app will create a two-page PDF."]
    ]
  },
  pdf: {
    files: "Document 1.pdf + Document 2.pdf",
    actions: [["Merge PDFs", "The app will combine the documents in the chosen order."]]
  },
  audio: {
    files: "Sample tone.wav + Sample tone.flac",
    actions: [
      ["Convert to MP3", "In the app, choose a bitrate and save a separate MP3 for each file."],
      ["Convert losslessly", "The app preserves audio samples for compatible 16- and 24-bit PCM WAV and FLAC files."]
    ]
  }
};

const samples = document.documentElement.lang === "en" ? englishSamples : russianSamples;
const sampleFiles = document.querySelector("#sample-files");
const sampleActions = document.querySelector("#sample-actions");
const sampleResult = document.querySelector("#sample-result");
const sampleButtons = document.querySelectorAll("[data-sample]");
sampleButtons.forEach((sample) => {
  sample.addEventListener("click", () => {
    sampleButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === sample)));
    const selection = samples[sample.dataset.sample];
    sampleFiles.textContent = selection.files;
    sampleResult.textContent = "";
    sampleActions.replaceChildren();
    selection.actions.forEach(([caption, message]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = caption;
      button.addEventListener("click", () => { sampleResult.textContent = message; });
      sampleActions.append(button);
    });
  });
});
