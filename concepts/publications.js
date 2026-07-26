const exactBibtex = {
  "Evolving Scientific Discovery by Unifying Data and Background Knowledge with AI Hilbert": `@article{corywright2024aihilbert,
  title = {Evolving Scientific Discovery by Unifying Data and Background Knowledge with AI Hilbert},
  author = {Cory-Wright, Ryan and Cornelio, Cristina and Dash, Sanjeeb and El Khadir, Bachir and Horesh, Lior},
  journal = {Nature Communications},
  year = {2024}
}`,
  "Combining data and theory for derivable scientific discovery with AI-Descartes": `@article{cornelio2023aidescartes,
  title = {Combining data and theory for derivable scientific discovery with AI-Descartes},
  author = {Cornelio, Cristina and Dash, Sanjeeb and Austel, Vernon and Josephson, Tyler and Goncalves, Joao and Clarkson, Kenneth and Megiddo, Nimrod and El Khadir, Bachir and Horesh, Lior},
  journal = {Nature Communications},
  year = {2023}
}`,
  "Hierarchical Planning for Complex Tasks with Knowledge Graph-RAG and Symbolic Verification": `@misc{cornelio2025kgplanning,
  title = {Hierarchical Planning for Complex Tasks with Knowledge Graph-RAG and Symbolic Verification},
  author = {Cornelio, Cristina and Petruzzellis, Flavio and Lio, Pietro},
  year = {2025},
  eprint = {2504.04578},
  archivePrefix = {arXiv}
}`,
  "Bridging the Gap Between Scientific Laws Derived by AI Systems and Canonical Knowledge via Abductive Inference with AI-Noether": `@misc{srivastava2025ainoether,
  title = {Bridging the Gap Between Scientific Laws Derived by AI Systems and Canonical Knowledge via Abductive Inference with AI-Noether},
  author = {Srivastava, Karan and Dash, Sanjeeb and Cory-Wright, Ryan and Trager, Barry and Cornelio, Cristina and Horesh, Lior},
  year = {2025},
  eprint = {2509.23004},
  archivePrefix = {arXiv}
}`,
  "The Need for Verification in AI-Driven Scientific Discovery": `@misc{cornelio2025verification,
  title = {The Need for Verification in AI-Driven Scientific Discovery},
  author = {Cornelio, Cristina and Ito, Takuya and Cory-Wright, Ryan and Dash, Sanjeeb and Horesh, Lior},
  year = {2025},
  eprint = {2509.01398},
  archivePrefix = {arXiv}
}`,
  "Better Later Than Sooner: Neuro-Symbolic Knowledge Graph Construction via Ontology-grounded Post-extraction Correction": `@misc{loconte2026oakmend,
  title = {Better Later Than Sooner: Neuro-Symbolic Knowledge Graph Construction via Ontology-grounded Post-extraction Correction},
  author = {Loconte, Lorenzo and Hospedales, Timothy and Cornelio, Cristina},
  year = {2026},
  eprint = {2605.29168},
  archivePrefix = {arXiv}
}`,
  "Query Symbolically or Retrieve Semantically? A Dataset and Method for Semi-Structured Question Answering": `@misc{czyznikiewicz2026dualgraph,
  title = {Query Symbolically or Retrieve Semantically? A Dataset and Method for Semi-Structured Question Answering},
  author = {Czyznikiewicz, Mateusz and Tuora, Ryszard and Kozakiewicz, Adam and Zietkiewicz, Tomasz and Galinski, Mateusz and Godziszewski, Michal and Karpowicz, Michal and Hospedales, Timothy and Cornelio, Cristina},
  year = {2026},
  eprint = {2605.27164},
  archivePrefix = {arXiv}
}`
};

const dialog = document.querySelector("#bibtex-dialog");
const dialogTitle = dialog.querySelector("#bibtex-dialog-title");
const bibtexText = dialog.querySelector(".bibtex-text");
const copyStatus = dialog.querySelector(".bibtex-copy-status");
const copyButton = dialog.querySelector(".bibtex-copy");
const closeButton = dialog.querySelector(".bibtex-close");

function escapeBibtex(value) {
  return value.replaceAll("&", "\\&").replaceAll("%", "\\%");
}

function citationKey(title, year) {
  const keyword = title
    .normalize("NFKD")
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .split(/\s+/)
    .find((word) => word.length > 4);

  return `cornelio${year}${(keyword || "paper").toLowerCase()}`;
}

function buildBibtex(card) {
  const titleLink = card.querySelector(".paper-title");
  const title = titleLink.textContent.trim();

  if (exactBibtex[title]) {
    return exactBibtex[title];
  }

  const meta = card.querySelector(".paper-meta").textContent.trim();
  const year = meta.match(/(?:19|20)\d{2}/)?.[0] || "n.d.";
  const venue = meta.split("·")[0].trim();

  return `@misc{${citationKey(title, year)},
  title = {${escapeBibtex(title)}},
  author = {Cornelio, Cristina and others},
  year = {${year}},
  note = {${escapeBibtex(venue)}},
  url = {${titleLink.href}}
}`;
}

document.querySelectorAll(".bibtex-trigger").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".paper-card");
    dialogTitle.textContent = card.querySelector(".paper-title").textContent.trim();
    bibtexText.value = buildBibtex(card);
    copyStatus.textContent = "";
    dialog.showModal();

    bibtexText.style.height = "auto";
    const maximumHeight = window.innerHeight * 0.55;
    const citationHeight = Math.min(bibtexText.scrollHeight + 2, maximumHeight);
    bibtexText.style.height = `${citationHeight}px`;
    bibtexText.style.overflowY = bibtexText.scrollHeight > maximumHeight ? "auto" : "hidden";
  });
});

closeButton.addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(bibtexText.value);
  } catch {
    bibtexText.select();
    document.execCommand("copy");
  }

  copyStatus.textContent = "Copied";
  copyButton.focus();
});
