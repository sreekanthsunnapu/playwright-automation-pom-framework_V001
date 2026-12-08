import {test, expect} from '@playwright/test'

test("Local Host Mocking",async ({page})=>{
    //Intercept the API request
    await page.route("**/students", async(route)=>{

        //prepare our mock response
        const mockStudents:any={
            students: [
            {
              id: 1,
              name: 'sreekanth',
              location: 'hyderabad',
              phone: '1234567890',
              courses: ['C Lang', 'C++']
            },
            {
              id: 2,
              name: 'kiran',
              location: 'madras',
              phone: '1234671210',
              courses: ['Java', 'JavaScript']
            },
            {
              id: 3,
              name: 'kumar',
              location: 'assam',
              phone: '1234509876',
              courses: ['GitHub', 'Jenkins', 'CICD']
            }
          ]
    };
        //return the mock response instead of calling the real api
        await route.fulfill({
            status:200,
            contentType: 'application/json',
            body: JSON.stringify(mockStudents)
        });
    });

    const response=await page.evaluate(async ()=>{
        const res=await fetch("http://localhost:3000/students");
        return res.json();
    })

    console.log('Response received:', JSON.stringify(response, null, 2));
    // expect(response).toHaveLength(3);

    expect(response.students[0].name).toBe('sreekanth');
    expect(response.students[0].courses).toEqual(['C Lang', 'C++']);
    expect(response.students[1].name).toBe('kiran');
})