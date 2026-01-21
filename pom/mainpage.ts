import { expect, Page } from '@playwright/test';
import { BasePage } from '../pom/basepage'
export class MainPage extends BasePage {
    k11ClassCategory1 = "//article[@id='post-2624']//p[@class='post-categories']//a[@href='https://pw-practice-dev.playwrightvn.com/blog/category/uncategorized/']";
    k11ClassCategory2 = "//article[@id='post-765']//p[@class='post-categories']//a[@href='https://pw-practice-dev.playwrightvn.com/blog/category/uncategorized/']";
    helloNewPost = "//h2[@class='post-title']//a[@href='https://pw-practice-dev.playwrightvn.com/blog/2025/11/hello-new-posts/']";
    helloNewPostDate = "//p[@class='post-meta']//a[@href='https://pw-practice-dev.playwrightvn.com/blog/2025/11/hello-new-posts/']";
    helloNewPostsComment = "//a[@href='https://pw-practice-dev.playwrightvn.com/blog/2025/11/hello-new-posts/#respond']";
    newPost01 = "//h2[@class='post-title']//a[@href='https://pw-practice-dev.playwrightvn.com/blog/2025/04/new-posstt-01/']";
    newPostO1Comment = "//a[@href='https://pw-practice-dev.playwrightvn.com/blog/2025/04/new-posstt-01/#comments']";
    newPostO1Date = "//p[@class='post-meta']//a[@href='https://pw-practice-dev.playwrightvn.com/blog/2025/04/new-posstt-01/']";
    postImage = "//img[@decoding='async']";
    apiTestingCatogery1 = "//p[@class='post-categories']//a[@href='https://pw-practice-dev.playwrightvn.com/blog/category/api-testing/']";
    apiTestingTilte = "//h2[@class='post-title']//a[@href='https://pw-practice-dev.playwrightvn.com/blog/2025/10/api-testing-hieu-ky-ve-query-parameter/']";
    apiTestingDate = "//p[@class='post-meta']//a[@href='https://pw-practice-dev.playwrightvn.com/blog/2025/10/api-testing-hieu-ky-ve-query-parameter/']";
    apiTestingComment = "//a[@href='https://pw-practice-dev.playwrightvn.com/blog/2025/10/api-testing-hieu-ky-ve-query-parameter/#respond']";
    h1 = "//h1[@class='post-title']";
    super(page: Page) {
        this.page = page
    };

    async goToNewPostByMainPage(post: string) {
        const helloNewPostLoc = this.page.locator(this.helloNewPost);
        const helloNewPostDateLoc = this.page.locator(this.helloNewPostDate);
        const newPost01Loc = this.page.locator(this.newPost01);
        const newPostO1DateLoc = this.page.locator(this.newPostO1Date);
        const apiTestingTilteLoc = this.page.locator(this.apiTestingTilte);
        const apiTestingDateLoc = this.page.locator(this.apiTestingDate);
        const postImageLoc = this.page.locator(this.postImage);
        if (post === 'Hello, new posts') {
            await helloNewPostLoc.or(helloNewPostDateLoc).click();
        } else if (post === 'New possts 01') {
            await newPost01Loc.or(newPostO1DateLoc).click();
        } else if (post === 'API Testing') {
            await apiTestingTilteLoc.or(apiTestingDateLoc).or(postImageLoc).click();
        }
    };
    async goToCateGoryByMainPage(category: string) {
        const k11ClassCategory1Loc = this.page.locator(this.k11ClassCategory1);
        const k11ClassCategory2Loc = this.page.locator(this.k11ClassCategory2);
        const apiTestingCatogery1Loc = this.page.locator(this.apiTestingCatogery1);
        if (category === 'K11 Class') {
            await k11ClassCategory1Loc.or(k11ClassCategory2Loc).click();
        } else if (category === 'API Testing') {
            await apiTestingCatogery1Loc.click();
        }
    };
    async goToAddCommentPage(page: string) {
        const helloNewPostsCommentLoc = this.page.locator(this.helloNewPostsComment);
        const newPostO1CommentLoc = this.page.locator(this.newPostO1Comment);
        const apiTestingCommentLoc = this.page.locator(this.apiTestingComment);
        const h1Loc = this.page.locator(this.h1);
        if (page === 'Hello, new posts') {
            await helloNewPostsCommentLoc.click()
        } else if (page === 'New posstt 01') {
            await newPostO1CommentLoc.click();
        } else if (page = 'API Testing') {
            await apiTestingCommentLoc.click()
        }
    };
}
