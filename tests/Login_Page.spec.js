
const {test ,expect } = require('@playwright/test')

test("Login Page Validation" , async ({browser , page})=>
{
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('#userEmail').fill("supriya.sweetyreddy827@gmail.com");
    await page.locator('#userPassword').fill("Sweety@09");
    await page.locator('#login').click();


})