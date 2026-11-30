# PL-300 Practice Quiz — Manage semantic models in Power BI

Source module: https://learn.microsoft.com/en-us/training/modules/manage-datasets-power-bi/
Units covered: Use a Power BI gateway to connect to on-premises data sources | Configure a semantic model scheduled refresh | Configure incremental refresh settings | Manage and promote semantic models | Boost performance with query caching (Fabric or Premium capacity) | Use lineage and impact analysis

PL-300 domains: **Manage and secure Power BI** (Identify when a gateway is required; Configure a semantic model scheduled refresh; Configure incremental refresh; Promote or certify Power BI content; Use lineage and impact analysis)

---

## Section A — Multiple Choice

**1.** What does an on-premises data gateway do?
A. Connects on-premises data sources to Power BI and other Microsoft cloud services without moving the data to the cloud
B. Copies on-premises databases into the Power BI service
C. Converts Import mode models to DirectQuery
D. Encrypts reports before they're published

**2.** Which gateway mode lets only one user connect to data sources, works only with Power BI, and can't be shared?
A. Standard mode
B. Virtual network (VNet) data gateway
C. Personal mode
D. Cloud mode

**3.** When the service queries an on-premises source through a gateway, where does the gateway cloud service push the request?
A. Azure Data Factory
B. Azure Event Hubs
C. The Power BI Desktop file
D. Azure Service Bus

**4.** Where in the Power BI service do you add a data source to a gateway?
A. Workspace settings > Premium
B. Settings > Manage connections and gateways
C. The semantic model's Endorsement settings
D. The Admin portal's Tenant settings

**5.** Which data source doesn't need a gateway for scheduled refresh?
A. An on-premises SQL Server database
B. SharePoint Online
C. A file share on a local server
D. An Oracle database in your own datacenter

**6.** Your semantic model is on shared capacity. How many daily refresh time slots can you configure?
A. 4
B. 6
C. 8
D. 48

**7.** You schedule a refresh for 8:00 AM. When does Power BI start it?
A. Exactly at 8:00 AM, every time
B. At the next full hour after 8:00 AM
C. Only after a user opens the report
D. On a best-effort basis, aiming for within 15 minutes, with a delay of up to an hour possible

**8.** After how many consecutive failures does Power BI disable a refresh schedule?
A. Four
B. Two
C. Ten
D. It never disables the schedule automatically

**9.** Which two parameters does incremental refresh use to filter the data?
A. StartDate and EndDate
B. RangeStart and RangeEnd
C. RefreshFrom and RefreshTo
D. MinDate and MaxDate

**10.** You filter OrderDate with the incremental refresh parameters. Which condition avoids counting rows twice?
A. OrderDate is after RangeStart and before or equal to RangeEnd
B. OrderDate is after or equal to RangeStart and after or equal to RangeEnd
C. OrderDate is after or equal to RangeStart and before RangeEnd
D. OrderDate is before or equal to RangeStart and before or equal to RangeEnd

**11.** Who can certify a semantic model?
A. Any user with write permissions on the workspace
B. Anyone who can view the semantic model
C. Only the semantic model's original author
D. Only authorized users; other users can request certification

**12.** What do you need in order to promote a semantic model?
A. Write permissions on the workspace that contains it
B. A Fabric capacity
C. Approval from a Power BI administrator
D. The Viewer role on the workspace

---

## Section B — True / False

**13.** An on-demand refresh changes the time of the next scheduled refresh. **(True/False)**

**14.** Query caching caches queries only for the initial page that a user lands on, not for later interactions with the report. **(True/False)**

**15.** Incremental refresh should only be used on data sources and queries that support query folding. **(True/False)**

**16.** Any workspace role, including Viewer, can open a workspace's lineage view. **(True/False)**

---

## Section C — Scenario / Choose the Best Option

**17.** You're the only report creator in your organization. Your reports refresh from Excel files on your own computer, and no one else needs the connection. Which gateway fits?
A. A standard mode gateway shared with the whole organization
B. A virtual network (VNet) data gateway
C. No gateway, because the files are local
D. A personal mode gateway installed on your computer, which must stay online for refresh

**18.** A Sales table holds millions of rows covering five years. Only the last 10 days of data ever change, and full refreshes are slow. What should you do?
A. Increase the number of scheduled refresh time slots
B. Switch to on-demand refreshes only
C. Define an incremental refresh policy that stores five years and refreshes the last 10 days, then publish to the service
D. Split the table into one semantic model per year

**19.** Reports on a Premium capacity are slow to load. Their semantic model is refreshed rarely but opened often. What should you do?
A. Turn on query caching for the semantic model in its settings
B. Certify the semantic model
C. Disable the scheduled refresh
D. Use a personal mode gateway

**20.** The database team plans to take an on-premises SQL Server offline for maintenance. You need to know which semantic models and reports across the organization will be affected. What should you use?
A. The refresh history of one semantic model
B. Data source impact analysis in lineage view
C. Query caching
D. The Endorsement settings

---

## Answer Key & Rationale

**1. A — Connects on-premises data sources to Power BI and other Microsoft cloud services without moving the data to the cloud.** The gateway also serves Power Automate and Power Apps. It transfers data securely between on-premises systems and the cloud.

**2. C — Personal mode.** A personal mode gateway runs on your local computer, which needs to stay online. Standard mode lets multiple users connect to multiple data sources.

**3. D — Azure Service Bus.** The cloud service sends the query and encrypted credentials to the gateway queue, the gateway cloud service pushes the request to Service Bus, and the gateway picks it up, decrypts the credentials, and runs the query.

**4. B — Settings > Manage connections and gateways.** You provide the gateway cluster, a connection name and type, the server and database names, and an authentication method: Basic, Windows, OAuth 2.0, or Service Principal.

**5. B — SharePoint Online.** Cloud services don't need a gateway because the data is already in the cloud. You only provide credentials for the connection.

**6. C — 8.** Shared capacity allows up to eight daily time slots; Power BI Premium allows 48.

**7. D — On a best-effort basis, aiming for within 15 minutes, with a delay of up to an hour possible.** The delay can happen when the service can't allocate the resources sooner.

**8. A — Four.** The schedule is also disabled after two months without visits to the report or its dashboards, or after an unrecoverable error such as expired credentials. You can't change the failure threshold.

**9. B — RangeStart and RangeEnd.** Both are Date/Time parameters. In Power BI Desktop they limit the imported data; in the service they become the sliding window that decides which data to pull.

**10. C — OrderDate is after or equal to RangeStart and before RangeEnd.** Including the start and excluding the end means a row on a boundary falls into exactly one partition.

**11. D — Only authorized users; other users can request certification.** Certification is a selective process. If the option is greyed out, admins can provide a link that explains how to get the model certified.

**12. A — Write permissions on the workspace that contains it.** Promotion highlights content you think is valuable and ready for others, and adds a badge in the Endorsement column.

**13. False.** An on-demand refresh, using Refresh now, doesn't affect the next scheduled refresh time. It's useful for getting the latest data or testing a gateway configuration.

**14. True.** Caching happens the first time a user opens the report, for the landing page only. Cached results respect bookmarks, default filters, and security labels, and are specific to the user.

**15. True.** Without query folding, incremental refresh still pulls all the data, possibly several times, which gives a poor experience.

**16. False.** Every workspace has a lineage view, but you need at least the Contributor role to see it.

**17. D — A personal mode gateway installed on your computer, which must stay online for refresh.** Personal mode suits a sole report creator. Local files still need a gateway, because they aren't in the cloud.

**18. C — Define an incremental refresh policy that stores five years and refreshes the last 10 days, then publish to the service.** The first refresh loads the history, and later refreshes only reload the last 10 days, which is quicker, more reliable, and uses fewer resources.

**19. A — Turn on query caching for the semantic model in its settings.** Query caching suits models that are refreshed rarely but accessed often, and it's available on Fabric, Premium, or Embedded capacity. Certification doesn't change performance.

**20. B — Data source impact analysis in lineage view.** It shows where a data source is used across the organization, which helps when a source goes offline. Semantic model impact analysis does the same for a model's downstream content.
