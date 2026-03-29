import { $ } from '@wdio/globals';
import { homeElements } from '../elements/home-elements';
import { menuHambuguer } from '../elements/menu-elements';
import { BasePage } from './base/base-page';

class Homescreen extends BasePage {
    
    public async clickMenu() {
        await $(homeElements.menu).click();
    }

    public async clickMenuLogin() {
        await this.clickMenu();
        await $(menuHambuguer.login).click();
    }

    public async getTitle() {
        return await this.returnText(homeElements.title);
    }


}

export default new Homescreen();
