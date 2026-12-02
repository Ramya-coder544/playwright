const { LoginPage } = require('./LoginPage');
const { DashboardPage } = require('./DashboardPage');
const { cartPage } = require('./cartPage');
const { ordersReviewPage } = require('./ordersReviewPage');
const { orderHistoryPage } = require('./orderHistoryPage');




class PoManager{

    constructor(page){
        this.page=page;
        this.loginpage=new LoginPage(this.page);
        this.dashboardpage=new DashboardPage(this.page);
        this.cartpage= new cartPage(this.page);
        this.ordersreviewpage= new ordersReviewPage(this.page);
        this.orderhistorypage=new orderHistoryPage(this.page);
        
        
    }

    getLoginPage(){
       return this.loginpage;
    }

    getDashboardPage(){
       return this.dashboardpage;
    }
    getcartPage(){
        return this.cartpage;
    }
     getordersReviewPage(){
        return this.ordersreviewpage;
    }
    
    getorderHistoryPage(){
        return this.orderhistorypage;
    }
   
    
}

module.exports={ PoManager };