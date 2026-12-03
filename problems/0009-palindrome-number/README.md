# 9. Palindrome Number

- **LeetCode:** [Palindrome Number](https://leetcode.com/problems/palindrome-number/)
- **Difficulty:** Easy
- **Topics:** Math
- **Language:** JavaScript
- **Solved on:** 2026-11-29

## Problem

Given an integer `x`, determine whether it reads the same from left to right and right to left.

Negative numbers are not palindromes.

## Approach

Store the original value, then extract digits from the right and build the reversed number.

After processing all digits, compare the reversed number with the original number.

## Complexity

- **Time:** O(log₁₀ n)
- **Space:** O(1)

## Solution

[View the JavaScript solution](solution.js)
