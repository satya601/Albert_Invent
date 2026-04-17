export class CreateProjectLocators {
    constructor(page) {
        this.page = page;

        this.createlink = page.getByRole('button', { name: 'Create' });
        this.projectlink = page.getByRole('link', { name: 'Project' });
        this.descriptionInput = page.locator('albert-alproject iframe').contentFrame().locator('#createdescription');
        this.proNumberInput = page.locator('albert-alproject iframe').contentFrame().locator('#proNumberType1');
        this.dropdownOptionTSK1 = page.locator('albert-alproject iframe').contentFrame().locator('.p-autocomplete-input-token.ng-tns-c128-17');
        this.dropdownvalue00 = page.locator('albert-alproject iframe').contentFrame().getByText('11');
        this.dropdownvalue01 = page.locator('albert-alproject iframe').contentFrame().getByText('21');

        this.dropdownOptionTSK3 = page.locator('albert-alproject iframe').contentFrame().locator('.p-autocomplete-input-token.ng-tns-c128-19');
        this.TSK3_Value1 = page.locator('albert-alproject iframe').contentFrame().getByText('1', { exact: true });
        this.TSK3_Value2 = page.locator('albert-alproject iframe').contentFrame().getByText('2', { exact: true });
        this.TSK3_Value3 = page.locator('albert-alproject iframe').contentFrame().getByText('3', { exact: true });
        this.TSK3_Value4 = page.locator('albert-alproject iframe').contentFrame().getByText('4', { exact: true });
        this.TSK3_Value5 = page.locator('albert-alproject iframe').contentFrame().getByText('5', { exact: true });
        this.create = page.locator('albert-alproject iframe').contentFrame().getByRole('button', { name: 'Create' });

        this.projectTabLink = page.locator('#project-menu').getByRole('img');
        this.AllProjectViews = page.getByRole('link', { name: 'All Project Views' });
        this.CreateProject = page.getByRole('img').filter({ hasText: /^$/ }).nth(1);
    }
}







