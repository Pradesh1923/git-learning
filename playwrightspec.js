test("Pagemethod",async ({page})=>{
    await page.goto("https://demoqa.com/automation-practice-form");
    const title = await page.title();
    console.log(title);
     const detail = await page.url();
    console.log(detail);
    await page.reload();
    await page.goForward();
    await page.goto("https://www.flipkart.com/");
    await page.goBack();
})

