---
title: "Dental Clinic Payroll: How to Stop Guessing at Month End"
description: "Dental clinic payroll without the month-end argument: what salary, commission and attendance each contribute, and what to settle before payday arrives."
date: "2026-12-03"
author: "The CuspFlow Team"
readingTime: "3 min read"
publishAt: "2026-12-03T10:35"
cluster: "B. Operational how-to"
market: "Global"
primaryKeyword: "dental clinic payroll"
tags:
  - dental clinic payroll
  - dental practice staff pay
  - clinic payslips
---

Dental clinic payroll goes wrong for one reason: the figures are assembled on payday from memory, a paper attendance book and whatever the dentist remembers agreeing. The fix is not a bigger spreadsheet. It is deciding, in advance, what each person's pay is built from, and then letting the month record itself as it happens rather than being reconstructed at the end of it.

![Clocked attendance, base salary and commission snapshots feeding one pay run that produces a payslip](/blog/dental-clinic-payroll/pay-run-inputs-and-payslip.svg "The commission figure is held on the treatment item itself, which is why a later rate change cannot rewrite a past month.")

## Why is dental clinic payroll harder than it looks?

Because one small clinic usually runs three or four different pay arrangements at once.

A receptionist on a monthly salary. A nurse paid hourly, whose hours depend on whether the clinic sat open late on Thursday. An associate dentist on a percentage of the treatment they deliver. Sometimes a hygienist on a guaranteed minimum against production. Each of those is simple on its own. Together they mean no single rule produces anyone's net pay, and the person holding it all together is usually the same receptionist who was taking payments all month.

Write the arrangement down for each person before you automate anything. A clinic that cannot state in one sentence how an associate is paid is going to have an argument about it eventually, and the argument will happen in front of patients.

## How do you pay commission without arguing about it?

Fix the rate to the treatment item at the moment it is added, not at the moment you pay.

This is the single detail that settles most commission disputes. If the rate is looked up at payday, then raising or lowering anyone's percentage silently rewrites every past month, and nobody can reconstruct what was agreed when the work was done. Hold the rate on the item instead and history stops moving. Our walkthrough of [working out associate commission](/blog/dental-associate-commission-calculation) goes through the arithmetic, including the awkward case of a plan the patient has only part paid.

Decide the part-payment rule in writing too. Does an associate earn on the whole plan when it is accepted, or pro rata as money actually arrives? The second is kinder to your cash position and it is what we calculate by default, but either is defensible as long as it is the same every month.

## What does payroll need from attendance?

Two timestamps a day, captured at the time, which is less than a paper book gives you and far more reliable.

Clock in and clock out is enough to compute hourly pay, catch the habitual late start without anyone having to mention it, and show why a short month was short. The point is not surveillance. It is that an hourly figure nobody can evidence becomes a negotiation, and your receptionist should not have to negotiate on your behalf. Our notes on [clocking staff in and out](/docs/staff-hr/attendance) cover what the record looks like day to day.

![The CuspFlow staff and HR screen, with roles, branches and employment details per person](/screenshots/hr.webp "A payslip reports the employee's HR home branch, which is deliberately not the branch they happened to cover on Tuesday.")

Then run the month once, review every line before approving it, and print the payslips. Reviewing before approval matters more than it sounds: a pay run is the one place where a wrong number gets paid out before anyone notices, and a figure queried a week later costs you goodwill you did not need to spend.

## Common questions

### Does it calculate our country's tax?

Not out of the box, and this is worth being plain about. The tax deduction is configurable per clinic and prints on the payslip, but we do not ship tax tables for 148 countries and we do not file anything with your revenue authority. Your accountant sets the figures once, and the pay run applies them from then on.

### Who in the clinic can see payroll?

Only the roles you give it to. Owner, Administrator, Finance and HR reach payroll; Receptionist, Doctor, Nurse and Support Staff do not. The [payroll and payslips reference](/docs/staff-hr/payroll) shows where each setting lives.

Payroll and billing are the same discipline pointed in two directions, and our notes on [getting paid faster](/blog/dental-billing-get-paid-faster) cover the inbound half. To run a month against your own staff list before committing to anything, [start a free trial](https://app.cuspflow.co/signup).
