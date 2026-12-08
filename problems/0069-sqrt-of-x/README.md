# 69. Sqrt(x)

- **LeetCode:** [Sqrt(x)](https://leetcode.com/problems/sqrtx/)
- **Difficulty:** Easy
- **Topics:** Math, Binary Search
- **Language:** JavaScript
- **Solved on:** 2026-12-08

## Problem

Given a non-negative integer `x`, return the square root of `x` rounded down to the nearest integer. Do not use built-in exponent or square-root functions.

## Approach

Start at zero and increment the candidate while its square is less than or equal to `x`. The first candidate whose square exceeds `x` is one greater than the integer square root, so return the previous value.

## Complexity

- **Time:** O(√x)
- **Space:** O(1)

## Solution

[View the JavaScript solution](solution.js)
