# PL-300 Practice Quiz — Create visual calculations in Power BI Desktop

Source module: https://learn.microsoft.com/en-us/training/modules/power-bi-visual-calculations/
Units covered: Understand visual calculations | Create visual calculations | Use parameters in visual calculations

PL-300 domains: **Visualize and analyze the data** (Create visual calculations by using DAX)

---

## Section A — Multiple Choice

**1.** Where is the DAX formula of a visual calculation stored?
A. In the semantic model, alongside its measures
B. In a calculated table that Power BI creates
C. In the Power Query query
D. On the visual itself

**2.** How do you start creating a visual calculation?
A. Select a visual, then select New calculation
B. In Model view, select New measure
C. In Power Query Editor, select Add Column
D. In the Format pane, open the Values card

**3.** Which three sections does the visual calculation window contain, from top to bottom?
A. The Data pane, the Filters pane, and the canvas
B. The formula bar, the visual preview, and the Properties pane
C. The visual preview, the formula bar, and the visual matrix
D. The model diagram, the formula bar, and the visual matrix

**4.** By default, how are most visual calculations evaluated?
A. Once for the whole semantic model at refresh time
B. Row by row in the visual matrix, like a calculated column
C. Only on the visual's total row
D. Against every row of the underlying fact table

**5.** Which function can't be used in a visual calculation?
A. IF
B. DIVIDE
C. RELATED
D. RUNNINGSUM

**6.** What can a visual calculation refer to?
A. Columns, measures, and other visual calculations on the visual
B. Any table in the semantic model
C. Hierarchies defined in Model view only
D. Power Query parameters

**7.** Which visual calculation template compares a value to a preceding value?
A. Running sum
B. Average of children
C. Moving average
D. Versus previous

**8.** Which template calculates the percentage of a value relative to its parent?
A. Versus next
B. Percent of parent
C. Running sum
D. Moving average

**9.** What is the default value of the Axis parameter?
A. The first axis of the visual, which for many visuals is ROWS
B. COLUMNS ROWS
C. NONE
D. HIGHESTPARENT

**10.** How does a visual calculation traverse the visual matrix when Axis is set to COLUMNS ROWS?
A. Vertically from top to bottom only
B. Vertically from top to bottom, continuing column by column from left to right
C. Horizontally from left to right only
D. Horizontally from left to right, continuing row by row from top to bottom

**11.** What is the default value of the Reset parameter?
A. HIGHESTPARENT
B. NONE
C. LOWESTPARENT
D. 1

**12.** A visual's axis has three levels: Year, Quarter, and Month. Which level is LOWESTPARENT?
A. Month
B. Year
C. Quarter
D. There is no parent on this axis

---

## Section B — True / False

**13.** Styling and theming that you apply to a visual also appear in the visual matrix in the visual calculation window. **(True/False)**

**14.** A field hidden from a visual in visual calculation edit mode stays in the visual matrix, so visual calculations can still refer to it. **(True/False)**

**15.** When you could use either a new measure or a visual calculation, the visual calculation usually performs better because it works on aggregated data. **(True/False)**

**16.** A visual calculation can refer to any column in the semantic model, even one that isn't on the visual. **(True/False)**

---

## Section C — Scenario / Choose the Best Option

**17.** A matrix has Year, Quarter, and Month on its rows. You need a running sum of Sales Amount that starts again at zero for every year. Which visual calculation fits?
A. `RUNNINGSUM([Sales Amount])`
B. `RUNNINGSUM([Sales Amount], HIGHESTPARENT)`
C. `RUNNINGSUM([Sales Amount], LOWESTPARENT)`
D. `RUNNINGSUM([Sales Amount], COLUMNS)`

**18.** A bar chart should show only Profit, a visual calculation based on Sales Amount and Total Product Cost. What should you do with those two fields?
A. Remove them from the visual; the calculation keeps their last values
B. Delete them from the semantic model
C. Move them into a tooltip page
D. Hide them on the visual in visual calculation edit mode

**19.** A visual's axis has only one level, and you want a visual calculation to restart for each group defined by another field on the visual. Reset doesn't apply, because it expects several levels on the axis. What should you use?
A. Reset set to HIGHESTPARENT
B. Axis set to ROWS COLUMNS
C. PARTITIONBY
D. USERELATIONSHIP

**20.** A matrix shows Sales Amount and Total Product Cost by fiscal year. Which visual calculation follows the recommended style for Profit?
A. `Profit = [Sales Amount] - [Total Product Cost]`
B. `Profit = SUM([Sales Amount]) - SUM([Total Product Cost])`
C. `Profit = SUMX(Sales, Sales[Sales Amount] - Sales[Total Product Cost])`
D. `Profit = RELATED([Sales Amount]) - RELATED([Total Product Cost])`

---

## Answer Key & Rationale

**1. D — On the visual itself.** Visual calculations aren't stored in the model, so they can only refer to what's on the visual. That avoids the complexity of the model and filter context.

**2. A — Select a visual, then select New calculation.** The visual calculation window then opens. New measure creates a model measure, which is a different kind of calculation.

**3. C — The visual preview, the formula bar, and the visual matrix.** You type expressions in the formula bar, and the visual matrix shows the visual's data plus the results of your calculations as you add them.

**4. B — Row by row in the visual matrix, like a calculated column.** For example, Profit subtracts cost from sales on each row of the visual matrix. Unlike a calculated column, it works on the visual's aggregated data, not on every row of the fact table.

**5. C — RELATED.** Visual calculations work within the visual matrix, so functions that rely on model relationships, such as RELATED, RELATEDTABLE, and USERELATIONSHIP, aren't available. RUNNINGSUM is one of the functions made for visual calculations.

**6. A — Columns, measures, and other visual calculations on the visual.** To use something from the model, you add it to the visual first.

**7. D — Versus previous.** Versus previous compares a value with a preceding value, and Versus next with a subsequent one. Running sum adds the current value to the preceding values.

**8. B — Percent of parent.** It shows each value as a share of its parent in the hierarchy. Average of children averages the set of child values.

**9. A — The first axis of the visual, which for many visuals is ROWS.** With ROWS, the calculation runs row by row from top to bottom. NONE is the default for Reset, not Axis.

**10. D — Horizontally from left to right, continuing row by row from top to bottom.** ROWS COLUMNS is the reverse: down the rows, then on to the next column.

**11. B — NONE.** With NONE the calculation never restarts while it traverses the visual matrix. HIGHESTPARENT, LOWESTPARENT, or a number set where it restarts.

**12. C — Quarter.** On a Year > Quarter > Month axis, HIGHESTPARENT is Year and LOWESTPARENT is Quarter, the parent immediately above Month.

**13. False.** The visual matrix shows the data without any of the visual's styling or theming. The visual preview at the top shows the formatted visual.

**14. True.** Hiding a field removes it from the rendered visual but not from the visual matrix, so calculations based on it keep working. Only include hidden fields that your calculations need.

**15. True.** Visual calculations work on the aggregated data the visual already has, which often improves performance. They combine the simple context of calculated columns with the on-demand flexibility of measures.

**16. False.** A visual calculation can only refer to data on the visual. If you need a model field, add it to the visual first, and hide it if it shouldn't be displayed.

**17. B — `RUNNINGSUM([Sales Amount], HIGHESTPARENT)`.** HIGHESTPARENT resets when the Year value changes. LOWESTPARENT would restart every quarter, and no Reset argument would never restart.

**18. D — Hide them on the visual in visual calculation edit mode.** Hidden fields stay in the visual matrix, so Profit still works while only Profit is drawn. Removing the fields would break the calculation.

**19. C — PARTITIONBY.** Reset expects several levels on the axis. With only one level, PARTITIONBY defines the groups the calculation restarts for.

**20. A — `Profit = [Sales Amount] - [Total Product Cost]`.** The calculation is evaluated row by row, so no aggregation function is needed. Leaving out unnecessary aggregations makes visual calculations easy to tell apart from measures.
