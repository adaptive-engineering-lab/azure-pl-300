# PL-300 Practice Quiz — Explore the analytics process that turns data into insights

Source module: https://learn.microsoft.com/en-us/training/modules/data-analytics-microsoft/
Units covered: Types of data analytics | Roles in data analytics | Core analytics tasks

PL-300 domains: **Visualize and analyze the data** (Identify patterns and trends) | **Prepare the data** (Profile and clean the data) | **Model the data** (Design and implement a data model)

---

## Section A — Multiple Choice

**1.** Which type of analytics quantifies what happened without explaining why it happened?
A. Diagnostic analytics
B. Prescriptive analytics
C. Descriptive analytics
D. Predictive analytics

**2.** An analysis finds that the discount level on a deal has the biggest effect on whether it closes. Which type of analytics produced this finding?
A. Diagnostic analytics
B. Descriptive analytics
C. Cognitive analytics
D. Predictive analytics

**3.** Which question does prescriptive analytics answer?
A. What happened?
B. Why did it happen?
C. What is likely to happen next?
D. What should we do?

**4.** Which Power BI visual automatically identifies and ranks the factors that most strongly drive a specific outcome?
A. Gauge
B. Key influencers
C. Matrix
D. Card

**5.** What distinguishes cognitive analytics from the other analytics types?
A. It summarizes structured sales data by channel and product
B. It projects a revenue trend forward based on past months
C. It uses AI to process unstructured data, such as reviews and support tickets, at a scale manual analysis can't match
D. It compares the outcome of two pricing strategies side by side

**6.** Which role builds and maintains the pipelines that move data from source systems into formats ready for analysis?
A. Data engineer
B. Data analyst
C. Business analyst
D. Data scientist

**7.** Different reports define "revenue" differently: one includes returns and another doesn't. Which role resolves this by building one definition into a certified semantic model that every report uses?
A. Data analyst
B. Business analyst
C. Data scientist
D. Analytics engineer

**8.** Which role defines the business question and the KPIs that matter, then turns the findings into recommendations leadership can act on?
A. Data engineer
B. Business analyst
C. Analytics engineer
D. Data scientist

**9.** In what order do the five core analytics tasks run?
A. Model, prepare, analyze, visualize, manage
B. Visualize, prepare, model, manage, analyze
C. Prepare, model, visualize, analyze, manage
D. Prepare, visualize, model, manage, analyze

**10.** Two analysts build reports on the same data and get different totals for the same measure. Which analytics task is most likely at fault?
A. Visualize the data
B. Manage the assets
C. Analyze the data
D. Model the data

---

## Section B — True / False

**11.** Most of the effort in analytics goes into building visuals rather than into preparing and modeling the data. **(True/False)**

**12.** A data scientist's predictions often feed back into the analytics process as scores that a data analyst then visualizes. **(True/False)**

**13.** Predictive analytics uses historical patterns to estimate outcomes before they happen. **(True/False)**

**14.** Once a report is published, it needs no further maintenance as long as its visuals still render. **(True/False)**

---

## Section C — Scenario / Choose the Best Option

**15.** The VP of Sales wants to compare the likely effect of cutting prices by 10% with raising them by 7–10% before choosing a pricing strategy. Which type of analytics fits this question?
A. Prescriptive analytics
B. Descriptive analytics
C. Diagnostic analytics
D. Cognitive analytics

**16.** The point-of-sale system records a product as "TW Alpine Pack" while the e-commerce platform records the same product as "Alpine Backpack", so a report splits its sales across two rows. Which analytics task fixes this?
A. Analyze the data
B. Prepare the data
C. Manage the assets
D. Visualize the data

**17.** An AI tool generates a summary of a sales dataset and suggests which factors to investigate. Which responsibility stays with the data analyst?
A. Writing the code for the AI model that produced the summary
B. Confirming the output answers the question being asked and that the data is trustworthy enough to act on
C. Certifying the semantic model the AI tool used
D. Building the pipeline that loaded the source data

---

## Answer Key & Rationale

**1. C — Descriptive analytics.** Descriptive analytics reports what happened, such as total sales by channel or a monthly trend, without explaining the cause. Diagnostic analytics is the step that asks why.

**2. A — Diagnostic analytics.** Diagnostic analytics moves from a symptom to its cause by collecting related data and finding the pattern behind an outcome. Descriptive analytics would only show how many deals closed, not what drove them.

**3. D — What should we do?** Prescriptive analytics compares possible actions, asking "if we do this versus that, what's the likely result?". "What is likely to happen next?" is the predictive question.

**4. B — Key influencers.** The key influencers visual ranks the factors that drive a chosen outcome and shows each relationship so you can validate it. A card or gauge only displays a single value.

**5. C — It uses AI to process unstructured data at a scale manual analysis can't match.** Cognitive analytics answers questions that need processing beyond human capacity, such as categorizing thousands of reviews by theme and sentiment. Projecting a trend forward is predictive analytics.

**6. A — Data engineer.** Data engineers build the pipelines that pull data from source systems, standardize it, and load it ready for analysis. Data analysts work downstream, building reports on the data that engineering delivers.

**7. D — Analytics engineer.** Analytics engineers bridge data engineering and analysis by building reusable, trusted assets such as a certified semantic model with consistent definitions. A data analyst consumes that model to build reports rather than owning the organization-wide definition.

**8. B — Business analyst.** Business analysts define the questions and KPIs, interpret the findings in the context of business strategy, and recommend actions. Data scientists build predictive models rather than owning the business recommendation.

**9. C — Prepare, model, visualize, analyze, manage.** The cycle starts by cleaning the data, then modeling relationships and calculations, then building visuals, analyzing what they mean, and finally maintaining the published assets. Visuals built before the data is prepared and modeled rest on an unreliable foundation.

**10. D — Model the data.** The model defines how tables relate and how calculations work, so inconsistent numbers on the same data point to the model. Changing visuals cannot fix a calculation defined differently in each report.

**11. False.** Reports and dashboards are a small fraction of the work; most of the effort goes into preparing and modeling the data. If that foundation is flawed, no visualization technique fixes the insights built on it.

**12. True.** A data scientist might train a forecasting model whose monthly predictions the data analyst then adds to a dashboard. Each role's output becomes the next role's input.

**13. True.** Predictive analytics uses historical patterns, such as two years of monthly revenue, to project a likely future range. It answers "what's likely to happen next?".

**14. False.** Published reports need ongoing management: monitoring data source connections, checking that calculations still return correct results, and making sure refreshes run on schedule. Without it, teams build their own versions with different numbers.

**15. A — Prescriptive analytics.** Comparing the likely outcomes of different actions to decide what to do is prescriptive analytics. Diagnostic analytics explains why past results happened; it does not choose between future actions.

**16. B — Prepare the data.** Preparation turns raw data into a clean, consistent state, including unifying product names and date formats across systems. Visualizing the data first would just display the split rows.

**17. B — Confirming the output answers the question and that the data is trustworthy enough to act on.** AI tools can generate summaries, suggest factors, and detect anomalies, but the analyst still validates that the right approach was used and that the result is reliable. Building pipelines is data engineering work, not an analyst's validation step.
