import {test,expect} from '@playwright/test'

test('API Testing', async ({request})=>{

    const res = await request.get('https://restful-booker.herokuapp.com/booking')

    console.log(res.status())

    expect(res.ok()).toBeTruthy()
    expect(res.status()).toBe(200)
    const jsonBody = await res.json()

    console.log(jsonBody)
    // for(j of jsonBody)
    // {
    // expect(j).toHaveProperty('bookingId')
    // console.log(jsonBody.bookingId)
    // }






})