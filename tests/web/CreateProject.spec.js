import { webTest } from '../../fixture/web.fixture.js';
import { expect } from '@playwright/test';
import { CreateProject } from '../../pageobjects/pages/CreateProject';


webTest.describe('Project Creation Tests', () => {
    webTest('CreateProject', { tag: ['@smoke', '@TC012'] }, async ({ page }) => {
        const project = new CreateProject(page);

        await project.clickOncreateTab();
        await project.clickOnProjectLink();
        await project.enterDescription('Project30');
        await project.enterProNumber('1');
        await project.selectTasValues1();
        await project.selectTasValues3();
        await project.clickcreate();
        await expect(page.getByText('Project Created successfully')).toBeVisible();
    });

    webTest('CreateViaProjectPage', { tag: ['@smoke', '@TC013'] }, async ({ page }) => {
        const project = new CreateProject(page);

        await project.clickOnProject();
        await project.clickOnProjectViews();
        await project.clickOnCreateProject();
        await project.enterDescription('Demosri');
        await project.enterProNumber('1');
        await project.selectTasValues1();
        await project.selectTasValues3();
        await project.clickcreate();
        await expect(page.getByText('Project Created successfully')).toBeVisible();

    });

})




