# 1. Two Sum

- **LeetCode:** [Two Sum](https://leetcode.com/problems/two-sum/)
- **Difficulty:** Easy
- **Topics:** Array, Hash Table
- **Language:** JavaScript
- **Solved on:** 2026-11-29

## Problem

Given an array of integers `nums` and an integer `target`, return the indices of two numbers whose sum equals `target`.

Each input has exactly one valid answer, and the same element cannot be used twice.

## Approach

Use two nested loops to check each possible pair of elements. The inner loop starts after the current element, ensuring that no element is reused.

When `nums[i] + nums[j] === target`, return `[i, j]`.

## Complexity

- **Time:** O(n²)
- **Space:** O(1)

## Solution

[View the JavaScript solution](solution.js)
