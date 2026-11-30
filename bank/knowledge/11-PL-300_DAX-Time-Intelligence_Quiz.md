# PL-300 Practice Quiz — Use DAX time intelligence functions in semantic models

Source module: https://learn.microsoft.com/en-us/training/modules/dax-power-bi-time-intelligence/
Units covered: Use DAX time intelligence functions | Additional time intelligence calculations

PL-300 domains: **Model the data** (Implement time intelligence measures; Create semi-additive measures; Use CALCULATE to manipulate filters; Create a common date table)

---

## Section A — Multiple Choice

**1.** In DAX calculations, what does time intelligence refer to?
A. Modifying the filter context for date filters
B. Refreshing the model on a time-based schedule
C. Storing time values to the millisecond
D. Converting text columns to dates

**2.** Which requirement must the date column of a marked date table meet?
A. It must start on January 1
B. It must use the Text data type
C. It must span full years with no missing dates and no BLANKs
D. It must have a relationship to every table in the model

**3.** In `TOTALYTD([Revenue], 'Date'[Date], "6-30")`, what does `"6-30"` represent?
A. The first date of the financial year
B. The year-end date, June 30
C. A filter that keeps only June data
D. The number of months to accumulate

**4.** What is a limitation of the TOTALYTD function?
A. It can't be used with a marked date table
B. It only works for calendar years ending December 31
C. It returns a table instead of a value
D. You can pass in only one filter expression

**5.** Which function returns a table of dates shifted forward or backward by a specified number of intervals from the dates in the current filter context?
A. DATESYTD
B. LASTDATE
C. DATEADD
D. CALENDAR

**6.** Your financial months don't match calendar months, and you also report by week. Built-in time intelligence functions don't fit. What should you use?
A. CALCULATE with custom date filters
B. TOTALMTD
C. SAMEPERIODLASTYEAR
D. The auto date/time feature

**7.** What happens when you pass BLANK as the start date to DATESBETWEEN?
A. The function returns an error
B. It returns no dates
C. It uses today's date
D. It uses the first date in the date column

**8.** What does DATESINPERIOD return?
A. The dates from the beginning of the year to the last date in filter context
B. Dates that begin with a given start date and continue for a specified number of intervals
C. The single last date in filter context
D. The dates of the same period one year earlier

**9.** What do helper functions such as NEXTMONTH and PREVIOUSYEAR return?
A. A table of dates
B. A single scalar value
C. A Boolean value
D. A text label for the period

**10.** What do FIRSTDATE and LASTDATE return?
A. The first and last date in the entire date table
B. The first and last year in the model
C. The first and last date in the current filter context for the specified date column
D. The first and last date that has a non-BLANK result

**11.** How does LASTNONBLANK find the date it returns?
A. It reads the last row of the fact table
B. It returns the maximum date in the date table
C. It iterates the dates in ascending order and stops at the first BLANK
D. It iterates the dates in descending chronological order and returns the first date whose expression isn't BLANK

**12.** Why is the expression passed to LASTNONBLANK wrapped in CALCULATE, as in `CALCULATE(SUM(Inventory[UnitsBalance]))`?
A. CALCULATE makes the expression run faster than SUM alone
B. LASTNONBLANK evaluates its expression in row context, and CALCULATE transitions it to filter context
C. LASTNONBLANK only accepts measures created with Quick measures
D. CALCULATE removes the date filter so all rows are summed

---

## Section B — True / False

**13.** Inventory stock levels can be meaningfully added across product categories, but adding them across dates gives a meaningless result. **(True/False)**

**14.** TOTALYTD returns a table of dates, so it must always be passed into the CALCULATE function. **(True/False)**

**15.** Because Power BI stores dates as numbers, `MIN('Date'[Date]) - 1` returns the day before the first date in filter context. **(True/False)**

**16.** DAX time intelligence functions work on any date column, even when the model has no date table and auto date/time is turned off. **(True/False)**

---

## Section C — Scenario / Choose the Best Option

**17.** You need a year-to-date revenue measure for a financial year that ends June 30, and it must apply two extra filters: Internet channel and Bikes category. What should you write?
A. `TOTALYTD([Revenue], 'Date'[Date], 'Sales Order'[Channel] = "Internet", 'Product'[Category] = "Bikes", "6-30")`
B. `SUM(Sales[Sales Amount])` filtered with a slicer
C. `TOTALQTD([Revenue], 'Date'[Date])`
D. `CALCULATE([Revenue], DATESYTD('Date'[Date], "6-30"), 'Sales Order'[Channel] = "Internet", 'Product'[Category] = "Bikes")`

**18.** You need to count new customers per month, where a customer is new in the month of their first purchase. You already have a Customers LTD variable that counts distinct customers from the start of time to the last date in filter context. What does the measure return?
A. Customers LTD minus the distinct customers counted from the start of time up to the day before the period
B. Customers LTD divided by the number of days in the month
C. Customers LTD for the same period last year
D. The distinct count of customers in the current month only

**19.** A Stock on Hand measure uses `LASTDATE('Date'[Date])` and returns BLANK for June 2020, because the last snapshot was loaded on June 15. How should you fix it?
A. Change the measure to sum UnitsBalance over every date in the month
B. Remove June 2020 from the date table
C. Replace LASTDATE with LASTNONBLANK so it uses the last date that has a balance
D. Replace LASTDATE with FIRSTDATE

**20.** A matrix shows monthly revenue, and you need a column with revenue for the same month of the previous year. Which measure fits?
A. `TOTALYTD([Revenue], 'Date'[Date])`
B. `CALCULATE([Revenue], SAMEPERIODLASTYEAR('Date'[Date]))`
C. `CALCULATE([Revenue], NEXTYEAR('Date'[Date]))`
D. `DIVIDE([Revenue], 12)`

---

## Answer Key & Rationale

**1. A — Modifying the filter context for date filters.** For example, YTD revenue for August changes the filter from August's dates to the first day of the year through August 31. Refresh schedules aren't time intelligence.

**2. C — It must span full years with no missing dates and no BLANKs.** The date column must also hold unique values and use the Date or Date/Time data type. It doesn't have to start on January 1, since financial years can end in other months.

**3. B — The year-end date, June 30.** The optional year_end_date argument is only needed when the year doesn't end on December 31. The function always needs an expression and the date column of a marked date table.

**4. D — You can pass in only one filter expression.** When you need several filters, use CALCULATE and pass DATESYTD as one of its filter arguments. TOTALYTD does support non-calendar year ends through year_end_date.

**5. C — DATEADD.** DATEADD shifts the dates in filter context by a number of intervals in either direction. DATESYTD returns year-to-date dates, and LASTDATE returns a single date.

**6. A — CALCULATE with custom date filters.** Built-in functions work with standard years, quarters, and months, so irregular periods and weeks need custom filters. Auto date/time has limited values and can't be customized.

**7. D — It uses the first date in the date column.** Likewise, a BLANK end date uses the last date in the column. That is how a life-to-date range is built.

**8. B — Dates that begin with a given start date and continue for a specified number of intervals.** DATESBETWEEN takes an explicit start and end date instead, and DATESYTD returns year-to-date dates.

**9. A — A table of dates.** NEXTDAY, NEXTMONTH, PREVIOUSQUARTER, PREVIOUSYEAR, and similar helpers all return tables of dates that you can pass as filters to CALCULATE.

**10. C — The first and last date in the current filter context for the specified date column.** If August is in filter context, LASTDATE returns August 31. Finding the last date with a non-BLANK result is LASTNONBLANK's job.

**11. D — It iterates the dates in descending chronological order and returns the first date whose expression isn't BLANK.** That is the last date with data. FIRSTNONBLANK iterates in ascending order instead.

**12. B — LASTNONBLANK evaluates its expression in row context, and CALCULATE transitions it to filter context.** Without context transition, the sum wouldn't be filtered to each date and the test would be wrong.

**13. True.** Snapshot values such as stock levels or account balances are semi-additive: summing across products works, but adding yesterday's stock to today's doesn't. Measures enforce a single date, for example the last date in the period.

**14. False.** TOTALYTD evaluates an expression and returns a value, so it doesn't need CALCULATE. DATESYTD is the one that returns a table of dates for use as a CALCULATE filter.

**15. True.** Dates are stored as numbers, so subtracting 1 shifts a date back a day. The New Customers measure uses this to count customers before the period starts.

**16. False.** Time intelligence functions need a marked date table, or the auto date/time feature. Without one they don't return correct results.

**17. D — `CALCULATE([Revenue], DATESYTD('Date'[Date], "6-30"), 'Sales Order'[Channel] = "Internet", 'Product'[Category] = "Bikes")`.** TOTALYTD accepts only one filter expression, so two extra filters call for CALCULATE with DATESYTD. A slicer would leave the filter up to the user.

**18. A — Customers LTD minus the distinct customers counted from the start of time up to the day before the period.** The second variable uses DATESBETWEEN with a BLANK start date and `MIN('Date'[Date]) - 1` as the end date. The difference is the customers whose first purchase fell in the period.

**19. C — Replace LASTDATE with LASTNONBLANK so it uses the last date that has a balance.** LASTDATE returns June 30, which has no snapshot yet; LASTNONBLANK finds June 15. Summing every date in the month would add up balances, which is meaningless for snapshots.

**20. B — `CALCULATE([Revenue], SAMEPERIODLASTYEAR('Date'[Date]))`.** SAMEPERIODLASTYEAR shifts the dates in filter context back one year, and CALCULATE evaluates revenue for them. NEXTYEAR looks forward, not back.
