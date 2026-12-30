import { createProjectCard } from "./ProjectCard";

export function renderProjects(projects) {
	const container = document.querySelector(".project__container");
	if (!container) return;

	container.replaceChildren();
	const fragment = document.createDocumentFragment();

	projects.forEach((project) => {
		const card = createProjectCard(project);
		fragment.appendChild(card);
	});

	container.appendChild(fragment);

	if (typeof AOS !== "undefined") {
		AOS.refresh();
	}
}

export function initProjectFilters(projects) {
	const filterContainer = document.querySelector(".project__filters");
	if (!filterContainer) return;

	const buttons = [
		{ label: "Todos", value: "all" },
		{ label: "Next.js", value: "next" },
		{ label: "React", value: "react" },
		{ label: "TypeScript", value: "typescript" },
		{ label: "Angular", value: "angular" },
		{ label: "HTML/CSS", value: "static" },
	];

	const fragment = document.createDocumentFragment();

	buttons.forEach(({ label, value }, index) => {
		const btn = document.createElement("button");
		btn.type = "button";
		btn.className = "filter-btn" + (index === 0 ? " filter-btn--active" : "");
		btn.textContent = label;
		btn.dataset.filter = value;
		btn.setAttribute("aria-pressed", index === 0 ? "true" : "false");

		btn.addEventListener("click", () => {
			filterContainer.querySelectorAll(".filter-btn").forEach((b) => {
				b.classList.remove("filter-btn--active");
				b.setAttribute("aria-pressed", "false");
			});

			btn.classList.add("filter-btn--active");
			btn.setAttribute("aria-pressed", "true");

			if (value === "all") {
				renderProjects(projects);
				return;
			}

			if (value === "static") {
				const filtered = projects.filter(
					(p) =>
						!p.technologies.includes("react") && !p.technologies.includes("next") && !p.technologies.includes("angular")
				);
				renderProjects(filtered);
				return;
			}

			const filtered = projects.filter((p) => p.technologies.includes(value));
			renderProjects(filtered);
		});

		fragment.appendChild(btn);
	});

	filterContainer.appendChild(fragment);
}
