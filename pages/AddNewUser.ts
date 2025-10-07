import { expect, type Locator, type Page } from "@playwright/test";
import path from "path";

export class AddUserRole {

    readonly page: Page;      // ✅ Fixed: should be Page, not Locator
    readonly Admin: Locator;
    readonly AddNewUser: Locator;
    readonly userRole: Locator;
    readonly AdminOp: Locator;
    readonly UserStatus: Locator;
    readonly StatusOp: Locator;
    readonly EmpName: Locator;
    readonly EmpOp: Locator;
    readonly UserName: Locator;
    readonly password: Locator;
    readonly ConfirmPassword: Locator;
    readonly saveBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.Admin = page.locator("//span[normalize-space()='Admin']");
        this.AddNewUser = page.locator("//button[normalize-space()='Add']");
        this.userRole = page.locator("//body[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/form[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]");
        this.AdminOp = page.getByRole('option', { name: 'Admin' });
        this.UserStatus = page.locator("//body[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/form[1]/div[1]/div[1]/div[3]/div[1]/div[2]/div[1]")
        this.StatusOp = page.getByRole('option', { name: 'Enabled' });
        this.EmpName = page.locator("//input[@placeholder='Type for hints...']");
        this.EmpOp = page.getByRole('option', { name: 'Christopher  Mcmillan' })
        this.UserName = page.getByRole('textbox').nth(2);
        this.password = page.locator("//div[@class='oxd-grid-item oxd-grid-item--gutters user-password-cell']//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//input[@type='password']");
        this.ConfirmPassword = page.locator("//div[@class='oxd-grid-item oxd-grid-item--gutters']//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//input[@type='password']");        
        this.saveBtn = page.locator("//button[normalize-space()='Save']");
    }
    async AddNewUserRole() {

        await this.Admin.click();
        await this.AddNewUser.click();
        await this.userRole.click();
        await this.AdminOp.click();
        await this.UserStatus.click();
        await this.StatusOp.click();
        await this.EmpName.fill('Chris')
        await this.EmpOp.click();
        await this.UserName.fill('UserOrangeHram');
        await this.password.fill('A1b2c3d4x@123');
        await this.ConfirmPassword.fill('A1b2c3d4x@123');
        await this.saveBtn.click();

    }

}
