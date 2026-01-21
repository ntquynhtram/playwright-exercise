import { test, expect } from '@playwright/test';
import { BasePage, CommentPage } from '../pom/basepage';
import { MainPage } from '../pom/mainpage';

test('comment', async ({ page }) => {
    const basePage = new BasePage(page);
    const commentPage = new CommentPage(page);
    const mainPage = new MainPage(page);
    const h1Loc = "//h1[@class='blog-title']";
    await test.step("access main page", async () => {
        await basePage.goToMainPage('https://pw-practice-dev.playwrightvn.com/');
        await expect(page.locator(h1Loc)).toBeVisible();
        await commentPage.navigateToTheAdminPage();
    });
    await test.step("comment", async () => {
    });
})

