# Contributing to Science Quiz Platform

Thank you for helping make science practice clearer and more accessible.

## Ways to contribute

- Review scientific accuracy and Grade 8 suitability.
- Add questions with useful explanations and learning objectives.
- Fix bugs or improve keyboard and screen-reader accessibility.
- Improve mobile usability, documentation, or translations.
- Suggest features that solve a real classroom problem.

## Before starting

1. Search existing issues and pull requests.
2. Open an issue before substantial changes so the approach can be discussed.
3. Ask questions if an issue is unclear. First-time contributors are welcome.

## Run the project

The quiz runs by opening `index.html` in a modern browser. Node.js 20 or newer is needed only to run the automated checks:

```bash
npm run check
npm test
```

## Adding questions

Add questions to `questions.js`. Each question must have:

- A unique `id`.
- `grade`, `subject`, `topic`, and `difficulty`.
- A clear `objective` describing what the learner should demonstrate.
- One clearly worded question and four distinct options.
- `answer` as the zero-based index of the correct option.
- An explanation that teaches why the answer is correct.

Use the existing question format. Keep wording age-appropriate, include units in calculations, and check that distractors are plausible but not misleading. For claims beyond standard curriculum knowledge, include a reliable reference in the pull request. Do not claim full Cambridge syllabus alignment without checking the relevant syllabus and learning objective.

## Test your changes

1. Run `npm run check`.
2. Run `npm test`.
3. Open `index.html` and test all subjects, answer feedback, next question, results, and restart.
4. Check desktop and mobile layouts if the interface changed.

## Pull request checklist

- [ ] My change has a clear purpose or is linked to an issue.
- [ ] I ran the automated checks.
- [ ] I tested affected browser functionality.
- [ ] I checked scientific accuracy for content changes.
- [ ] I updated documentation when necessary.
- [ ] I added no secrets or private student information.

## Privacy and licence

Never commit student names, contact details, grades, medical information, passwords, API keys, or private classroom records.

This project is licensed under the [MIT License](LICENSE). By submitting a contribution, you confirm that you have the right to submit it.

Thank you!
