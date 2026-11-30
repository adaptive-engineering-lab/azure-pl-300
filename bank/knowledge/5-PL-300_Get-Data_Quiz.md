# PL-300 Practice Quiz — Get data in Power BI

Source module: https://learn.microsoft.com/en-us/training/modules/get-data/
Units covered: Get data from files | Get data from relational data sources | Create dynamic reports with parameters | Get data from a NoSQL database | Get data from online services | Select a storage mode | Get data from Azure Analysis Services | Fix performance issues | Resolve data import errors

PL-300 domains: **Prepare the data** (Identify and connect to data sources; Change data source settings; Choose between DirectLake, DirectQuery, and Import; Create and modify parameters; Resolve data import errors)

---

## Section A — Multiple Choice

**1.** Where should you store an Excel file so that changes to it are picked up by the Power BI semantic model, reports, and dashboards automatically?
A. On your local computer
B. In OneDrive for Business
C. Embedded inside the .pbix file
D. In Power BI Mobile

**2.** In the Navigator window, which button opens Power Query Editor so you can review and clean the data before it loads?
A. Load
B. Refresh
C. Transform Data
D. Close & Apply

**3.** When you connect to a SQL Server database, which data connectivity mode is selected by default?
A. DirectQuery
B. Connect live
C. Dual
D. Import

**4.** Why should you avoid `SELECT *` when you import data with a SQL statement?
A. It imports columns you don't need, adding redundant data and hurting performance
B. It prevents you from adding a WHERE clause
C. Power BI can't import more than 50 columns from one statement
D. It disables scheduled refresh for the semantic model

**5.** Instead of writing a filtering SQL query directly in Power BI, what is the recommended practice?
A. Write the filter logic in a DAX measure
B. Create a view in the database, which can take part in query folding
C. Import the whole table and filter it with a slicer
D. Export the table to CSV before importing it

**6.** Where in Power Query Editor do you create a parameter?
A. Model view > Properties pane
B. The Format pane in report view
C. Home > Manage parameters > New parameter
D. File > Options and settings > Security

**7.** You import JSON documents from Azure Cosmos DB and the preview shows only Record values. How do you turn them into columns?
A. Change the column's data type to Text
B. Use Group By on the column
C. Pivot the column
D. Select the expand button in the column header and choose the fields

**8.** Which languages can you use to query an Azure Analysis Services model directly?
A. T-SQL and KQL
B. DAX and MDX
C. M and Python
D. SQL and SPARQL

**9.** What does choosing Connect live for Azure Analysis Services do?
A. Keeps the data and DAX calculations in Analysis Services instead of importing them into Power BI
B. Copies the whole model into Power BI once a day
C. Converts the model to DirectQuery against SQL Server
D. Imports the measures but leaves the data behind

**10.** What does query folding do?
A. Compresses the .pbix file before it is published
B. Combines every query into a single table
C. Translates Power Query steps into a native query so the data source does the work
D. Caches query results inside Power BI Desktop

**11.** In Applied Steps, View Native Query is greyed out for a step. What does that tell you?
A. The data source is offline
B. The step contains an error
C. You don't have permission to read the source
D. Query folding isn't possible for that step

**12.** Which Power Query tool shows how long each step takes to run, so you can find bottlenecks while loading and transforming data?
A. Performance Analyzer
B. Query diagnostics
C. Column profile
D. DAX query view

---

## Section B — True / False

**13.** Importing a local Excel file creates a link, so later changes to the file appear in Power BI automatically. **(True/False)**

**14.** DirectQuery doesn't keep a cached copy of the data, so reports always show the latest data from the source. **(True/False)**

**15.** Adding an index column is a transformation that prevents query folding. **(True/False)**

**16.** When you use DirectQuery against a SQL database, pulling data from stored procedures or common table expressions (CTEs) is recommended for performance. **(True/False)**

---

## Section C — Scenario / Choose the Best Option

**17.** Security policy forbids keeping local copies of the Sales department's data, and several of its tables are very large. Which storage mode should you use?
A. DirectQuery
B. Import
C. Import with an hourly scheduled refresh
D. Copy the tables to Excel and import the workbook

**18.** Importing a large SQL Server table fails with "Timeout expired". You need all of the table's columns. What is the best approach?
A. Switch the query to `SELECT *`
B. Add more joins and aggregations to the SQL statement
C. Pull the columns in two smaller queries and merge them back together in Power Query
D. Change the table's storage mode to Dual

**19.** Importing from an Excel workbook fails with "We couldn't find any data formatted as a table". How do you fix it?
A. Save the workbook as CSV and connect with the SQL Server connector
B. Change the column data types in Power Query
C. Turn on query folding for the query
D. Select the data in Excel, format it as a table with Ctrl+T, and import again

**20.** A report starts failing with "Couldn't find file" after the source CSV moves to a new folder. What should you do?
A. Update the file path in the Source step's settings or in Data source settings
B. Rebuild the report from scratch
C. Clear the data source permissions
D. Delete the query and remove its visuals

---

## Answer Key & Rationale

**1. B — In OneDrive for Business.** Power BI connects regularly to a file on OneDrive for Business and updates the semantic model, reports, and dashboards when it changes. A local file is copied into a new semantic model, so later changes to it are not reflected.

**2. C — Transform Data.** Transform Data opens Power Query Editor, where you can remove rows and columns, fix errors, and shape the data first. Load sends the data into the model in its current state.

**3. D — Import.** Import is the default and recommended connectivity mode in the SQL Server database dialog. DirectQuery is the alternative when you must not copy the data.

**4. A — It imports columns you don't need, adding redundant data and hurting performance.** Listing only the required columns keeps the semantic model lean. SELECT * can still be combined with a WHERE clause, so B is not the reason.

**5. B — Create a view in the database, which can take part in query folding.** A view lives in the source database, and when Power BI uses it, Power Query can optimize retrieval through query folding. Filtering with a slicer after importing the whole table still loads all the rows.

**6. C — Home > Manage parameters > New parameter.** Parameters are created in Power Query Editor, where you name them, choose a type, and set suggested values. The Properties pane in Model view is for table and column properties.

**7. D — Select the expand button in the column header and choose the fields.** Cosmos DB documents arrive as Record values, and expanding the column turns the chosen fields into columns, optionally without the original column name as a prefix. Changing the type to Text would not split a record into fields.

**8. B — DAX and MDX.** Analysis Services models can be queried with DAX or MDX rather than the T-SQL you would use against SQL Server. KQL is used for Azure Data Explorer and Eventhouse, not Analysis Services.

**9. A — Keeps the data and DAX calculations in Analysis Services instead of importing them into Power BI.** Because the tabular model and DAX are compatible with Power BI, a live connection reuses them where they are, and reports update when the service refreshes. Import is the option that copies data into Power BI.

**10. C — Translates Power Query steps into a native query so the data source does the work.** Folding pushes transformations such as filters, renames, and groupings to the source server, which makes refreshes more efficient. It does not cache results in Power BI Desktop.

**11. D — Query folding isn't possible for that step.** When View Native Query isn't available, that step can't be folded, so you work backward through Applied Steps to find the last step that still folds. An error or offline source would show an error rather than a greyed-out option.

**12. B — Query diagnostics.** Query diagnostics, under Tools in Power Query Editor, records how long steps take while you load, refresh, and transform data. Performance Analyzer measures report visuals, not Power Query steps.

**13. False.** A local file is not linked: its data is copied into a new semantic model, so later changes to the file are not reflected. Use OneDrive for Business or SharePoint to keep the file and the model in sync.

**14. True.** DirectQuery queries the source each time instead of caching a copy, so you always see current data and meet requirements that forbid local copies. It also avoids loading very large tables into Power BI.

**15. True.** Adding an index column can't be expressed as a SELECT statement against the source, so query folding stops at that step. Filters, groupings, joins, and unions are the kinds of steps that can fold.

**16. False.** For DirectQuery against SQL databases, avoid pulling data from stored procedures or CTEs. Native queries and processing as much as possible in the source give better performance.

**17. A — DirectQuery.** DirectQuery leaves the data in the source, which satisfies the no-local-copies rule and avoids loading very large tables. Any Import option, however often it refreshes, stores a copy in Power BI.

**18. C — Pull the columns in two smaller queries and merge them back together in Power Query.** A timeout means the query exceeded the source's limit, so smaller chunks combined in Power Query get all the columns without one heavy query. More joins and aggregations would make the query slower, not faster.

**19. D — Select the data in Excel, format it as a table with Ctrl+T, and import again.** Power BI expects Excel data formatted as a table, and the first row usually becomes the column headers. Data types and query folding don't affect whether Power BI finds a table.

**20. A — Update the file path in the Source step's settings or in Data source settings.** When a file moves, point the query at the new location; keep the same file structure so the model doesn't break. Rebuilding the report or deleting the query loses work unnecessarily.
