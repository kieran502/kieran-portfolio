---
title: "Are you paying for a more expensive AI model than you need?"
description: "How to test whether a cheaper AI model can do the job, using learner recommendations and reporting as examples."
date: 2026-11-16
category: Practical AI
heroImage: ./images/are-you-paying-for-a-more-expensive-ai-model-than-you-need/cover.webp
heroImageAlt: "A laptop on a desk shows an illustrative learning platform with recommended courses"
originalUrl: https://www.linkedin.com/pulse/you-paying-more-expensive-ai-model-than-need-kieran-sawyer-tqale
relatedProjects:
  - ignyte
---

On a learning platform I worked on, we needed to recommend relevant content while someone was using it. The same platform also needed reports and forecasts that people could use to make decisions. Each job gave us a different reason to spend more on AI, if we needed to at all.

## A recommendation has to arrive while it’s useful

We already had data about the learners and the content available to them. That gave the model a fairly narrow job. It had to use what we knew to suggest something relevant while the learner was still deciding what to do next.

The awkward cases are where I’d look first. What happens when we know very little about a learner? Can the model make a sensible suggestion when several courses look similar? Does it recommend something the learner can actually access?

If a cheaper model handles those cases well and responds quickly enough, I’d use it. A more elaborate answer adds little if it leads the learner to the same course.

## A report has to stand up to checking

Reporting and forecasting ran in the background, so there was time for more processing and more checks. If a report says 200 learners completed a module, I want to trace that figure back to the records and see what counted as a completion. For a forecast, I want to see what happens to the estimate if an assumption changes, such as next term’s expected participation rate.

A more capable model might help explain an unexpected result or flag an assumption worth revisiting. I’d still calculate the figures from the underlying data and check that the explanation agrees with them.

![Illustrative learning platform home page. A course in progress appears above three recommended courses: Handling customer complaints, Giving useful feedback and Data protection basics.](./images/are-you-paying-for-a-more-expensive-ai-model-than-you-need/1.webp)

## How I’d test a cheaper model

Pick one task you run regularly. Decide what a usable answer looks like before you run the test. For recommendations, I’d check that the course is relevant and available. For reporting, I’d check that the figures reconcile and that any assumptions are stated clearly.

Give your current model and the cheaper one the same instructions and the same examples. Use a mix of routine work and cases that have caused trouble before. For each example, note whether you’d use the answer as it came back, how long it took and how much time you spent checking or fixing it.

Then look at how often the task runs. A small saving on each recommendation can add up if learners use the feature all day. On a weekly report, an extra half hour of checking can wipe out the saving in credits.

I’d start with one task where the results are easy to judge. If the cheaper model holds up on the awkward cases and saves money once you account for checking, you’ve got a reason to switch.
