import { expect } from "playwright/test";
import { CreateLeadPage } from "./05_createLeadPage";

export class ViewLeadPage extends CreateLeadPage{
    async verifyLead()
    {
        let fName = await this.lppage.locator('#viewLead_firstName_sp').innerText()
        expect(fName).toBe('Pavan')
    }
}
