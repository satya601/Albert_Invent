export class CreateTaskLocators {
  constructor(page) {
    this.page = page;
    this.frame = page.frameLocator('iframe');
    this.CreateLink = page.getByRole('button', { name: 'Create' });
    this.TaskLink = page.getByRole('link', { name: 'Task', exact: true });
    this.ClickOnGeneral = page.locator('albert-altask iframe').contentFrame().getByRole('radio', { name: 'General' });
    this.filltaskname = page.locator('albert-altask iframe').contentFrame().locator('#ngForm textarea[type="text"]');
    this.fillthenum = page.locator('albert-altask iframe').contentFrame().locator('//input[@id="ADVCTFNUMINV_4"]');
    this.clickCreate = page.locator('albert-altask iframe').contentFrame().locator('//button[@id="createbutton"]');

    this.clickTaskTab = page.getByRole('button', { name: 'Tasks' });
    this.clickCreateTask = page.getByRole('button', { name: 'Create Task' });
    this.ClickOnSelectInventory = page.locator('albert-altask iframe').contentFrame().locator('(//div[contains(@id,"inventorylist")])[1]')
    this.clickonsearchinventoryPH = page.locator('albert-altask iframe').contentFrame().getByRole('textbox', { name: 'Search Inventory' });
    this.clickoncheckbox = page.locator('albert-altask iframe').contentFrame().getByRole('checkbox', { name: 'MO21746-009 | My Test' });
    this.clickonclose = page.locator('albert-altask iframe').contentFrame().getByRole('button', { name: 'Close' });
    this.clickongram = page.locator('albert-altask iframe').contentFrame().getByRole('button', { name: 'g', exact: true });
    this.clickongramPh = page.locator('albert-altask iframe').contentFrame().getByRole('textbox', { name: 'Enter Quantity *' });
    this.clickonassigntome = page.locator('albert-altask iframe').contentFrame().getByText('Assign To Me');
    this.clickoncreateDropdown = page.locator('albert-altask iframe').contentFrame().locator('//button[@class="btn-primary label-icon ng-star-inserted"]');
    this.clickoncreateandopen = page.locator('albert-altask iframe').contentFrame().locator('//a[@class="link createText"]');
    this.clickonAll = page.getByRole('button', { name: 'All' });
    this.clickonSearch = page.getByRole('searchbox', { name: 'Search' });
    this.clickonunclaimedTask = page.getByRole('button', { name: 'Unclaimed Tasks' });

    this.clickonfiltertab = page.getByText('Filter');
    this.clickonstatus = page.getByRole('option', { name: 'Status', exact: true }).getByRole('paragraph');
    this.clickonclosed = page.getByRole('checkbox', { name: 'Select Closed' });
    this.clickonunclaimed = page.getByRole('checkbox', { name: 'Select Unclaimed' });
    this.clickonnotStarted = page.getByRole('checkbox', { name: 'Select Not Started' });
    this.clickonCompleted = page.getByRole('checkbox', { name: 'Select Completed' });
    this.clickonInprogress = page.getByRole('checkbox', { name: 'Select In Progress' });
    this.clickonCancelled = page.getByRole('checkbox', { name: 'Select Cancelled' });
    this.clearfilters = page.locator('div').filter({ hasText: 'Type Assigned To Created By' }).first();
    this.clickoncreatedby = page.getByRole('option', { name: 'Created By' }).getByRole('paragraph');
    this.clickonCurrentUser = page.getByRole('checkbox', { name: 'Select Current User' });

  }
}









