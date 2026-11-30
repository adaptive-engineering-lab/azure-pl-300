# PL-300 Practice Quiz — Choose a content distribution method

Source module: https://learn.microsoft.com/en-us/training/modules/choose-content-distribution-method/
Units covered: Understand sharing models | Create a Power BI app | Create and manage org apps | Apply data governance principles | Track report or dashboard usage

PL-300 domains: **Manage and secure Power BI** (Create and configure an app; Configure subscriptions and data alerts; Promote or certify Power BI content; Apply sensitivity labels; Assign workspace roles; Configure item-level access)

---

## Section A — Multiple Choice

**1.** Why are workspace roles described as "all-or-nothing"?
A. A role can only be assigned to one user at a time
B. Every role has full edit rights
C. Users with access to a workspace can see all its items; you can't exclude specific items
D. Removing a user deletes all the content they created

**2.** In which workspace role is row-level security (RLS) enforced?
A. Viewer
B. Contributor
C. Member
D. Admin

**3.** Which users can a workspace Member add to the workspace?
A. Users at any role, including Admin
B. No one; only Admins can add users
C. Only Viewers
D. Users at Contributor level or below, without changing or removing existing users

**4.** You share a report directly with a colleague. What can they do?
A. Edit the report and republish it
B. View and interact with it, and access its semantic model unless RLS applies
C. See every other item in the workspace
D. Only see a static image of the report

**5.** Which audiences can a sharing link be configured for?
A. People in your organization, People with existing access, or Specific people
B. Viewers, Contributors, or Members
C. Pro users, PPU users, or free users
D. Security groups only

**6.** How many workspace apps can a single workspace publish?
A. Up to 25
B. One
C. One per audience
D. There's no limit

**7.** What happens when you unpublish a workspace app?
A. The workspace and all its content are deleted
B. The app is hidden from new users but stays available to existing ones
C. The app is removed from all users, and their customizations such as bookmarks and comments are deleted
D. Only the app's theme is reset

**8.** How many audience groups can you create for one app?
A. 3
B. 10
C. 100
D. 25

**9.** How many users and user groups combined can have access to one app?
A. 1,000
B. 10,000
C. 25,000
D. There's no limit

**10.** How do changes to an org app reach its consumers?
A. They're visible immediately after you save, with no separate publish step
B. Only after you select Update app
C. Only after each consumer reinstalls the app
D. Only after the next scheduled refresh

**11.** Before anyone can create an org app, which tenant setting must a Fabric administrator enable?
A. Allow XMLA endpoints
B. Enable usage metrics
C. Users can discover and create org apps
D. Publish to web

**12.** A report and its semantic model have different sensitivity labels. You download the .pbix file from the service. Which label does the file get?
A. The report's label
B. The semantic model's label
C. No label
D. The more restrictive of the two labels

---

## Section B — True / False

**13.** All the content in a workspace app must come from the workspace that publishes it. **(True/False)**

**14.** A workspace Viewer can create an org app. **(True/False)**

**15.** A sensitivity label stays on content when it's exported to supported formats such as Excel, PowerPoint, or PDF. **(True/False)**

**16.** The Viewer role is enough to see the usage metrics for a report. **(True/False)**

---

## Section C — Scenario / Choose the Best Option

**17.** The sales, marketing, and finance teams each need a different set of reports from the same workspace. You want one place to manage what each team sees. What should you do?
A. Create a workspace for each team
B. Publish one app with an audience for each team, and assign security groups to the audiences
C. Add every team member to the workspace as a Viewer
D. Share each report separately with each person

**18.** You need to give an external partner access to one report, without exposing anything else in the workspace. What should you use?
A. Give the partner the Viewer role in the workspace
B. Publish a workspace app to the whole organization
C. Add the partner as a workspace Member
D. Share that single report with item-level sharing

**19.** A workspace is on an F64 Fabric capacity, and you publish an app to users who have no Pro or PPU license. What can they do?
A. View the app content, but not copy reports or create reports from the underlying semantic models
B. Nothing; every app user needs a Pro license
C. View, copy, and build new reports on the semantic models
D. Edit the app's content in the workspace

**20.** Two teams each need their own targeted app from the same workspace. One app includes a Fabric notebook and a real-time dashboard, and changes should reach consumers as soon as you save. What should you use?
A. A workspace app with two audiences
B. Subscriptions for each team
C. Org apps
D. Item-level sharing of each item

---

## Answer Key & Rationale

**1. C — Users with access to a workspace can see all its items; you can't exclude specific items.** That's why item-level sharing and apps exist, for when only some content should reach an audience.

**2. A — Viewer.** RLS is enforced only for Viewers, which makes the Viewer role useful for sharing sensitive or restricted data securely.

**3. D — Users at Contributor level or below, without changing or removing existing users.** Only an Admin can change or remove existing users. Members can also publish, unpublish, and change permissions for apps.

**4. B — View and interact with it, and access its semantic model unless RLS applies.** Item-level sharing doesn't let recipients edit, and it doesn't expose the rest of the workspace.

**5. A — People in your organization, People with existing access, or Specific people.** Each option gives a different level of control. You can also grant access directly to individuals or groups.

**6. B — One.** A workspace publishes only one workspace app, and its content must come from that workspace. Org apps remove this limit.

**7. C — The app is removed from all users, and their customizations such as bookmarks and comments are deleted.** The workspace and its contents stay intact.

**8. D — 25.** Audiences let one app show different content to different groups, instead of creating several apps or workspaces.

**9. B — 10,000.** Use security groups rather than individual accounts to stay within the limit.

**10. A — They're visible immediately after you save, with no separate publish step.** Workspace apps need an explicit update. Org app consumers also don't install the app; it appears in their item lists, such as Recent.

**11. C — Users can discover and create org apps.** The workspace must also be Pro, Fabric trial, Premium capacity, or Fabric capacity, and the creator needs at least the Contributor role.

**12. D — The more restrictive of the two labels.** In the other direction, a label applied to a .pbix file in Power BI Desktop is inherited by the report and semantic model when you publish.

**13. True.** This keeps the app tightly coupled to its source workspace and simplifies management.

**14. False.** You need at least the Contributor role to create an org app. Changes that affect consumer access need Admin or Member permissions.

**15. True.** Labels from Microsoft Purview Information Protection travel with the data, so the protection settings apply outside Power BI too.

**16. False.** Usage metrics need a Pro or PPU license, at least the Contributor role, and usage metrics enabled by a Fabric administrator.

**17. B — Publish one app with an audience for each team, and assign security groups to the audiences.** Hide or show each item per audience, so users see only the content for their role. Separate workspaces add management overhead.

**18. D — Share that single report with item-level sharing.** Item-level sharing overcomes the all-or-nothing limit of workspace roles. A workspace role would expose every item.

**19. A — View the app content, but not copy reports or create reports from the underlying semantic models.** On Premium or F64-and-higher capacity, free users can view app content. Outside that capacity, every app user needs Pro or PPU.

**20. C — Org apps.** A workspace can have several org apps, they can include Fabric notebooks and real-time dashboards, and saved changes reach consumers immediately.
