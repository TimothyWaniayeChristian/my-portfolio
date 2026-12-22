---
title: Building Welile School of AI for any phone
date: 2026-12-22
category: Projects
summary: What goes into an online school that has to work on a small phone, a slow connection, and a tight data budget.
---

Welile School of AI teaches practical AI and digital skills online. It has 25 free courses, from AI Fundamentals and Digital Literacy to Farming with AI, and each one ends with a certificate. I work on it as a full-stack developer, and this post covers a few of the decisions behind it.

![The Welile School of AI home page](/images/welile.jpg)

## The phone comes first

You don't need a computer to take a course. Every lesson, quiz and certificate has to work on a basic smartphone, so the phone screen is the main version of the site.

## Data costs money

Video is the heaviest part of any online course. Learners can switch a lesson to audio only and read the notes instead, which uses far less data.

## Two ways to learn

Some people want a teacher and a fixed time. Others study late at night after work. The school supports both:

- Live classes on Wednesdays and Fridays at 2 pm, with an optional WhatsApp reminder before each one
- Self-paced lessons that can be taken at any time

If you attend the live class, those lessons are marked as done, so you can mix the two.

## A certificate people can check

A certificate is only useful if an employer can trust it. Each one has a QR code and a public link that shows whether it is real.

## What it is built with

The learner site and the admin portal are built with React and TypeScript. The backend uses Node.js, with Supabase for the database and sign-in.

You can take a course for free at [welileschoolofai.org](https://www.welileschoolofai.org/). If you are building something similar, [get in touch](/contact).
