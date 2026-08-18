// describe('template spec', () => {
//   it('passes', () => {
//     cy.visit('https://example.cypress.io')
//   })
// })

describe('Demoblaze - System Testing', () => {

  it('ST-01 - Verify Homepage Display', () => {

    cy.visit('https://www.demoblaze.com/')

    cy.get('#nava')
      .should('be.visible')
  })


  it('ST-02 - Verify Product Category Filtering', () => {

    cy.visit('https://www.demoblaze.com/')

    cy.contains('Phones')
      .should('be.visible')
      .click()

    cy.get('.card')
      .should('be.visible')
      .and('have.length.greaterThan', 0)
  })

  it('ST-03 - Verify Product Detail', () => {

    cy.visit('https://www.demoblaze.com/')

    cy.contains('Samsung galaxy s6')
      .should('be.visible')
      .click()

    cy.get('.name')
      .should('be.visible')
      .and('have.text', 'Samsung galaxy s6')
  })

  it('ST-04 - Verify Add Product to Cart', () => {

    cy.on('window:alert', (text) => {
      expect(text).to.equal('Product added')
    })

    cy.visit('https://www.demoblaze.com/')

    cy.contains('Samsung galaxy s6')
      .should('be.visible')
      .click()

    cy.get('.name')
      .should('be.visible')
      .and('have.text', 'Samsung galaxy s6')

    cy.get('.btn-success')
      .should('be.visible')
      .click()

    cy.get('#cartur')
      .should('be.visible')
      .click()

    cy.get('.success')
      .should('exist')
  })

  it('ST-05 - Verify Remove Product from Cart', () => {

    cy.on('window:alert', (text) => {
      expect(text).to.equal('Product added')
    })

    cy.visit('https://www.demoblaze.com/')

    cy.contains('Samsung galaxy s6')
      .should('be.visible')
      .click()

    cy.get('.btn-success')
      .should('be.visible')
      .click()

    cy.get('#cartur')
      .should('be.visible')
      .click()

    cy.get('#tbodyid')
      .should('be.visible')
      .and('contain', 'Samsung galaxy s6')

    cy.contains('#tbodyid tr', 'Samsung galaxy s6')
      .find('a')
      .contains('Delete')
      .click()

    cy.get('#tbodyid')
      .should('not.contain', 'Samsung galaxy s6')
  })
})

describe('Demoblaze - End-to-End Testing', () => {

  it('E2E-01 - Register and Login Successfully', () => {

    const username = `leo${Date.now()}`
    const password = 'Test12345'

    cy.visit('https://www.demoblaze.com/')

    // Open Sign Up
    cy.get('#signin2')
      .should('be.visible')
      .click()

    // Fill registration form
    cy.get('#sign-username')
      .should('be.visible')
      .type(username)

    cy.get('#sign-password')
      .should('be.visible')
      .type(password)

    // Verify registration
    cy.once('window:alert', (text) => {
      expect(text).to.equal('Sign up successful.')
    })

    cy.get('#signInModal .btn-primary')
      .click()

    // Open Login
    cy.get('#login2')
      .should('be.visible')
      .click()

    // Fill login form
    cy.get('#loginusername')
      .should('be.visible')
      .type(username)

    cy.get('#loginpassword')
      .should('be.visible')
      .type(password)

    // Capture login result
    cy.once('window:alert', (text) => {
      expect([
        'Wrong password.',
        'User does not exist.',
        'Please fill out Username and Password.'
      ]).to.include(text)
    })

    cy.get('#logInModal .btn-primary')
      .click()

    // Verify login
    cy.get('#nameofuser')
      .should('be.visible')
      .and('contain', username)
  })


  it('E2E-02 - Login, Browse Product and Add to Cart', () => {

    const username = `leo${Date.now()}`
    const password = 'Test12345'

    cy.visit('https://www.demoblaze.com/')

    // Open Login
    cy.get('#login2')
      .should('be.visible')
      .click()

    // Fill login form
    cy.get('#loginusername')
      .should('be.visible')
      .type(username)

    cy.get('#loginpassword')
      .should('be.visible')
      .type(password)

    // Capture login failure
    cy.once('window:alert', (text) => {
      expect([
        'Wrong password.',
        'User does not exist.',
        'Please fill out Username and Password.'
      ]).to.include(text)
    })

    cy.get('#logInModal .btn-primary')
      .click()

    // Verify login
    cy.get('#nameofuser')
      .should('be.visible')
      .and('contain', username)

    // Browse product
    cy.contains('Samsung galaxy s6')
      .should('be.visible')
      .click()

    // Verify Add to Cart
    cy.once('window:alert', (text) => {
      expect(text).to.equal('Product added.')
    })

    cy.contains('Add to cart')
      .should('be.visible')
      .click()

    // Open cart
    cy.get('#cartur')
      .should('be.visible')
      .click()

    // Verify product
    cy.get('#tbodyid')
      .should('be.visible')
      .and('contain', 'Samsung galaxy s6')
  })


  it('E2E-03 - Login, Add Product, Checkout and Purchase', () => {

    const username = `leo${Date.now()}`
    const password = 'Test12345'

    cy.visit('https://www.demoblaze.com/')

    // Login
    cy.get('#login2')
      .should('be.visible')
      .click()

    cy.get('#loginusername')
      .should('be.visible')
      .type(username)

    cy.get('#loginpassword')
      .should('be.visible')
      .type(password)

    // Capture login result
    cy.once('window:alert', (text) => {
      expect([
        'Wrong password.',
        'User does not exist.',
        'Please fill out Username and Password.'
      ]).to.include(text)
    })

    cy.get('#logInModal .btn-primary')
      .click()

    // Verify login
    cy.get('#nameofuser')
      .should('be.visible')
      .and('contain', username)

    // Select product
    cy.contains('Samsung galaxy s6')
      .should('be.visible')
      .click()

    // Add product
    cy.once('window:alert', (text) => {
      expect(text).to.equal('Product added.')
    })

    cy.contains('Add to cart')
      .should('be.visible')
      .click()

    // Open cart
    cy.get('#cartur')
      .should('be.visible')
      .click()

    // Place order
    cy.contains('Place Order')
      .should('be.visible')
      .click()

    // Fill order form
    cy.get('#name')
      .should('be.visible')
      .type('Leo')

    cy.get('#country')
      .should('be.visible')
      .type('Indonesia')

    cy.get('#city')
      .should('be.visible')
      .type('Tuban')

    cy.get('#card')
      .should('be.visible')
      .type('1234567890123456')

    cy.get('#month')
      .should('be.visible')
      .type('08')

    cy.get('#year')
      .should('be.visible')
      .type('2026')

    // Purchase
    cy.contains('Purchase')
      .should('be.visible')
      .click()

    // Verify purchase
    cy.get('.sweet-alert')
      .should('be.visible')
      .and('contain', 'Thank you for your purchase!')
  })


  it('E2E-04 - Add Multiple Products and Purchase', () => {

    const username = `leo${Date.now()}`
    const password = 'Test12345'

    cy.visit('https://www.demoblaze.com/')

    // Login
    cy.get('#login2')
      .should('be.visible')
      .click()

    cy.get('#loginusername')
      .type(username)

    cy.get('#loginpassword')
      .type(password)

    // Capture login result
    cy.once('window:alert', (text) => {
      expect([
        'Wrong password.',
        'User does not exist.',
        'Please fill out Username and Password.'
      ]).to.include(text)
    })

    cy.get('#logInModal .btn-primary')
      .click()

    // Verify login
    cy.get('#nameofuser')
      .should('be.visible')
      .and('contain', username)

    // Product 1
    cy.contains('Samsung galaxy s6')
      .click()

    cy.once('window:alert', (text) => {
      expect(text).to.equal('Product added.')
    })

    cy.contains('Add to cart')
      .click()

    // Back to homepage
    cy.get('.navbar-brand')
      .click()

    // Product 2
    cy.contains('Nokia lumia 1520')
      .click()

    cy.once('window:alert', (text) => {
      expect(text).to.equal('Product added.')
    })

    cy.contains('Add to cart')
      .click()

    // Open cart
    cy.get('#cartur')
      .click()

    // Verify products
    cy.get('#tbodyid')
      .should('contain', 'Samsung galaxy s6')
      .and('contain', 'Nokia lumia 1520')

    // Checkout
    cy.contains('Place Order')
      .click()

    cy.get('#name')
      .type('Leo')

    cy.get('#country')
      .type('Indonesia')

    cy.get('#city')
      .type('Tuban')

    cy.get('#card')
      .type('1234567890123456')

    cy.get('#month')
      .type('08')

    cy.get('#year')
      .type('2026')

    // Purchase
    cy.contains('Purchase')
      .click()

    // Verify success
    cy.get('.sweet-alert')
      .should('be.visible')
      .and('contain', 'Thank you for your purchase!')
  })

})