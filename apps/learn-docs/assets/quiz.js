function updateProgress(group) {
	const quizzes = [...group.querySelectorAll('[data-quiz]')];
	const solved = quizzes.filter((quiz) => quiz.dataset.solved === 'true').length;
	const output = group.querySelector('[data-quiz-score]');

	if (output) {
		output.textContent = `${solved} / ${quizzes.length}`;
	}
}

document.querySelectorAll('[data-quiz-group]').forEach((group) => {
	group.querySelectorAll('[data-quiz]').forEach((quiz) => {
		const answer = quiz.dataset.answer;
		const feedback = quiz.querySelector('[data-feedback]');

		quiz.querySelectorAll('[data-choice]').forEach((choice) => {
			choice.addEventListener('click', () => {
				const isCorrect = choice.dataset.choice === answer;

				quiz.querySelectorAll('[data-choice]').forEach((item) => {
					item.removeAttribute('data-state');
				});

				choice.dataset.state = isCorrect ? 'correct' : 'incorrect';
				quiz.dataset.solved = String(isCorrect);

				if (feedback) {
					feedback.dataset.tone = isCorrect ? 'correct' : 'incorrect';
					feedback.textContent = isCorrect
						? `判断正确。${quiz.dataset.explanation}`
						: `再看一次职责中的动词。${quiz.dataset.explanation}`;
				}

				updateProgress(group);
			});
		});
	});

	group.querySelector('[data-reset]')?.addEventListener('click', () => {
		group.querySelectorAll('[data-quiz]').forEach((quiz) => {
			delete quiz.dataset.solved;
			quiz.querySelectorAll('[data-choice]').forEach((choice) => {
				choice.removeAttribute('data-state');
			});

			const feedback = quiz.querySelector('[data-feedback]');
			if (feedback) {
				feedback.removeAttribute('data-tone');
				feedback.textContent = '';
			}
		});

		updateProgress(group);
	});

	updateProgress(group);
});
