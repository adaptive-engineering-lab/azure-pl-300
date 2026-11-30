# PL-300 Practice Quiz — Write DAX formulas for semantic models

Source module: https://learn.microsoft.com/en-us/training/modules/dax-power-bi-write-formulas/
Units covered: Understand DAX calculation types | Write DAX formulas | DAX data types | Work with DAX functions | Use DAX operators | Use DAX variables

PL-300 domains: **Model the data** (Create single aggregation measures; Use CALCULATE to manipulate filters; Create calculated tables or columns)

---

## Section A — Multiple Choice

**1.** Which three types of model calculation can you add with DAX?
A. Queries, parameters, and dataflows
B. Measures, hierarchies, and relationships
C. Calculated tables, calculated columns, and measures
D. Calculated columns, custom columns, and quick insights

**2.** Which task can a DAX calculated table NOT do?
A. Connect to an external data source
B. Duplicate an existing model table
C. Create a date table with CALENDAR or CALENDARAUTO
D. Hold the values of a numeric range parameter

**3.** When is a calculated column in an Import table evaluated?
A. Every time a visual queries the model
B. Only when a report page opens
C. When the report is published
D. When the semantic model is refreshed

**4.** How do measures differ from calculated columns?
A. Measures are evaluated at refresh time and stored in the model
B. Measures are evaluated at query time and their results are never stored
C. Measures return a table, while calculated columns return a single value
D. Measures can only be created in Power Query

**5.** Which model objects can a DAX formula reference?
A. Tables, columns, measures, and hierarchies
B. Tables, columns, and measures
C. Columns and hierarchy levels only
D. Measures and Power Query steps

**6.** Why must a reference to a table named `Date` be enclosed in single quotation marks?
A. Every table reference must always be quoted
B. The table contains a date column
C. Date is a DAX function name, so it is a reserved word
D. Single quotation marks mark the table as a date table

**7.** Revenue and Cost are measures, and Sales Amount is a column in the Sales table. Which formulas follow the recommended reference style?
A. `Revenue = SUM([Sales Amount])` and `Profit = Sales[Revenue] - Sales[Cost]`
B. `Revenue = SUM('Sales Amount')` and `Profit = [Revenue] - [Cost]`
C. `Revenue = SUM(Sales[Sales Amount])` and `Profit = Sales[Revenue] - Sales[Cost]`
D. `Revenue = SUM(Sales[Sales Amount])` and `Profit = [Revenue] - [Cost]`

**8.** In the Power BI Desktop formula bar, how do you enter a carriage return without committing the formula?
A. Shift+Enter
B. Enter
C. Ctrl+Z
D. Tab

**9.** What does `IF(<logical_test>, <value_if_true>)` return when the test is FALSE?
A. FALSE
B. Zero
C. An error
D. BLANK

**10.** `DIVIDE([Profit], [Revenue])` runs where Revenue is zero. No alternate result is passed in. What does it return?
A. Zero
B. An error
C. BLANK
D. Infinity

**11.** Which comparison operator does NOT treat BLANK as equal to zero?
A. == (strict equal to)
B. = (equal to)
C. >= (greater than or equal to)
D. <> (not equal to)

**12.** Which operator concatenates two text values?
A. +
B. &
C. &&
D. ||

---

## Section B — True / False

**13.** Over 80 DAX functions also exist in Excel, because DAX was designed so that Excel users could become productive quickly. **(True/False)**

**14.** In DAX, BLANK means the same as the number zero. **(True/False)**

**15.** When the denominator is a constant value, the divide operator (/) is recommended over the DIVIDE function. **(True/False)**

**16.** Whitespace in a DAX formula slows the calculation down, so keep formulas on one line. **(True/False)**

---

## Section C — Scenario / Choose the Best Option

**17.** This calculated column returns wrong amounts:
`Extended Amount = Sales[Order Quantity] * Sales[Unit Price] * 1 - [Unit Price Discount Pct]`
How do you fix it?
A. Replace the multiplication operators with the SUMX function
B. Add parentheses: `Sales[Order Quantity] * Sales[Unit Price] * (1 - [Unit Price Discount Pct])`
C. Use the strict equal to operator (==)
D. Convert the column to a measure

**18.** A Revenue YoY % measure calls `CALCULATE([Revenue], SAMEPERIODLASTYEAR('Date'[Date]))` twice: once in the numerator and once in the denominator. How should you improve it?
A. Replace DIVIDE with the / operator
B. Split it into two calculated columns
C. Remove SAMEPERIODLASTYEAR and filter the visual instead
D. Store the prior-year revenue in a variable with VAR, then refer to it twice in RETURN

**19.** The sales manager wants to know how many *different* customers bought something, not how many purchases were made. Which function should the measure use?
A. DISTINCTCOUNT
B. COUNT
C. COUNTROWS
D. SUM

**20.** You need a measure that returns revenue only for Australia and New Zealand, whatever other filters apply to the Country-Region column. Which formula fits?
A. `ANZ Revenue = IF(Customer[Country-Region] = "Australia", [Revenue])`
B. `ANZ Revenue = [Revenue] & "Australia" & "New Zealand"`
C. `ANZ Revenue = CALCULATE([Revenue], Customer[Country-Region] IN {"Australia", "New Zealand"})`
D. `ANZ Revenue = DIVIDE([Revenue], 2)`

---

## Answer Key & Rationale

**1. C — Calculated tables, calculated columns, and measures.** These are the three model calculation types. DAX can also define row-level security rules, but those aren't model calculations.

**2. A — Connect to an external data source.** A calculated table can only duplicate or transform data already in the model, or generate a series such as dates. Connecting to external data is a Power Query task.

**3. D — When the semantic model is refreshed.** In an Import table, a calculated column is evaluated at refresh and stored, which adds to model size. In a DirectQuery table, the source database evaluates it when the table is queried.

**4. B — Measures are evaluated at query time and their results are never stored.** Measures summarize model data on demand, while calculated columns are evaluated row by row at refresh. Both must return a single value; only calculated tables return a table.

**5. B — Tables, columns, and measures.** A formula can't reference a hierarchy or hierarchy level, though it can reference the column a level is based on.

**6. C — Date is a DAX function name, so it is a reserved word.** Quotation marks can be dropped only when a table name has no spaces and isn't a reserved word, as with a table named Airport.

**7. D — `Revenue = SUM(Sales[Sales Amount])` and `Profit = [Revenue] - [Cost]`.** Always precede column references with the table name, and never precede measure references with one. Measures are model-level objects; their home table is only cosmetic.

**8. A — Shift+Enter.** Pressing Enter alone commits the formula. Line breaks between function arguments make long formulas easier to read and troubleshoot.

**9. D — BLANK.** When value_if_false isn't provided and the test is FALSE, IF returns BLANK. Optional arguments are shown in square brackets in the documentation.

**10. C — BLANK.** DIVIDE handles division by zero or BLANK and returns BLANK, or the alternate result if you pass one in. It is also better optimized than testing the denominator with IF.

**11. A — == (strict equal to).** All other comparison operators treat BLANK as zero, an empty string, December 30, 1899, or FALSE. So `[Revenue] = 0` is TRUE for zero or BLANK, while `[Revenue] == 0` is TRUE only for zero.

**12. B — &.** The ampersand joins text, as in `'Product'[Model] & "-" & 'Product'[Color]`. && is the logical AND operator and || is logical OR.

**13. True.** DAX came from the Power Pivot add-in for Excel 2010, and over 80 Excel functions such as IF, SUM, ROUND, and LEFT are available. Modeling functions such as iterators and time intelligence exist only in DAX.

**14. False.** BLANK represents the absence of a value, used for both database NULLs and blank Excel cells. Arithmetic treats it as zero, but that is a conversion, not the same value.

**15. True.** A constant denominator can't be zero, so the / operator avoids DIVIDE's unnecessary test and performs better. Use DIVIDE when the denominator is an expression that could return zero or BLANK.

**16. False.** Whitespace such as spaces, tabs, and carriage returns doesn't change the logic or hurt performance. Microsoft recommends formatting formulas generously to make them easier to read.

**17. B — Add parentheses around `1 - [Unit Price Discount Pct]`.** Multiplication has higher precedence than subtraction, so without parentheses the discount is subtracted after the multiplication. Parentheses force the subtraction first.

**18. D — Store the prior-year revenue in a variable with VAR, then refer to it twice in RETURN.** Variables are evaluated once, so the measure runs in about half the time and is easier to read and test. Replacing DIVIDE would lose its division-by-zero handling.

**19. A — DISTINCTCOUNT.** DISTINCTCOUNT counts unique values, so repeat customers are counted once. COUNT and COUNTROWS would count every purchase row.

**20. C — `ANZ Revenue = CALCULATE([Revenue], Customer[Country-Region] IN {"Australia", "New Zealand"})`.** CALCULATE applies the filter, and IN with a table constructor in braces creates an OR across both values. IF in a measure can't test a column value directly without an aggregation.
