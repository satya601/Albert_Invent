export class InventoryLocators {
    constructor(page) {
        this.page = page;
        this.ClickOnInventory = page.getByRole('link', { name: 'Inventory' });
        this.CreateInventory = page.getByRole('button', { name: 'Create Inventory' });
        this.FillInventoryName = page.locator('albert-alinventory iframe').contentFrame().getByRole('textbox', { name: 'Name *' });
        this.ManufactureSelect = page.locator('albert-alinventory iframe').contentFrame().locator('//input[contains(@id,"autocompletes_Manufacturer")]');
        this.ManufactureClick = page.locator('albert-alinventory iframe').contentFrame().getByText('4787389ehwjkefe');
        this.ADVlsSelect = page.locator('albert-alinventory iframe').contentFrame().locator('(//input[contains(@id,"autocompletes_Adv LS INV")])[3]');
        this.ADVlsSelectClick = page.locator('albert-alinventory iframe').contentFrame().getByText('11');
        this.InvStringType1 = page.locator('albert-alinventory iframe').contentFrame().locator('#invStringType1');
        this.RawInvStringType = page.locator('albert-alinventory iframe').contentFrame().locator('#rawinvStringType7');
        this.ListruleSelect = page.locator('albert-alinventory iframe').contentFrame().locator('//input[contains(@id,"autocompletes_listrule")]');
        this.SelectListrule = page.locator('albert-alinventory iframe').contentFrame().getByText('hello');
        this.NumRule = page.locator('albert-alinventory iframe').contentFrame().locator('#number1');
        this.OptionsMulti = page.locator('albert-alinventory iframe').contentFrame().locator('//input[contains(@id,"autocompletes_options_multi")]');
        this.SelectOnOptionMulti = page.locator('albert-alinventory iframe').contentFrame().getByText('1', { exact: true });
        this.MultiSelectMinMax = page.locator('albert-alinventory iframe').contentFrame().locator('//input[contains(@id,"autocompletes_mul-select-minmax")]');
        this.Multioption1 = page.locator('albert-alinventory iframe').contentFrame().getByText('1111');
        this.MultiOption2 = page.locator('albert-alinventory iframe').contentFrame().getByText('2222');
        this.ClickOnCreate = page.locator('albert-alinventory iframe').contentFrame().locator('//p-button[@class="primary-btn ng-star-inserted"]');

        this.clicksearchbox = page.getByRole('searchbox', { name: 'Search' });
        this.clickonsearchresult = page.locator('//div[contains(@class,"search")]//span').first();

        this.clickAddLot = page.locator('albert-alinventory iframe').contentFrame().getByRole('button', { name: 'Add Lot' }).last();
        this.ClickOnQuantity = page.locator('albert-alinventory iframe').contentFrame().locator('//input[@id="initialQuantity"]');
        this.ClickOnManufacturerLOT = page.locator('albert-alinventory iframe').contentFrame().locator('//input[@id="manufacturerLotNumber"]');
        this.ClickOnstorageLocation = page.locator('albert-alinventory iframe').contentFrame().locator('//input[contains(@id,"autocompletes_Storage Location")]');
        this.selectstorageLocation = page.locator('albert-alinventory iframe').contentFrame().getByText('SKU100685');
        this.ClickOnCost = page.locator('albert-alinventory iframe').contentFrame().locator('#cost');
        this.ClickLotCreate = page.locator('albert-alinventory iframe').contentFrame().locator('(//span[@class="p-button-label ng-star-inserted"])[1]');

        this.clickon3dots = page.locator('albert-alinventory iframe').contentFrame().getByRole('row', { name: '125044-31409' }).locator('#warringPopupId');
        this.clickonTransfer = page.locator('albert-alinventory iframe').contentFrame().getByText('Transfer');
        this.clickonStorageLocation = page.locator('albert-alinventory iframe').contentFrame().locator('//input[contains(@id,"autocompletes_Storage Location")]');
        this.selectStorageLocation = page.locator('albert-alinventory iframe').contentFrame().getByText('3.129', { exact: true });
        this.selectSameStorageLocation = page.locator('albert-alinventory iframe').contentFrame().locator('(//div[@class="wordbreak-clip space-normal ng-star-inserted"])[2]');

        this.clickonKg = page.locator('albert-alinventory iframe').contentFrame().getByRole('button', { name: 'kg' });
        this.clickonQuantity = page.locator('albert-alinventory iframe').contentFrame().locator('#quantity');
        this.clickontransfersave = page.locator('albert-alinventory iframe').contentFrame().locator('//p-button[@class="primary-btn ng-star-inserted"]');

        this.clickonAdjust = page.locator('albert-alinventory iframe').contentFrame().getByText('Adjust');

        this.clickonADD = page.locator('albert-alinventory iframe').contentFrame().getByRole('button', { name: 'Add', exact: true });
        this.clickonZERO = page.locator('albert-alinventory iframe').contentFrame().locator('//button[@label="Zero"]');
        this.ClickonSetTo = page.locator('albert-alinventory iframe').contentFrame().locator('//button[@label="Set to"]');
        this.PackSize = page.locator('albert-alinventory iframe').contentFrame().locator('#packSize');
        this.Description = page.locator('albert-alinventory iframe').contentFrame().locator('(//textarea[@formcontrolname="description"])[2]');
        this.ownerPH = page.locator('albert-alinventory iframe').contentFrame().locator('//input[contains(@id,"autocompletes_Owner")]');
        this.OwnerSelect = page.locator('albert-alinventory iframe').contentFrame().getByText('Aaaaa').first();
        this.StorageLocationSelect001 = page.locator('albert-alinventory iframe').contentFrame().locator('#pr_id_36_list').getByText('1234');
        this.Dropdown = page.locator('albert-alinventory iframe').contentFrame().locator('(//button[@class="p-button p-component p-button-icon-only p-button-text p-button-rounded p-button-plain p-ml-1 w-auto grid-arrow"])[1]');
        this.Clickonlocation = page.locator('albert-alinventory iframe').contentFrame().locator('//input[contains(@id,"autocompletes_Location")]');
        this.selectlocation = page.locator('albert-alinventory iframe').contentFrame().getByText('Location 1', { exact: true });
        this.clickongram = page.locator('albert-alinventory iframe').contentFrame().locator('//button[@id="grams"]');
        this.clickonlbs = page.locator('albert-alinventory iframe').contentFrame().locator('//button[@id="lbs"]');

        this.transferSuccessMessage = page.getByText('Inventory transferred successfully', { exact: true });
        this.newstorageLocator = page.locator('albert-alinventory iframe').contentFrame().locator('(//div[@class="wordbreak-clip space-normal ng-star-inserted"])[1]');
    }
}





