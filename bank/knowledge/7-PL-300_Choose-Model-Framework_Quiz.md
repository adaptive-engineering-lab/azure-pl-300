# PL-300 Practice Quiz — Choose a Power BI model framework

Source module: https://learn.microsoft.com/en-us/training/modules/choose-power-bi-model-framework/
Units covered: Describe Power BI model fundamentals | Determine when to develop an import model | Determine when to develop a DirectQuery model | Determine when to develop a composite model | Choose a model framework

PL-300 domains: **Model the data** (Design and implement a data model; Improve performance by reducing granularity) | **Prepare the data** (Choose between DirectLake, DirectQuery, and Import)

---

## Section A — Multiple Choice

**1.** In which order do the three phases of an analytic query run?
A. Group, filter, summarize
B. Summarize, filter, group
C. Filter, group, summarize
D. Filter, summarize, group

**2.** In a star schema, which kind of table stores observations or events, such as sales orders or temperature readings?
A. Fact table
B. Dimension table
C. Bridge table
D. Calculated table

**3.** In an analytic query, what do dimension table columns do?
A. They are summarized
B. They filter or group
C. They store the event values
D. They set the storage mode

**4.** Which table storage mode lets Power BI either use cached data or pass the query through to the source, preferring the cache whenever possible?
A. Import
B. DirectQuery
C. Connect live
D. Dual

**5.** What determines whether a model's framework is import, DirectQuery, or composite?
A. The storage mode settings of its tables
B. The license of the workspace it's published to
C. The number of pages in its reports
D. Whether its reports use slicers

**6.** Which storage mode does Power BI Desktop use by default when you get data?
A. DirectQuery
B. Import
C. Composite
D. Dual

**7.** What is the size limit per dataset (semantic model) when you publish to a shared capacity?
A. 100 MB
B. 500 MB
C. 1 GB
D. 10 GB

**8.** Which of these is a data reduction technique for import models?
A. Use calculated columns in the model instead of custom columns in Power Query
B. Enable auto date/time
C. Store numeric values as text
D. Disable load for Power Query queries the model doesn't need

**9.** How many times per day can a scheduled refresh run in a shared capacity?
A. 8
B. 12
C. 24
D. 48

**10.** Which Power Query transformation can't be used in a DirectQuery model?
A. Filtering rows
B. Unpivoting columns
C. Renaming columns
D. Removing columns

**11.** What makes a model a composite model?
A. It uses DAX measures
B. It has more than five tables
C. It has more than one source group
D. It uses row-level security

**12.** What is a relationship between tables from different source groups called?
A. Active
B. Inactive
C. Bidirectional
D. Limited

---

## Section B — True / False

**13.** In Power BI Desktop you can convert an Import table to a DirectQuery table at any time. **(True/False)**

**14.** Import models support all DAX and Power Query (M) functionality, including calculated tables. **(True/False)**

**15.** The 1-GB dataset limit refers to the volume of data in the source system rather than the compressed size of the model. **(True/False)**

**16.** A hybrid table stores older data in import partitions and uses a DirectQuery partition for current data. **(True/False)**

---

## Section C — Scenario / Choose the Best Option

**17.** A data warehouse is far too large to import, and report users need to see near real-time data. Which model framework fits?
A. DirectQuery
B. Import
C. Import with a weekly scheduled refresh
D. Export the warehouse to Excel and import the workbooks

**18.** A DirectQuery model has an import aggregation table for a large fact table, but slicers on dimension columns are still slow. Which storage mode should the related dimension tables use so higher-grain queries can be answered entirely from cache?
A. DirectQuery
B. Dual
C. Import in a separate model
D. Hidden

**19.** A business analyst wants to add measures and a small Excel table to a certified semantic model that IT owns, without copying the model. What should the analyst do?
A. Download the .pbix file and import all of its data again
B. Ask IT for a CSV export of every table
C. Connect to the semantic model with DirectQuery and extend it as a composite model
D. Use Analyze in Excel

**20.** Company policy says data can't leave the premises, and the on-premises SQL Server database already enforces row-level security. Which approach fits?
A. An import model with scheduled refresh
B. Import the data into a dataflow first
C. A composite model that imports every table
D. A DirectQuery model connected to the on-premises source, letting the source enforce its RLS

---

## Answer Key & Rationale

**1. C — Filter, group, summarize.** A query first narrows the data with filters, then divides it into groups, then summarizes each group to a single value. For example, a slicer filters to 2021, the chart groups by quarter, and the column heights summarize sales.

**2. A — Fact table.** Fact tables store events or observations and contain dimension key columns plus numeric measure columns. Dimension tables describe the business entities, such as products and customers.

**3. B — They filter or group.** Dimension columns slice and dice the data, while fact table columns are summarized. That split is why the star schema suits analytic queries.

**4. D — Dual.** A Dual table can be queried from cache or passed through to the source, and Power BI picks the most efficient plan, favoring cached data. Import always uses the cache and DirectQuery always passes through.

**5. A — The storage mode settings of its tables.** All-import tables make an import model, DirectQuery tables in one source group make a DirectQuery model, and more than one source group makes a composite model. The workspace license affects size and refresh limits, not the framework.

**6. B — Import.** Import offers the most options, the best query performance, and support for every data source type, so it is the default when you get data. DirectQuery is chosen deliberately for large or fast-changing sources.

**7. C — 1 GB.** A shared capacity allows 1 GB per dataset, and a refresh fails when the model exceeds it. Dedicated capacities can grow beyond 10 GB with the large dataset storage format.

**8. D — Disable load for Power Query queries the model doesn't need.** Queries that only feed other queries don't need to be stored in the model, so disabling their load reduces its size. Calculated columns, auto date/time, and text-typed numbers all make the model larger, not smaller.

**9. A — 8.** Scheduled refresh can run up to eight times a day in a shared capacity and up to 48 times in a dedicated capacity. If that latency is too high, consider DirectQuery, a hybrid table, or a real-time dataset.

**10. B — Unpivoting columns.** In DirectQuery, Power Query steps must translate to native queries the source understands, so transformations such as pivot and unpivot aren't possible. Filtering, renaming, and removing columns translate easily.

**11. C — It has more than one source group.** A source group is a set of tables that relate to one data source, and a model with more than one, typically import plus DirectQuery, is composite. Measures and RLS can exist in any framework.

**12. D — Limited.** A relationship that spans source groups, or one with many-to-many cardinality, has no guaranteed "one" side and is limited. Limited relationships can change how queries and calculations evaluate.

**13. False.** You can convert a DirectQuery table to an import table, but not an import table to DirectQuery. That is why the storage mode choice needs careful planning.

**14. True.** Import models support every data source type, all DAX and M functionality, and calculated tables, and they deliver the best query performance. Their limits are model size and refresh frequency.

**15. False.** The 1-GB limit applies to the compressed size of the Power BI model, not the volume of data read from the source. Data reduction techniques shrink the compressed model.

**16. True.** With incremental refresh and the "Get the latest data in real-time with DirectQuery" option, Power BI adds a DirectQuery partition for the current period. Queries use the cache for older data and the source for current data.

**17. A — DirectQuery.** DirectQuery tables need no refresh and pass queries to the source, so they suit very large stores and near real-time requirements. Importing a whole warehouse is impractical, and a weekly refresh would leave data stale.

**18. B — Dual.** Setting related dimension tables to Dual lets Power BI answer higher-grain queries entirely from cached data when it uses an import aggregation table. Slicers and filter lists on those dimensions then render from cache as well.

**19. C — Connect to the semantic model with DirectQuery and extend it as a composite model.** Chaining to a remote model lets you add measures, calculated columns, and new import tables without copying it, which creates a composite model. Assess the impact of upstream changes, because they can break the chained model.

**20. D — A DirectQuery model connected to the on-premises source, letting the source enforce its RLS.** DirectQuery keeps the data in place for data sovereignty, and supported relational sources can enforce their own row-level security with single sign-on. Any option that imports the data copies it out of the premises.
