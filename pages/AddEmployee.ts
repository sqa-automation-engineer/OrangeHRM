import { expect, type Locator, type Page } from "@playwright/test";
import path from 'path';

export class AddEmployee {
    readonly page: Page;
    readonly PIM: Locator;
    readonly AddNewEmploye: Locator;
    readonly AddImage: Locator;
    readonly photoUploadInput: Locator;
    readonly FirstName: Locator;
    readonly MiddleName: Locator;
    readonly LastName: Locator;
    readonly userLabel: Locator;
    readonly CreateLoginDetails: Locator;
    readonly userName: Locator;
    readonly newPassword: Locator;
    readonly confirmPassword: Locator;
    readonly saveBtn: Locator;
    readonly EmployeeList: Locator;
    readonly EmployeeID: Locator;
    readonly searchBtn: Locator;
    readonly EditIcon: Locator;
    readonly PersonalDetailsTab: Locator;
    readonly EmployeeName: Locator;
    readonly Employee: Locator;
    readonly Gender: Locator;
    readonly DateofBirth: Locator;
    readonly savePerDetails: Locator;
    readonly AddAttachment: Locator;
    readonly ConDetails: Locator;
    readonly street1: Locator;
    readonly street2: Locator;
    readonly city: Locator;
    readonly stateProvince: Locator;
    readonly ZipPostalCode: Locator;
    readonly Country: Locator;
    readonly HomeContact: Locator;
    readonly EmailAddress: Locator;
    readonly saveConDetails: Locator;
    
    

    constructor(page: Page) {
        this.page = page;
        this.PIM = page.locator("//a[@class='oxd-main-menu-item active']");
        this.AddNewEmploye = page.locator("//a[normalize-space()='Add Employee']");
        this.AddImage = page.locator("//i[@class='oxd-icon bi-plus']");
        this.photoUploadInput = page.locator('input[type="file"]'); // make sure selector matches

        this.FirstName = page.locator("//input[@placeholder='First Name']");
        this.MiddleName = page.locator("//input[@placeholder='Middle Name']");
        this.LastName = page.locator("//input[@placeholder='Last Name']");
        this.userLabel = page.locator("//label[normalize-space()='Username']")
        this.CreateLoginDetails = page.locator("//span[@class='oxd-switch-input oxd-switch-input--active --label-right']");
        this.userName = page.locator("//body/div[@id='app']/div[@class='oxd-layout orangehrm-upgrade-layout']/div[@class='oxd-layout-container']/div[@class='oxd-layout-context']/div[@class='orangehrm-background-container']/div[@class='orangehrm-card-container']/form[@class='oxd-form']/div[@class='orangehrm-employee-container']/div[@class='orangehrm-employee-form']/div[@class='oxd-form-row']/div[1]/div[1]/div[1]/div[2]/input[1]");
        this.newPassword = page.locator("//div[@class='oxd-grid-item oxd-grid-item--gutters user-password-cell']//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//input[@type='password']");
        this.confirmPassword = page.locator("//div[@class='oxd-grid-item oxd-grid-item--gutters']//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//input[@type='password']");
        this.saveBtn = page.locator("//button[normalize-space()='Save']");
        this.EmployeeList = page.locator("//a[normalize-space()='Employee List']");
        this.EmployeeID = page.locator("//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//input[@class='oxd-input oxd-input--active']");
        this.EmployeeName = page.locator('//body[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/form[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/input[1]');
        this.searchBtn = page.locator("//button[normalize-space()='Search']");
        this.EditIcon = page.locator("//i[@class='oxd-icon bi-pencil-fill']");
        this.Employee = page.locator("//div[contains(text(),'Muhammad SQA')]");
        this.PersonalDetailsTab = page.locator("//a[normalize-space()='Personal Details']");
        this.Gender = page.locator("//label[normalize-space()='Male']");
        this.DateofBirth = page.locator("//body[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[3]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/input[1]");
        this.savePerDetails = page.locator("//div[@class='orangehrm-horizontal-padding orangehrm-vertical-padding']//button[@type='submit'][normalize-space()='Save']")
        this.AddAttachment = page.locator("//button[normalize-space()='Add']");
        this.ConDetails = page.locator("//a[normalize-space()='Contact Details']");
        
        //ContactDetails
        this.street1 = page.locator("//body[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/div[1]/div[1]/div[1]/div[2]/input[1]")
        this.street2 = page.locator("//body[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/div[1]/div[2]/div[1]/div[2]/input[1]")
        this.city = page.locator("//body[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/div[1]/div[3]/div[1]/div[2]/input[1]");
        this.stateProvince = page.locator("//body[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/div[1]/div[4]/div[1]/div[2]/input[1]")
        this.ZipPostalCode = page.locator("//body[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/div[1]/div[5]/div[1]/div[2]/input[1]")
        this.Country = page.locator("//div[@class='oxd-select-text-input']")
        this.HomeContact = page.locator('//body[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[2]/div[1]/div[1]/div[1]/div[2]/input[1]');
        this.EmailAddress = page.locator("//body[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[3]/div[1]/div[1]/div[1]/div[2]/input[1]");
        this.saveConDetails = page.locator("//button[normalize-space()='Save']")

    }
    async uploadPhoto(filePath: string): Promise<void> {
        await this.page.pause();
    // Click the "Add Image" icon if needed
    await this.AddImage.click();

    // Upload the file
    await this.photoUploadInput.setInputFiles(filePath);
}

     // ✅ Method to add employee with passed parameters
    async addEmployee(firstName: string, middleName: string, lastName: string) {
        await this.FirstName.fill(firstName);
        await this.MiddleName.fill(middleName);
        await this.LastName.fill(lastName);
    }
    async checkLoginToggle() {
        // Inside your method
        if (await this.userLabel.isVisible()) {

            console.log("Username field already visible. Skipping toggle.");
        }
        else {

            await this.CreateLoginDetails.click();
            console.log("Clicked Create Login Details toggle button.");
        }
    }
    async LoginDetails(usrName: string, password: string, confirmPW: string) {
        await this.userName.fill(usrName);
        await this.newPassword.fill(password);
        await this.confirmPassword.fill(confirmPW);
        await this.saveBtn.click();
        await expect(this.EmployeeList).toBeVisible();
    }

    //Employee Edit
    async SearchEmployee() {
        await this.EmployeeList.click()
        await this.EmployeeName.fill('Muhammad SQA Tester')
        // await this.EmployeeID.fill('0111')
        await this.searchBtn.click();
        console.log("Employe Lish Item Searched");
    }
    async EditEmployeeDetails() {
        await this.Employee.click();
        await this.DateofBirth.fill('2000-12-12')
        await this.Gender.click();
        await this.AddAttachment.click();
        await this.savePerDetails.click();

    }

    async ContactDetails() {
        await this.ConDetails.click();
        await this.street1.fill('2-B East Street 1339');
        await this.street2.fill('1339, Avelond, Ave');
        await this.city.fill('ABC-33390');
        await this.stateProvince.fill('WA');
        await this.ZipPostalCode.fill('3453');
        await this.HomeContact.fill('2224568989');
        await this.EmailAddress.fill('Muhammad.sqa103@gmail.com')
        await this.saveConDetails.click();
    }





}
