import {expect} from '@playwright/test'
import {test} from '../fixtures/test.fixture'

test('shows confirmation and cart count when a product is added', async({shopPage, page}) => {
    await shopPage.goto()
    await shopPage.getProductCard('Classic Yellow Duck').addToCart()
    await expect(page.getByText('Classic Yellow Duck added to')).toBeVisible({timeout: 1000})
    await expect(shopPage.header.cartLink).toHaveAccessibleName('Cart 1')
})

test('shows one product when searching for "Astro"', async({shopPage, page}) => {
    await shopPage.goto()
    await shopPage.searchField.fill('Astro')
    await expect(page.getByText('products')).toHaveText('1 products', {timeout: 1000})
})
