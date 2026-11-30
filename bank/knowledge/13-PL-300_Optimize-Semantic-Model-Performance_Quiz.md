# PL-300 Practice Quiz — Optimize semantic model performance

Source module: https://learn.microsoft.com/en-us/training/modules/optimize-semantic-model-performance/
Units covered: Use Performance analyzer to diagnose issues | Optimize DAX calculations | Reduce cardinality for better performance | Implement aggregations | Troubleshoot common performance issues

PL-300 domains: **Model the data** (Improve performance by identifying and removing unnecessary rows and columns; Identify poorly performing measures, relationships, and visuals by using Performance Analyzer and DAX query view; Improve performance by reducing granularity)

---

## Section A — Multiple Choice

**1.** Where do you open Performance analyzer in Power BI Desktop?
A. File > Options and settings > Diagnostics
B. The Format pane of the selected visual
C. The Optimize ribbon > Performance analyzer
D. Model view > Properties pane

**2.** Which Performance analyzer category is the most common bottleneck?
A. DAX query
B. Visual display
C. Direct query
D. Other

**3.** What does the "Other" category in Performance analyzer measure?
A. Time to render the visual, including geocoding
B. Time for queries sent to an external DirectQuery source
C. Time spent refreshing the semantic model
D. Background processing, such as waiting for other visuals, preparing queries, and network overhead

**4.** What should you do before every Performance analyzer test to get accurate results?
A. Publish the report to the Power BI service
B. Clear the visual cache
C. Turn off all relationships
D. Delete the slowest visual

**5.** In Power BI Desktop, how do you get the exact DAX query a visual sends to the model?
A. Expand the visual in Performance analyzer and select Run in DAX query view or Copy query
B. Open Power Query Editor and select View Native Query
C. Right-click the visual and select Show as a table
D. Export the visual's data to CSV

**6.** What do Server Timings in DAX Studio show?
A. How long the visual takes to render on screen
B. The size of each table and column
C. Query time split into formula engine (FE) and storage engine (SE) time
D. The refresh history of the semantic model

**7.** How does the VertiPaq engine encode a numeric column compared to a text column?
A. Numeric columns use hash encoding, which is less efficient than text
B. Numeric columns use value encoding, which is more efficient than the hash encoding used for text
C. Both use the same encoding, so data type doesn't matter
D. Numeric columns aren't compressed at all

**8.** What is it called when you stop importing columns that aren't used in relationships, measures, visuals, or security roles?
A. Horizontal filtering
B. Query folding
C. Bucketing
D. Vertical filtering

**9.** Which measure is the more efficient way to count large orders?
A. `COUNTROWS(FILTER(Sales, Sales[Amount] > 1000))`
B. `SUMX(Sales, IF(Sales[Amount] > 1000, 1))`
C. `CALCULATE(COUNTROWS(Sales), Sales[Amount] > 1000)`
D. `COUNTX(FILTER(ALL(Sales), Sales[Amount] > 1000), Sales[Amount])`

**10.** What does wrapping a filter in KEEPFILTERS inside CALCULATE do?
A. Adds the filter while preserving existing filter context instead of replacing it
B. Removes every filter from the table
C. Makes the filter iterate the table row by row
D. Turns the filter into a calculated column

**11.** In a user-defined aggregation design, which storage modes do the tables usually use?
A. Both tables use DirectQuery
B. Both tables use Import
C. The aggregation table uses DirectQuery and the detail table uses Import
D. The aggregation table uses Import and the detail table uses DirectQuery

**12.** How many days of query data does the query log hold for automatic aggregations training?
A. One day
B. Seven days
C. 30 days
D. 90 days

---

## Section B — True / False

**13.** Performance analyzer is also available in the Power BI service, by opening a report in edit mode and selecting View > Performance analyzer. **(True/False)**

**14.** In the Power BI service, Performance analyzer has a Run in DAX query view button that opens the visual's query directly. **(True/False)**

**15.** Aggregation tables should be visible to report authors so they can pick the right table for each visual. **(True/False)**

**16.** Best Practice Analyzer checks a semantic model against more than 60 rules, and in Microsoft Fabric it runs from a notebook opened from the semantic model. **(True/False)**

---

## Section C — Scenario / Choose the Best Option

**17.** After clearing the cache, Performance analyzer shows four visuals loading in under 300 ms, while a Product detail table takes 4,800 ms, with 4,500 ms in DAX query. What is the next step?
A. Change the report theme
B. Copy the Product detail table's query and analyze it in DAX query view or DAX Studio
C. Add more visuals to spread the load
D. Switch every table to DirectQuery

**18.** A Sales table has an OrderDateTime column stored to the millisecond, but reports only analyze sales by day. How do you reduce the model's size?
A. Hide the column in Model view
B. Sort the column by another column
C. Create a DAX calculated column that rounds the value
D. Truncate the column to a date in Power Query before loading

**19.** A visual's DAX query runs quickly in DAX query view, but the visual is still slow on the report page. It shows a table with 50,000 rows. What is the likely fix?
A. Reduce the data the visual renders, for example with a Top N filter
B. Rewrite the measure with variables
C. Add more measures to the table visual
D. Enable bidirectional filtering on all relationships

**20.** A DirectQuery fact table holds billions of rows, and most report queries summarize sales by month, region, and product category. Which approach speeds up those queries while still allowing detail queries?
A. Import the whole fact table into memory
B. Remove the date table from the model
C. Create a hidden Import aggregation table at that grain and map it in Manage aggregations
D. Add a calculated column for each month

---

## Answer Key & Rationale

**1. C — The Optimize ribbon > Performance analyzer.** The pane opens to the right of the report canvas, and you select Start recording to capture timings. In the service, it's under the View menu in edit mode.

**2. A — DAX query.** DAX query is the time for the visual to send its query to the model and get results back. If it dominates, look at the model or the measure.

**3. D — Background processing, such as waiting for other visuals, preparing queries, and network overhead.** Because most operations run one after another on a single UI thread, a visual can spend time waiting in a queue. Rendering time is Visual display.

**4. B — Clear the visual cache.** Cached data can hide the real query execution time. Change one thing at a time and record baselines before and after.

**5. A — Expand the visual in Performance analyzer and select Run in DAX query view or Copy query.** You can then run the query, inspect its structure, and test changes. View Native Query is for Power Query folding, not visual queries.

**6. C — Query time split into formula engine (FE) and storage engine (SE) time.** DAX Studio is a free, open-source tool that also shows query plans and model metrics, which Performance analyzer and DAX query view don't expose.

**7. B — Numeric columns use value encoding, which is more efficient than the hash encoding used for text.** That is why storing an order number such as "SO123456" as a number without its prefix can help.

**8. D — Vertical filtering.** Removing columns is vertical filtering. Removing rows you don't need, such as old history, is horizontal filtering.

**9. C — `CALCULATE(COUNTROWS(Sales), Sales[Amount] > 1000)`.** A column predicate avoids iterating the whole table. COUNTROWS over FILTER on a large table is a known expensive pattern.

**10. A — Adds the filter while preserving existing filter context instead of replacing it.** For example, `KEEPFILTERS(Sales[Channel] = "Online")` respects existing slicer selections. Removing filters is what REMOVEFILTERS and ALL do.

**11. D — The aggregation table uses Import and the detail table uses DirectQuery.** Summary queries return from memory, and finer-grained queries fall through to the detail table. This requires a composite model with both tables related to the same dimensions.

**12. B — Seven days.** Training evaluates the query log and creates in-memory aggregations, then adapts as query patterns change. Automatic aggregations need Premium, Premium Per User, or Fabric capacity.

**13. True.** The timing breakdown and copy query features work the same way as in Power BI Desktop.

**14. False.** The service has no Run in DAX query view button. You copy the query, select Open data model, and paste it into DAX query view in the web modeling experience.

**15. False.** Aggregation tables should be hidden. The query engine uses them automatically when a query matches their grain and function.

**16. True.** Best Practice Analyzer flags issues such as unused columns, high-cardinality keys, and inefficient DAX. Without Fabric, Tabular Editor runs the same rule set.

**17. B — Copy the Product detail table's query and analyze it in DAX query view or DAX Studio.** That visual is the clear outlier, and its time is almost all DAX query time, which points to an expensive measure or too much data. Theme and visual count aren't the cause.

**18. D — Truncate the column to a date in Power Query before loading.** Going from millisecond datetime values to dates cuts the column's cardinality from millions of values to a few thousand. Hiding a column doesn't make it smaller, and Power Query columns compress better than DAX calculated columns.

**19. A — Reduce the data the visual renders, for example with a Top N filter.** A fast query with a slow visual points to rendering. More measures would make the visual's query heavier.

**20. C — Create a hidden Import aggregation table at that grain and map it in Manage aggregations.** Common summary queries return from the in-memory aggregation, and detail queries fall through to the DirectQuery table. Importing billions of rows is what the design avoids.
