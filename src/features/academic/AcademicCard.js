import { applyStyles } from "./../../utils/applyStyles";
import styles from "./Academic.module.css";

export function createAcademicCard(academic) {
	const template = document.querySelector("#academic-card-template");
	const cardFragment = template.content.cloneNode(true);
	const groupElement = cardFragment.querySelector(".group");

	groupElement.setAttribute("data-aos", "zoom-in");

	const position = academic.position === "right" ? "right" : "left";
	const coursing = academic.status?.startsWith("Cursando") ? "status" : "";

	applyStyles(
		cardFragment,
		{
			".group": `group ${position}`,
			".logo": "logo",
			".card": "card",
			".header": "header",
			".institution": "institution",
			".period": "period",
			".course": "course",
			".description": "description",
			".status": coursing,
		},
		styles
	);

	cardFragment.querySelector(".institution").textContent = academic.institution;
	cardFragment.querySelector(".period").textContent = academic.period;
	cardFragment.querySelector(".course").textContent = academic.course;
	cardFragment.querySelector(".description").textContent = academic.description;
	const logoEl = cardFragment.querySelector(".logo");
	logoEl.setAttribute("src", academic.image);
	logoEl.setAttribute("alt", `Logo ${academic.institution}`);
	logoEl.setAttribute("loading", "lazy");
	cardFragment.querySelector(".status").textContent = academic.status;

	return cardFragment;
}
