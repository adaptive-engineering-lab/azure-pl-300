# PL-300 Practice Quiz — Secure data access in Power BI

Source module: https://learn.microsoft.com/en-us/training/modules/row-level-security-power-bi/
Units covered: Configure row-level security with the static method | Configure row-level security with the dynamic method | Use single sign-on (SSO) for DirectQuery sources | Restrict access to Power BI model objects

PL-300 domains: **Manage and secure Power BI** (Implement row-level security roles; Configure row-level security group membership; Implement object-level security; Configure single sign-on for DirectQuery)

---

## Section A — Multiple Choice

**1.** How does static row-level security (RLS) differ from dynamic RLS?
A. Static RLS works only in Power BI Desktop
B. Static RLS uses a fixed value in the DAX filter, while dynamic RLS uses a DAX function
C. Static RLS filters columns, while dynamic RLS filters tables
D. Static RLS doesn't need roles

**2.** A data model has no roles. What can users with permission to query it see?
A. All the model data
B. No data at all
C. Only the data in dimension tables
D. Only the data they loaded themselves

**3.** You define a role that has no rules. What do its members see?
A. No rows in any table
B. Only the rows they created
C. Only the first table in the model
D. All rows of all model tables, which suits an admin user

**4.** Where do you create RLS roles in Power BI Desktop?
A. Home > Transform data
B. View > Selection pane
C. Modeling > Manage Roles
D. File > Options and settings

**5.** How do you check in Power BI Desktop that an RLS role filters the data correctly?
A. Publish the report and ask a colleague to sign in
B. Select Modeling > View as Roles, then choose the role
C. Open Performance Analyzer
D. Refresh the semantic model

**6.** Which group type can't be added to an RLS role?
A. Distribution groups
B. Mail-enabled groups
C. Microsoft Entra security groups
D. Microsoft 365 groups

**7.** Which DAX function always returns the signed-in user in user principal name (UPN) format?
A. USERPRINCIPALNAME
B. USERNAME
C. CUSTOMDATA
D. USEROBJECTID

**8.** In Power BI Desktop, what format does the USERNAME function return?
A. The user's display name
B. The user's UPN, such as username@adventureworks.com
C. DOMAIN\username
D. The user's object ID

**9.** When is the CUSTOMDATA function used?
A. To read the user's email address in the Power BI service
B. To read a custom string that an embedding application passes in Power BI Embedded scenarios
C. To filter by the user's workspace role
D. To return the user's security group

**10.** Which permissions can object-level security (OLS) set on a table or column?
A. None or Read
B. Read or Write
C. Hide or Show
D. Allow or Deny Export

**11.** Power BI Desktop's graphical interface can't add OLS rules to a role. Which Power BI Desktop feature can?
A. Manage Roles
B. Performance Analyzer
C. TMDL view
D. Power Query Editor

**12.** A report visual queries a column that OLS restricts for the current user. What does the user see?
A. The column with blank values
B. The column with masked values, such as asterisks
C. The report without that visual, and no message
D. An error message saying the object doesn't exist

---

## Section B — True / False

**13.** RLS applies to users who have the Contributor role in the workspace. **(True/False)**

**14.** You can't secure a measure, but a measure that references secured objects is automatically restricted. **(True/False)**

**15.** You can use Test as role to check data permissions for a DirectQuery model that has SSO enabled. **(True/False)**

**16.** You can define and manage RLS roles for imported semantic models directly in the Power BI service, without Power BI Desktop. **(True/False)**

---

## Section C — Scenario / Choose the Best Option

**17.** Salespeople should see only their own sales. People join, leave, and change regions often, and the Employees table stores each person's email address. How should you set up RLS?
A. Create one role per salesperson with a fixed name in each filter
B. Create one role with a filter that compares the Employees table's email column to USERPRINCIPALNAME()
C. Create a separate report for each salesperson
D. Hide the Sales table from report consumers

**18.** An Azure SQL Database in the same tenant as Power BI already enforces RLS. You build a DirectQuery model on it. How do you make reports honor the database's security?
A. Recreate every database rule as a Power BI role
B. Switch the model to Import mode
C. Add every user to the workspace as a Member
D. Publish the model without roles, and enable SSO when you set the data source credentials in the service

**19.** General report consumers can see employee names and contact details, but only senior HR staff may see salaries. What should you do?
A. Use OLS so that a role for general consumers sets the Salary column's permission to None
B. Use static RLS with a filter on the Salary column
C. Hide the Salary column in Model view
D. Apply a sensitivity label to the report

**20.** Tables A and B are related, and so are tables B and C. You want to secure table B with OLS. What happens?
A. Queries on table A still reach table C through table B
B. Power BI secures table B and removes table C
C. You can't secure table B because it breaks the relationship chain; you could add a separate relationship between tables A and C
D. OLS converts the relationships to many-to-many

---

## Answer Key & Rationale

**1. B — Static RLS uses a fixed value in the DAX filter, while dynamic RLS uses a DAX function.** For example, `[Department] = "Game"` is static. Adding a department means creating a new role with a new value.

**2. A — All the model data.** A model has no roles by default, so anyone who can query it sees everything until you add roles.

**3. D — All rows of all model tables, which suits an admin user.** A role without rules gives full access.

**4. C — Modeling > Manage Roles.** Select New, name the role, choose a table, and define the filter. Use Switch to DAX editor for complex expressions such as `userprincipalname()`.

**5. B — Select Modeling > View as Roles, then choose the role.** The report renders as if you were a member of the role. Choose None to remove the filter. In the service, use Test as role.

**6. D — Microsoft 365 groups.** You can add distribution groups, mail-enabled groups, and Microsoft Entra security groups. Mapping roles to security groups means fewer mappings to maintain.

**7. A — USERPRINCIPALNAME.** It returns the UPN in both Power BI Desktop and the service, which makes it a reliable choice for dynamic RLS.

**8. C — DOMAIN\username.** In the Power BI service, USERNAME returns the UPN instead, which is why USERPRINCIPALNAME is often preferred.

**9. B — To read a custom string that an embedding application passes in Power BI Embedded scenarios.** The application passes the string through the EffectiveIdentity object when it generates an embed token.

**10. A — None or Read.** With None, the role's users can't access the object. When you restrict specific columns, make sure the table itself isn't set to None.

**11. C — TMDL view.** TMDL view is a preview feature you turn on in Preview features. It lets you script roles with Tabular Model Definition Language, for example `columnPermission Salary = none`, and apply the script to the model.

**12. D — An error message saying the object doesn't exist.** To the user it can look like the report is broken, so separate models or reports may serve different audiences better.

**13. False.** RLS applies only to Viewers. Admins, Members, and Contributors have edit permissions on the semantic model, so RLS doesn't apply to them. OLS behaves the same way.

**14. True.** Measures can't be secured directly, but one that references a secured table or column is restricted automatically.

**15. False.** Test as role doesn't work for DirectQuery models with SSO enabled. Sign in as a real user with the Viewer role and open the report instead.

**16. True.** The Desktop-first workflow is recommended, but roles for imported models can also be managed in the service.

**17. B — Create one role with a filter that compares the Employees table's email column to USERPRINCIPALNAME().** Dynamic RLS is data-driven, so changes to the Employees table just work. Static roles would need updating and republishing every time.

**18. D — Publish the model without roles, and enable SSO when you set the data source credentials in the service.** Power BI then passes each consumer's identity to the database, which enforces its own RLS.

**19. A — Use OLS so that a role for general consumers sets the Salary column's permission to None.** OLS restricts access to columns and their metadata. Hiding a column in Model view doesn't secure it, and RLS filters rows, not columns.

**20. C — You can't secure table B because it breaks the relationship chain; you could add a separate relationship between tables A and C.** If table B were secured, a query on table A couldn't pass through it to table C.
