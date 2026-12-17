import { HomePage } from "./03_homePage";
export class LeadPage extends HomePage{

    async clickOnCreateLead()
    {
        await this.lppage.locator("//a[text()='Create Lead']").click()
    }
}