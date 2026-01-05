describe('Booking GET test suit', ()=>{

    const defaultRequest = {
            "method" : 'GET',
            "url"    : `${Cypress.env('BOOKING_URL')}`,
            "headers": {"Content-Type" : "application/json"},
            "body"   : {}
        };

    it('Should recover all bookings', ()=>{
        
        cy.request(defaultRequest).then(response=>{

            expect(response.status).to.be.eq(200);
            expect(response.body).to.be.an('array');
            expect(response.body).to.have.lengthOf.at.least(1);
            expect(response.body[0]).to.have.property('bookingid');
        })
    })

    it('Should recover a booking by its id', ()=>{

        cy.request(defaultRequest).then(response=>{

            expect(response.status).to.be.eq(200);
            
            const bookings = response.body;
            const id = Math.floor(Math.random() * bookings.length);
            const req = {...defaultRequest};
            req.url += `/${id}`,

            cy.request(req).then(resp =>{
            
                expect(resp.status).to.be.eq(200);
                expect(response.headers['content-type']).to.include('application/json');

                const booking = resp.body;
                expect(booking).to.have.property('firstname');
                expect(booking).to.have.property('lastname');
                expect(booking).to.have.property('totalprice');
                expect(booking).to.have.property('depositpaid');
                expect(booking).to.have.property('bookingdates');
                expect(booking.bookingdates).to.have.property('checkin');
                expect(booking.bookingdates).to.have.property('checkout');
                expect(booking).to.have.property('additionalneeds');
            })
        })
    })

    it("Should recover all bookings filtered by 'firstname'", ()=>{

        cy.request(defaultRequest).then(resp=>{

            expect(resp.status).to.be.eq(200);
            expect(resp.body).to.be.an('array');
            
            const bookings = resp.body;
            const id = Math.floor(Math.random() * bookings.length);
            const req = {...defaultRequest};
            req.url += `/${id}`;

            cy.request(req).then(resp =>{
            
                expect(resp.status).to.be.eq(200);
                expect(resp.headers['content-type']).to.include('application/json');
                
                const booking = resp.body;
                const firstNameFilter = booking.firstname;
                const req = {
                    ...defaultRequest,
                    qs : {"firstname" : `${firstNameFilter}`}
                };
                //req.url += `?firstname=${firstNameFilter}`; 
                
                cy.request(req).then(resp=>{
                    
                    expect(resp.status).to.be.eq(200);
                    expect(resp.body).to.be.an('array');
                    expect(resp.body).to.have.lengthOf.at.least(1);
                    /*
                    const bookingids = resp.body;
                    bookingids.forEach( (item, index) =>{
                
                        const req = {...defaultRequest};
                        req.url += `/${item.bookingid}`
                        cy.request(req).then(resp=>{

                            expect(resp.status).to.be.eq(200);
                            
                            const booking = resp.body;
                            expect(booking.firstname).to.be.eq(firstNameFilter, `Indice ${index}`);
                        })
                    })*/
                })
            })
        })
    })
})