# 26. Remove Duplicates from Sorted Array

- **LeetCode:** [Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/)
- **Difficulty:** Easy
- **Topics:** Array, Two Pointers
- **Language:** JavaScript
- **Solved on:** 2026-12-03

## Problem

Given an integer array `nums` sorted in non-decreasing order, remove duplicates in-place so each unique value appears once. Return `k`, the number of unique values; the first `k` elements of `nums` should contain those values in their original order.

## Approach

Use two pointers. `j` scans the array, while `i` marks the position of the last unique value. When `nums[j]` differs from `nums[i]`, advance `i` and copy `nums[j]` into that position.

Return `i + 1` as the number of unique values. The array is modified in-place.

**Note:** As written, the solution returns `1` for an empty array; the expected result for empty input is `0`.

## Complexity

- **Time:** O(n)
- **Space:** O(1)

## Solution

[View the JavaScript solution](solution.js)
