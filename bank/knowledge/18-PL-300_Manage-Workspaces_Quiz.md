# PL-300 Practice Quiz — Manage workspaces in Power BI service

Source module: https://learn.microsoft.com/en-us/training/modules/manage-workspaces-power-bi-service/
Units covered: Understand Power BI service | Understand workspaces | Publish to Power BI service

PL-300 domains: **Manage and secure Power BI** (Create and configure a workspace; Assign workspace roles; Publish, import, or update items in a workspace)

---

## Section A — Multiple Choice

**1.** What is the Power BI service?
A. A desktop application for building data models
B. The Software as a Service (SaaS) part of Power BI, accessed through a web browser
C. A mobile app for viewing dashboards offline
D. A command-line tool for deploying reports

**2.** How does a dashboard differ from a report?
A. A dashboard can have many pages, while a report has one
B. A dashboard can use only one semantic model
C. A dashboard offers more interactive features, such as drilling down
D. A dashboard is a single page that can hold visuals from multiple reports and semantic models

**3.** In a dashboard, what is a tile?
A. A visual pinned to the dashboard from a report
B. A report page embedded in a workspace
C. A folder inside a workspace
D. A filter applied to every visual on the dashboard

**4.** Which feature do dashboards support that reports don't?
A. Subscriptions
B. Favorites
C. Alerts on certain tiles
D. Natural language queries

**5.** Where can you create a dashboard?
A. Only in the Power BI service
B. Only in Power BI Desktop
C. In both Power BI Desktop and the Power BI service
D. Only in Power BI Report Builder

**6.** A workspace uses the Power BI Pro workspace type. Which license must every user who accesses it have?
A. A free Microsoft Fabric license
B. A Power BI Pro or Premium Per User (PPU) license
C. Only a Microsoft 365 license
D. No license is needed to access a workspace

**7.** How many scheduled data refreshes per day does a Premium Per User (PPU) workspace support?
A. Up to 4
B. Up to 8
C. Up to 24
D. Up to 48

**8.** Which workspace role has read-only access to reports and dashboards?
A. Contributor
B. Member
C. Viewer
D. Admin

**9.** Which workspace role can publish and update apps but can't delete the workspace?
A. Contributor
B. Member
C. Viewer
D. Admin

**10.** You republish a modified report from Power BI Desktop. What does Power BI do before replacing the published semantic model?
A. It shows how many workspaces, reports, and dashboards are potentially affected and asks you to confirm
B. It creates a second copy of the semantic model with a version number
C. It deletes every dashboard tile that uses the semantic model
D. It sends an email to every workspace member

**11.** You upload a .pbix file to a workspace from a SharePoint site. How does the Power BI service handle later changes to that file?
A. It never picks up changes; you must upload the file again
B. It picks up changes only when the report owner signs in
C. It syncs changes only during a manual refresh
D. It keeps a connection to the file and syncs changes approximately every hour

**12.** How many levels deep can you nest subfolders in a workspace?
A. 2
B. 5
C. 10
D. There's no limit

---

## Section B — True / False

**13.** My Workspace is private to an individual user. **(True/False)**

**14.** When you publish a report from Power BI Desktop, only the report is published and the semantic model stays on your computer. **(True/False)**

**15.** Users with only a Power BI Pro license can access content in a Premium Per User (PPU) workspace. **(True/False)**

**16.** You can assign workspace roles to security groups, Microsoft 365 groups, and distribution lists, as well as to individuals. **(True/False)**

---

## Section C — Scenario / Choose the Best Option

**17.** A whole department needs a curated set of related reports and dashboards in one place. You want to control what's included and when updates are released, without sharing each item or managing the workspace access list. What should you do?
A. Publish an app from the workspace
B. Email the .pbix file to the department
C. Add everyone to the workspace as Admins
D. Share each report individually

**18.** A colleague needs to create, edit, and delete reports in a workspace, but shouldn't publish apps, share items, or change workspace settings. Which role should you assign?
A. Viewer
B. Contributor
C. Member
D. Admin

**19.** A team needs to create dataflows, pipelines, and data warehouses, and wants real-time streaming and enterprise-grade performance. Which workspace type should you choose?
A. My Workspace
B. Power BI Pro
C. Fabric Capacity
D. Premium Per User

**20.** You want to publish reports from Power BI Desktop straight into a specific folder in a workspace. What should you do first?
A. Upload the report from OneDrive instead
B. Ask a workspace Admin to create a dashboard
C. Convert the workspace to My Workspace
D. Enable the Publish dialogs support folder selection setting in Power BI Desktop's Preview features

---

## Answer Key & Rationale

**1. B — The Software as a Service (SaaS) part of Power BI, accessed through a web browser.** You typically build a report in Power BI Desktop and publish it to the service at app.powerbi.com, where users consume and interact with it.

**2. D — A dashboard is a single page that can hold visuals from multiple reports and semantic models.** Reports can have many pages but use only one semantic model, and they offer richer interactivity such as filtering and drilling down.

**3. A — A visual pinned to the dashboard from a report.** A dashboard can contain tiles from multiple reports. Because it's a single page, an effective dashboard shows only the key highlights and links readers to the reports for detail.

**4. C — Alerts on certain tiles.** Both dashboards and reports allow subscriptions, favorites, and natural language queries, but only dashboards support alerts.

**5. A — Only in the Power BI service.** Dashboards aren't available in Power BI Desktop. You create one by pinning visuals from reports in the service.

**6. B — A Power BI Pro or Premium Per User (PPU) license.** The Pro workspace type suits small to medium teams, but doesn't support advanced features such as larger model sizes or AI capabilities.

**7. D — Up to 48.** PPU adds advanced capabilities to Pro features, including 48 scheduled refreshes per day, AI-powered features, and larger semantic models.

**8. C — Viewer.** Viewers can view and interact with reports and dashboards without making changes. Contributors, Members, and Admins can all change content.

**9. B — Member.** Members manage content, publish and update apps, share items, and modify data settings, but can't delete the workspace or manage Admin roles. Only Admins can delete the workspace.

**10. A — It shows how many workspaces, reports, and dashboards are potentially affected and asks you to confirm.** The semantic model is published with the report, so replacing it can affect other content built on it.

**11. D — It keeps a connection to the file and syncs changes approximately every hour.** Files uploaded from OneDrive for work or school or SharePoint stay connected. A file uploaded from your computer through Browse has no such connection.

**12. C — 10.** You can create nested subfolders up to 10 levels deep, and move single or multiple items into folders and subfolders.

**13. True.** My Workspace is private. Shared workspaces can be accessed by multiple users with assigned roles.

**14. False.** The semantic model is published with the report, so its tables, relationships, and measures are available in the service for new reports or dashboards.

**15. False.** PPU workspaces can only be accessed by other PPU-licensed users, which makes them less flexible for broad sharing.

**16. True.** Workspace roles can go to individuals and to user groups, including security groups, Microsoft 365 groups, and distribution lists.

**17. A — Publish an app from the workspace.** Apps package related content in one place, give the designer control over what's included and who can access it, and release updates as new app versions. Emailing .pbix files causes version control problems.

**18. B — Contributor.** Contributors can create, edit, and delete content, but don't control app publishing, sharing, or workspace settings. Members can publish apps and share items.

**19. C — Fabric Capacity.** A Fabric Capacity workspace allocates dedicated cloud resources and supports all advanced features, including dataflows, pipelines, data warehouses, and real-time streaming.

**20. D — Enable the Publish dialogs support folder selection setting in Power BI Desktop's Preview features.** With the setting enabled, the publish dialog lets you choose a folder in the service, which is a preview feature.
