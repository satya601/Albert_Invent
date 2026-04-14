import { CreateProjectLocators } from '../locators/CreateProjectLocators';
export class CreateProject {
    constructor(page) {
        this.page = page;
        this.locators = new CreateProjectLocators(page);

    }
    async clickOncreateTab() {
        await this.locators.createlink.click();
    }

    async clickOnProjectLink() {
        await this.locators.projectlink.click();
    }

    async enterDescription(text) {
        await this.locators.descriptionInput.click();
        await this.locators.descriptionInput.fill(text);
    }

    async enterProNumber(value) {
        await this.locators.proNumberInput.click();
        await this.locators.proNumberInput.fill(String(value));
    }

    async selectTasValues1() {

        await this.locators.dropdownOptionTSK1.click();
        await this.locators.dropdownvalue00.click();
        await this.locators.dropdownOptionTSK1.click();
        await this.locators.dropdownvalue01.click();
    }

    async selectTasValues3() {

        await this.locators.dropdownOptionTSK3.click();
        await this.locators.TSK3_Value1.click();
        await this.locators.dropdownOptionTSK3.click();
        await this.locators.TSK3_Value2.click();
        await this.locators.dropdownOptionTSK3.click();
        await this.locators.TSK3_Value3.click();
        await this.locators.dropdownOptionTSK3.click();
        await this.locators.TSK3_Value4.click();
        await this.locators.dropdownOptionTSK3.click();
        await this.locators.TSK3_Value5.click();
    }

    async clickcreate() {
        await this.locators.create.click();
    }

    async clickOnProject() {
        await this.locators.projectTabLink.click();
    }

    async clickOnProjectViews() {
        await this.locators.AllProjectViews.click();
    }

    async clickOnCreateProject() {
        await this.locators.CreateProject.click();
    }

}





