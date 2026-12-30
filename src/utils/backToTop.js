export function initBackToTop() {
	const btn = document.querySelector(".back-to-top");
	if (!btn) return;

	const toggleVisibility = () => {
		if (window.scrollY > 400) {
			btn.classList.add("back-to-top--visible");
		} else {
			btn.classList.remove("back-to-top--visible");
		}
	};

	window.addEventListener("scroll", toggleVisibility, { passive: true });
	toggleVisibility();

	btn.addEventListener("click", () => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	});
}
