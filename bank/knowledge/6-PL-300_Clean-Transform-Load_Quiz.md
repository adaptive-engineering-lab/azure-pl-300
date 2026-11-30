# PL-300 Practice Quiz — Clean, transform, and load data in Power BI

Source module: https://learn.microsoft.com/en-us/training/modules/clean-data-power-bi/
Units covered: Shape the initial data | Simplify the data structure | Evaluate and change column data types | Combine multiple tables into a single table | Profile data in Power BI | Use Advanced Editor to modify M code

PL-300 domains: **Prepare the data** (Evaluate data, including data statistics and column properties; Resolve inconsistencies, unexpected or null values, and data quality issues; Select appropriate column data types; Pivot, unpivot, and transpose data; Merge and append queries)

---

## Section A — Multiple Choice

**1.** How do you open Power Query Editor from Power BI Desktop?
A. View > Advanced Editor
B. Model view > Manage relationships
C. The Format pane in report view
D. Home > Transform data

**2.** A CSV file imports with its column names sitting in the first data row and headers named Column1, Column2, and so on. Which feature fixes this?
A. Use First Row as Headers
B. Remove Top Rows
C. Transpose
D. Replace Values

**3.** What happens to the original data source when you apply shaping steps in Power Query Editor?
A. The changes are written back to the source on the next refresh
B. Nothing; Power Query only shapes its own view of the data
C. The source table is locked while the steps run
D. The rows you removed are deleted from the source

**4.** Why should you remove unnecessary columns as early as possible?
A. Power Query can't load more than 100 columns
B. Removing columns later deletes relationships automatically
C. It keeps the model focused and improves performance, especially before relationships are built
D. A removed column can never be added back

**5.** You have selected the columns you want to keep. Which command removes all the others?
A. Remove Duplicates
B. Remove Top Rows
C. Remove Columns
D. Remove Other Columns

**6.** A worksheet has a Month column and a separate sales column for each year (2018, 2019). You want three columns: Month, Year, and SalesAmount. Which transformation do you use on the year columns?
A. Unpivot
B. Pivot Column
C. Transpose
D. Merge Queries

**7.** Which feature turns flat data into a table with an aggregate value, such as a count or sum, for each unique value in a column?
A. Unpivot Columns
B. Pivot Column
C. Remove Duplicates
D. Append Queries

**8.** A Freight column contains nulls that mean "no freight". Why would you replace them with zero?
A. Null values break relationships between tables
B. Power BI can't load null values
C. So averages of the column calculate correctly
D. To reduce the size of the .pbix file

**9.** By default, how many rows does Power BI examine to detect column data types and build column profiles?
A. The first 100 rows
B. The first 500 rows
C. The first 1,000 rows
D. Every row in the dataset

**10.** What does appending queries do?
A. Adds the rows of one table to another
B. Adds columns from another table, matched on a key column
C. Removes duplicate rows from a table
D. Replaces null values in every column

**11.** Which join kind returns all rows from the first table and only the matching rows from the second?
A. Inner
B. Full outer
C. Right anti
D. Left outer

**12.** Which Data Preview option shows the percentage of values in each column that are valid, in error, and empty?
A. Column distribution
B. Column quality
C. Column profile
D. Value distribution

---

## Section B — True / False

**13.** In Power Query Editor you can select a single cell and type over its value, as you can in Excel. **(True/False)**

**14.** If an OrderDate column has the Text data type, time intelligence measures such as TOTALYTD fail until you change it to Date. **(True/False)**

**15.** Changing a column's data type in Power Query Editor is recorded as a Changed Type step that runs every time the data refreshes. **(True/False)**

**16.** Reordering steps in the Advanced Editor is always safe, because each step is independent of the steps before it. **(True/False)**

---

## Section C — Scenario / Choose the Best Option

**17.** You need one master contact list built from the Employees, Suppliers, and Customers tables, and you want to keep the original three queries unchanged. What should you do?
A. Merge the three queries with an inner join
B. Append Suppliers and Customers into the Employees query
C. Give each table the same column names, then use Append Queries as New
D. Pivot the three tables on the name column

**18.** The Sales team wants each order and its detail lines in one table. The Orders and OrderDetails tables share an OrderID column. Which approach fits?
A. Merge the queries on OrderID
B. Append the two queries
C. Unpivot the OrderDetails columns
D. Remove duplicates from OrderID

**19.** A column profile shows a suspicious maximum in the Quantity column, but you know the profile only covered part of the table. How do you make sure the profile considers every row?
A. Remove the top rows of the table
B. Change the column's data type to Text
C. Use Replace Values on the column
D. In the status bar, switch to column profiling based on the entire data set

**20.** A query refers to a database name that has changed, and you're comfortable reading code. What is the quickest fix?
A. Delete the query and rebuild every step
B. Edit the database name in the source step in the Advanced Editor, then select Done
C. Use Replace Values on every column
D. Change the table's storage mode

---

## Answer Key & Rationale

**1. D — Home > Transform data.** Transform data on the Home tab opens Power Query Editor. The Advanced Editor is inside Power Query Editor, so you need to be there first.

**2. A — Use First Row as Headers.** Power Query assumes every row is data, so when the source's first row holds column names you promote it to headers. Remove Top Rows would discard those names instead of using them.

**3. B — Nothing; Power Query only shapes its own view of the data.** Your steps are recorded and reapplied each time the query connects, but the original source stays unchanged. Power Query never writes your changes back to the source.

**4. C — It keeps the model focused and improves performance, especially before relationships are built.** Columns you won't report on add no value, and removing them early is simplest. You can always add a column back later if requirements change.

**5. D — Remove Other Columns.** Remove Other Columns keeps the selected columns and removes the rest. Remove Columns does the opposite, removing the columns you selected.

**6. A — Unpivot.** Unpivoting the year columns turns them into Attribute and Value columns, which you rename Year and SalesAmount. That shape makes totals across years and later DAX measures straightforward.

**7. B — Pivot Column.** Pivot Column creates a column for each unique value and aggregates another column with a function such as Count, Sum, or Average. Unpivot goes the other way, turning columns into rows.

**8. C — So averages of the column calculate correctly.** If null means zero but stays null, it is left out of the average, which inflates the result. Power BI can load nulls; the issue is how they affect calculations.

**9. C — The first 1,000 rows.** Power BI scans the first 1,000 rows by default to detect data types, and column profiling uses the same sample. You can switch profiling to the entire data set from the status bar.

**10. A — Adds the rows of one table to another.** Appending a 300-row table and a 100-row table gives 400 rows, so the columns should have matching names. Adding columns matched on a key is merging.

**11. D — Left outer.** A left outer join keeps every row from the first table and brings in only the matching rows from the second. An inner join keeps only the rows that match in both tables.

**12. B — Column quality.** Column quality shows the share of valid, error, and empty values, and ideally 100 percent are valid. Column distribution shows how values are spread and how many are distinct and unique.

**13. False.** Power Query doesn't let you edit one cell the way Excel does. To correct values you use features such as Replace Values, which apply to a whole column as a recorded step.

**14. True.** Time-based calculations require a column with the Date data type, so TOTALYTD returns an error on a Text column. An incorrect type also prevents date hierarchies and proper relationships.

**15. True.** Every change in Power Query Editor is saved as a step, and the Changed Type step reruns on each refresh. It is best to set data types in Power Query Editor before loading.

**16. False.** M code runs top-down and later steps refer to earlier steps by name, so reordering can break those dependencies. The `in` statement usually returns the last step as the result.

**17. C — Give each table the same column names, then use Append Queries as New.** Appending stacks the rows, and matching column names line them up in one consolidated table; As New leaves the originals untouched. Merging would add columns side by side, which is not a contact list.

**18. A — Merge the queries on OrderID.** Merging combines tables on a shared key column, like a SQL join, so each order gains its detail columns. Appending would stack orders and detail lines as separate rows.

**19. D — In the status bar, switch to column profiling based on the entire data set.** By default the profile only covers the first 1,000 rows, so outliers further down can be missed. Changing the data type or replacing values doesn't widen the sample.

**20. B — Edit the database name in the source step in the Advanced Editor, then select Done.** Every step is M code, and a database name can be changed directly in the source step. Rebuilding the query repeats work the code change avoids.
