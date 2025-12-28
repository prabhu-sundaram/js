var ser={
     "services":[
      {
        "A": "Sr.No.",
        "B": "Dept name English",
        "C": "Section Name English",
        "D": "Category",
        "E": "Subcategory",
        "F": "Service code",
        "G": "Service name English"
      },
      {
        "A": "1",
        "B": "Accreditation Department",
        "C": "Departmental Level Service",
        "D": "Product Conformity, Lab Test and Calibration",
        "E": "Conformity Assessment",
        "F": "3077",
        "G": "Request for Accrediting Conformity assessment bodies"
      },
      {
        "A": "2",
        "B": "Accreditation Department",
        "C": "Planning & Development Office",
        "D": "Product Conformity, Lab Test and Calibration",
        "E": "Conformity Assessment",
        "F": "3079",
        "G": "Request to participate in proficiency testing program"
      }
    ]};

//console.log('ser:',ser);

for(i in ser.services){
    console.log(i);
    console.log(ser.services[i]);
    console.log("service code:", ser.services[i].F);
     console.log("=========================");


};