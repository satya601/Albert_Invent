
import { CreateTaskLocators } from '../locators/CreateTaskLocators';
export class CreateTask {
  constructor(page) {
    this.page = page;
    this.locators = new CreateTaskLocators(page);

  }

  async clickOnCreate() {
    await this.locators.CreateLink.click();
  }

  async clickOnTask() {
    await this.locators.TaskLink.click();
  }

  async clickgeneral() {
    await this.locators.ClickOnGeneral.check();
  }

  async TaskName(text) {
    await this.locators.filltaskname.click();
    await this.locators.filltaskname.fill(text);
  }

  async TaskNum(value) {
    await this.locators.fillthenum.click();
    await this.locators.fillthenum.fill(value);
  }

  async ClickOnCreate() {
    await this.locators.clickCreate.click();
  }


  async clickOnTaskTab() {
    await this.locators.clickTaskTab.click();
  }

  async clickOnCreateTask() {
    await this.locators.clickCreateTask.click();
  }

  async ClickSelectInventory() {
    await this.locators.ClickOnSelectInventory.click();
  }

  async clicksearchinventoryPH(test) {
    await this.locators.clickonsearchinventoryPH.click();
    await this.locators.clickonsearchinventoryPH.fill(test);
  }

  async clickcheckbox() {
    await this.locators.clickoncheckbox.click();
  }

  async clickclose() {
    await this.locators.clickonclose.click();
  }

  async clickgram() {
    await this.locators.clickongram.click();
  }

  async clickgramPh(value) {
    await this.locators.clickongramPh.click();
    await this.locators.clickongramPh.fill(value);
  }

  async clickassignmeLink() {
    await this.locators.clickonassigntome.click();
  }

  async clickcreateDropdown() {
    await this.locators.clickoncreateDropdown.click();
  }

  async clickcreateandopen() {
    await this.locators.clickoncreateandopen.click();
  }

  async clickAll() {
    await this.locators.clickonAll.click();
  }

  async clicksearch(text) {
    await this.locators.clickonSearch.click();
    await this.locators.clickonSearch.fill(text);
  }

  async clickunclaimedTask() {
    await this.locators.clickonunclaimedTask.click();
  }

  async clickfilter() {
    await this.locators.clickonfiltertab.click();
  }

  async clickstatus() {
    await this.locators.clickonstatus.click();
  }

  async clickClosed() {
    await this.locators.clickonclosed.check();
    await this.locators.clickonclosed.uncheck();

  }

  async clickUnclaimed() {
    await this.locators.clickonunclaimed.check();
    await this.locators.clickonunclaimed.uncheck();

  }

  async clickNotstarted() {
    await this.locators.clickonnotStarted.check();
    await this.locators.clickonnotStarted.uncheck();
  }

  async clickCompleted() {
    await this.locators.clickonCompleted.check();
    await this.locators.clickonCompleted.uncheck();
  }

  async clickInprogress() {
    await this.locators.clickonInprogress.check();
    await this.locators.clickonInprogress.uncheck();
  }

  async clickCancelled() {
    await this.locators.clickonCancelled.check();
    await this.locators.clickonCancelled.uncheck();
  }

  async clickUnfliters() {
    await this.locators.clearfilters.click();
  }

  async clickCreatedBy() {
    await this.locators.clickoncreatedby.click();
  }

  async clickCurrentUser() {
    await this.locators.clickonCurrentUser.check();
  }

}




