# 58. Length of Last Word

- **LeetCode:** [Length of Last Word](https://leetcode.com/problems/length-of-last-word/)
- **Difficulty:** Easy
- **Topics:** String
- **Language:** JavaScript
- **Solved on:** 2026-12-05

## Problem

Given a string containing words and spaces, return the length of its last word. A word is a maximal substring consisting of non-space characters.

## Approach

Start at the end of the string and skip any trailing spaces. Then move left, counting characters until reaching the beginning of the string or a space. The count is the length of the last word.

## Complexity

- **Time:** O(n), where `n` is the length of the string
- **Space:** O(1)

## Solution

[View the JavaScript solution](solution.js)
