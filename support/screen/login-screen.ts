import { $ } from '@wdio/globals';
import { loginElements } from '../elements/login-elements';

class LoginScreen {

  public async login (username: string, password: string) {
    await $(loginElements.inpUsername).setValue(username),
    await $(loginElements.inpPassword).setValue(password),
    await $(loginElements.btnLogin).click()
  }

}

export default new LoginScreen(); 