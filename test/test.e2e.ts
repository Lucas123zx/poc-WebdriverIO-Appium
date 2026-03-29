
import { expect } from '@wdio/globals';
import HomeScreen from '../support/screen/home-screen'
import LoginScreen from '../support/screen/login-screen';

describe('My Login application', () => {

    describe('Login "MYDEMOAPP"', () => {
        it('Login with success', async () => {
            await HomeScreen.clickMenuLogin();

            await LoginScreen.login('APOLO', "APOLO123"); 

            expect(await HomeScreen.getTitle()).toEqual('Products')
        });
    });
    
});

