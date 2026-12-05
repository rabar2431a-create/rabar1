# Science Quiz Platform

An open-source, browser-based science practice platform being developed by a science teacher. It helps students practise science, learn from explanations, and build confidence.

**Project stage:** Early prototype. The question bank is a starter resource and needs ongoing teacher review.

## Try it

Open `index.html` in a modern browser. No server, account, or build process is needed to use the quiz.

## Current features

- 18 starter multiple-choice questions across Physics, Biology, and Chemistry.
- Grade, subject, topic, difficulty, and learning-objective metadata for each question.
- Filter the quiz by subject.
- Instant answer feedback with explanations.\n- End-of-quiz review of incorrect answers with the correct answer and explanation.
- Progress indicator, score, and restart option.
- Responsive interface for desktop and mobile screens.

**Curriculum note:** Questions are labelled for Grade 8 practice, but they are not claimed to cover the complete Cambridge curriculum or to match every school scheme of work. Teachers should review scientific accuracy, syllabus alignment, and difficulty before formal assessment use.

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and quiz interface |
| `styles.css` | Responsive visual design |
| `questions.js` | Reusable question bank and metadata |
| `app.js` | Quiz logic, feedback, and scoring |
| `teacher.html` and `teacher.js` | Local question authoring, review, removal, and JSON import/export |
| `tests/questions.test.js` | Automated question-bank checks |
| `.github/workflows/validate.yml` | Automated checks on pushes and pull requests |

## Live website

The site is configured for GitHub Pages deployment through GitHub Actions. In repository **Settings → Pages**, set the build and deployment source to **GitHub Actions** once. After that, pushes to `main` trigger a deployment. The expected site address is `https://rabar2431a-create.github.io/rabar1/`; it becomes available after the first successful deployment.

## Saving teacher question banks

The teacher editor works in the current browser session and does not write to the repository or save changes permanently by itself. Download the JSON file to keep a backup. To publish an updated bank in the quiz, review the JSON carefully, then update the question array in `questions.js` and commit the change. Imported questions replace the editor's current in-memory bank.

## Run checks locally

Install Node.js 20 or newer, then run:

```bash
npm run check
npm test
```

You do not need Node.js to open and use the browser quiz.

## Roadmap

- [ ] Teacher-reviewed alignment to specific Cambridge learning objectives.
- [ ] More questions, including calculations and structured response questions.
- [x] Local teacher question authoring, question-bank review/removal, and JSON import/export.
- [x] Visible keyboard focus indicators and reduced-motion support; full screen-reader review remains planned.
- [ ] Printable practice sheets and results summaries.
- [ ] Translation support.
- [ ] Safe class features only after privacy and security requirements are designed.

## Contributing

Contributions are welcome: science-content review, new questions, bug fixes, accessibility, translations, and documentation. Read [CONTRIBUTING.md](CONTRIBUTING.md) and check the issue templates before submitting work.

Never add student names, contact details, grades, medical information, credentials, or other private classroom data.

## Community and security

- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Security Policy](SECURITY.md)

## Technology and privacy

The current prototype uses plain HTML, CSS, and JavaScript. It has no backend, user accounts, analytics, or server-side student data storage.

## Licence

This project is licensed under the [MIT License](LICENSE).

## Maintainer

Created by **Rabar Hussein Khidir**, a science and biology teacher in Erbil, Kurdistan.
