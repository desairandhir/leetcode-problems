# 66. Plus One

- **LeetCode:** [Plus One](https://leetcode.com/problems/plus-one/)
- **Difficulty:** Easy
- **Topics:** Array, Math
- **Language:** JavaScript
- **Solved on:** 2026-12-06

## Problem

Given a non-empty array of digits representing a non-negative integer, increment the integer by one and return the resulting array of digits.

## Approach

Process the digits from right to left. If a digit is less than 9, increment it and return the array. Otherwise, set it to 0 and carry one to the next digit. If every digit was 9, prepend 1 to the array.

## Complexity

- **Time:** O(n), where `n` is the number of digits
- **Space:** O(1) auxiliary space

## Solution

[View the JavaScript solution](solution.js)
