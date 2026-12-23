import { donationAddresses, messages } from "./content.js";

const byId = (id) => document.getElementById(id);
const makeElement = (tag, className, value) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (value !== undefined) element.textContent = value;
  return element;
};

const makeIcon = (iconName, className) => {
  const icon = makeElement("iconify-icon", className);
  icon.setAttribute("icon", iconName);
  icon.setAttribute("aria-hidden", "true");
  return icon;
};

const setText = (id, value) => {
  byId(id).textContent = value;
};

const socialUrl = (language, name) =>
  language.socials.find(([label]) => label === name)?.[1] ?? "#";

function renderList(containerId, items, renderItem) {
  const list = byId(containerId);
  list.replaceChildren(...items.map(renderItem));
}

function render(languageCode) {
  const content = messages[languageCode];
  document.documentElement.lang = languageCode === "br" ? "pt-BR" : "en";
  document.querySelector('meta[property="og:locale"]').content =
    languageCode === "br" ? "pt_BR" : "en_US";
  for (const element of document.querySelectorAll("[string]")) {
    const key = element.getAttribute("string");
    const value = content[key];
    if (typeof value !== "string") {
      throw new Error(
        `Missing string "${key}" for language "${languageCode}".`,
      );
    }

    if (element instanceof HTMLMetaElement) {
      element.content = value;
    } else if (element instanceof HTMLImageElement) {
      element.alt = value;
    } else if (element instanceof HTMLElement && element.tagName === "NAV") {
      element.setAttribute("aria-label", value);
    } else {
      element.textContent = value;
    }
  }

  byId("resume-link").href = socialUrl(content, "LinkedIn");
  const telegramLink = byId("telegram-link");
  telegramLink.href = "https://t.me/LucasAndroid";
  telegramLink.prepend(makeIcon("fa6-brands:telegram", "telegram-icon"));

  const sectionTargets = [
    "#home",
    "#about",
    "#projects",
    "#skills",
    "#education",
    "#contact",
    "#donate",
  ];
  renderList("navigation-list", content.nav, (label, index) => {
    const item = makeElement("li", "navigation-item");
    const link = makeElement("a", "navigation-link", label);
    link.href = sectionTargets[index];
    item.append(link);
    return item;
  });

  renderList("about-highlights", content.aboutHighlights, (highlight) => {
    const item = makeElement("li", "card card-raised about-highlight");
    const icon = makeIcon(highlight.icon, "about-highlight-icon");
    item.append(
      icon,
      makeElement("h4", "about-highlight-title", highlight.title),
      makeElement("p", "about-highlight-text muted-text", highlight.text),
    );
    return item;
  });

  renderList("projects-list", content.projects, (project) => {
    const item = makeElement("li", "card project-card");
    const link = makeElement("a", "project-link", project.name);
    link.href = project.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    const stack = makeElement("ul", "list-reset wrapping-list project-stack");
    for (const skill of project.stack) {
      stack.append(makeElement("li", "project-stack-item", skill));
    }
    item.append(
      link,
      makeElement("p", "project-type muted-text", project.type),
      makeElement("p", "project-description", project.desc),
      stack,
    );
    return item;
  });

  const skillsContainer = byId("skill-groups");
  skillsContainer.replaceChildren(
    ...content.skillGroups.map((group) => {
      const section = makeElement("section", "skill-group");
      const wrapper = makeElement(
        "div",
        "content card card-raised skill-content",
      );
      wrapper.append(makeElement("h3", "skill-group-title", group.title));
      const list = makeElement("ul", "list-reset wrapping-list skill-list");
      for (const skill of group.items) {
        list.append(makeElement("li", "skill-item", skill));
      }
      wrapper.append(list);
      section.append(wrapper);
      return section;
    }),
  );

  const languagesList = byId("languages-list");
  languagesList.replaceChildren(
    ...content.languages.flatMap(([name, level]) => [
      makeElement("dt", "language-name", name),
      makeElement("dd", "language-level muted-text", level),
    ]),
  );

  renderList(
    "credentials-list",
    content.credentials,
    ([year, name, issuer]) => {
      const item = makeElement("li", "credential-item");
      item.append(
        makeElement("time", "credential-year muted-text", year),
        makeElement("span", "credential-name", name),
        makeElement("span", "credential-issuer muted-text", issuer),
      );
      return item;
    },
  );

  renderList("social-links", content.socials, ([name, url, iconName]) => {
    const item = makeElement("li", "social-item");
    const link = makeElement("a", "button", name);
    const icon = makeIcon(iconName, "social-icon");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.prepend(icon);
    item.append(link);
    return item;
  });

  renderList(
    "donation-addresses",
    donationAddresses,
    ([currency, address]) => {
      const item = makeElement("li", "card card-raised donation-address");
      const details = makeElement("span", "donation-details");
      details.append(
        makeElement(
          "span",
          "donation-currency",
          currency === "Pix" ? content.pixCurrency : currency,
        ),
        makeElement("code", "donation-value muted-text", address),
      );
      const button = makeElement(
        "button",
        "button",
        content.copyAddress,
      );
      button.type = "button";
      button.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(address);
          setText("donation-status", content.copied);
        } catch (error) {
          console.error("Could not copy donation address.", error);
          setText(
            "donation-status",
            error instanceof Error ? error.message : String(error),
          );
        }
      });
      item.append(details, button);
      return item;
    },
  );
}

const preferredLanguages =
  navigator.languages?.length > 0
    ? navigator.languages
    : [navigator.language];
const preferredLanguage =
  preferredLanguages
    .map((language) => language.toLowerCase().split("-")[0])
    .find((language) => language === "pt" || language === "en") ?? "en";
const languageCode = preferredLanguage === "pt" ? "br" : "en";
render(languageCode);