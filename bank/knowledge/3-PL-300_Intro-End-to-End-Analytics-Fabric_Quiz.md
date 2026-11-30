# PL-300 Practice Quiz — Introduction to end-to-end analytics using Microsoft Fabric

Source module: https://learn.microsoft.com/en-us/training/modules/introduction-end-analytics-use-microsoft-fabric/
Units covered: Explore end-to-end analytics with Microsoft Fabric | Explore data teams and Microsoft Fabric | Enable and use Microsoft Fabric

PL-300 domains: **Prepare the data** (Identify and connect to data sources; Choose between DirectLake, DirectQuery, and Import) | **Manage and secure Power BI** (Create and configure a workspace; Assign workspace roles; Configure item-level access)

---

## Section A — Multiple Choice

**1.** What kind of platform is Microsoft Fabric?
A. Infrastructure as a service that you configure virtual machine by virtual machine
B. A unified software-as-a-service (SaaS) analytics platform
C. An on-premises server installed in your data center
D. A set of separate Azure services that you provision and connect yourself

**2.** Which storage service is OneLake built on?
A. Azure SQL Database
B. Azure Cosmos DB
C. Azure Data Lake Storage Gen2
D. Azure Files

**3.** In which format do Fabric's analytical engines write tabular data to OneLake?
A. Delta-parquet
B. CSV
C. JSON
D. Avro

**4.** What does a OneLake shortcut let you do?
A. Schedule a refresh for a semantic model
B. Assign a keyboard shortcut to a report page
C. Copy external data into OneLake on a schedule
D. Reference data in OneLake or in external sources such as Amazon S3 without copying it

**5.** Where is Fabric administration centralized?
A. Workspace settings
B. The Admin portal
C. The OneLake catalog
D. The Options dialog in Power BI Desktop

**6.** Which Fabric feature gives guidance on sensitivity labels, item metadata, and data refresh status to help you maintain data governance?
A. Data lineage view
B. Git integration
C. The OneLake catalog
D. Spark workload settings

**7.** Which storage mode lets a data analyst connect Power BI directly to data in OneLake, reducing the need for downstream transformations?
A. Direct Lake
B. Live connection to Analysis Services
C. Import
D. A composite model with DirectQuery

**8.** Which four roles control access to a Fabric workspace?
A. Owner, editor, commenter, and reader
B. Admin, member, contributor, and viewer
C. Admin, author, reviewer, and consumer
D. Owner, contributor, publisher, and viewer

**9.** Where does an administrator enable Microsoft Fabric for an organization?
A. Azure portal > Subscriptions
B. Microsoft 365 admin center > Billing
C. Workspace settings > License type
D. Admin portal > Tenant settings in the Power BI service

**10.** Which items appear for you in the OneLake catalog?
A. Every item in the tenant
B. Only the items in My workspace
C. Only the items that have been shared with you
D. Only certified items

---

## Section B — True / False

**11.** Each Fabric engine needs its own copy of the data, so data must be moved between the warehouse and Power BI before Power BI can use it. **(True/False)**

**12.** Copilot in Microsoft Fabric is enabled by default, and administrators can turn it off in tenant settings. **(True/False)**

**13.** Workspace roles apply to every item in the workspace, so item-level permissions are the way to grant more granular access. **(True/False)**

**14.** Fabric can only be enabled for the entire organization at once, not for specific security groups. **(True/False)**

---

## Section C — Scenario / Choose the Best Option

**15.** A company keeps its sales files in Amazon S3 and wants Fabric to read them without duplicating storage or maintaining a copy job. What should it do?
A. Create a OneLake shortcut to the S3 location
B. Build a pipeline that copies the files into a lakehouse every night
C. Import the files into Power BI Desktop
D. Upload the files to My workspace

**16.** A data analyst spends hours reshaping data in Power BI Desktop before every report. How can Fabric reduce this work?
A. Ask a data scientist to build a machine learning model for each report
B. Store the reports in My workspace
C. Turn off scheduled refresh for the semantic model
D. Transform the data upstream with dataflows and connect to OneLake with Direct Lake

**17.** Business users want to ask questions about data in lakehouses, warehouses, and semantic models in plain language, through a conversational interface. Which Fabric feature fits?
A. Git integration
B. Fabric data agents
C. OneLake shortcuts
D. Spark workload settings

---

## Answer Key & Rationale

**1. B — A unified software-as-a-service (SaaS) analytics platform.** Fabric brings its tools and services into one SaaS product with all data stored in OneLake. You don't provision and wire together separate services yourself.

**2. C — Azure Data Lake Storage Gen2.** OneLake is built on ADLS Gen2 and supports formats such as Delta, Parquet, CSV, and JSON. Azure SQL Database is a relational database service, not OneLake's storage layer.

**3. A — Delta-parquet.** Fabric's analytical engines write tabular data in delta-parquet format, so every engine can work with the same data. CSV and JSON are supported in OneLake but are not the format engines write tables in.

**4. D — Reference data in OneLake or in external sources such as Amazon S3 without copying it.** Shortcuts point at existing data so Fabric stays in sync with the source. A scheduled copy is what a pipeline does, which shortcuts avoid.

**5. B — The Admin portal.** The Admin portal is where you manage groups and permissions, configure data sources and gateways, and monitor usage. Workspace settings only apply to a single workspace.

**6. C — The OneLake catalog.** Besides helping you discover data, the OneLake catalog gives insight into governance status, including sensitivity labels, metadata, and refresh status. Lineage view shows how data flows between items, not governance guidance.

**7. A — Direct Lake.** Direct Lake mode connects Power BI directly to data in OneLake, so analysts can rely on upstream transformations instead of reshaping data in each report. Import copies data into the semantic model instead.

**8. B — Admin, member, contributor, and viewer.** These four roles apply to all items in a workspace and are meant for collaboration. Owner, editor, and similar names are not Fabric workspace roles.

**9. D — Admin portal > Tenant settings in the Power BI service.** Admins can enable Fabric there for the whole organization or for specific security groups. A workspace's license type setting only controls that workspace.

**10. C — Only the items that have been shared with you.** The OneLake catalog lets you browse and filter data across the organization, but you only see what you have access to. It does not expose every item in the tenant.

**11. False.** All Fabric engines store their data in OneLake and read it there directly, so no movement or duplication is needed. That single copy is what makes collaboration across engines simple.

**12. True.** Copilot is enabled by default across Fabric workloads. Administrators can disable it in Admin portal > Tenant settings or limit it to specific security groups or capacities.

**13. True.** Workspace roles cover everything in the workspace, so they should be reserved for people who collaborate on it. Item-level permissions give narrower access based on business need.

**14. False.** Admins can enable Fabric for the whole organization or only for specific Microsoft 365 or Microsoft Entra security groups. They can also delegate the setting at the capacity level.

**15. A — Create a OneLake shortcut to the S3 location.** A shortcut references the data where it lives, so there is no second copy to store or keep in sync. A nightly copy pipeline duplicates storage and adds a job to maintain.

**16. D — Transform the data upstream with dataflows and connect to OneLake with Direct Lake.** Moving transformations upstream lets every report reuse the same prepared data instead of repeating the work in Power BI Desktop. Turning off refresh would only make the data stale.

**17. B — Fabric data agents.** Data agents provide a conversational interface that translates natural-language questions into queries across lakehouses, warehouses, and semantic models. Shortcuts and Git integration don't answer questions.
