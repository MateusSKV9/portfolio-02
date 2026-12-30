import { openProjectModal } from "./projectModal";
import { applyStyles } from "./../../utils/applyStyles";
import { techIcons } from "../../assets/icons/icons";
import { createSVG } from "../../utils/generateSvg";
import styles from "./Project.module.css";

const stylesMap = {
	".card-wrapper": "card-wrapper",
	".card": "card",
	".header": "header",
	".body": "body",
	".content": "content",
	".info": "info",
	".image": "image",
	".technologies-list": "technologies-list",
	".container-links": "container-links",
	".academic-link": "academic-link",
};

export function createProjectCard(project) {
	const template = document.querySelector("#project-card-template");
	const cardFragment = template.content.cloneNode(true);

	const wrapperElement = cardFragment.querySelector(".card-wrapper");
	const cardElement = cardFragment.querySelector(".card");

	applyStyles(cardFragment, stylesMap, styles);

	if (project.featured && styles["featured"]) {
		wrapperElement.classList.add(styles["featured"]);
	}

	wrapperElement.setAttribute("data-aos", "fade-up");
	wrapperElement.setAttribute("data-aos-easing", "linear");
	wrapperElement.setAttribute("data-aos-duration", "300");
	wrapperElement.setAttribute("data-aos-anchor-placement", "top-bottom");

	cardElement.querySelector(".name").textContent = project.name;
	cardElement.querySelector(".description").textContent = project.description;

	const imageEl = cardElement.querySelector(".image");
	imageEl.setAttribute("src", project.image);
	imageEl.setAttribute("alt", `Screenshot do projeto ${project.name}`);
	imageEl.setAttribute("loading", "lazy");

	const deployLink = cardElement.querySelector(".deploy-link");
	deployLink.setAttribute("href", project.deployLink);
	deployLink.setAttribute("rel", "noopener noreferrer");

	const codeLink = cardElement.querySelector(".code-link");
	codeLink.setAttribute("href", project.codeLink);
	codeLink.setAttribute("rel", "noopener noreferrer");

	const technologiesList = cardElement.querySelector(".technologies-list");

	project.technologies.forEach((technology) => {
		const techKey = technology.toLowerCase();
		const svgString = techIcons[techKey];

		if (svgString) {
			const li = document.createElement("li");
			const svg = createSVG(svgString);

			if (styles["icon"]) svg.classList.add(styles["icon"]);
			svg.classList.add(`icon-${techKey}`);

			li.setAttribute("title", technology);
			li.appendChild(svg);
			technologiesList.appendChild(li);
		}
	});

	cardElement.addEventListener("click", (e) => {
		if (e.target.closest("a")) return;
		openProjectModal(project);
	});

	cardElement.style.cursor = "pointer";
	cardElement.setAttribute("title", "Clique para ver detalhes do projeto");

	return cardFragment;
}
