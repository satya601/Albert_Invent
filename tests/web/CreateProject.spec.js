import { webTest } from '../../fixture/web.fixture.js';
import { expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { CreateProject } from '../../pageobjects/pages/CreateProject';
import { generateProjectDataset } from '../../testdata/generateProjectDataset.js';



webTest.describe('Project Creation Tests', () => {
    webTest('CreateViaProjectPage', async ({ page }) => {
        const project = new CreateProject(page);

        generateProjectDataset();

        const testDataPath = path.resolve('testdata/ProjectData.json');
        const fileData = JSON.parse(fs.readFileSync(testDataPath, 'utf-8'));
        const projectData = fileData[0].Project.project1;
        console.log("PROJECT DATA:", projectData);

        await project.clickOnProject();
        await project.clickOnProjectViews();
        await project.clickOnCreateProject();
        await project.enterDescription(projectData.description);
        await project.enterProNumber(projectData.proNumber);
        await project.selectTasValues1();
        await project.selectTasValues3();
        await project.clickcreate();
        //await expect(page.getByText('Project Created successfully')).toBeVisible();
    });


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

});






