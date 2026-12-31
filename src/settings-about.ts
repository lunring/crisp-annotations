export function renderAboutCard(
  container: HTMLElement,
  pluginName: string,
  description: string,
): void {
  const document = container.ownerDocument;
  const card = document.createElement("section");
  card.className = "ai4sensor-ann-about";

  const title = document.createElement("h3");
  title.className = "ai4sensor-ann-about__title";
  title.textContent = `关于 ${pluginName}`;

  const copy = document.createElement("p");
  copy.className = "ai4sensor-ann-about__description";
  copy.textContent = description;

  const byline = document.createElement("p");
  byline.className = "ai4sensor-ann-about__author";
  const label = document.createElement("span");
  label.textContent = "作者：";
  const author = document.createElement("a");
  author.className = "ai4sensor-ann-about__author-link";
  author.textContent = "AI4Sensor";
  author.href = "https://github.com/lunring/crisp-annotations";
  author.target = "_blank";
  author.rel = "noopener noreferrer";
  byline.append(label, author);

  card.append(title, copy, byline);
  container.append(card);
}
