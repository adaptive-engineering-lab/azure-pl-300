# PL-300 Practice Quiz — Configure a semantic model

Source module: https://learn.microsoft.com/en-us/training/modules/configure-semantic-model-power-bi/
Units covered: Configure relationships | Configure tables | Configure columns | Configure hierarchies | Configure measures | Configure parameters

PL-300 domains: **Model the data** (Configure table and column properties; Implement role-playing dimensions; Define a relationship's cardinality and cross-filter direction; Create a common date table; Create a measure by using quick measures)

---

## Section A — Multiple Choice

**1.** What do relationships between model tables do?
A. Copy columns from one table into another during refresh
B. Propagate filters applied on one table to another table
C. Merge two tables into one when the model is published
D. Enforce referential integrity in the data source

**2.** Why is a one-to-one relationship considered less than ideal?
A. One-to-one relationships can't propagate filters
B. One-to-one relationships are only supported in DirectQuery models
C. Power BI deletes one-to-one relationships on every refresh
D. Merging the queries in Power Query into a single table gives report authors a simpler model

**3.** A Target table stores values by product category, while the Product table stores one row per SKU. You relate the two tables on their Category columns. Which cardinality must the relationship use?
A. Many-to-many
B. One-to-one
C. One-to-many
D. Many-to-one, with Product on the "one" side

**4.** Which cross filter direction options are available for a one-to-one relationship?
A. Single only
B. Single to either table, or both
C. Both
D. None; one-to-one relationships don't filter

**5.** How does the model diagram show an inactive relationship?
A. As a dotted line
B. As a solid line
C. As a line with arrows at both ends
D. It isn't shown until you activate it

**6.** Which DAX function makes an inactive relationship active during the evaluation of a calculation?
A. RELATED
B. CROSSFILTER
C. TREATAS
D. USERELATIONSHIP

**7.** Which table or column property helps Q&A and Copilot resolve requests that use alternative names?
A. Description
B. Synonyms
C. Display folder
D. Data category

**8.** When you mark a table as a date table, what does Power BI Desktop check about the selected date column?
A. That it has a relationship to every fact table
B. That it uses the Date/Time data type with a time portion
C. That its values are unique, contain no BLANKs, and are contiguous
D. That it was created with the CALENDARAUTO function

**9.** A Month column with values like "2017 Aug" lists months alphabetically in a slicer. How do you make it sort chronologically?
A. Set the column's Sort by Column property to a numeric MonthKey column, then hide MonthKey
B. Change the column's data type to Date
C. Set the column's Summarize by property to None
D. Sort the slicer in descending order

**10.** A column stores links to product photos. Which data category lets a table, matrix, slicer, or multi-row card visual display the images?
A. Web URL
B. Barcode
C. Place
D. Image URL

**11.** How do parameters appear in the Data pane?
A. With a sigma symbol (Σ)
B. With a calculator icon
C. With a question mark symbol (?)
D. With a globe icon

**12.** What does Power BI Desktop create when you add a numeric range parameter?
A. A Power Query parameter and a new query
B. A disconnected calculated table and a measure that returns the selected value
C. A new column in the fact table
D. A hierarchy on the parameter values

---

## Section B — True / False

**13.** If you change a column's data type in Power BI Desktop, a step is appended to the Power Query query to change it there. **(True/False)**

**14.** A column's Format property controls how its values are stored in the model. **(True/False)**

**15.** A hierarchy can include levels based on columns from several different tables. **(True/False)**

**16.** If a model is queried with MDX, as it is with Analyze in Excel, you must create measures because report users can't summarize columns directly. **(True/False)**

---

## Section C — Scenario / Choose the Best Option

**17.** Salespeople can cover several regions, and each region can have several salespeople. You add a SalespersonRegion bridging table between Salesperson and Region, but filters on Salesperson don't reach Sales through Region. What should you do?
A. Change every relationship in the model to many-to-many
B. Merge the Salesperson and Region tables in Power Query
C. Set the relationship between SalespersonRegion and Region to cross filter in both directions, and hide the bridging table
D. Delete the bridging table and relate Salesperson directly to Region

**18.** The Sales table has OrderDate and ShipDate columns. Report users need to filter by order date and by ship date at the same time in one visual. What is the best design?
A. Create Order Date and Ship Date tables, each with an active relationship to Sales
B. Keep one Date table with an active and an inactive relationship to Sales
C. Make both relationships to the Date table bidirectional
D. Mark the Sales table as a date table

**19.** Report consumers want to use a slicer to choose whether a bar chart groups by Category, Subcategory, Product, or Color. What should you create?
A. A numeric range parameter
B. A hierarchy with all four columns
C. Four bookmarks, one for each column
D. A fields parameter that contains the four columns

**20.** Report authors keep setting the Unit Price column to Sum, which produces misleading results. How should you control how unit price is summarized?
A. Rename the column so it's harder to find
B. Create a measure with the correct summarization and hide the column
C. Set the column's Data category to Web URL
D. Move the column into a display folder

---

## Answer Key & Rationale

**1. B — Propagate filters applied on one table to another table.** For example, filtering the Year column of the Date table filters the related Sales table, and propagation continues along any relationship path. Relationships don't copy or merge data.

**2. D — Merging the queries in Power Query into a single table gives report authors a simpler model.** Merging reduces the number of model tables, so related fields such as Cost Price sit in one Product table. One-to-one relationships do work; they are just a less intuitive design.

**3. A — Many-to-many.** The Category column has many duplicates in the Product table and isn't unique in Target either, so neither side can be the "one" side. Many-to-many lets you relate a dimension to a fact table stored at a higher grain.

**4. C — Both.** A one-to-one relationship always filters in both directions. One-to-many relationships offer single or both, and many-to-many offer single to either table, or both.

**5. A — As a dotted line.** Active relationships are solid lines and inactive ones are dotted. The arrows in the middle of the line show the cross filter direction, not whether it is active.

**6. D — USERELATIONSHIP.** Only one active filter path can exist between two tables, and other paths must be inactive until a calculation turns one on with USERELATIONSHIP. RELATED reads a value from the one side of an existing relationship.

**7. B — Synonyms.** Synonyms give alternative names so Q&A and Copilot can better resolve requests that generate visuals or DAX. A description appears when authors hover over a field in the Data pane.

**8. C — That its values are unique, contain no BLANKs, and are contiguous.** Those validations make sure DAX time intelligence functions return correct results. The date table can come from the source, from Power Query, or from a DAX calculated table.

**9. A — Set the column's Sort by Column property to a numeric MonthKey column, then hide MonthKey.** MonthKey (year × 100 + month) sorts chronologically, and hiding it keeps report authors from using it directly. Changing the Month text to a Date type would lose the label format.

**10. D — Image URL.** Image URL tells Power BI the link points to an image, so supported visuals can render it. Web URL is for general web links, which a table or matrix can condense into a link icon.

**11. C — With a question mark symbol (?).** Parameters show a question mark, measures show a calculator icon, and summarizable numeric columns show a sigma symbol.

**12. B — A disconnected calculated table and a measure that returns the selected value.** The calculated table holds the range of values and has no relationship to other tables. A slicer filters it, and measures use the selected value, for example a hypothetical exchange rate.

**13. True.** The Data type property is inherited from Power Query, so changing it in Power BI Desktop appends a step to the query. Renaming a column does the same.

**14. False.** The Data type property is about how values are stored. The Format property is about how values are presented in visuals, for example a fixed decimal number shown as currency.

**15. False.** Hierarchy levels must be based on columns from the table that holds the hierarchy. For example, a Fiscal hierarchy on the Date table uses its Year, Quarter, and Month columns.

**16. True.** MDX clients such as Analyze in Excel can't summarize columns the way Power BI visuals can, so the model needs measures for them to work with.

**17. C — Set the relationship between SalespersonRegion and Region to cross filter in both directions, and hide the bridging table.** Filters then flow from Salesperson through the bridge to Region and on to Sales. The bridge should be hidden because report authors shouldn't use it directly.

**18. A — Create Order Date and Ship Date tables, each with an active relationship to Sales.** Only one relationship between two tables can be active, so a single role-playing Date table can't filter by both dates at once. Two date tables each keep an active relationship.

**19. D — A fields parameter that contains the four columns.** A fields parameter groups fields so a slicer selection decides which one the visual uses. A numeric range parameter is for what-if values, not field switching.

**20. B — Create a measure with the correct summarization and hide the column.** Setting Summarize by only sets a default that authors can change, so a measure plus a hidden column is how you control summarization. Renaming or moving the column doesn't stop misuse.
