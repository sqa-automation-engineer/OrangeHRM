import { test, expect } from '@playwright/test';
import { login } from "./../utils/helper.js";
import { AddEmployee } from './../pages/AddEmployee.js';
import path from 'path';
import { Recruitment } from './../pages/Recruitment.js';
import { Time } from "../pages/Customer.js";
import { AddUserRole } from '../pages/AddNewUser.js';
import { NewJob } from '../pages/AddNewJob.js';


test("Add New Employee Into System", async ({ page }) =>
{

   // Step 1: Login via helper
   await login(page, "Admin", "admin123");

   // Step 2: Create object
   const addEmp = new AddEmployee(page);

   // Step 3: Navigate to Add Employee page
   await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList");
   await addEmp.AddNewEmploye.click();
   await addEmp.uploadPhoto('tests/files/image.jpg');
   await addEmp.addEmployee("Muhammad", "SQA", "Tester");
   await addEmp.checkLoginToggle();
   await addEmp.LoginDetails('Muhammad SQA Tester', 'A1b2c3d4x@123', 'A1b2c3d4x@123');
   await addEmp.SearchEmployee();
   await addEmp.EditEmployeeDetails();
   await addEmp.ContactDetails();
   
})

test('Add New Recruitment', async ({ page }) => {

    // Step 1: Login via helper
    await login(page, "Admin", "admin123");

    const addRecr = new Recruitment(page);

    await addRecr.AddRecruitment();
})

test('Add New Customer', async ({ page }) => {

    // Step 1: Login via helper
    await login(page, "Admin", "admin123");

    const addCus = new Time(page);

    await addCus.AddNewCustomer();
    
    await addCus.AddNewProject();

})

test('Add New Role', async ({ page }) =>
{
    // Step 1: Login via helper
    await login(page, "Admin", "admin123");

    const addRole = new AddUserRole(page);
    
    await addRole.AddNewUserRole();

})
test('Add New Job', async ({ page }) => {
    // Step 1: Login via helper
    await login(page, "Admin", "admin123");

    const AddNewJob = new NewJob(page);

    await AddNewJob.AddingNewJob();

    
})