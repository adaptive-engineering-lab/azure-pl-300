# PL-300 Practice Quiz — Get started building with Power BI

Source module: https://learn.microsoft.com/en-us/training/modules/get-started-with-power-bi/
Units covered: Use Power BI | Building blocks of Power BI | Tour and use the Power BI service

PL-300 domains: **Manage and secure Power BI** (Create and manage workspaces and assets; Create dashboards; Configure and update an app; Configure a semantic model scheduled refresh) | **Visualize and analyze the data** (Create reports)

---

## Section A — Multiple Choice

**1.** Which Power BI component is the development tool that data analysts use to create reports?
A. Power BI Mobile
B. Power BI service
C. Power BI Desktop
D. A Power BI app

**2.** In the typical Power BI flow, where do you clean and transform data after connecting to it?
A. Power Query Editor
B. Power BI Mobile
C. The dashboard canvas
D. The app configuration page

**3.** What does a semantic model consist of?
A. Only the visuals placed on a report page
B. A single page of pinned tiles
C. The permissions assigned to a workspace
D. All the connected data, transformations, relationships, and calculations

**4.** What are the two building blocks of Power BI?
A. Workspaces and apps
B. Semantic models and visualizations
C. Dashboards and tiles
D. Gateways and refresh schedules

**5.** How do you add a tile to a dashboard?
A. Drag a field from the Data pane onto the dashboard
B. Import a .pbix file directly into the dashboard
C. Pin a visual from a published report to the dashboard
D. Create the tile in model view in Power BI Desktop

**6.** What happens when a consumer selects a tile on a dashboard?
A. They are taken to the underlying report for more detail
B. The tile cross-filters the other tiles on the dashboard
C. The tile opens as an editable visual
D. The semantic model behind the tile refreshes

**7.** How many pages can a Power BI dashboard have?
A. Up to five
B. One
C. As many as its source report
D. There is no limit

**8.** Which workspace is intended only for testing and should not be used to share content with others?
A. A shared workspace
B. An app workspace
C. A workspace on a Fabric capacity
D. My workspace

**9.** You change several reports in a workspace that already has a published app. What must you do before app consumers see the changes?
A. Nothing; apps pick up workspace changes automatically
B. Republish every report from Power BI Desktop
C. Update the app
D. Re-create the workspace

**10.** Which Power BI component lets consumers view reports in a mobile-optimized format, using layouts designed in Power BI Desktop?
A. Power BI Mobile
B. Power Query Editor
C. Power BI Report Builder
D. Power BI Desktop

---

## Section B — True / False

**11.** Tiles on a dashboard are as interactive as the visuals in a report: selecting one cross-filters the others. **(True/False)**

**12.** Power BI Desktop is available to download for free. **(True/False)**

**13.** Template apps let you install an existing app built for a common scenario and then connect your own data. **(True/False)**

**14.** The Power BI service can refresh a semantic model only on demand; scheduled refresh is not available. **(True/False)**

---

## Section C — Scenario / Choose the Best Option

**15.** You want sales staff to use a set of reports, but you keep editing those reports and don't want staff to see changes until they are ready. What should you do?
A. Share each report individually with the sales staff
B. Give the sales staff access to the workspace
C. Publish the reports to My workspace
D. Create an app from a shared workspace and update it when your changes are ready

**16.** A report author has connected to data, transformed and modeled it, and built the report pages in Power BI Desktop. What is the next step in the Power BI flow?
A. Transform the data again in Power Query Editor
B. Publish the report to the Power BI service
C. Pin the report to a dashboard in Power BI Desktop
D. Export the report to PowerPoint

**17.** A manager wants one page that shows the most important figures from several reports, with the option to open the detail behind each figure. What should you create?
A. A new report page with copies of every visual
B. A paginated report
C. An app that contains a single report
D. A dashboard with tiles pinned from those reports

---

## Answer Key & Rationale

**1. C — Power BI Desktop.** Power BI Desktop is the free development tool for connecting to data, modeling it, and building reports. The Power BI service is where reports are organized, managed, and distributed.

**2. A — Power Query Editor.** Power Query Editor comes with Power BI Desktop and is where you clean and transform data before modeling it. The dashboard canvas only exists in the Power BI service, after a report is published.

**3. D — All the connected data, transformations, relationships, and calculations.** A semantic model brings together everything you connect to and shape before building visuals. A single page of pinned tiles is a dashboard, not a semantic model.

**4. B — Semantic models and visualizations.** You create a semantic model and then use visuals to build a report on top of it. Dashboards and apps are ways to present and distribute that content in the service.

**5. C — Pin a visual from a published report to the dashboard.** Dashboards are created in the Power BI service, and their tiles come from pinning report visuals. You cannot drag fields straight onto a dashboard the way you do on a report canvas.

**6. A — They are taken to the underlying report for more detail.** Tiles are not interactive like report visuals, so selecting one opens the report it came from. Cross-filtering between visuals is a report feature.

**7. B — One.** A dashboard is a single page of tiles that gives a high-level view, like the dashboard in a vehicle. Reports are the place for multiple pages of detail.

**8. D — My workspace.** Every user has My workspace, but it is meant for testing; content you share with others belongs in a shared workspace. Sample reports also load to My workspace so you can explore them privately.

**9. C — Update the app.** An app shows the version of content you last published to it, so you must update it after changing workspace items. That requirement is what lets you control when consumers see changes.

**10. A — Power BI Mobile.** Power BI Mobile is the cross-platform app for viewing reports, and mobile-optimized layouts are created in Power BI Desktop. Power BI Desktop is the authoring tool, not the mobile viewer.

**11. False.** Dashboard tiles are not interactive like report visuals; selecting a tile takes you to the underlying report. Interactivity between visuals is one of the strengths of reports.

**12. True.** Power BI Desktop is free to download from the Microsoft Store or as a direct installer. The Power BI service is accessed with a work or school account.

**13. True.** Template apps package a ready-made solution, such as reports for GitHub data, that you install and connect to your own data. They let you share insights quickly without starting from scratch.

**14. False.** The Power BI service supports scheduled refresh of semantic models, with options for frequency and time, as well as on-demand refresh. Scheduled refresh keeps reports current without manual action.

**15. D — Create an app from a shared workspace and update it when your changes are ready.** An app gives consumers a simple interface and only shows changes after you update it. Workspace access can expose more content than intended, and individually shared items show changes immediately.

**16. B — Publish the report to the Power BI service.** After building the report in Power BI Desktop, you publish it to the service, where you distribute and manage it. Dashboards are created in the service after publishing, not in Power BI Desktop.

**17. D — A dashboard with tiles pinned from those reports.** A dashboard is a single page of the most important information, and selecting a tile opens the detailed report. A dashboard can combine tiles from several reports, which a single report page cannot do without duplicating visuals.
