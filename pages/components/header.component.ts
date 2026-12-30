import { Locator, Page } from "@playwright/test"


export class HeaderComponent{
    readonly root: Locator
    readonly logoLink: Locator
    readonly shopLink: Locator
    readonly cartLink: Locator
    readonly exitLink: Locator

    constructor(page: Page){
        this.root = page.locator('div.border-b')
        this.logoLink = this.root.getByRole('link', { name: 'Quack & Cart toy ducks,' })
        this.shopLink = this.root.getByRole('link', { name: 'Shop' })
        this.cartLink = this.root.getByRole('link', { name: /^Cart( \d)*$/})
        this.exitLink = this.root.getByRole('link', { name: 'Exit to SpaceDucking' })
    }

    async gotoCart(){
        await this.cartLink.click()
    }

    async gotoShop(){
        await this.shopLink.click()
    }
}