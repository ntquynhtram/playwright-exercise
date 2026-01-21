import { test as base, Page } from '@playwright/test';
import { BasePage } from '../pom/basepage';
const test = base.extend<{ main: Page }>({
    main: async ({ page }, use) => {
        const url = "https://pw-practice-dev.playwrightvn.com/";
        const basePage = new BasePage(page);
        await basePage.goToMainPage(url)
        await use(basePage.page);
    }
})
export { test }