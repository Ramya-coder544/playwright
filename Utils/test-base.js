const base =require('@playwright/test');


exports.customtest=base.test.extend(
    {
//property for test 
testDataForOrder:
        {
    username : "ammu2247@gmail.com",
    password : "Ammu@2023",
    productName : "ZARA COAT 3"
}
    }
)