import { academics, renderAcademics } from "./features/academic";
import { experiences, renderExperiences } from "./features/experience";
import { projects, renderProjects } from "./features/project";
import { initLoader } from "./utils/loader";
import { initActiveMenuObserver } from "./utils/scroll";
import { applySavedTheme, initTheme } from "./utils/theme";
import { initToggleMenu, initWindowResize } from "./utils/toggleMenu";

applySavedTheme();

function initApp() {
	initLoader();

	renderProjects(projects);
	renderAcademics(academics);
	renderExperiences(experiences);

	initTheme();
	initActiveMenuObserver();

	initToggleMenu();
	initWindowResize();

	const copyrightYear = document.querySelector(".copyright-year");

	if (copyrightYear) {
		copyrightYear.textContent = `${new Date().getFullYear()}`;
	}

	if (typeof AOS !== "undefined") {
		AOS.init();
	}
}

if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", initApp, { once: true });
} else {
	initApp();
}
