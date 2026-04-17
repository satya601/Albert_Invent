import { webTest } from '../../fixture/web.fixture.js';
import fs from 'fs';
import path from 'path';
import { expect } from '@playwright/test';
import { CreateTask } from '../../pageobjects/pages/CreateTask';
import { waitForTableLoad } from '../../utils/wait.util.js';
import { generateTaskDataset } from '../../testdata/generateTaskDataset.js';


webTest.describe('Task Creation Tests', () => {
    webTest.only('CreateTask', { tag: ['@smoke', '@TC001'] }, async ({ page }) => {
        const project = new CreateTask(page);

        generateTaskDataset();

        const testDataPath = path.resolve('testdata/DataTask.json');
        const fileData = JSON.parse(fs.readFileSync(testDataPath, 'utf-8'));
        const taskData = fileData[0].Task.task1;

        console.log("TASK DATA:", taskData);

        await project.clickOnCreate();
        await project.clickOnTask();
        await project.clickgeneral();
        await waitForTableLoad(page);
        await project.TaskName(taskData.taskName);
        await project.TaskNum(taskData.taskNum);
        await project.ClickOnCreate();
        await expect(page.getByText('has been created and sent to the Task Module')).toBeVisible();
    })


    webTest('CreateTaskViaTaskPage', { tag: ['@smoke', '@TC003'] }, async ({ page }) => {
        const project = new CreateTask(page);

        await project.clickOnTaskTab();
        await project.clickOnCreateTask();
        await project.clickgeneral();
        await project.TaskName('DemoTask');
        await project.TaskNum('1');
        await project.ClickOnCreate();

    })


    webTest('Create a Task using Batch via Create and Open', { tag: ['@smoke', '@TC002'] }, async ({ page }) => {
        const project = new CreateTask(page);

        await project.clickOnCreate();
        await project.clickOnTask();
        await project.ClickSelectInventory();
        await project.clicksearchinventoryPH('my test inventory');
        await project.clickcheckbox();
        await project.clickclose();
        await project.clickgram();
        await project.clickgramPh('100');
        await project.TaskName('TaskApple')
        await project.TaskNum('1');
        await project.clickcreateDropdown();
        await project.clickcreateandopen();
        await expect(page.getByText('has been created and sent to the Task Module')).toBeVisible();

    })

    webTest('Search for Created task', { tag: ['@smoke', '@TC004'] }, async ({ page }) => {
        const project = new CreateTask(page);

        await project.clickOnTaskTab();
        await project.clickAll();
        await project.clicksearch('Demo Task');
        await waitForTableLoad(page);
        await expect(page.getByText('Demo Task')).toBeVisible();

    })

    webTest('View Filter functionality with Unclaimed Tasks Status', { tag: ['@smoke', '@TC005'] }, async ({ page }) => {
        const project = new CreateTask(page);

        await project.clickOnTaskTab();
        await project.clickunclaimedTask()
        await expect(page.getByText('Unclaimed Tasks')).toBeVisible();


    })



    webTest('Sort By Status', { tag: ['@smoke', '@TC006'] }, async ({ page }) => {
        const project = new CreateTask(page);

        await project.clickOnTaskTab();
        await project.clickfilter();
        await project.clickstatus();
        await project.clickClosed();
        await project.clickUnclaimed();
        await project.clickNotstarted();
        await project.clickCompleted();
        await project.clickInprogress();
        await project.clickCancelled();
        await project.clickUnfliters();
        await expect(page.getByText('Unclaimed Tasks')).toBeVisible();


    })

    webTest('filter-cretedby-currecnt user', { tag: ['@smoke', '@TC007'] }, async ({ page }) => {
        const project = new CreateTask(page);

        await project.clickOnTaskTab();
        await project.clickfilter();
        await project.clickCreatedBy();
        await project.clickCurrentUser();
    })


})


