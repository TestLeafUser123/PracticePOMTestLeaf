import {test} from "@playwright/test"
import { LoginPage } from "../pages/01_loginPage"
import { WelcomePage } from "../pages/02_welcomePage"
import { HomePage } from "../pages/03_homePage"
import { CreateLeadPage } from "../pages/05_createLeadPage"
import { ViewLeadPage } from "../pages/06_viewLeadPage"
import { LeadPage } from "../pages/04_leadPage"


test('Create Lead Using POM', async({page})=>{
    const lpage = new LoginPage(page)
    await lpage.loadUrl("https://leaftaps.com/opentaps/control/login")
    await lpage.enterCredentials("democsr","crmsfa")
    await lpage.clickOnLogin()

    const wp = new WelcomePage(page)
    await wp.clickOnCRMSFA()

    const hp = new HomePage(page)
    await hp.clickOnLeads()

    const lep = new LeadPage(page)
    await lep.clickOnCreateLead()

    const createleadpg = new CreateLeadPage(page)
    await createleadpg.enterCompanyName()
    await createleadpg.enterFirstName()
    await createleadpg.enterLastName()
    await createleadpg.clickOnCreateLeadButton()

    const viewPage = new ViewLeadPage(page)
    await viewPage.verifyLead()



})