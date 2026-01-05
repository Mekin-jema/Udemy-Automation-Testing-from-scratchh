//  plawrightConfig.js is the test runner configuration file
// @ts-check
 const {test,expect} = require('@playwright/test');

 test('Browser Context Playwright test', async ({browser,page})=>{
// chrome -plugings/ Cookies
 const context=  await browser.newContext();
  const  newpage = await context.newPage();
   await newpage.goto('https://rahulshettyacademy.com/loginpagePractise/')
 });
//  step1
// step2
// step3 
//  not gursentee in javascitpt to execute line by line. but for java
//  that why we used the await keyword every step we wrote  to not cause errro and jump one step

test('UI Controls Playwright test', async ({page})=>{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/')
    // await page.goto('https://google.com')
    // console.log("Title printed", await page.title());
    //  await  expect(page).toHaveTitle("Google");// in the video totorial it said if you miss the await keyword it will give error but it is woring with my side
    //
    const username=  page.locator("[name='username']");
    const password=  page.locator("[id='password']");
    const signInBtn= page.locator("#signInBtn");
    // page.locator("input[name='username']").fill("rahulshettyacademy");
    // page.locator("input[name='password']").fill("learning");
    // await page.locator("input[id='signInBtn']").click();
      // await page.locator('[name="username"]').type("rahulshettyacademy");
      // await page.locator("[id='password']").type("learng");
      // await page.locator("#signInBtn").click();
      await  username.fill("rahulshettyacademywrong");
      await  password.fill("learning");
      await signInBtn.click();
      await username.fill("");
      await password.fill("");
      await username.type("rahulshettyacademy");
      await  password.type("learning");
      await signInBtn.click();

      //  await page.pause();
      //  console.log( await page.locator(".alert-danger").textContent());
      await page.locator("[style*='block']").textContent().then(console.log);
      await expect(page.locator("[style*='block']")).toContainText("Incorrectfdfd");
    // console.log( await page.title());   



});
// write the comparison from the two test cases


test('UI Controrls Playwright test2',async({page})=>{

  await  page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  const userName= page.locator("#username")
  const passWord= page.locator("#password")
  await userName.fill("rahulshettyacademy");
  await passWord.fill("learning");

   const dropDown= page.locator("select.form-control")
    await dropDown.selectOption("consult");
    
    await page.locator("[value='user']").check()
    expect(page.locator("[value='user']")).toBeChecked();

    await page.locator("#terms").check();
     await  expect(page.locator("#terms")).toBeChecked();
     await page.locator("#terms").uncheck();
   await   expect(page.locator("#terms")).not.toBeChecked();
   const documentLink= page.locator("[href*='documents-request']")
   await expect(documentLink).toHaveAttribute("class","blinkingText")

   await expect(page.locator)
 
    await page.locator("#okayBtn").click();
    await page.locator("#signInBtn").click();
    await page.locator(".card-title a").first().click();
    await page.goBack()
    await page.locator(".card-title a").nth(1).click();
    await page.goBack()
    await page.locator(".card-title a").nth(2).click();
    await page.goBack()
    await page.locator(".card-title a").nth(3).click();
    await page.goBack()
    await page.locator(".card-title a").last().click();
    await page.goBack()


    await page.pause();

  
})



test.only("Child Window hadling Playwright test",async({browser})=>{
  const context= await browser.newContext();
  const page= await context.newPage();
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const documentLink= page.locator("[href*='documents-request']")

  const [newPage]= await Promise.all([
    context.waitForEvent("page"), //  listen for the new page event pending, rejected ,fulfilled
    documentLink.click()  // click that triggers the new page event
  ]);
  const text= await newPage.locator(".red").textContent();
 const domain= text?.split("@")[1].split(" ")[0];
  console.log(domain);

 await page.locator("#username").type(domain||"rahulshettyacademyerror");
 console.log(await page.locator("#username").inputValue());


})