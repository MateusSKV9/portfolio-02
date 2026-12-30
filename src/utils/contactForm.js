export function initContactForm() {
	const form = document.querySelector(".contact__form");
	if (!form) return;

	const feedback = form.querySelector(".contact__feedback");
	const submitInput = form.querySelector(".contact__input--primary");

	const setFeedback = (message, type) => {
		if (!feedback) return;
		feedback.textContent = message;
		feedback.className = "contact__feedback";
		if (type) feedback.classList.add(`contact__feedback--${type}`);
	};

	form.addEventListener("submit", async (e) => {
		e.preventDefault();
		if (submitInput) {
			submitInput.disabled = true;
			submitInput.value = "Enviando...";
		}
		setFeedback("", null);

		try {
			const response = await fetch(form.action, {
				method: "POST",
				body: new FormData(form),
				headers: { Accept: "application/json" },
			});

			if (!response.ok) throw new Error("Erro ao enviar mensagem");

			form.reset();
			setFeedback("Mensagem enviada com sucesso! Obrigado pelo contato.", "success");
		} catch {
			setFeedback("Não foi possível enviar agora. Tente novamente ou use o e-mail acima.", "error");
		} finally {
			if (submitInput) {
				submitInput.disabled = false;
				submitInput.value = "Enviar";
			}
		}
	});

	form.addEventListener("reset", () => {
		setFeedback("", null);
	});
}
