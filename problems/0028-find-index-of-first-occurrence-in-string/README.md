# 28. Find the Index of the First Occurrence in a String

- **LeetCode:** [Find the Index of the First Occurrence in a String](https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/)
- **Difficulty:** Easy
- **Topics:** Two Pointers, String, String Matching
- **Language:** JavaScript
- **Solved on:** 2026-12-04

## Problem

Given two strings, `haystack` and `needle`, return the index of the first occurrence of `needle` in `haystack`, or `-1` if `needle` is not part of `haystack`.

## Approach

Check each possible starting position in `haystack` where `needle` could fit. At each position, compare characters between `haystack` and `needle` until a mismatch occurs or the entire `needle` is matched.

If the full `needle` is matched, return the starting index. If no position matches, return `-1`.

## Complexity

- **Time:** O(n * m), where `n` is the length of `haystack` and `m` is the length of `needle`
- **Space:** O(1)

## Solution

[View the JavaScript solution](solution.js)
