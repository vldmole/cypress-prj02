
describe("Login test suit", ()=>{

    it("Should login successfully", ()=>{
        cy.request({
            method: 'POST',
            url: Cypress.env('AUTH_URL'),
            headers: {
                'Content-type':'application/json'
            },
            body:{
                "username": Cypress.env('USER_NAME'),
                "password": Cypress.env('PASSWORD')
            },
        failOnStatusCode: false
        })
        .then(response=>{
            expect(response.status).to.be.eq(200);
            expect(response.body).not.to.be.empty;
            expect(response.body).to.have.property('token').and.to.be.a('string');
        })
    })

    it('Should login successfully using the postRequest custom command', ()=>{
        
        const header = {"Content-type" : "application/json"};
        const body = {
                "username": Cypress.env('USER_NAME'),
                "password": Cypress.env('PASSWORD')
            };
        
        cy.postRequest(Cypress.env('AUTH_URL'),header,body)
        .then( response => {
            expect(response.status).to.be.eq(200);
            expect(response.body).not.to.be.empty;
            expect(response.body).to.have.property('token')
                .and.to.be.a('string');
        })
    })


    const tryloggin = (username, password) =>{

        const header = {"Content-type" : "application/json"};
        const body = {
                "username": username,
                "password": password
            };
        return cy.postRequest(Cypress.env('AUTH_URL'),header,body);
    }    

    it('should fail to login with bad credentials', ()=>{

        const BAD_USER_NAME = "xyz" + Cypress.env('USER_NAME');
        const BAD_PASSWORD  = "xyz" + Cypress.env('PASSWORD');
        
        tryloggin(BAD_USER_NAME, Cypress.env('PASSWORD'))
        .then( response => {
            expect(response.status).to.be.eq(200);
            expect(response.body).not.to.be.empty;
            expect(response.body).to.have.property('reason').and.to.be.eq("Bad credentials");
        })

        tryloggin(Cypress.env('USER_NAME'), BAD_PASSWORD)
        .then( response => {
            expect(response.status).to.be.eq(200);
            expect(response.body).not.to.be.empty;
            expect(response.body).to.have.property('reason').and.to.be.eq("Bad credentials");
        })
    })
})