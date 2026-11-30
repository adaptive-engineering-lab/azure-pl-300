# PL-300 Practice Quiz — Create DAX calculations in semantic models

Source module: https://learn.microsoft.com/en-us/training/modules/dax-power-bi-create-calculations/
Units covered: Create calculated tables | Create calculated columns | Understand implicit measures | Create explicit measures | Use iterator functions

PL-300 domains: **Model the data** (Create calculated tables or columns; Create single aggregation measures; Identify implicit measures and replace with explicit measures; Create a measure by using quick measures; Implement role-playing dimensions)

---

## Section A — Multiple Choice

**1.** You create a calculated table with `Ship Date = 'Date'`. What happens to Ship Date when the Date table is refreshed?
A. Nothing; Ship Date keeps the rows it had when it was created
B. It is recalculated so it stays synchronized with Date
C. It is deleted and must be created again
D. It becomes a DirectQuery table

**2.** What does the argument in `CALENDARAUTO(6)` specify?
A. The number of years the table covers
B. The first month of the financial year
C. The number of columns to generate
D. The last month of the financial year

**3.** The earliest date in a model is October 15, 2021, and the latest is June 15, 2022. Which dates does `CALENDARAUTO(6)` return?
A. July 1, 2021, to June 30, 2022
B. October 15, 2021, to June 15, 2022
C. January 1, 2021, to December 31, 2022
D. October 1, 2021, to June 30, 2022

**4.** Custom columns in Power Query are generally preferred over DAX calculated columns. When is a calculated column the recommended choice?
A. When the column only concatenates two text columns
B. When the data source is a SQL database
C. When the formula needs a DAX-only function such as RELATED, or depends on summarized model data
D. When you want the smallest possible model size

**5.** What does the RELATED function return?
A. A value from the one side of a relationship
B. A table of values from the many side of a relationship
C. A value from a table that has no relationship
D. The relationship's cardinality

**6.** A calculated column needs a value from another table, but no relationship exists between the tables. Which function should you use?
A. RELATED
B. RELATEDTABLE
C. USERELATIONSHIP
D. LOOKUPVALUE

**7.** Why would a modeler set the default summarization of a Unit Price column to Average?
A. Average is the only summarization available for decimal columns
B. Unit prices are rates, so adding them together gives a meaningless result
C. It turns the column into an explicit measure
D. It removes the sigma symbol from the Data pane

**8.** A report author adds a text column to a visual. Which summarizations can they choose for it?
A. Sum, Average, and Median
B. Earliest and Latest
C. First, Last, Count, and Count (Distinct)
D. None; text columns can't be summarized

**9.** An order can have several order lines in the Sales table. Which measure returns the number of orders?
A. `COUNT(Sales[SalesOrderLineKey])`
B. `COUNTROWS(Sales)`
C. `SUM(Sales[Order Quantity])`
D. `DISTINCTCOUNT('Sales Order'[Sales Order])`

**10.** What is a compound measure?
A. A measure that references one or more other measures
B. A measure that aggregates a single column
C. A measure stored in a calculated table
D. A measure created with Quick measures

**11.** By default, how does RANKX order values and handle ties?
A. Ascending order, and ties share the next rank without skipping
B. Ascending order, and ties are broken alphabetically
C. Descending order, and the rank after a tie is skipped
D. Descending order, and ties receive no rank

**12.** Two products tie for tenth place. Which RANKX argument makes the next product rank eleventh instead of twelfth?
A. SKIP
B. DENSE
C. ASC
D. ALL

---

## Section B — True / False

**13.** Power BI internally converts `SUM(Sales[Sales Amount])` to the equivalent SUMX expression, so both forms perform the same. **(True/False)**

**14.** Calculated columns are evaluated using filter context at query time. **(True/False)**

**15.** A measure can return a column directly, as in `Amount = Sales[Sales Amount]`, without an aggregation function. **(True/False)**

**16.** A Quick measure generates a DAX formula that you can review after the measure is created. **(True/False)**

---

## Section C — Scenario / Choose the Best Option

**17.** A model has a Profit Amount calculated column in Sales, and a Profit measure that sums it. Revenue and Cost measures already exist. How should you optimize the model?
A. Convert the Profit measure into a second calculated column
B. Add an index to the Profit Amount column
C. Redefine Profit as `[Revenue] - [Cost]` and remove the calculated column
D. Move the Profit measure to a different home table

**18.** The Sales table has one row per order line. You need average revenue per *sales order*, not per line. Which measure fits?
A. `AVERAGEX(Sales, Sales[Order Quantity] * Sales[Unit Price])`
B. `AVERAGEX(VALUES('Sales Order'[Sales Order]), [Revenue])`
C. `AVERAGE(Sales[Sales Amount])`
D. `DIVIDE([Revenue], COUNTROWS(Sales))`

**19.** A Product Quantity Rank measure shows 1 in the table's total row, which confuses users. How do you show BLANK in the total instead?
A. Change the RANKX order to ascending
B. Remove the ALL function from the measure
C. Use RANKX on the Sales table instead of the Product column
D. Wrap the RANKX expression in `IF(HASONEVALUE('Product'[Product]), ...)`

**20.** You need a Discount measure: for each sales row, order quantity times the difference between the product's list price (in the Product table) and the sale's unit price, summed. Which formula fits?
A. `SUMX(Sales, Sales[Order Quantity] * (RELATED('Product'[List Price]) - Sales[Unit Price]))`
B. `SUM(Sales[Order Quantity]) * (SUM('Product'[List Price]) - SUM(Sales[Unit Price]))`
C. `SUMX('Product', 'Product'[List Price] - Sales[Unit Price])`
D. `LOOKUPVALUE('Product'[List Price], Sales[Order Quantity])`

---

## Answer Key & Rationale

**1. B — It is recalculated so it stays synchronized with Date.** A calculated table that duplicates another is recalculated whenever its source refreshes. Its extra size and refresh time are the cost of letting users filter by a second date role.

**2. D — The last month of the financial year.** Passing 6 sets June as the year end; without the argument the year ends in December. CALENDARAUTO scans the model's date columns to find the range.

**3. A — July 1, 2021, to June 30, 2022.** CALENDARAUTO returns complete financial years that span the data, which marking a date table requires. With June as the year end, that is July 1 through June 30.

**4. C — When the formula needs a DAX-only function such as RELATED, or depends on summarized model data.** Power Query columns load more compactly, so calculated columns are reserved for DAX-only logic or for columns added to calculated tables. Simple concatenation can be done in Power Query.

**5. A — A value from the one side of a relationship.** RELATED works in row context to fetch a related value, such as a product's list price for each sale. RELATEDTABLE returns a table of rows from the many side.

**6. D — LOOKUPVALUE.** LOOKUPVALUE finds a value without a relationship. When a relationship exists, RELATED is preferred because it is usually faster.

**7. B — Unit prices are rates, so adding them together gives a meaningless result.** Prices are non-additive, so Average is a sensible default. Report authors can still change it, which is a limit of implicit measures.

**8. C — First, Last, Count, and Count (Distinct).** Non-numeric columns can still be summarized even without the sigma symbol. Earliest and Latest are the options for date columns.

**9. D — `DISTINCTCOUNT('Sales Order'[Sales Order])`.** The sales order number repeats for each line, so counting distinct values gives the order count. COUNT and COUNTROWS on Sales give the order line count.

**10. A — A measure that references one or more other measures.** For example, `Profit = [Revenue] - [Cost]`. A simple measure aggregates a single column or table.

**11. C — Descending order, and the rank after a tie is skipped.** Descending order ranks the highest value first. After two products tie for tenth, the next is twelfth unless you use dense ranking.

**12. B — DENSE.** The DENSE argument assigns the next rank after a tie without skipping numbers. ALL is used inside RANKX to rank across all products, not to change tie handling.

**13. True.** Single-column summarization functions such as SUM are shorthand for their X iterator equivalents. The two Revenue measures return the same result with the same performance.

**14. False.** Calculated columns use row context and are evaluated at data refresh time. Measures are the ones evaluated in filter context at query time.

**15. False.** Measures can't reference a column directly; they must summarize it with a function such as SUM, even when only one row is in context.

**16. True.** Power BI generates the DAX expression, such as `DIVIDE([Profit], [Revenue])` for a division Quick measure, and you can review it. This helps you learn DAX.

**17. C — Redefine Profit as `[Revenue] - [Cost]` and remove the calculated column.** The compound measure gives the same result without storing a value per row, so the model gets smaller and refreshes faster. Another calculated column would make the model bigger.

**18. B — `AVERAGEX(VALUES('Sales Order'[Sales Order]), [Revenue])`.** VALUES returns the unique orders in filter context, and AVERAGEX averages revenue per order. Iterating the Sales table directly averages per line instead.

**19. D — Wrap the RANKX expression in `IF(HASONEVALUE('Product'[Product]), ...)`.** HASONEVALUE is true for each product row but not for the total, so the total returns BLANK. Changing the sort order doesn't affect the total.

**20. A — The SUMX formula that uses RELATED to fetch the list price.** SUMX evaluates the expression for each sales row and RELATED fetches the list price from the one side. Multiplying sums of columns gives the wrong result.
