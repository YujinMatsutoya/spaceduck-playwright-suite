import { Locator, Page } from '@playwright/test'

export class CheckoutPage {
    readonly page: Page

    // delivery step
    readonly fullNameField: Locator
    readonly emailField: Locator
    readonly addressField: Locator
    readonly postcodeField: Locator
    readonly continueToPaymentButton: Locator

    // payment step
    readonly cardNumberField: Locator
    readonly expiryField: Locator
    readonly cvcField: Locator
    readonly reviewOrderButton: Locator

    // review step
    readonly payButton: Locator

    // confirmation
    readonly orderConfirmedHeading: Locator
    readonly confirmationMessage: Locator

    constructor(page: Page){
        this.page = page

        this.fullNameField = page.getByRole('textbox', { name: 'Full name' })
        this.emailField = page.getByRole('textbox', { name: 'Email' })
        this.addressField = page.getByRole('textbox', { name: 'Address' })
        this.postcodeField = page.getByRole('textbox', { name: 'Postcode' })
        this.continueToPaymentButton = page.getByRole('button', { name: 'Continue to payment' })

        this.cardNumberField = page.getByRole('textbox', { name: 'Card number' })
        this.expiryField = page.getByRole('textbox', { name: 'Expiry (MM/YY)' })
        this.cvcField = page.getByRole('textbox', { name: 'CVC' })
        this.reviewOrderButton = page.getByRole('button', { name: 'Review order' })

        this.payButton = page.getByRole('button', { name: 'Pay £' })

        this.orderConfirmedHeading = page.getByRole('heading', { name: 'Order confirmed' })
        this.confirmationMessage = page.getByText('Your reference is')
    }

    async fillDeliveryDetails(details: { fullName: string, email: string, address: string, postcode: string }){
        await this.fullNameField.fill(details.fullName)
        await this.emailField.fill(details.email)
        await this.addressField.fill(details.address)
        await this.postcodeField.fill(details.postcode)
    }

    async continueToPayment(){
        await this.continueToPaymentButton.click()
    }

    async fillPaymentDetails(details: { cardNumber: string, expiry: string, cvc: string }){
        await this.cardNumberField.fill(details.cardNumber)
        await this.expiryField.fill(details.expiry)
        await this.cvcField.fill(details.cvc)
    }

    async reviewOrder(){
        await this.reviewOrderButton.click()
    }

    async pay(){
        await this.payButton.click()
    }
}
