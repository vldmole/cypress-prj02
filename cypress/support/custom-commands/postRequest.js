Cypress.Commands.add('postRequest', 
    (endpoint, headers={}, body={}, queryString={}) => {

    return cy.request({
        method: 'POST',
        url: endpoint,
        headers: headers,
        body: body,
        qs: queryString,
        failOnStatusCode: false
    });
})