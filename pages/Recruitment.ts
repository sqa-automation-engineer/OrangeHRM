import { expect, type Locator, type Page } from "@playwright/test";
import path from "path";

export class Recruitment {
    readonly page: Page;
    readonly recruitmentPage: Locator;
    readonly vacancies: Locator;
    readonly addNewVacancy: Locator;
    readonly vacancyName: Locator;
    readonly JobTitle: Locator;
    readonly Description: Locator;
    readonly hiringManager: Locator;
    readonly saveRecruitment: Locator;


  constructor(page: Page) {
      this.page = page; // ✅ assign page properly
      this.recruitmentPage = page.locator("//span[normalize-space()='Recruitment']");
      this.vacancies = page.locator("//a[normalize-space()='Vacancies']");
      this.addNewVacancy = page.locator("//button[normalize-space()='Add']");
      this.vacancyName = page.locator("//body/div[@id='app']/div[@class='oxd-layout orangehrm-upgrade-layout']/div[@class='oxd-layout-container']/div[@class='oxd-layout-context']/div[@class='orangehrm-background-container']/div[@class='orangehrm-card-container']/form[@class='oxd-form']/div[@class='oxd-grid-3 orangehrm-full-width-grid']/div[@class='oxd-grid-item oxd-grid-item--gutters']/div[@class='oxd-input-group oxd-input-field-bottom-space']/div/input[1]");
      this.JobTitle = page.locator("//div[@class='oxd-select-text-input']");
      this.Description = page.locator("//textarea[@placeholder='Type description here']");
      this.hiringManager = page.locator("//input[@placeholder='Type for hints...']");
      this.saveRecruitment = page.locator("//button[normalize-space()='Save']");

  }
    async AddRecruitment() {

        await this.recruitmentPage.click();
        await this.vacancies.click();
        await this.addNewVacancy.click();
        await this.vacancyName.fill('SQA Automation Engineer');
        await this.JobTitle.click(); // open dropdown
        // await this.page.locator("//div[@role='option' and text()='QA Engineer']").click();
        await this.Description.fill('Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum');
        await this.hiringManager.fill('FName Mname LName');
        await this.saveRecruitment.click();
  
    }
}

export default Recruitment; // ✅ export if you want to use it elsewhere
