export function initLoader() {
	const loader = document.getElementById("loading-screen");
	if (!loader) return;

	let isHidden = false;
	const hideLoader = () => {
		if (isHidden) return;
		isHidden = true;
		loader.classList.add("loading-screen--hidden");
		setTimeout(() => loader.remove(), 500);
	};

	if (document.readyState === "complete") {
		hideLoader();
		return;
	}

	const fallbackTimer = setTimeout(hideLoader, 3000);

	window.addEventListener(
		"load",
		() => {
			clearTimeout(fallbackTimer);
			hideLoader();
		},
		{ once: true }
	);
}
