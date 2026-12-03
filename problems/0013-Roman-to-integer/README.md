# 13. Roman to Integer

- **LeetCode:** [Roman to Integer](https://leetcode.com/problems/roman-to-integer/)
- **Difficulty:** Easy
- **Topics:** Hash Table, String
- **Language:** JavaScript
- **Solved on:** 2026-11-30

## Problem

Given a Roman numeral, convert it to an integer.

Roman numerals use symbols such as `I`, `V`, `X`, `L`, `C`, `D`, and `M`. When a smaller value appears before a larger value, it is subtracted.

## Approach

Create a lookup object for all Roman numeral values. Traverse the string from left to right.

If the current value is smaller than the next value, subtract it. Otherwise, add it to the result.

## Complexity

- **Time:** O(n)
- **Space:** O(1)

## Solution

[View the JavaScript solution](solution.js)
