# PL-300 Practice Quiz — Get started with Copilot in Power BI

Source module: https://learn.microsoft.com/en-us/training/modules/power-bi-copilot/
Units covered: Use Copilot in Power BI to prepare and model data | Create reports with Copilot in Power BI | Get your data ready for AI usage in Power BI

PL-300 domains: **Visualize and analyze the data** (Create a narrative visual with Copilot; Use Copilot to create a new report page; Use Copilot to summarize the underlying semantic model) | **Model the data** (Identify poorly performing measures by using DAX query view)

---

## Section A — Multiple Choice

**1.** Which four views does Power BI Desktop provide?
A. Report, Data, Relationships, and Query
B. Report, Table, Model, and DAX query
C. Canvas, Grid, Diagram, and Script
D. Report, Table, Model, and Power Query

**2.** Where in Power BI Desktop can you describe a query in natural language and have Copilot write the DAX for it?
A. DAX query view
B. Model view
C. Table view
D. The Format pane in report view

**3.** Copilot has suggested new measures in a DAX query. What do you select to add them to the semantic model?
A. Save the .pbix file
B. Publish the report
C. Update model with changes
D. Copy the code into a calculated column

**4.** Which semantic model design do Power BI reports work best with?
A. A single wide, flat table
B. A star or snowflake schema
C. A separate table for each report page
D. Many-to-many relationships between every table

**5.** Which visual can use Copilot to write a summary of the insights on a report page?
A. Key influencers
B. Decomposition tree
C. Slicer
D. Narrative

**6.** When a user asks the Copilot pane to summarize a report, which data does Copilot consider?
A. Only the data visible on the current page with the current slicer selections
B. Only the first 1,000 rows of each table
C. All the data, including data hidden behind filters or slicers that aren't currently applied
D. Only tables marked as approved for Copilot

**7.** Where are changes made with the Prep data for AI features saved?
A. In the semantic model
B. In the report
C. In the workspace settings
D. In the app

**8.** Which Prep data for AI feature links a common business question to a specific visual, so Copilot includes that visual when the question is asked?
A. AI instructions
B. Verified answers
C. Simplify the data schema
D. Approved for Copilot

**9.** Which columns are typical candidates to hide from Copilot when you simplify the data schema?
A. Columns used in measures that users ask about
B. The date column in the date table
C. Descriptive product name columns
D. ID columns that exist only to support relationships

**10.** Where do you mark a semantic model as Approved for Copilot?
A. In the semantic model's Settings in the Power BI service
B. In report view in Power BI Desktop
C. In Admin portal > Tenant settings
D. In the Copilot pane

---

## Section B — True / False

**11.** Copilot responses can contain errors, so Copilot-generated content should be treated as a first draft and reviewed. **(True/False)**

**12.** The Copilot pane inside a report can query any semantic model the user has access to, not just the data in that report. **(True/False)**

**13.** AI instructions let you give Copilot business context, such as what industry terms mean and which patterns are normal in your data. **(True/False)**

**14.** The Approved for Copilot setting was previously called Verified for AI. **(True/False)**

---

## Section C — Scenario / Choose the Best Option

**15.** In your industry, activity always spikes on the first Friday of each month, and business users call it "the Friday surge". You want Copilot to understand both the pattern and the term. Which feature should you use?
A. Verified answers
B. Simplify the data schema
C. AI instructions
D. Approved for Copilot

**16.** Sales managers keep asking Copilot for total opportunities by sales stage, and you want Copilot to answer with a visual you have already checked. What should you do?
A. Add an AI instruction that describes sales stages
B. Hide the sales stage column from Copilot
C. Clear the Approved for Copilot setting
D. Create a verified answer linked to the Total Opportunities by Sales Stage visual

**17.** Business users want one place to ask questions about any report or semantic model they can access, rather than only the report that is open. What should they use?
A. The standalone Copilot experience in the Power BI service, enabled by a tenant administrator
B. The Copilot pane inside a report
C. DAX query view in Power BI Desktop
D. The Narrative visual

---

## Answer Key & Rationale

**1. B — Report, Table, Model, and DAX query.** These are the four views in Power BI Desktop. Power Query Editor opens in its own window rather than being one of the views.

**2. A — DAX query view.** In DAX query view you select Copilot on the ribbon and describe what you want in natural language, and Copilot writes the query. Model view is for relationships and model properties.

**3. C — Update model with changes.** After you keep and run a suggested query, Update model with changes adds its defined measures to the semantic model. Saving or publishing doesn't turn query-scoped measures into model measures.

**4. B — A star or snowflake schema.** Reports work best with fact tables related to dimension tables in a star or snowflake design. Many-to-many relationships everywhere make filtering ambiguous.

**5. D — Narrative.** The Narrative visual, like the Copilot pane, can generate summaries such as an executive summary or a list of insights. Key influencers ranks drivers of an outcome but doesn't write a narrative.

**6. C — All the data, including data hidden behind filters or slicers that aren't currently applied.** The Copilot pane considers all data in scope, and you can narrow it to the report or the current page in your prompt. It isn't limited to what the current slicer selections show.

**7. A — In the semantic model.** Prep data for AI settings are saved to the semantic model, not the report, so every report on that model benefits. You can test the changes in the Copilot pane in Power BI Desktop before publishing.

**8. B — Verified answers.** A verified answer ties common questions to a specific visual, and Copilot includes it when users ask that question. AI instructions give business context but don't link questions to visuals.

**9. D — ID columns that exist only to support relationships.** IDs are essential for relationships, but Copilot doesn't need them to answer business questions, so hiding them reduces ambiguity. Columns users ask about should stay visible.

**10. A — In the semantic model's Settings in the Power BI service.** You expand the Approved for Copilot section in the semantic model settings and select the checkbox. Tenant settings control whether Copilot is available, not whether a model is approved.

**11. True.** Copilot output can vary and contain mistakes, so review it before you finish development. This applies to generated DAX, report pages, and summaries alike.

**12. False.** The Copilot pane answers questions scoped to the report that is open. The standalone Copilot experience is the one that can find and query any report, semantic model, or data agent the user can access.

**13. True.** AI instructions clarify business terms, guide analysis approaches, and provide data context so Copilot responds more accurately. For example, you can explain a recurring monthly spike.

**14. False.** The setting was previously called Prepped for AI and was renamed Approved for Copilot for clarity. Verified answers is a separate Prep data for AI feature.

**15. C — AI instructions.** AI instructions carry domain-specific logic and terminology, such as a regular first-Friday spike and what users call it. Verified answers map questions to visuals, which doesn't teach Copilot the pattern.

**16. D — Create a verified answer linked to the Total Opportunities by Sales Stage visual.** A verified answer makes Copilot include your checked visual when users ask that question. Hiding the sales stage column would make the question harder to answer, not easier.

**17. A — The standalone Copilot experience in the Power BI service, enabled by a tenant administrator.** The standalone experience, opened from the left navigation, can query any report, semantic model, or data agent the user has access to, and an administrator must enable it separately. The Copilot pane is limited to the open report.
