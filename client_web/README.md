This readme file denotes the content of the client for DFund application

# Features

## Landing page

-   Clicking on logo takes you to landing page
-   Explore Nav link takes you to explore page where campaigns are listed (There is a bug which I can't yet resolve. When the client and server are being started then initially server is crashing for some reason)
-   How it works Nav link is an anchor (it takes us to the how it works section of the landing page)
-   For non-profits Nav link is **not implemented yet**
-   Login Nav link takes us to the login page
-   Start a campaign CTA nav link takes us to the create campaign page if user is logged in otherwise login page with callback to create campaign page
-   Hero section contains 2 links: start a Campaign CTA and Explore campaigns (Both are implemented)
-   There is a section which contains Featured campaigns (**Not implemented yet**) 6 campaigns should be shown here with view all CTA
-   There is a browse by category section. All the categories are listed here. User can choose a category of his choice and he will be taken to the explore page with the category filter applied. (**Not implemented yet**)
-   The footer is only for representation for now. **No such feature is yet implemented**


##  Explore page

-   Navbar contains logo (**implemented**), searchbar (**not implemented**), how it works (**implemented**), login (**implemented**)/my campaigns (**Not implemented - Hardcoded version exist right now**), and start a campaign (**implemented**)/sign out (**implemented**).
-   Sidebar (**not collapsable right now**) consists of the filters options - Category, sort by, goal amount, campaign status (**Not implemented yet**)
-   Main section contains at the top **number of showing camaigns out of total campaigns based on filter**, sorted by **sorting**
-   there is an option to view campaigns in either card form of list form (**Not implemented - Low priority**)
-   Then there is the selected filters along with an x mark to remove that perticular filter (**Not implemented yet**)
-   Campaign cards (3 in a row) total 10 campaigns in a page (**Implemented**)
-   At the bottom, Pagination is provided (**Not implemented**)
-   A campaign card contains Campaign Image, Category, creator name, creator profile pic, campaign title, raised, total amount (with currency), donors count, days left, and a button to donate
-   An expired campaign will not be shown in the explore page (**Not implemented**)
-   Clicking anywhere on a campaign card will lead us to campaign detail page

## Campaign detail page

-   At the top, there is navbar containing Logo (**Implemented**), Breadcrumbs (Home, explore, campaign title) (**implemented**), login (**implemented**)/my campaigns (**not implemented**), start a campaign (**implemented**)/logout (**Not implemented**)
-   There is details of creator provided along with a follow button (**not implemented yet**). you can follow a creator to receive his campaigns in recommendation.
-   There is a comment section where you can write your thoughts about the campaign. these comments will be the top level comments (**implemented**)
-   There is another functionality planned for replies (**not implemented yet**)
-   There is an option to donate to the campaign (**implementation in progress**)
-   A list of recent donors is shown at the bottom of the donate component (**implemented**)
-   There is another functionality planned for donation comments (**Not implemented yet**) donor will be able to donate with a message. these messages will appear on the donor list
-   At the bottom of the campaign details page there is shown the recommended campaigns. these campaigns will be fixed based on users following (**Not implemented correctly yet**)

## create campaign page

-   this is a 4 step form (**Partially implemented**)
-   Slug generation should be automatic (**Not implemented**)
-   cover image url needs to be replaced with cover image upload (**Not implemented**)
-   Other is not added in the category yet (**Not implemented yet**)
-   step 2 contains the story sections of the campaign. creator can add multiple stories in the campaign atleast 1 story is required
-   Each story can have upto 1 image. it also needs to be replaced from url to file upload (**Not implemented yet**)
-   Then there is updates for the campaign. Updates can be added to the campaign even after the campaign is live. so this field is completely optional (**Implemented**)
-   Step 3 consist of Goal and timeline of the campaign (**implemented**)
-   The 4th and last step is the review. all the details of the campaign will be shown to the user. User can go back if there are any issues with the campaign. otherwise user can submit the campaign (**implemented**)
-   Once the campaign is submitted it will be marked as **draft** and it will be reviewed by the DFund team to verify the credibility of the campaign. (**Not implemented**)
-   Once verified, the team will mark the campaign as active and it will go live.
-   **The draft campaigns should not be visible in the explore page**

## Login page

-   Currently login is really simple. Email and password is required to login. (**implemented**)
-   Forget password button is provided but it is not yet implemented (**not implemented**)
-   registed link is provided in the page (**Not implemented yet**)

## Signup page

-   Currently signUp does not have **email verification**.
-   users needs name, email, password, and a profile pic (optional) to register for the application,
-   If a user wants to verify his email during registration, then he needs to give a consent (**Not implemented yet**). Post signup he will be redirected to verify email page.
-   After successful registration, user will be redirected to signin page where he needs to use his email and password to login to the application.

## Email verification

-   **Not implemented yet**. isConsentGiven flag in register page will be used for this feature

## Stripe payment page

-   **Not implemented yet**

# Currently Working on

`Register (Sign up) page`


# Important Points
<!-- PS -->
*   While creating the signup page, I found another feature I will be developing in the future. email verification - For now all the users will have unverified emails but after releasing this feature users can give consent to verify their email while signing up.
