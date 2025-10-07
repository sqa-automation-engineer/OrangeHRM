import { expect, type Locator, type Page } from "@playwright/test";
import path, { dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export class NewJob {

    readonly page: Page;
    readonly Admin: Locator;
    readonly Jobtitle: Locator;
    readonly TitleofJob: Locator;
    readonly AddJob: Locator;
    readonly InputFieldJob: Locator;
    readonly DescriptionText: Locator;
    readonly JobSpecFile: Locator;
    readonly AddNote: Locator;
    readonly SaveBtn: Locator;

    constructor(page: Page) {

        this.page = page;
        this.Admin = page.locator("//span[normalize-space()='Admin']");
        this.Jobtitle = page.locator("//span[normalize-space()='Job']");
        this.TitleofJob = page.locator("//a[normalize-space()='Job Titles']");
        this.AddJob = page.locator("//button[normalize-space()='Add']");
        this.InputFieldJob = page.locator("//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//input[@class='oxd-input oxd-input--active']");
        this.DescriptionText = page.locator("//textarea[@placeholder='Type description here']");
        this.JobSpecFile = page.locator("//div[@class='oxd-file-button']");
        this.AddNote = page.locator("//textarea[@placeholder='Add note']");
        this.SaveBtn = page.locator("//button[normalize-space()='Save']");
        
    }
    async AddingNewJob() {
        
        await this.Admin.click();
        await this.Jobtitle.click();
        await this.TitleofJob.click();
        await this.AddJob.click();
        await this.InputFieldJob.fill('Software Quality Assurance Tester Engineer');
        await this.DescriptionText.fill('Lorem Ipsum is simply dummy text used in printing and typesetting. It has been the industrys standard since the 1500s when an unknown printer scrambled text to make a specimen book. It has survived for centuries and adapted to electronic typesetting. Popularized in the 1960s, it remains a key placeholder in design and publishing today.');
        // ✅ Upload file step
        const filePath = path.join(__dirname, "../tests/files/image.jpg");
        await this.page.setInputFiles('input[type="file"]', filePath);
        await this.AddNote.fill('Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard since the 1500s when an unknown printer scrambled text to make a specimen book.');
        await this.SaveBtn.click();
    
    }
}