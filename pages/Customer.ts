import { expect, type Locator, type Page } from "playwright/test";

export class Time{

    readonly page: Page;
    readonly customer: Locator;
    readonly TimePage: Locator;
    readonly ProjectInfo: Locator;
    readonly AddNew: Locator;
    readonly CustomerName: Locator;
    readonly Description: Locator;
    readonly saveBtn: Locator;
    readonly project: Locator;
    readonly projectName: Locator;
    readonly existingCustomer: Locator;
    readonly AddNewPro: Locator;

    constructor(page: Page) {

        this.page = page;
        this.customer = page.locator("//a[normalize-space()='Customers']");
        this.TimePage = page.locator("//span[normalize-space()='Time']");
        this.ProjectInfo = page.locator("//span[normalize-space()='Project Info']");
        this.AddNew = page.locator("//button[normalize-space()='Add']");
        this.CustomerName = page.locator("//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//input[@class='oxd-input oxd-input--active']")
        this.Description = page.locator("//textarea[@placeholder='Type description here']");
        this.saveBtn = page.locator("//button[normalize-space()='Save']");
        this.project = page.locator("//a[normalize-space()='Projects']");
        this.AddNewPro = page.locator("//button[normalize-space()='Add']");
        this.projectName = page.locator("//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//input[@class='oxd-input oxd-input--active']");
        this.existingCustomer = page.locator("(//input[@placeholder='Type for hints...'])[1]");

    }
    async AddNewCustomer() {

        await this.TimePage.click();
        await this.ProjectInfo.click();
        await this.customer.click();
        await this.AddNew.click();
        await this.CustomerName.fill('Muhammad SQA Tester')
        await this.Description.fill('Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s')
        await this.saveBtn.click();
    }

    async AddNewProject() {

        await this.ProjectInfo.click();
        await this.project.click();
        await this.AddNewPro.click();
        await this.projectName.fill('OrangeHRM*');
        await this.existingCustomer.fill('Miuhammad SQA Tester');
        
        
    }

}