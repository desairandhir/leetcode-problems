# 20. Valid Parentheses

- **LeetCode:** [Valid Parentheses](https://leetcode.com/problems/valid-parentheses/)
- **Difficulty:** Easy
- **Topics:** Stack, String
- **Language:** JavaScript
- **Solved on:** 2026-12-02

## Problem

Given a string containing only `(`, `)`, `{`, `}`, `[` and `]`, determine whether it is valid.

Every opening bracket must be closed by the same type of bracket in the correct order.

## Approach

Push opening brackets onto a stack. For each closing bracket, check whether the stack is empty or whether the top opening bracket matches it.

If it does not match, the string is invalid. At the end, the string is valid only if the stack is empty.

## Complexity

- **Time:** O(n)
- **Space:** O(n)

## Solution

[View the JavaScript solution](solution.js)
