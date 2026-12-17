import { WelcomePage } from "./02_welcomePage";

export class HomePage extends WelcomePage{

    async clickOnLeads()
    {
        await this.lppage.locator("//a[text()='Leads']").click()
    }

    async clickonContacts()
    {
        await this.lppage.locator("//a[text()='Contacts']").click()
    }

    async clickOnAccounts()
    {
      await this.lppage.locator("//a[text()='Accounts']").click()  
    }

}
