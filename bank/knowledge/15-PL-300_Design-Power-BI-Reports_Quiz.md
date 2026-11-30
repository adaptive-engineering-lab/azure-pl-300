# PL-300 Practice Quiz — Design Power BI reports

Source module: https://learn.microsoft.com/en-us/training/modules/power-bi-effective-reports/
Units covered: Design the analytical report layout | Design visually appealing reports | Use report objects | Select report visuals | Apply filters and slicers to reports | Understand filtering techniques and considerations | Case study - Configure report filters based on feedback

PL-300 domains: **Visualize and analyze the data** (Select an appropriate visual; Format and configure visuals; Apply and customize a theme; Apply slicing and filtering; Configure a report page)

---

## Section A — Multiple Choice

**1.** For an audience that reads left to right, where should you place the most important information on a report page?
A. In the center of the page
B. In the lower-right corner
C. In the upper-left corner
D. In the lower-left corner

**2.** What does the rule of thirds propose for a report page layout?
A. Divide the page into an invisible grid of nine equal parts and place objects within its cells
B. Use no more than three visuals per page
C. Make one visual a third of the page and fill the rest with cards
D. Use three colors at most

**3.** How does the golden ratio help with report layout?
A. It sets the page size to a fixed width and height
B. It splits the page into two identical halves for symmetrical balance
C. It decides how many slicers a page should have
D. It produces asymmetrical balance: one large visual draws attention, supported by smaller visuals that add context

**4.** What are the four types of report elements?
A. Card, table, matrix, and slicer
B. Text box, buttons, shapes, and image
C. Bookmarks, tooltips, drillthrough, and filters
D. Title, legend, axis, and data labels

**5.** Which element can embed dynamic values from the semantic model in its text?
A. Image
B. Shape
C. Text box
D. Button

**6.** Where do custom visuals come from?
A. Microsoft AppSource, or an uploaded PBIVIZ file
B. Only from Power Query
C. They are created automatically from DAX measures
D. Only from the Power BI admin portal

**7.** Sales aren't recorded in some months, and a line chart draws a straight line across the gaps. Which visual avoids suggesting a trend that doesn't exist?
A. Pie chart
B. Ribbon chart
C. Area chart
D. Column chart

**8.** What can't proportional visuals, such as a 100% Stacked Bar chart or a pie chart, show correctly?
A. More than three categories
B. A mix of positive and negative values
C. Values in tooltips
D. Data from a single semantic model

**9.** Which three pieces of information do you need to configure a KPI visual?
A. A measurement to track, a goal, and a time series
B. A category, a legend, and a tooltip
C. A latitude, a longitude, and a size
D. A minimum, a maximum, and a median

**10.** You show sales by city for the whole United States, and the cities are widely spread out. Which visual gives the more useful result?
A. Filled map
B. Pie chart
C. Funnel chart
D. Map, which shows a bubble for each city

**11.** What can a visual-level filter do that report-level and page-level filters can't?
A. Use the Advanced filter type
B. Be locked so consumers can't change it
C. Filter by using a measure
D. Be hidden from report consumers

**12.** By default, which layout does a slicer use for a numeric field?
A. A list of values
B. A numeric range "between" filter
C. A dropdown list
D. A relative date filter

---

## Section B — True / False

**13.** A slicer applies a page-level filter that appears in the Filters pane. **(True/False)**

**14.** A report can override the row-level security that its semantic model enforces. **(True/False)**

**15.** If you explicitly set a format option, such as entering a HEX color, it overrides the theme and isn't updated when you switch themes. **(True/False)**

**16.** Dropdown slicers only query the semantic model when they're expanded, which can help a page render faster. **(True/False)**

---

## Section C — Scenario / Choose the Best Option

**17.** A bar chart should show only the 10 best-selling products. How do you configure that?
A. Add a product slicer and ask users to pick 10 products
B. Add a Top N filter on the visual in the Filters pane
C. Set the slicer to Single select
D. Sort the bar chart in descending order

**18.** Requirements call for many slicers, and they would crowd every page. Which design addresses this?
A. Delete the slicers and let users cross filter instead
B. Put every slicer on every page at full size
C. Replace the slicers with hidden page-level filters
D. Create a Slicers page, sync its slicers to other pages and hide them there, and add a navigation button back to the Slicers page

**19.** Users filter a page by several product categories with a dropdown slicer, then complain that it reads "Multiple selections" and they can't see which categories are selected. There are only three categories. What is the best fix?
A. Change the slicer to a horizontal orientation at the top of the page so all categories and selections stay visible
B. Move the filter into Filters on all pages
C. Lock the slicer
D. Set the slicer to Single select

**20.** A visual showing each store's share of sales across product categories must fit a wide but short space on the page. Which visual is easier to read there?
A. Pie chart
B. 100% Stacked Column chart
C. 100% Stacked Bar chart
D. Filled map

---

## Answer Key & Rationale

**1. C — In the upper-left corner.** Arrange objects from left to right and top to bottom. For right-to-left languages such as Arabic and Hebrew, use the upper-right corner instead.

**2. A — Divide the page into an invisible grid of nine equal parts and place objects within its cells.** Two horizontal and two vertical lines make the grid. It is a visual arts rule that gives layouts energy and order.

**3. D — It produces asymmetrical balance: one large visual draws attention, supported by smaller visuals that add context.** The golden ratio is based on the Fibonacci sequence. Symmetrical balance spreads weight evenly across both halves instead.

**4. B — Text box, buttons, shapes, and image.** Elements add visual interest but don't use semantic model data, with the text box's dynamic values as the exception. Card, table, matrix, and slicer are visuals.

**5. C — Text box.** A text box can embed dynamic values that are filtered with the page, which the Smart narrative visual also offers. You add a value by asking a question with Q&A.

**6. A — Microsoft AppSource, or an uploaded PBIVIZ file.** Custom visuals extend the more than 30 core visuals built into Power BI.

**7. D — Column chart.** A line chart connects the previous and next values across a gap, which can suggest a trend. Missing columns make the gaps obvious.

**8. B — A mix of positive and negative values.** Proportional visuals show parts of a whole, so use them only when all values are positive or all are negative.

**9. A — A measurement to track, a goal, and a time series.** For example, total sales against a target, by month. The KPI visual shows the value, the target, and the variance.

**10. D — Map, which shows a bubble for each city.** At city level across a whole country, a filled map can't show city sales well. At state level, a filled map's color shading works better.

**11. C — Filter by using a measure.** A measure filter removes groups, such as stores with total sales under an amount. Advanced filters, locking, and hiding are available at every level.

**12. B — A numeric range "between" filter.** Text fields default to a list, and date fields to a date range with calendar controls. Numeric and date slicers have extra layouts because they hold continuous values.

**13. False.** A slicer is a visual that propagates filters to other visuals on the page, or on other pages when synced. Filtering the whole page is only its default behavior; you can change it by editing visual interactions.

**14. False.** A report can't detect or override RLS. Take care with filters on RLS-filtered tables so that some users don't end up seeing no data.

**15. True.** Explicit format settings override the theme, so limit them to exceptions. Export the theme as a JSON file to reuse it across reports.

**16. True.** Dropdown slicers save page space and don't query the model until opened, so they can help the page render faster.

**17. B — Add a Top N filter on the visual in the Filters pane.** Top N is a Filters pane filter type; you can't configure a Top N slicer. Sorting alone still shows every product.

**18. D — Create a Slicers page, sync its slicers to other pages and hide them there, and add a navigation button back to the Slicers page.** Users always change slicer settings in one place, and a button in a consistent location takes them back to it.

**19. A — Change the slicer to a horizontal orientation at the top of the page so all categories and selections stay visible.** With only three values, a horizontal slicer shows every item and selection. Avoid horizontal slicers with many values, because users may miss the scroll bar.

**20. C — 100% Stacked Bar chart.** In a wide, short space, long bars are easier to compare than short columns. In a narrow, tall space, a 100% Stacked Column chart is more effective.
