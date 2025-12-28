//Read a file
var workbook = new Excel.Workbook();
workbook.xlsx.readFile("data/Services_Mobile Applications_v1.0_9Aug2019.xlsx").then(function () {
            
//Get sheet by Name
var worksheet=workbook.getWorksheet('SP Services(catalogue)');
            
//Get Lastrow
var row = worksheet.lastRow
            
//Update a cell
row.getCell(1).value = 5;

row.commit();

//Save the workbook
return workbook.xlsx.writeFile("data/Sample.xlsx");

});