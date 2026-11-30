# PL-300 Practice Quiz — Create dashboards in Power BI

Source module: https://learn.microsoft.com/en-us/training/modules/create-dashboards-power-bi/
Units covered: Introduction to dashboards | Configure data alerts | Explore data with Copilot for Power BI | Review Quick insights | Add a dashboard theme | Pin a live report page to a dashboard | Set mobile view

PL-300 domains: **Manage and secure Power BI** (Create a dashboard; Configure data alerts; Pin visuals and report pages to a dashboard; Apply a dashboard theme; Configure a dashboard for mobile)

---

## Section A — Multiple Choice

**1.** How do you add a visual to a dashboard?
A. Create the dashboard in Power BI Desktop and publish it
B. Export the visual as an image and upload it
C. Copy the visual's DAX query into the dashboard
D. In the Power BI service, select the Pin visual icon in the visual's header

**2.** You change a visual in a report and republish it to the service. What happens to the dashboard tile pinned from it?
A. The tile reflects the changes
B. The tile is removed from the dashboard
C. The tile keeps showing the old version until you pin it again
D. The tile turns into a static image

**3.** On which visuals can you set data alerts?
A. Tables and matrices
B. KPI visuals, gauges, and cards
C. Maps and scatter charts
D. Slicers and buttons

**4.** Where are data alerts delivered?
A. Only to the dashboard owner's email
B. As a pop-up in Power BI Desktop
C. To the Notification Center in Power BI, and optionally by email
D. To the workspace's activity log only

**5.** Which feature is the recommended way to explore dashboard data with natural language now that Q&A is being retired?
A. Copilot for Power BI
B. Quick insights
C. Smart narrative
D. Analyze in Excel

**6.** You open the Copilot pane while viewing a report. What can Copilot do?
A. Only change the report theme
B. Only translate the report into other languages
C. Only refresh the semantic model
D. Summarize report pages, answer data questions, and generate visualizations

**7.** Which data does Quick insights work with?
A. Only DirectQuery data
B. Only data imported into Power BI
C. Only data from streaming semantic models
D. Any data, including DirectQuery and live connections

**8.** How many insight cards can the Quick Insights page show?
A. Up to 8
B. Up to 16
C. Up to 32
D. Up to 64

**9.** You open an insight card in Focus mode and select Get insights. What happens?
A. Power BI runs scoped insights on that card so you can drill into the data
B. Power BI pins the card to a new dashboard
C. Power BI exports the card to PowerPoint
D. Power BI deletes the card from the page

**10.** What is the default dashboard theme?
A. Dark
B. Color-blind friendly
C. Light
D. Custom

**11.** How do you pin an entire report page to a dashboard?
A. Pin each visual one at a time, then group them
B. Select Pin visual on the page's background
C. Export the page to PDF and upload it
D. Select the ellipsis on the report's navigation bar, then Pin to a dashboard and Pin live

**12.** How do you optimize a dashboard for phones in the Power BI service?
A. Install the Power BI Mobile app and drag tiles there
B. Select the Edit dropdown, then Mobile layout, and choose which tiles to show
C. Apply the Color-blind friendly theme
D. Pin a live report page

---

## Section B — True / False

**13.** A dashboard can show tiles pinned from reports that use different semantic models. **(True/False)**

**14.** Only the owner of a dashboard can set data alerts on its tiles. **(True/False)**

**15.** When you pin a live report page to a dashboard, its slicers and filters still work. **(True/False)**

**16.** You can run Quick insights on a semantic model in Power BI Desktop. **(True/False)**

---

## Section C — Scenario / Choose the Best Option

**17.** A store manager wants an email whenever inventory on a card tile drops under 500 units. What should they do?
A. Subscribe to the report
B. Pin a live report page to the dashboard
C. Open Manage Alerts on the tile, add an alert rule with a Below threshold of 500, and turn on email
D. Run Quick insights on the semantic model

**18.** You want a chart that shows total sales by region for last quarter on your dashboard, without searching through reports to find it. What is the fastest approach?
A. Ask Copilot for Power BI, then pin the visualization it returns
B. Build a new report in Power BI Desktop and publish it
C. Apply a custom dashboard theme
D. Set up a data alert

**19.** Some dashboard consumers have color blindness, and every tile should look consistent. What should you do?
A. Set the tile opacity to zero
B. Pin a live report page
C. Switch to the mobile layout
D. Apply the Color-blind friendly dashboard theme

**20.** A team wants every visual on a report page on their dashboard, with the page's slicers and filters still working and report changes showing on refresh. What should you do?
A. Pin each visual as a separate tile
B. Pin the report page with Pin live
C. Take a screenshot and add it as an image tile
D. Use Quick insights to recreate the visuals

---

## Answer Key & Rationale

**1. D — In the Power BI service, select the Pin visual icon in the visual's header.** You can pin to a new or existing dashboard, then resize and move the tile. Dashboards are created in the service, not in Power BI Desktop.

**2. A — The tile reflects the changes.** A pinned visual stays connected to its report, so changes you republish show up on the dashboard.

**3. B — KPI visuals, gauges, and cards.** Alerts notify you when a data point is above or below a threshold you set. They're only available in the Power BI service.

**4. C — To the Notification Center in Power BI, and optionally by email.** You also choose how frequently alerts are sent, and can turn an alert on or off with its toggle.

**5. A — Copilot for Power BI.** Q&A is being retired in December 2026, and Copilot gives a more advanced, integrated natural language experience. Open it from Copilot in the left navigation bar.

**6. D — Summarize report pages, answer data questions, and generate visualizations.** Copilot uses the report and semantic model as context, and can even calculate new values with DAX.

**7. B — Only data imported into Power BI.** Quick insights doesn't work with DirectQuery, and it's available in the Power BI service only.

**8. C — Up to 32.** Each card has a chart or graph plus a short description, and you can pin any card to a dashboard.

**9. A — Power BI runs scoped insights on that card so you can drill into the data.** In Focus mode you can also filter the visual, pin it, or exit back to the insights canvas.

**10. C — Light.** The other options are Dark, Color-blind friendly, and Custom. You can also upload or download a JSON theme.

**11. D — Select the ellipsis on the report's navigation bar, then Pin to a dashboard and Pin live.** The page appears as one tile, so there are no reformatting options. Pinning individual tiles is still recommended first.

**12. B — Select the Edit dropdown, then Mobile layout, and choose which tiles to show.** You can resize and reorder tiles, then switch back with Web layout. In Power BI Desktop, View > Mobile Layout sets a report's mobile view.

**13. True.** Pinning visuals from different semantic models is one of the biggest benefits of a dashboard. A report is typically based on a single semantic model.

**14. False.** Data alerts are available to all consumers to configure for themselves.

**15. True.** A live page keeps its slicers and filters, shows the same data as the report, and reflects report changes when the page is refreshed.

**16. False.** Quick insights is available only in the Power BI service, from More options next to the semantic model in a workspace.

**17. C — Open Manage Alerts on the tile, add an alert rule with a Below threshold of 500, and turn on email.** Alerts work on cards, gauges, and KPI visuals. A subscription sends snapshots on a schedule, not when a value crosses a threshold.

**18. A — Ask Copilot for Power BI, then pin the visualization it returns.** Copilot answers the question with a visual that you can pin to a new or existing dashboard in seconds.

**19. D — Apply the Color-blind friendly dashboard theme.** Dashboard themes make all tiles uniform. Select it from Edit > Dashboard theme.

**20. B — Pin the report page with Pin live.** Pinning a live page brings all its visuals at once, keeps slicers and filters working, and reflects report changes. Separate tiles don't carry slicers along.
