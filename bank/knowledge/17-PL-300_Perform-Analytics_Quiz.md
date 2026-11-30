# PL-300 Practice Quiz — Perform analytics in Power BI

Source module: https://learn.microsoft.com/en-us/training/modules/perform-analytics-power-bi/
Units covered: Explore statistical summary | Identify outliers with Power BI visuals | Group and bin data for analysis | Apply clustering techniques | Conduct time series analysis | Use the Analyze feature | Create what-if parameters | Use specialized visuals

PL-300 domains: **Visualize and analyze the data** (Use the Analyze feature in Power BI; Use grouping, binning, and clustering; Use AI visuals; Use reference lines, error bars, and forecasting; Detect outliers and anomalies)

---

## Section A — Multiple Choice

**1.** You can right-click a field in a visual's well to apply quick statistical functions. Why is it better to write statistical measures in DAX yourself?
A. Quick functions aren't available for numeric fields
B. To avoid performance issues
C. Quick functions can't be used in reports that are published
D. DAX measures are required for histograms

**2.** How do you represent a histogram and a bell curve in Power BI?
A. A histogram with a pie chart, and a bell curve with a line chart
B. A histogram with a table, and a bell curve with a gauge
C. A histogram with a scatter chart, and a bell curve with a treemap
D. A histogram with a bar or column chart of binned values, and a bell curve with an area chart

**3.** What does the TOPN DAX function return?
A. The top N rows of a specified table
B. A single value for the highest-ranking item
C. The rank of each row
D. A Boolean that shows whether a row is in the top N

**4.** Which visual is best for identifying outliers?
A. Pie chart
B. Card
C. Scatter chart
D. Funnel chart

**5.** Why are visuals or measures better than calculated columns for identifying outliers?
A. Calculated columns can't use DAX
B. Calculated columns are static until the data is refreshed, while visuals and measures are dynamic
C. Calculated columns can't be shown on a scatter chart
D. Measures use less memory than any visual

**6.** How does binning differ from grouping?
A. Binning only works on text columns
B. Binning creates a new semantic model
C. Binning requires a DAX formula
D. Binning puts continuous fields, such as numbers and dates, into equal-sized groups

**7.** How do you create a group directly from data points in a visual?
A. Ctrl+Click the data points, right-click one of them, and select Group data
B. Add a slicer and select the data points
C. Open Power Query Editor and select Group By
D. Add the field to the Tooltips well

**8.** You created a group, and new values appear after the next data refresh. Where do they go?
A. They are discarded
B. Into the first group you created
C. Into the Other group
D. Into a new group that Power BI names automatically

**9.** You run Automatically find clusters on a scatter chart and leave Number of clusters blank. What happens?
A. Power BI creates two clusters
B. The clustering fails with an error
C. Power BI creates one cluster for each data point
D. Power BI decides how many clusters make the most sense for your data

**10.** You want to find clusters by using more than two measures. Which visual should you run clustering on?
A. A scatter chart
B. A table
C. A card
D. A slicer

**11.** Which two options does the Analyze feature offer when you right-click a data point?
A. Explain the increase, and Find where the distribution is different
B. Drill down, and Drill through
C. Show as a table, and Spotlight
D. Export data, and Copy visual

**12.** When does the Analyze feature not work?
A. When the visual uses a date field
B. When the report has more than one page
C. When non-numeric filters or measure filters are applied to the visual
D. When the semantic model uses Import mode

---

## Section B — True / False

**13.** If your organization doesn't allow custom visuals such as Play Axis, you can use the scatter chart's play axis to animate data over time instead. **(True/False)**

**14.** Deleting the slicer that a what-if parameter created also removes the parameter from the semantic model. **(True/False)**

**15.** The Decomposition Tree visual lets report consumers drill into dimensions in any order and can suggest the next split with AI. **(True/False)**

**16.** The Q&A visual accepts natural language questions in any language. **(True/False)**

---

## Section C — Scenario / Choose the Best Option

**17.** The sales manager wants to understand which factors make a sales opportunity more likely to be won, ranked by importance. Which visual fits?
A. Decomposition Tree
B. Q&A
C. Play Axis
D. Key influencers

**18.** Analysts need to break down opportunity revenue across product category, region, and other dimensions in whatever order helps them find the root cause. Which visual fits?
A. Decomposition Tree
B. Key influencers
C. Gauge
D. Ribbon chart

**19.** You want users to move a slider from 1.00 to 1.50 in steps of 0.05 and see forecast gross sales change. What should you do?
A. Add a numeric range slicer on the Gross Sales column
B. Create a Power Query parameter and refresh the model
C. Create a what-if parameter with Modeling > New parameter, then a measure that multiplies Gross Sales by the parameter's value measure
D. Add a constant line to the column chart

**20.** Report consumers get poor answers from the Q&A visual because field names are cryptic and ID columns appear in results. What should you do?
A. Replace the Q&A visual with a card
B. Use user-friendly field names, add synonyms, hide relationship fields, and add suggested questions
C. Turn on the Analyze feature
D. Disable cross filtering on the page

---

## Answer Key & Rationale

**1. B — To avoid performance issues.** Writing your own measure, such as `AVERAGE(Sales[Order Qty])`, gives a reusable calculation and avoids the performance cost of quick functions.

**2. D — A histogram with a bar or column chart of binned values, and a bell curve with an area chart.** A histogram visualizes a single data point grouped into buckets, for example order quantities by order-size bins.

**3. A — The top N rows of a specified table.** Combined with SUMX, it can show how much the top 10 products contribute to total sales. A Top N filter or the Q&A visual can also find top items.

**4. C — Scatter chart.** A scatter chart shows the relationship between two numeric values across large data sets, so points that sit apart from the rest stand out.

**5. B — Calculated columns are static until the data is refreshed, while visuals and measures are dynamic.** Dynamic results respond to the user's filters, which suits investigating outliers.

**6. D — Binning puts continuous fields, such as numbers and dates, into equal-sized groups.** Grouping categorizes data points you choose. A bin field appears in the Data pane with "(bins)" appended to its name.

**7. A — Ctrl+Click the data points, right-click one of them, and select Group data.** The new group field goes into the Legend well and is added to the model, so you can use it in other visuals.

**8. C — Into the Other group.** New items appear in the ungrouped values list and fall into Other, which holds everything not in a defined group. Edit Groups lets you move them.

**9. D — Power BI decides how many clusters make the most sense for your data.** Enter a number to fix the count. The result is a new categorical cluster field in the Legend well and the Data pane.

**10. B — A table.** Clustering on a scatter chart uses only two measures. A table visual can include all the fields you want, then you run the same clustering process.

**11. A — Explain the increase, and Find where the distribution is different.** Which options appear depends on the data point. You can add any visual the analysis produces to the report with the plus (+) icon.

**12. C — When non-numeric filters or measure filters are applied to the visual.** The feature otherwise gives fast, automated analysis of why a distribution looks the way it does.

**13. True.** Some organizations block custom visuals for security reasons, so check first. The scatter chart's built-in play axis animates data over time without a custom visual.

**14. False.** The what-if parameter's table and measure are part of the model, so deleting the slicer doesn't remove them. Drag the parameter back onto the canvas and make it a slicer to restore it.

**15. True.** Consumers can drill in any order, and an AI split, shown with a light bulb, finds the best next dimension. Authors can lock splits so they can't be removed.

**16. False.** Q&A parses natural language questions written in English, much like a web search engine.

**17. D — Key influencers.** It uses AI to rank the factors that drive a metric, such as a higher discount rate making a win more likely, and includes a Top segments view.

**18. A — Decomposition Tree.** It aggregates data automatically and lets users drill down through dimensions in any order, which suits root cause analysis.

**19. C — Create a what-if parameter with Modeling > New parameter, then a measure that multiplies Gross Sales by the parameter's value measure.** The parameter creates a table, a value measure, and optionally a slicer, and `[Gross Sales] * [Sales Forecast Percentage Value]` responds to the slider.

**20. B — Use user-friendly field names, add synonyms, hide relationship fields, and add suggested questions.** These steps help Q&A understand questions and keep key columns out of answers. Replacing Q&A with a card removes the feature users wanted.
