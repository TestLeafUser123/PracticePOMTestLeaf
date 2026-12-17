import { Page } from "playwright";

export class LoginPage{
    lppage: Page

    constructor(lpage:Page)
    {
        this.lppage = lpage
    }

    async loadUrl(url: string)
    {
        await this.lppage.goto(url)
    }

    async enterCredentials(userName: string, password: string)
    {
        await this.lppage.locator("#username").fill(userName)
        await this.lppage.locator("#password").fill(password)
    }

    async clickOnLogin(){

        await this.lppage.locator('.decorativeSubmit').click()

    }
}