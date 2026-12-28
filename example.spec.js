test ('TEST3',async({page})=>
    await page.goto( https://danube-web.shop/');
    await page.locator('#login').click()
    await page.getbyplaceholder('email').fill('wrong@email.com')
    await page.getbyplaceholder('pasword').fill('password@123')

    await page.getbyrole()



);