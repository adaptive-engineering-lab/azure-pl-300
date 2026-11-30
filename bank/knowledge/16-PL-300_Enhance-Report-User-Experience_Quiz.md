# PL-300 Practice Quiz — Enhance Power BI report designs for the user experience

Source module: https://learn.microsoft.com/en-us/training/modules/power-bi-effective-user-experience/
Units covered: Design reports to show details | Design reports to highlight values | Design reports that behave like apps | Work with bookmarks | Design reports for navigation | Work with visual headers | Design reports with built-in assistance | Tune report performance | Optimize reports for mobile use

PL-300 domains: **Visualize and analyze the data** (Configure bookmarks, custom tooltips, and drillthrough; Configure navigation for a report; Use the selection pane; Apply conditional formatting; Configure mobile layout)

---

## Section A — Multiple Choice

**1.** Which four techniques can you use to show details in a report?
A. Themes, margins, alignment, and color
B. Cards, gauges, KPIs, and maps
C. Subscriptions, alerts, comments, and exports
D. Drillable visuals, tooltips, drillthrough, and embedded paginated reports

**2.** Report consumers need to interact with the visuals that show the details. Why should you use a drillthrough page instead of a page tooltip?
A. Page tooltips can't receive filter context from the source visual
B. Page tooltips don't support interactivity
C. Page tooltips only work in Power BI Desktop
D. Page tooltips can't display card visuals

**3.** How many rows can a paginated report export to Excel while keeping its formatting?
A. 30,000
B. 150,000
C. Up to 1,000,000
D. There is no limit

**4.** When do the AI-based forecast and anomaly detection options become available on a visual?
A. When a time series (date field) is on the X-axis
B. When the visual is a table or matrix
C. When conditional formatting is applied
D. When the report is published to a Premium workspace

**5.** A button is assigned the Drillthrough action. When is it enabled?
A. Always, as soon as the report opens
B. Only in Power BI Desktop
C. Only after the user creates a personal bookmark
D. Only when the user is interacting with a visual that can drill through to the target page

**6.** A Page navigation action uses a measure to decide where to go. What must the measure return?
A. A page number
B. A Boolean value
C. A text value with the page name
D. A table of page names

**7.** What does the Bookmark navigation action do?
A. Generates a set of buttons, one for each bookmark, and keeps them in sync as bookmarks are added or removed
B. Applies a single bookmark
C. Opens the Bookmarks pane for the user
D. Deletes the user's personal bookmarks

**8.** Why does the Apply all slicers action help performance?
A. It caches slicer values in the browser
B. Users can make several slicer selections before any queries are sent to the model
C. It converts slicers into page-level filters
D. It hides slicers that aren't in use

**9.** What does the Data state of a bookmark capture?
A. Which objects are visible or hidden
B. Which page the bookmark navigates to
C. Anything that affects the queries sent to the model, such as slicer selections, sort order, and drill depth
D. The report theme

**10.** What is the default scope of a new bookmark?
A. All visuals, including hidden ones
B. Selected visuals only
C. The visual that was last selected
D. Slicers only

**11.** There's no space between the top of a visual and the edge of the page. Where does Power BI show the visual header?
A. Above the page, in the ribbon
B. In the upper-left corner, outside the visual
C. It doesn't show the header at all
D. In the lower-right corner of the visual

**12.** What does enabling the visual header tooltip icon add?
A. A drill-down arrow
B. A Help (?) icon that shows a page tooltip or text you specify
C. An export button
D. A focus mode button

---

## Section B — True / False

**13.** Hidden visuals on a report page still run their queries, so swapping visuals with bookmarks slows the page down. **(True/False)**

**14.** It's best to create bookmarks at the end of report development, after all report elements are added. **(True/False)**

**15.** When you disable visual headers with the report setting, they're also hidden while you edit the report. **(True/False)**

**16.** When you publish a report that has a mobile layout, the web and mobile versions are published together. **(True/False)**

---

## Section C — Scenario / Choose the Best Option

**17.** You want a Reset slicers button that sets three slicers back to their defaults without changing the drill state of a matrix on the same page. How should the bookmark be configured?
A. Capture the Data state, with Selected visuals scope targeting only the three slicers
B. Capture the Display state, with All visuals scope
C. Capture the Current page state only
D. Capture the Data state, with All visuals scope

**18.** Buttons should let users swap between a bar chart and a map while keeping their sorting and filters. How do you set up the two bookmarks?
A. Each bookmark captures the Data state only, with All visuals scope
B. Use one bookmark that captures every state
C. Each bookmark captures the Display state but not the Data state, with Selected visuals scope targeting the two visuals
D. Create a drillthrough page for each visual

**19.** A matrix highlights low stock using only red and green background colors. Some report consumers have low vision or color blindness. What should you change?
A. Use brighter shades of red and green
B. Remove conditional formatting entirely
C. Add an anomaly detection line
D. Use icons that show status by shape as well as color

**20.** Performance Analyzer shows a busy page is slow because of the number of visuals on it. What should you do?
A. Increase the page size so the visuals spread out
B. Remove visuals that add no value, and move details into drillthrough pages and tooltips
C. Add more slicers
D. Turn off all visual headers

---

## Answer Key & Rationale

**1. D — Drillable visuals, tooltips, drillthrough, and embedded paginated reports.** These support a guided experience that moves from high-level metrics to supporting visuals to details only when needed.

**2. B — Page tooltips don't support interactivity.** A page tooltip receives the source element's filter context and overlays a small page, but users can't interact with it. A drillthrough page lets them.

**3. C — Up to 1,000,000.** Power BI reports are limited to 150,000 rows, while paginated reports can export up to 1,000,000 rows to Excel with their formatting. Enable the visual's toolbar so users can export.

**4. A — When a time series (date field) is on the X-axis.** Power BI marks an anomaly with a shape, and selecting it opens the Anomalies pane with possible explanations.

**5. D — Only when the user is interacting with a visual that can drill through to the target page.** The button stays disabled until drillthrough is a valid action, then navigates and passes the relevant filters.

**6. C — A text value with the page name.** A measure lets Power BI pick the page dynamically based on filter context. Web URL actions can use a measure the same way.

**7. A — Generates a set of buttons, one for each bookmark, and keeps them in sync as bookmarks are added or removed.** The Bookmark action is the one that applies a single bookmark.

**8. B — Users can make several slicer selections before any queries are sent to the model.** Clear all slicers resets every slicer on the page in a single selection.

**9. C — Anything that affects the queries sent to the model, such as slicer selections, sort order, and drill depth.** Visibility is the Display state, and the destination page is the Current page state.

**10. A — All visuals, including hidden ones.** Selected visuals scope targets only the visuals selected when the bookmark was last updated.

**11. D — In the lower-right corner of the visual.** Power BI prefers the upper right outside the object, then the lower right, then inside the upper right. Leave space above objects so headers appear consistently.

**12. B — A Help (?) icon that shows a page tooltip or text you specify.** It's useful for visual-specific guidance such as definitions, calculation logic, or data sources.

**13. False.** Hidden visuals don't run queries, so swapping visuals with bookmarks gives flexibility without hurting performance.

**14. True.** Creating bookmarks last avoids the complex, time-consuming work of updating them every time you add an element.

**15. False.** Disabled visual headers are still visible while editing, but hidden from report consumers in reading view.

**16. True.** You publish as usual, and both layouts go together. Auto-create in the Page visuals pane can generate a starting mobile layout.

**17. A — Capture the Data state, with Selected visuals scope targeting only the three slicers.** Selected visuals scope stops the bookmark from overwriting the matrix's drill state. All visuals scope would reset everything on the page.

**18. C — Each bookmark captures the Display state but not the Data state, with Selected visuals scope targeting the two visuals.** Display state switches which visual is shown, and leaving out Data state preserves sorting and filters. One bookmark shows the chart; the other shows the map.

**19. D — Use icons that show status by shape as well as color.** Don't rely on color alone to highlight values, because some users can't tell colors apart. Brighter colors don't solve that.

**20. B — Remove visuals that add no value, and move details into drillthrough pages and tooltips.** Fewer visuals load faster, and reducing the fields in each visual helps too. A larger page with the same visuals can render even more slowly.
