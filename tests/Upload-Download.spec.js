const{test,request}=require('@playwright/test');
const ExcelJs=require('exceljs');

async function writeExcelTest(searchText,replacetext,change,filePath) 
{
    //Passing the arguments for the function call
const workbook= new ExcelJs.Workbook();
await workbook.xlsx.readFile(filePath);
const worksheet=workbook.getWorksheet('Sheet1');
const output=await readExcel(worksheet,searchText);//function call, we need to sent worksheet arug here from readExcel()
const cell=worksheet.getCell(output.row,output.column+change.colchange);//we have added 2 columns where
//we can find the price
cell.value=replacetext;
await workbook.xlsx.writeFile(filePath);
}
//Writing a separate function call

async function readExcel(worksheet,searchText)
{
    let output={row:-1,column:-1};
    worksheet.eachRow((row,rowNumber)=>
    {
       row.eachCell((cell,ColNumber)=>
        {
        if(cell.value===searchText)
            {
             output.row=rowNumber;
             output.column=ColNumber;
        }


       })
    })
    return output;

}
test('Upload download excel validation',async({page})=>
{
 const textSearch='Mango';
 const updateValue='350';
await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
const downloadPromise=page.waitForEvent('download');
await page.getByRole('button',{name:'Download'}).click();
await downloadPromise;
const download=await downloadPromise;
//await download.saveAs(filePath);
await writeExcelTest(textSearch,updateValue,{rowchange:0,colchange:2},"C:/Users/lalup/Downloads/download.xlsx");
await page.locator("#fileinput").click();
//inbuilt function since its not a web based, to click on the file and select it and need to have a attribute as
//type=file in HTML
await page.locator("#fileinput").setInputFiles("C:/Users/lalup/Downloads/download.xlsx");
const textlocator=page.getByText(textSearch);
const desiredRow=await page.getByRole('row').filter({has:locator});
await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updateValue);






})