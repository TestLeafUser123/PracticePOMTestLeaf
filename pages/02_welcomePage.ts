import { LoginPage } from "./01_loginPage";

export class WelcomePage extends LoginPage{

    async clickOnCRMSFA()
    {
        await this.lppage.locator('text=CRM/SFA').click()
    }

    async clickOnLogOut()
    {
        await this.lppage.locator('.decorativeSubmit').click()
    }
}