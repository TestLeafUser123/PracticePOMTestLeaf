import { LeadPage } from "./04_leadPage";

export class CreateLeadPage extends LeadPage
{
    async enterCompanyName()
    {
        await this.lppage.locator('#createLeadForm_companyName').fill('TestLeaf')
    }

    async enterFirstName()
    {
        await this.lppage.locator('#createLeadForm_firstName').fill('Pavan')
    }

    async enterLastName()
    {
        await this.lppage.locator('#createLeadForm_lastName').fill('Kulkarni')
    }
    
    async clickOnCreateLeadButton()
    {
        await this.lppage.locator('.smallSubmit').click()
    }

    
}