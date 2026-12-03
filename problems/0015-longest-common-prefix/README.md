# 14. Longest Common Prefix

- **LeetCode:** [Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/)
- **Difficulty:** Easy
- **Topics:** Array, String
- **Language:** JavaScript
- **Solved on:** 2026-11-30

## Problem

Given an array of strings, find the longest common prefix shared by all strings. Return an empty string if no common prefix exists.

## Approach

Start with the first string as the candidate prefix. Compare it with each remaining string.

Remove one character from the end of the prefix until it becomes a prefix of the current string. If it becomes empty, return an empty string.

## Complexity

- **Time:** O(n × m), where `n` is the number of strings and `m` is the length of the prefix
- **Space:** O(1)

## Solution

[View the JavaScript solution](solution.js)
