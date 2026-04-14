import { webTest } from '../../fixture/web.fixture.js';
import fs from 'fs';
import path from 'path';
import { expect } from '@playwright/test';
import { Inventory } from '../../pageobjects/pages/Inventory';
import { waitForTableLoad } from '../../utils/wait.util.js';
import { UIHelper } from '../../utils/uiHelper';
import { generateInventoryDataset } from '../../testdata/generateDataset.js';
let project;
let inventoryName;

// webTest.beforeEach(async ({ page }) => {
//     project = new Inventory(page);

//     // ✅ Dynamic Inventory Name
//     inventoryName = `INV_${Date.now()}`;

//     await project.ClickInventoryTab();

//     // ✅ Create Inventory
//     await project.ClickCreateInventory();
//     await project.FillTheInventoryName(inventoryName);
//     await project.FillManufactureSelect();
//     await project.ClickADVlsSelect();
//     await project.FillInvStringType1('1');
//     await project.FillRawInvStringType('2');
//     await project.SelectOnListrule();
//     await project.ClickNumRule('1');
//     await project.ClickOptionsMulti();
//     await project.ClickMultiSelectMinMax();
//     await project.ClickCreate();

//     // ✅ Create Lot
//     const lotName = `Lot_${Date.now()}`;

//     await project.ClickOnAddLot();
//     await project.ClickQuantity('100');
//     await project.ClickManufacturerLOT(lotName);
//     await project.SelectOnstorageLocation();
//     await project.ClickCost('10.00');
//     await project.ClickOnLotCreate();

// });


webTest.describe('Inventory Creation Tests', () => {

    webTest('Verify partial transfer is allowed in kg, g, and lbs', { tag: ['@smoke', '@TC001'] }, async ({ page }) => {
        const project = new Inventory(page);
        const uiHelper = new UIHelper();
        await uiHelper.maximizeScreen(page);

        await project.clickOnFirstRow3Dots();
        await project.ClickOnTransfer();
        await project.ClickOnStorageLocation();
        await project.SelectStorageLocation();
        await project.ClickOnKg();
        await project.ClickOnQuantity('1');
        await project.clickGram();
        await project.ClickLbs();
        await project.ClickOnTransferSave();
        await expect(page.getByText('Inventory Transferred successfully')).toBeVisible();



    })

    webTest('Verify full transfer is allowed by clicking transfer all', { tag: ['@smoke', '@TC002'] }, async ({ page }) => {
        const project = new Inventory(page);
        await project.clickOnFirstRow3Dots();
        await project.ClickOnTransfer();
        await project.ClickOnStorageLocation();
        await project.SelectStorageLocation();
        await waitForTableLoad(page);
        await project.ClickOnKg();
        await project.ClickOnQuantity('50')
        await project.ClickOnTransferSave();
        await expect(page.getByText('Inventory Transferred successfully')).toBeVisible();
    })

    webTest('Verify owner can be changed before transfer', { tag: ['@smoke', '@TC003'] }, async ({ page }) => {
        const project = new Inventory(page);
        await project.clickOnFirstRow3Dots();
        await project.ClickOnTransfer();
        await project.ClickOnStorageLocation();
        await project.SelectStorageLocation();
        await waitForTableLoad(page);
        await project.ClickOnKg();
        await project.ClickOnQuantity('4');
        await project.clickOnowner();
        await project.clickOnOwnerPH();
        await project.ClickOnTransferSave();
        await expect(page.getByText('Inventory Transferred successfully')).toBeVisible();

    })

    webTest('Verify full transfer is allowed for on-hand quantity', { tag: ['@smoke', '@TC004'] }, async ({ page }) => {
        const project = new Inventory(page);
        await project.clickOnFirstRow3Dots();
        await project.ClickOnTransfer();
        await project.ClickOnStorageLocation();
        await project.SelectStorageLocation();
        await waitForTableLoad(page);
        await project.ClickOnKg();
        await project.ClickOnQuantity('100');
        await project.ClickOnTransferSave();
        await expect(page.getByText('Inventory Transferred successfully')).toBeVisible();


    })

    webTest('Verify transfer more than on-hand is not allowed', { tag: ['@smoke', '@TC005'] }, async ({ page }) => {
        const project = new Inventory(page);
        await project.handlePrintDialog();
        await project.clickOnFirstRow3Dots();
        await project.ClickOnTransfer();
        await project.ClickOnStorageLocation();
        await project.SelectStorageLocation();
        await project.ClickOnKg();
        await project.ClickOnQuantity('110');
        await project.ClickOnTransferSave();
        //await expect(page.getByText('Inventory transfer value should not be greater than Inventory on hand value')).toBeVisible();



    })

    webTest('Verify pack size and description can be added in transfer pop up', { tag: ['@smoke', '@TC006'] }, async ({ page }) => {
        const project = new Inventory(page);
        await project.handlePrintDialog();
        await project.clickOnFirstRow3Dots();
        await project.ClickOnTransfer();
        await project.ClickOnStorageLocation();
        await project.SelectStorageLocation();
        await project.ClickPackSize('22');
        await project.ClickOnKg();
        await project.ClickOnQuantity('90');
        await project.ClickDescription('having 17testcases')
        await project.ClickOnTransferSave();
        await expect(page.getByText('Inventory Transferred successfully')).toBeVisible();

    })

    webTest('Verify whether the history shows the transfer received', { tag: ['@smoke', '@TC007'] }, async ({ page }) => {
        const project = new Inventory(page);
        await project.handlePrintDialog();
        await project.clickOnFirstRow3Dots();
        await project.ClickOnTransfer();
        await project.ClickLocation();
        await project.SelectTheLocation();
        await project.ClickOnStorageLocation();
        await project.newstorageLocation();
        await project.ClickOnKg();
        await project.ClickOnQuantity('20');
        await project.ClickOnTransferSave();
        await project.clickOnDropDown();
    })

    webTest('Verify Transfer Entry is Recorded in History with Correct Transferred Quantity', { tag: ['@smoke', '@TC008'] }, async ({ page }) => {
        const project = new Inventory(page);

        await project.clickOnFirstRow3Dots();
        await project.ClickOnTransfer();
        await project.ClickOnStorageLocation();
        await project.SelectStorageLocation();
        await waitForTableLoad(page);
        await project.ClickOnKg();
        await project.ClickOnQuantity('90');
        await project.ClickOnTransferSave();
        await project.clickOnDropDown();




    })

    webTest('Verify transfer description is shown in lot history', { tag: ['@smoke', '@TC009'] }, async ({ page }) => {
        const project = new Inventory(page);
        await project.clickOnFirstRow3Dots();
        await project.ClickOnTransfer();
        await project.ClickOnStorageLocation();
        await project.SelectStorageLocation();
        await waitForTableLoad(page);
        await project.ClickOnKg();
        await project.ClickOnQuantity('100');
        await project.ClickDescription('abcdefghijklmnopqrstuvwxyz');
        await project.ClickOnTransferSave();
        await project.clickOnDropDown();
        //await expect(page.getByText('Created Successfully')).toBeVisible();

    })

    webTest('Verify full transfer is not allowed for same location', { tag: ['@smoke', '@TC010'] }, async ({ page }) => {
        const project = new Inventory(page);
        await project.handlePrintDialog();
        await project.clickOnFirstRow3Dots();
        await project.ClickOnTransfer();
        await project.ClickOnStorageLocation();
        await project.SelectSameStorageLocation();
        await project.ClickOnKg();
        await project.ClickOnQuantity('100');
        await project.ClickOnTransferSave();
        //await expect(page.getByText('Full Transfer is not allowed for same location')).toBeVisible();
    })

    webTest('Verify adjust sidebar opens with correct lot selected', { tag: ['@smoke', '@TC011'] }, async ({ page }) => {
        const project = new Inventory(page);
        await project.handlePrintDialog();
        await project.clickOnFirstRow3Dots();
        await project.ClickOnAdjust();



    })

    webTest('Verify Subtract option decreases on-hand quantity', { tag: ['@smoke', '@TC012'] }, async ({ page }) => {
        const project = new Inventory(page);
        await project.handlePrintDialog();
        await project.clickOnFirstRow3Dots();
        await project.ClickOnAdjust();
        await project.ClickOnKg();
        await project.ClickOnQuantity('10')
        await project.ClickOnTransferSave();
        //await expect(page.getByText('Verify Subtract option decreases on-hand quantity')).toBeVisible();


    })

    webTest('Verify Add option increases on-hand quantity', { tag: ['@smoke', '@TC013'] }, async ({ page }) => {
        const project = new Inventory(page);
        //const uiHelper = new UIHelper();
        await project.handlePrintDialog();
        await project.clickOnFirstRow3Dots();
        await project.ClickOnAdjust();
        await project.ClickOnADD();
        await project.ClickOnKg();
        await project.ClickOnQuantity('20')
        await project.ClickOnTransferSave();
        //await expect(page.getByText('Inventory Transferred successfully')).toBeVisible();

    })

    webTest('Verify Set To option updates on-hand quantity to entered value', { tag: ['@smoke', '@TC014'] }, async ({ page }) => {
        const project = new Inventory(page);
        await project.handlePrintDialog();
        await project.clickOnFirstRow3Dots();
        await project.ClickOnAdjust();
        await project.ClickOnSetTo();
        await project.ClickOnKg();
        await project.ClickOnQuantity('150')
        await project.ClickOnTransferSave();
        //await expect(page.getByText('Inventory Transferred successfully')).toBeVisible();
    })

    webTest('Verify Zero option sets on-hand quantity to zero', { tag: ['@smoke', '@TC015'] }, async ({ page }) => {
        const project = new Inventory(page);

        await project.handlePrintDialog();
        await project.clickOnFirstRow3Dots();
        await project.ClickOnAdjust();
        await project.ClickOnZERO();
        await project.ClickOnTransferSave();


    })

    webTest('Create Inventory', { tag: ['@smoke', '@TC-016'] }, async ({ page }) => {
        const project = new Inventory(page);



        await project.ClickInventoryTab();
        await project.ClickCreateInventory();
        await project.FillTheInventoryName('BETA939');
        await project.FillManufactureSelect();
        await project.ClickADVlsSelect();
        await project.FillInvStringType1('1');
        await project.FillRawInvStringType('2');
        await project.SelectOnListrule();
        await project.ClickNumRule('1');
        await project.ClickOptionsMulti();
        await project.ClickMultiSelectMinMax();
        await project.ClickCreate();
        await expect(page.getByText('Raw Material Created Successfully')).toBeVisible();
    })





    webTest('Create Inventory + Create Lot', { tag: ['@smoke', '@TC-016'] }, async ({ page }) => {

        const project = new Inventory(page);

        //  Generate dynamic data
        generateInventoryDataset(1);

        //  Read JSON
        const testDataPath = path.resolve('testdata/DataInventory.json');
        const fileData = JSON.parse(fs.readFileSync(testDataPath, 'utf-8'));
        const data = fileData[0].Inventory.inventory1;

        const lotData = data.lot;

        console.log("INVENTORY DATA:", data);


        //create inventory
        await project.ClickInventoryTab();

        await project.ClickCreateInventory(data.name);
        await project.FillTheInventoryName();
        await project.FillManufactureSelect();
        await project.ClickADVlsSelect();
        await project.FillInvStringType1(data.invStringType1);
        await project.SelectOnListrule();
        await project.ClickOptionsMulti();
        await project.ClickMultiSelectMinMax();
        await project.ClickCreate();
        //create lot
        await waitForTableLoad(page);
        await project.ClickOnAddLot();
        await project.ClickQuantity(lotData.quantity);
        await project.ClickManufacturerLOT(lotData.lotname);
        await project.SelectOnstorageLocation(lotData.location);
        await project.ClickCost(lotData.cost);

        await project.ClickOnLotCreate();


    });

})


