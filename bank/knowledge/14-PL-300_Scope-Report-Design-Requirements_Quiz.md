# PL-300 Practice Quiz — Scope report design requirements

Source module: https://learn.microsoft.com/en-us/training/modules/power-bi-effective-requirements/
Units covered: Identify the audience | Determine report types | Define user interface requirements | Define user experience requirements | Explore designs in a Power BI report

PL-300 domains: **Visualize and analyze the data** (Design and configure Power BI reports for accessibility; Configure a report page; Choose when to use paginated reports, dashboards, and reports)

---

## Section A — Multiple Choice

**1.** What are the three broad report consumer audiences?
A. Developer, tester, and administrator
B. Executive, analyst, and information worker
C. Owner, member, and viewer
D. Customer, supplier, and partner

**2.** Which audience makes plans and decisions that usually have a medium-term or long-term focus?
A. Executive
B. Analyst
C. Information worker
D. General audience

**3.** An inventory manager uses up-to-date stock levels to make daily, process-driven decisions. Which audience are they?
A. Executive
B. Analyst
C. General audience
D. Information worker

**4.** Which report type do executives most commonly work with?
A. Operational
B. Educational
C. Dashboard
D. Analytical

**5.** Which is the most common report type?
A. Analytical
B. Dashboard
C. Operational
D. Educational

**6.** Which report type assumes the consumer is unfamiliar with the data, and is often used by journalists and governments to inform large audiences?
A. Operational
B. Analytical
C. Dashboard
D. Educational

**7.** What should an operational report do?
A. Add as many slicers and drill paths as possible
B. Keep analytical features to a minimum and give a streamlined experience for daily work
C. Show only high-level KPIs on a single page
D. Provide long narrative text for unfamiliar readers

**8.** In report design, what does form factor describe?
A. The report theme and its colors
B. The number of report pages
C. The size of the hardware used to open reports, and the page orientation
D. The input method that the device supports

**9.** In which orientation do phones and tablets display content by default?
A. Portrait
B. Landscape
C. Whichever orientation the report author sets
D. Square

**10.** What should a report theme include, at a minimum?
A. A bookmark for each page
B. A brand mark or logo, a color palette, and text settings
C. A custom visual from AppSource
D. A dedicated page of slicers

**11.** Why should reports use images and themes stored in a central repository?
A. Power BI can't load images from a local computer
B. It makes reports load faster on mobile devices
C. It is required for row-level security
D. Changes made in the repository automatically flow through to the reports

**12.** Which kind of question does an analytical report help answer, beyond "How are we doing?"
A. "What is the current stock level?"
B. "Is the report printed correctly?"
C. "Why did that happen?" or "What might happen next?"
D. "Who has access to this workspace?"

---

## Section B — True / False

**13.** Dashboards help answer performance-related questions such as "How are we doing?" or "Are we there yet?" **(True/False)**

**14.** When you design for a smaller form factor, use more visuals, and make them smaller, so everything fits. **(True/False)**

**15.** Data alerts on key values are set up in Power BI service dashboards. **(True/False)**

**16.** Design for accessibility only once you know that a report consumer has an accessibility need. **(True/False)**

---

## Section C — Scenario / Choose the Best Option

**17.** Warehouse staff need current stock levels, low-stock warnings, and a Submit Order button that creates a purchase order. Which report type fits?
A. Dashboard
B. Educational
C. Operational
D. Analytical

**18.** Some report consumers have low vision, and others navigate with a keyboard and screen reader. Which design choices support them?
A. Clear, large fonts and contrasting colors, plus alt text on visuals and a set tab order
B. Small fonts so more visuals fit on the page
C. Bright colors that are similar to each other
D. Information conveyed only through hover tooltips

**19.** The sales team wants an updated copy of a report delivered by email every Monday. Which feature fits?
A. Drillthrough
B. A what-if parameter
C. The Q&A visual
D. A report subscription

**20.** A planner wants to move a slider to see how changes in demand would affect revenue. Which feature fits?
A. A report subscription
B. A what-if parameter
C. Export to CSV
D. A drillthrough button

---

## Answer Key & Rationale

**1. B — Executive, analyst, and information worker.** Identifying which of these audiences a report serves is one of the most important steps in report design. Owner, member, and viewer are permission roles, not audiences.

**2. A — Executive.** Executives such as C-level leaders keep the business running and plan for the medium and long term. Analysts provide guidance on strategies and processes.

**3. D — Information worker.** Information workers use data to make operational decisions and take actions every day. An inventory manager who needs current stock levels is the module's example.

**4. C — Dashboard.** Executives usually work with dashboards, analysts with analytical reports, and information workers with operational reports. General audiences might use educational reports.

**5. A — Analytical.** Analytical reports serve many use cases and give a structured space for analysis, usually with many slicers and complex, interactive visuals.

**6. D — Educational.** Educational reports provide clear narrative and guidance, for example a vaccination rollout report that readers can filter by their home region.

**7. B — Keep analytical features to a minimum and give a streamlined experience for daily work.** Excessive clicking or an illogical flow hurts productivity in an operational report. Buttons can navigate within the report or start actions in external systems.

**8. C — The size of the hardware used to open reports, and the page orientation.** Large monitors suit landscape reports with many or complex visuals. Input method is a separate UI consideration.

**9. A — Portrait.** Mobile devices default to portrait, which is why a mobile view usually holds a subset of the full report's visuals.

**10. B — A brand mark or logo, a color palette, and text settings.** The palette should align with or complement the organization's branding and give enough contrast side by side. Text settings cover font, size, and color.

**11. D — Changes made in the repository automatically flow through to the reports.** Centrally stored images and themes make change management efficient, because you update one place.

**12. C — "Why did that happen?" or "What might happen next?"** Analytical reports offer multiple pathways with drill-down, drillthrough, and tooltips to explore causes and outlooks. Current stock levels are an operational question.

**13. True.** A dashboard's main goal is to monitor and interpret key facts as quickly as possible, often on a single page of focused, clearly labeled visuals.

**14. False.** Smaller form factors call for fewer, less complex visuals, and the visuals should be large to make viewing and interaction easier.

**15. True.** Data alerts are one of the flexible data access options, alongside exporting data, the Q&A visual, and links to web pages, and they're configured on dashboards in the Power BI service.

**16. False.** Design for accessibility from the outset, even if you don't know of any users with accessibility needs today. It affects form factor, input method, and style choices.

**17. C — Operational.** Operational reports monitor current data and help users act on it, with buttons such as Submit Order. A dashboard focuses on KPIs rather than actions.

**18. A — Clear, large fonts and contrasting colors, plus alt text on visuals and a set tab order.** Alt text supports screen readers and tab order supports keyboard navigation. Small fonts and low-contrast colors make reports harder to read.

**19. D — A report subscription.** Subscriptions deliver the report as a document on a schedule, such as every Monday. Drillthrough and Q&A are for exploration, not delivery.

**20. B — A what-if parameter.** A what-if parameter gives users an adjustable value, such as sales growth, that measures use to show the effect on revenue. Subscriptions and exports don't model scenarios.
