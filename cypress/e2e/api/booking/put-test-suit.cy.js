describe('Booking PUT test suit', ()=>{

    const defaultRequest = {
            "method" : 'POST',
            "url"    : `${Cypress.env('BOOKING_URL')}`,
            "headers": {"Content-Type" : "application/json"},
            "failOnStatusCode" : false,
            "body"   : {}
        };
    
    it('Should modify an booking',()=>{

        cy.request({...defaultRequest, method: 'GET'}).then(resp =>{

            expect(resp.status).to.be.eq(200);
            expect(resp.body).to.be.an('array');
            expect(resp.body).to.have.lengthOf.at.least(1);
            
            const id = (resp.body[Math.floor(Math.random()*resp.body.length)]).bookingid;
            const req = {...defaultRequest, method: 'GET'};
            req.url +=`/${id}`;
            cy.request(req).then(resp=>{
                expect(resp.status).to.be.eq(200);
                expect(resp.body).to.be.an('object');

                const originalBooking = resp.body;
                const modifiedBooking = {
                    ... originalBooking, 
                    firstname: `${originalBooking.firstname}_xyz`,
                };
                req.method = "PUT";
                req.headers = {...req.headers, "Accept": "application/json"};
                req.auth = { username: Cypress.env('USER_NAME'), password: Cypress.env('PASSWORD')};
                req.body = {...modifiedBooking };
                cy.request(req).then(resp =>{

                    expect(resp.status).to.be.eq(200);
                    expect(resp.body).to.be.an('object');
                    expect(resp.body.firstname).to.be.eq(modifiedBooking.firstname);
                })
            })

        });
    }) 

    it('Should not modify an booking without authorization',()=>{
        cy.request({...defaultRequest, method: 'GET'}).then(resp =>{

            expect(resp.status).to.be.eq(200);
            expect(resp.body).to.be.an('array');
            expect(resp.body).to.have.lengthOf.at.least(1);
            
            const id = (resp.body[Math.floor(Math.random()*resp.body.length)]).bookingid;
            const req = {...defaultRequest, method: 'GET'};
            req.url +=`/${id}`;
            cy.request(req).then(resp=>{
                expect(resp.status).to.be.eq(200);
                expect(resp.body).to.be.an('object');

                const originalBooking = resp.body;
                const modifiedBooking = {
                    ... originalBooking, 
                    firstname: `${originalBooking.firstname}_xyz`,
                };
                req.method = "PUT";
                req.headers = {...req.headers, "Accept": "application/json"};
                req.body = {...modifiedBooking };
                
                cy.request(req).then(resp =>{

                    expect(resp.status).to.be.eq(403);
                    expect(resp.body).to.be.eq('Forbidden');
                })
            })

        });
    }) 

})