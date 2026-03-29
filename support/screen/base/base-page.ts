import { $ } from "@wdio/globals";

export class BasePage { 

  protected async returnText(element: string): Promise<string> {
    return await $(element).getText();
  }

};