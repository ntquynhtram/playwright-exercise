import { Page, expect } from '@playwright/test';
export class BasePage {
    page: Page;
    header = "//h1[@class='blog-title']";
    //sidebar
    joinClass = "//a[@href='https://www.facebook.com/playwrightvietnam']";
    facebookLink = "//a[@href='https://www.facebook.com/groups/playwright.automation.test']";
    telegramLink = "//a[@href='https://go.betterbytesvn.com/Automation-Testing-Forum']";
    recentPost1 = "//a[@class='wp-block-latest-posts__post-title' and contains(text(),'Hello, new posts')]";
    recentPost2 = "//a[@class='wp-block-latest-posts__post-title' and contains(., 'API Testing')]";
    recentPost3 = "//a[@class='wp-block-latest-posts__post-title' and contains(text(),'New posstt 01')]";
    archive1 = "//a[@href='https://pw-practice-dev.playwrightvn.com/blog/2025/11/']";
    archive2 = "//a[@href='https://pw-practice-dev.playwrightvn.com/blog/2025/10/']";
    archive3 = "//a[@href='https://pw-practice-dev.playwrightvn.com/blog/2025/04/']";
    apiTestingCategory = "//li[@class='cat-item cat-item-9064']//a[@href='https://pw-practice-dev.playwrightvn.com/blog/category/api-testing/']";
    k11ClassCategory = "//li[@class='cat-item cat-item-1']//a[@href='https://pw-practice-dev.playwrightvn.com/blog/category/uncategorized/']";

    constructor(page: Page) {
        this.page = page;
    }
    async goToMainPage(url: string) {
        const HeaderLoc = this.page.locator(this.header);
        if (await HeaderLoc.isVisible()) {
            await HeaderLoc.click();
        } else {
            await this.page.goto(url);
        }
    };
    async goToPostBySideBar(post: string) {
        const recentPost1Loc = this.page.locator(this.recentPost1);
        const recentPost3Loc = this.page.locator(this.recentPost3);
        const recentPost2Loc = this.page.locator(this.recentPost2);
        if (post === 'Hello, new posts') {
            await recentPost1Loc.click();
        } else if (post === 'New possts 01') {
            await recentPost3Loc.click();
        } else if (post === 'API Testing') {
            await recentPost2Loc.click();
        }
    };
    async goToSocialLinkBySideBar(link: string) {
        const facebookLinkLoc = this.page.locator(this.facebookLink);
        const telegramLinkLoc = this.page.locator(this.telegramLink);
        const joinClassLoc = this.page.locator(this.joinClass);
        if (link === 'Facebook') {
            await facebookLinkLoc.click();
        } else if (link === 'Telegram') {
            await telegramLinkLoc.click();
        } else if (link === 'Join class') {
            await joinClassLoc.click();
        }
    };
    async goToArchiveBySideBar(archive: string) {
        const archive1Loc = this.page.locator(this.archive1);
        const archive2Loc = this.page.locator(this.archive2);
        const archive3Loc = this.page.locator(this.archive3);
        if (archive === 'November 2025') {
            await archive1Loc.click();
        } else if (archive === 'October 2025') {
            await archive2Loc.click();
        } else if (archive === 'April 2025') {
            await archive3Loc.click();
        }
    };
    async goToCategoryBySideBar(category: string) {
        const k11ClassCategoryLoc = this.page.locator(this.k11ClassCategory);
        const apiTestingCategory = this.page.locator(this.apiTestingCategory);
        if (category === 'K11 Class') {
            await k11ClassCategoryLoc.click();
        } else if (category === 'API Testing') {
            await apiTestingCategory.click();
        }
    }
}
export class CommentPage extends BasePage {
    adminXpath1 = "//span[@class='post-meta-author']//a[@href='https://pw-practice-dev.playwrightvn.com/blog/author/admin_abv61m7k/']";
    adminXpath2 = "//img[@class='avatar avatar-100 photo']";
    adminXpath3 = "//h4[@class='title']";
    commentXpath = "//a[@href='https://pw-practice-dev.playwrightvn.com/blog/2025/11/hello-new-posts/#respond']";
    commentInputXpath = "//textarea[@id='comment']";
    nameInputXpath = "//input[@id='author']";
    emailInputXpath = "//input[@id='email']";
    urlInputXpath = "//input[@id='url']";
    saveNameXpath = "//input[@id='wp-comment-cookies-consent']";
    postCommentButtonXpath = "//input[@id='submit']";
    super(page: Page) {
        this.page = page;
    };
    async navigateToTheAdminPage() {
        const adminXpath1Loc = this.page.locator(this.adminXpath1);
        const adminXpath2Loc = this.page.locator(this.adminXpath2);
        const adminXpath3Loc = this.page.locator(this.adminXpath3);
        await adminXpath1Loc.or(adminXpath2Loc).or(adminXpath3Loc).click();
    };
    async postComment(comment: string, name: string, email: string, website: string) {
        const commentInputXpathLoc = this.page.locator(this.commentInputXpath);
        const nameInputXpathLoc = this.page.locator(this.nameInputXpath);
        const emailInputXpathLoc = this.page.locator(this.emailInputXpath);
        const urlInputXpathLoc = this.page.locator(this.urlInputXpath);
        const saveNameXpathLoc = this.page.locator(this.saveNameXpath);
        const postCommentButtonXpathLoc = this.page.locator(this.postCommentButtonXpath);
        await commentInputXpathLoc.fill(comment);
        await nameInputXpathLoc.fill(name);
        await emailInputXpathLoc.fill(email);
        await urlInputXpathLoc.fill(comment);
        await saveNameXpathLoc.check();
        await postCommentButtonXpathLoc.click();
    };
}
