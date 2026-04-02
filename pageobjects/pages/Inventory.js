
import { InventoryLocators } from '../locators/InventoryLocators';
export class Inventory {
  constructor(page) {
    this.page = page;
    this.locators = new InventoryLocators(page);
}
   async ClickInventoryTab(){
    await this.locators.ClickOnInventory.click();
   }

   async ClickCreateInventory(){
    await this.locators.CreateInventory.click();
   }

   async FillTheInventoryName(text){
    await this.locators.FillInventoryName.click();
    await this.locators.FillInventoryName.fill(text);
   }

   async FillManufactureSelect(){
    await this.locators.ManufactureSelect.click();
    await this.locators.ManufactureClick.click();
   }

//    async ManufactureClickonselectoption(){
//     await this.locators.ManufactureClick.click();
//    }

   async ClickADVlsSelect(){
    await this.locators.ADVlsSelect.click();
    await this.locators.ADVlsSelectClick.click();
   }

//    async SelectADVls(){
//     await this.locators.ADVlsSelectClick.click();
//    }

   async FillInvStringType1(value){
    await this.locators.InvStringType1.click();
    await this.locators.InvStringType1.fill(value);
   }

   async FillRawInvStringType(value){
    await this.locators.RawInvStringType.click();
    await this.locators.RawInvStringType.fill(value);
   }

   async SelectOnListrule(){
    await this.locators.ListruleSelect.click();
    await this.locators.SelectListrule.click();

   }

//    async SelectTheListrule(){
//     await this.locators.SelectListrule.click();
//    }

   async ClickNumRule(value){
    await this.locators.NumRule.click();
    await this.locators.NumRule.fill(value);
   }

   async ClickOptionsMulti(){
    await this.locators.OptionsMulti.click();
    await this.locators.SelectOnOptionMulti.click();
   }

//    async selectOptionMulti(){
//     await this.locators.SelectOnOptionMulti.click();
//    }

   async ClickMultiSelectMinMax(){
    await this.locators.MultiSelectMinMax.click();
    await this.locators.Multioption1.click();
    await this.locators.MultiSelectMinMax.click();
    await this.locators.MultiOption2.click();
   }

   async ClickCreate(){
    await this.locators.ClickOnCreate.click();
   }

   async ClickOnSearchBox(text){
    await this.locators.clicksearchbox.click();
    await this.locators.clicksearchbox.fill(text);
    await this.locators.clickonsearchresult.click();
    }

   async ClickOnAddLot(){
    await this.locators.clickAddLot.click();
   }

   async ClickQuantity(value){
    await this.locators.ClickOnQuantity.click();
    await this.locators.ClickOnQuantity.fill(value);
   }
 
   async ClickManufacturerLOT(value){
    await this.locators.ClickOnManufacturerLOT.click();
    await this.locators.ClickOnManufacturerLOT.fill(value);
   }

   async SelectOnstorageLocation(){
    await this.locators.ClickOnstorageLocation.click();
    await this.locators.selectstorageLocation.click();
    
   }

   async ClickCost(value){
    await this.locators.ClickOnCost.click();
    await this.locators.ClickOnCost.fill(value);
   }

   async ClickOnLotCreate(){
    await this.locators.ClickLotCreate.click();
   }



   async ClickOn3dots(){
    //await this.locators.clickon3dots.hover();
    await this.locators.clickon3dots.click();
   }

    async ClickOnTransfer(){
    await this.locators.clickonTransfer.click();
    }

    async ClickOnStorageLocation(){
    await this.locators.clickonStorageLocation.click();
    }

    async SelectStorageLocation(){
    await this.locators.selectStorageLocation.click();
    }

    async ClickOnKg(){
    await this.locators.clickonKg.click();
    }

    async ClickOnQuantity(value){
    await this.locators.clickonQuantity.click();
    await this.locators.clickonQuantity.fill(value);
    }

    async ClickOnTransferSave(){
    await this.locators.clickontransfersave.click();
    }

    async ClickOnAdjust(){
    await this.locators.clickonAdjust.click();
    }

    async ClickOnADD(){
        await this.locators.clickonADD.click();
    }
    
    async ClickOnZERO(){
        await this.locators.clickonZERO.click();
    }
    
    async ClickOnSetTo(){
        await this.locators.ClickonSetTo.click();
    }

    async ClickPackSize(value){
        await this.locators.PackSize.click();
        await this.locators.PackSize.fill(value);
    }

    async ClickDescription(text){
        await this.locators.Description.click();
        await this.locators.Description.fill(text)

    }

    async clickOnowner(){
        await this.locators.ownerPH.click();

    }

    async clickOnOwnerPH(){
        await this.locators.OwnerSelect.click();
    }
    
    async clickstorageLOCATION(){
        await this.locators.StorageLocationSelect001.click();
    }

    async clickOnDropDown(){
        await this.locators.Dropdown.click();
    }
    
    async ClickLocation(){
        await this.locators.Clickonlocation.click();
    }

    async SelectTheLocation(){
        await this.locators.selectlocation.click();
    }

    async clickGram(){
        await this.locators.clickongram.click();
    }

    async ClickLbs(){
        await this.locators.clickonlbs.click();
    }

    async clickOnHover(){
        await this.locators.clickhover.hover();
    }
         







}