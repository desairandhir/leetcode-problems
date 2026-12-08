# LeetCode Daily Problems

A collection of LeetCode problems solved and pushed daily.

This repository documents each solution with the problem number, topic, difficulty, programming language, and implementation status.

## Solve-Day Chart

![Donut chart showing solved and missed days](assets/solved-days.svg)

The chart uses the dates in the Progress table above. Each distinct date counts as one solved day, even if multiple problems were solved that day; missing calendar dates between the first and latest entries count as missed days. GitHub Actions regenerates the chart when changes reach `main`, so updates on other branches appear after they are merged. The workflow needs permission to write repository contents, and `main` must allow the Actions bot to push the chart update.

## Progress

| Date       | Problem                                                                                                                                 | Difficulty | Topics                                | Language   | Solution                                                                                                                                                       |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ------------------------------------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-11-29 | [1. Two Sum](https://leetcode.com/problems/two-sum/)                                                                                    | Easy       | Array, Hash Table                     | JavaScript | [README](problems/0001-two-sum/README.md) / [solution.js](problems/0001-two-sum/solution.js)                                                                   |
| 2026-11-29 | [9. Palindrome Number](https://leetcode.com/problems/palindrome-number/)                                                                | Easy       | Math                                  | JavaScript | [README](problems/0009-palindrome-number/README.md) / [solution.js](problems/0009-palindrome-number/solution.js)                                               |
| 2026-11-30 | [13. Roman to Integer](https://leetcode.com/problems/roman-to-integer/)                                                                 | Easy       | Hash Table, String                    | JavaScript | [README](problems/0013-Roman-to-integer/README.md) / [solution.js](problems/0013-Roman-to-integer/solution.js)                                                 |
| 2026-11-30 | [14. Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/)                                                       | Easy       | Array, String                         | JavaScript | [README](problems/0015-longest-common-prefix/README.md) / [solution.js](problems/0015-longest-common-prefix/solution.js)                                       |
| 2026-12-02 | [20. Valid Parentheses](https://leetcode.com/problems/valid-parentheses/)                                                               | Easy       | Stack, String                         | JavaScript | [README](problems/0020-valid-parenthesis/README.md) / [solution.js](problems/0020-valid-parenthesis/solution.js)                                               |
| 2026-12-03 | [26. Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/)                           | Easy       | Array, Two Pointers                   | JavaScript | [README](problems/0026-remove-duplicates/README.md) / [solution.js](problems/0026-remove-duplicates/solution.js)                                               |
| 2026-12-04 | [28. Find the Index of the First Occurrence in a String](https://leetcode.com/problems/find-the-index-of-first-occurrence-in-a-string/) | Easy       | Two Pointers, String, String Matching | JavaScript | [README](problems/0028-find-index-of-first-occurrence-in-string/README.md) / [solution.js](problems/0028-find-index-of-first-occurrence-in-string/solution.js) |
| 2026-12-05 | [58. Length of Last Word](https://leetcode.com/problems/length-of-last-word/)                                                           | Easy       | String                                | JavaScript | [README](problems/0058-length-of-last-word/README.md) / [solution.js](problems/0058-length-of-last-word/solution.js)                                           |
| 2026-12-06 | [66. Plus One](https://leetcode.com/problems/plus-one/)                                                                                 | Easy       | Array, Math                           | JavaScript | [README](problems/0068-plus-one/README.md) / [solution.js](problems/0068-plus-one/solution.js)                                                                 |
| 2026-12-08 | [69. Sqrt(x)](https://leetcode.com/problems/sqrtx/)                                                                                     | Easy       | Math, Binary Search                   | JavaScript | [README](problems/0069-sqrt-of-x/README.md) / [solution.js](problems/0069-sqrt-of-x/solution.js)                                                               |

**Total solved:** 10

## Repository Structure

```text
leetcode-problems/
├── .gitignore
├── README.md
├── .husky/
│   └── pre-commit
├── assets/
│   └── solved-days.svg
├── .github/
│   └── workflows/
│       └── update-solved-days-chart.yml
├── eslint.config.js
├── package-lock.json
├── package.json
├── problems/
│   └── 0001-two-sum/
│       ├── README.md
│       └── solution.js
├── scripts/
│   └── generate-solved-days-chart.js
└── templates/
    └── problem-template.md
```

- `problems/` contains solutions grouped by LeetCode problem number.
- Folder names use the format `<four-digit-number>-<kebab-case-slug>`.
- Each problem folder can contain multiple language implementations.
- `README.md` inside a problem folder contains the explanation and approach.
- `templates/` contains reusable files for documenting new solutions.

For a repository that may grow to several hundred problems, this structure is easier to browse and search than grouping files by date.

## Problem Folder Template

```text
problems/<number>-<slug>/
├── README.md
└── solution.js
```

Add a solution file for each language you use, such as `solution.js`, `solution.py`, or `solution.cpp`. Keep all language implementations for a problem in the same folder.

### Problem README Template

Use this format in each `problems/<number>-<slug>/README.md` file:

```markdown
# <Problem Number>. <Problem Title>

- **LeetCode:** <problem link>
- **Difficulty:** Easy / Medium / Hard
- **Topics:** <topics>
- **Languages:** <languages>
- **Solved on:** YYYY-MM-DD

## Problem Summary

Describe the problem in one or two short sentences.

## Approach

Explain the main idea behind the solution.

## Complexity

- **Time:** O(n)
- **Space:** O(n)

## Solution

Briefly explain the important implementation steps or link to the solution file(s).
```

## Daily Workflow

1. Create a folder such as `problems/0001-two-sum/`.
2. Copy the problem README template into that folder.
3. Add the solution using one or more language files.
4. Add a row to the progress table in this README.
5. Commit and push the changes.

```bash
git checkout -b problem/0001-two-sum
mkdir -p problems/0001-two-sum
git add .
git commit -m "Solve 0001. Two Sum"
git push -u origin problem/0001-two-sum
```

### Automatically update the solved-days chart before commits

Enable the repository's pre-commit hook once per clone:

```bash
npm install
```

Husky installs the Git hook through the `prepare` script during `npm install`. The `.husky/pre-commit` hook runs the `pre-commit` script in `package.json`, which formats and lints staged JavaScript files, regenerates `assets/solved-days.svg` from the dates in the Progress table, and stages the generated chart so it is included in the same commit. Run `npm run format` and `npm run lint` to format and lint all JavaScript files manually.

## Naming Conventions

- Use lowercase file and folder names.
- Separate words with hyphens.
- Prefix problem folders with the padded LeetCode problem number.
- Keep solution filenames simple and consistent, such as `solution.js`, `solution.py`, `solution.cpp`, or `solution.java`.
