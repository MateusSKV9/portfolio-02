import { techIcons } from "../../assets/icons/icons";
import { createSVG } from "../../utils/generateSvg";

let modalEl = null;

function ensureModal() {
	if (modalEl) return modalEl;

	const template = document.querySelector("#project-modal-template");
	if (!template) return null;

	const fragment = template.content.cloneNode(true);
	modalEl = fragment.querySelector(".project-modal");

	modalEl.addEventListener("click", (e) => {
		if (e.target.closest("[data-close-modal]")) {
			closeProjectModal();
		}
	});

	document.addEventListener("keydown", (e) => {
		if (e.key === "Escape" && modalEl.classList.contains("project-modal--open")) {
			closeProjectModal();
		}
	});

	document.body.appendChild(fragment);
	return modalEl;
}

export function openProjectModal(project) {
	const modal = ensureModal();
	if (!modal) return;

	modal.querySelector(".project-modal__title").textContent = project.name;
	modal.querySelector(".project-modal__description").textContent = project.description;

	const img = modal.querySelector(".project-modal__image");
	img.src = project.image;
	img.alt = `Screenshot do projeto ${project.name}`;

	const [deployLink, codeLink] = modal.querySelectorAll(".project-modal__link");
	deployLink.href = project.deployLink;
	codeLink.href = project.codeLink;

	const techList = modal.querySelector(".project-modal__tech-list");
	techList.replaceChildren();

	project.technologies.forEach((tech) => {
		const key = tech.toLowerCase();
		const svgString = techIcons[key];
		const li = document.createElement("li");
		li.className = "project-modal__tech-item";
		if (svgString) {
			const svg = createSVG(svgString);
			svg.classList.add("project-modal__tech-icon");
			li.appendChild(svg);
		}

		const techTransformation = document.createTextNode(tech.toUpperCase());

		li.appendChild(techTransformation);
		techList.appendChild(li);
	});

	modal.classList.add("project-modal--open");
	document.body.style.overflow = "hidden";
}

export function closeProjectModal() {
	if (!modalEl) return;
	modalEl.classList.remove("project-modal--open");
	document.body.style.overflow = "";
}
