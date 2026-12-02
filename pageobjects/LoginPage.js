class LoginPage {
  constructor(page) {
    this.page = page;
    this.signInbutton = page.locator('#login');
    this.userName = page.locator('#userEmail');
    this.password = page.locator('#userPassword');
    //this.page.locator('.card-body b').first().waitFor();
    
  }

  async goTo() {
    await this.page.goto('https://rahulshettyacademy.com/client');
  }

  async validLogin(username, password) 
  {
    await this.userName.fill(username);
    await this.password.fill(password);
    await this.signInbutton.click();
    await this.page.waitForLoadState('networkidle');
  }
}

module.exports = { LoginPage };
