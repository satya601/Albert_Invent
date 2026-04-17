
import { InventoryLocators } from '../locators/InventoryLocators';
export class Inventory {
    constructor(page) {
        this.page = page;
        this.locators = new InventoryLocators(page);
    }
    getFrame() {
        return this.page.frameLocator('albert-alinventory iframe').last();
    }

    async ClickInventoryTab() {
        await this.locators.ClickOnInventory.click();
    }

    async ClickCreateInventory() {
        await this.locators.CreateInventory.click();
    }

    async FillTheInventoryName(text = "Default_Inventory") {
        await this.locators.FillInventoryName.click();
        await this.locators.FillInventoryName.fill(text);
    }

    async FillManufactureSelect() {
        await this.locators.ManufactureSelect.click();
        await this.locators.ManufactureClick.click();
    }

    async ClickADVlsSelect() {
        await this.locators.ADVlsSelect.click();
        await this.locators.ADVlsSelectClick.click();
    }

    async FillInvStringType1(value) {
        await this.locators.InvStringType1.click();
        await this.locators.InvStringType1.fill(value);
    }

    async FillRawInvStringType(value) {
        await this.locators.RawInvStringType.click();
        await this.locators.RawInvStringType.fill(value);
    }

    async SelectOnListrule() {
        await this.locators.ListruleSelect.click();
        await this.locators.SelectListrule.click();

    }



    async ClickNumRule(value) {
        await this.locators.NumRule.click();
        await this.locators.NumRule.fill(value);
    }

    async ClickOptionsMulti() {
        await this.locators.OptionsMulti.click();
        await this.locators.SelectOnOptionMulti.click();
    }

    async ClickMultiSelectMinMax() {
        await this.locators.MultiSelectMinMax.click();
        await this.locators.Multioption1.click();
        await this.locators.MultiSelectMinMax.click();
        await this.locators.MultiOption2.click();
    }

    async ClickCreate() {
        await this.locators.ClickOnCreate.click();
    }

    async ClickOnAddLot() {
        await this.locators.clickAddLot.click();
    }

    async ClickQuantity(value) {
        await this.locators.ClickOnQuantity.click();
        await this.locators.ClickOnQuantity.fill(value);
    }


    async ClickManufacturerLOT(value) {
        await this.locators.ClickOnManufacturerLOT.click();
        await this.locators.ClickOnManufacturerLOT.fill(value);
    }

    async SelectOnstorageLocation() {
        await this.locators.ClickOnstorageLocation.click();
        await this.locators.selectstorageLocation.click();

    }

    async ClickCost(value) {
        await this.locators.ClickOnCost.click();
        await this.locators.ClickOnCost.fill(value);
    }

    async ClickOnLotCreate() {
        await this.locators.ClickLotCreate.click();
    }

    async ClickOn3dots() {

        await this.locators.clickon3dots.click();
    }

    async ClickOnTransfer() {
        await this.locators.clickonTransfer.click();
    }

    async ClickOnStorageLocation() {
        await this.locators.clickonStorageLocation.click();
    }

    async SelectSameStorageLocation() {
        await this.locators.selectSameStorageLocation.click();
    }

    async SelectStorageLocation() {
        await this.locators.selectStorageLocation.click();
    }

    async ClickOnKg() {
        await this.locators.clickonKg.click();
    }

    async ClickOnQuantity(value) {
        await this.locators.clickonQuantity.click();
        await this.locators.clickonQuantity.fill(value);
    }

    async ClickOnTransferSave() {
        await this.locators.clickontransfersave.click();
    }

    async ClickOnAdjust() {
        await this.locators.clickonAdjust.click();
    }

    async ClickOnADD() {
        await this.locators.clickonADD.click();
    }

    async ClickOnZERO() {
        await this.locators.clickonZERO.click();
    }

    async ClickOnSetTo() {
        await this.locators.ClickonSetTo.click();
    }

    async ClickPackSize(value) {
        await this.locators.PackSize.click();
        await this.locators.PackSize.fill(value);
    }

    async ClickDescription(text) {
        await this.locators.Description.click();
        await this.locators.Description.fill(text)

    }

    async clickOnowner() {
        await this.locators.ownerPH.click();

    }

    async clickOnOwnerPH() {
        await this.locators.OwnerSelect.click();
    }

    async clickstorageLOCATION() {
        await this.locators.StorageLocationSelect001.click();
    }


    async clickOnDropDown() {
        const frame = this.page.frameLocator('albert-alinventory iframe');

        await frame
            .locator('button.grid-arrow')
            .first()
            .click();
    }

    async ClickLocation() {
        await this.locators.Clickonlocation.click();
    }

    async SelectTheLocation() {
        await this.locators.selectlocation.click();
    }

    async clickGram() {
        await this.locators.clickongram.click();
    }

    async ClickLbs() {
        await this.locators.clickonlbs.click();
    }

    async clickOnHover() {
        await this.locators.clickhover.hover();
    }

    async validateTransferSuccessMessage() {
        await waitForFormLoad(this.page);
        await this.locators.transferSuccessMessage.waitFor({ state: 'visible', timeout: 10000 });
    }

    async clickOnHover() {
        const frame = this.page.frameLocator('albert-alinventory iframe');

        const element = frame.locator("//span[text()='125044-31409']");

        await element.waitFor({ state: 'visible' });
        //await element.scrollIntoViewIfNeeded();
        await element.hover();
    }

    async clickOnFirstRow3Dots() {

        const frame = this.page.frameLocator('albert-alinventory iframe').last();

        // 👉 first row first cell
        const firstCell = frame.locator('//tr').nth(1).locator('td').first();

        await firstCell.waitFor({ state: 'visible' });
        await firstCell.scrollIntoViewIfNeeded();

        // ✅ use mouse (most reliable)
        const box = await firstCell.boundingBox();

        await this.page.mouse.move(box.x + 10, box.y + 10);
        await this.page.waitForTimeout(700);

        // 👉 click 3 dots
        const threeDots = frame.locator('//tr').nth(1).locator('#warringPopupId');

        await threeDots.waitFor({ state: 'visible' });
        await threeDots.click({ force: true });
    }

    // async ClickOnAddLot() {

    //     const frame = this.page.frameLocator('albert-alinventory iframe').last();   // ✅ correct iframe select

    //     await frame.getByRole('button', { name: 'Add Lot' }).waitFor({ state: 'visible' });
    //     await frame.getByRole('button', { name: 'Add Lot' }).click()
    // }

    async ClickOnAddLot() {
        const frame = this.getFrame();
        const addLotBtn = frame.getByRole('button', { name: 'Add Lot' });
        await addLotBtn.waitFor({ state: 'visible', timeout: 20000 });
        await addLotBtn.click();
    }

    async handlePrintDialog() {
        await this.page.addInitScript(() => {
            window.print = () => {
                console.log("Print prevented in automation");
            };
        });
    }


    async newstorageLocation() {
        await this.locators.newstorageLocator.click()
    }



}