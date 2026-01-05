describe('Booking POST test suit', ()=>{

    const defaultRequest = {
            "method" : 'POST',
            "url"    : `${Cypress.env('BOOKING_URL')}`,
            "headers": {"Content-Type" : "application/json"},
            "body"   : {}
        };
    
    it("Should create a new Booking", ()=>{

        const booking = {
            "firstname" : "Jim",
            "lastname" : "Brown",
            "totalprice" : 111,
            "depositpaid" : true,
            "bookingdates" : {
                "checkin" : "2018-01-01",
                "checkout" : "2019-01-01"
            },
            "additionalneeds" : "Breakfast"
        };

        const req = {...defaultRequest, body: booking }
        cy.request(req).then(resp=>{

            expect(resp.status).to.be.eq(200);
            expect(resp.body).to.be.an('object');
            expect(resp.body).to.have.property('bookingid').to.be.an('number');
        })

    })
    
})