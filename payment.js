const propertyData = [
    // Block A
    { blockName: "A", plotNo: "A-1", size: 153.63, area: 1653.00, totalAmount: 7438500, bookingAmount: 743850, paidAmount: 0, payments: [] },
    { blockName: "A", plotNo: "A-2", size: 153.19, area: 1648.32, totalAmount: 7417440, bookingAmount: 741744, paidAmount: 0, payments: [] },
    { blockName: "A", plotNo: "A-3", size: 153.78, area: 1654.63, totalAmount: 7445835, bookingAmount: 744584, paidAmount: 0, payments: [] },
    { blockName: "A", plotNo: "A-4", size: 154.41, area: 1661.47, totalAmount: 7476615, bookingAmount: 747662, paidAmount: 0, payments: [] },
    { blockName: "A", plotNo: "A-5", size: 153.10, area: 1668.87, totalAmount: 7509915, bookingAmount: 750992, paidAmount: 0, payments: [] },
    { blockName: "A",plotNo: "A-6", size: 155.79, area: 155.79,totalAmount: 7509915, bookingAmount: 750992, paidAmount: 0, payments: []    },
    { blockName:"A", plotNo: "A-7", size: 156.48, area: 156.48,totalAmount: 7509915, bookingAmount: 750992, paidAmount: 0, payments: []   },
    { blockName:"A", plotNo: "A-8", size: 157.01, area: 157.01, totalAmount: 7509915, bookingAmount: 750992, paidAmount: 0, payments: []   },
    { blockName:"A", plotNo: "A-9", size: 157.29, area: 157.29, totalAmount: 7509915, bookingAmount: 750992, paidAmount: 0, payments: []   },
    { blockName:"A", plotNo: "A-10", size: 157.55, area: 1695.23, totalAmount: 7509915, bookingAmount: 750992, paidAmount: 0, payments: []  },
    { blockName:"A", plotNo: "A-11", size: 163.74, area: 1761.84, totalAmount: 7509915, bookingAmount: 750992, paidAmount: 0, payments: []  },
    { blockName:"A", plotNo: "A-12", size: 152.19, area: 1637.56, totalAmount: 7509915, bookingAmount: 750992, paidAmount: 0, payments: []  },
    {blockName:"A", plotNo: "A-13", size: 149.30, area: 1606.47,totalAmount: 7509915, bookingAmount: 750992, paidAmount: 0, payments: []   },
    { blockName:"A", plotNo: "A-14", size: 147.45, area: 1586.56,totalAmount: 7509915, bookingAmount: 750992, paidAmount: 0, payments: []   },
    { blockName:"A", plotNo: "A-15", size: 145.63, area: 1566.98, totalAmount: 7509915, bookingAmount: 750992, paidAmount: 0, payments: []  },
    {blockName:"A", plotNo: "A-16", size: 143.82, area: 1547.50,totalAmount: 7509915, bookingAmount: 750992, paidAmount: 0, payments: []   },
    {blockName:"A", plotNo: "A-17", size: 135.00, area: 1452.60, totalAmount: 7509915, bookingAmount: 750992, paidAmount: 0, payments: []  },
    { blockName:"A", plotNo: "A-18", size: 120.00, area: 1291.00,totalAmount: 7509915, bookingAmount: 750992, paidAmount: 0, payments: []   },
    { blockName:"A", plotNo: "A-19", size: 120.00, area: 1291.00, totalAmount: 7509915, bookingAmount: 750992, paidAmount: 0, payments: []  },
    { blockName:"A", plotNo: "A-20", size: 120.00, area: 1291.00, totalAmount: 7509915, bookingAmount: 750992, paidAmount: 0, payments: []  },
    { blockName:"A", plotNo: "A-21", size: 120.00, area: 1291.00, totalAmount: 7509915, bookingAmount: 750992, paidAmount: 0, payments: []  },
    { blockName:"A", plotNo: "A-22", size: 135.00, area: 1452.60, totalAmount: 7509915, bookingAmount: 750992, paidAmount: 0, payments: []  },
    { blockName:"A", plotNo: "A-23", size: 136.00, area: 1463.36, totalAmount: 7509915, bookingAmount: 750992, paidAmount: 0, payments: []  },
    { blockName:"A", plotNo: "A-24", size: 137.23, area: 1476.58, totalAmount: 7509915, bookingAmount: 750992, paidAmount: 0, payments: []  },
    {blockName:"A", plotNo: "A-25", size: 138.59, area: 1491.20, totalAmount: 7509915, bookingAmount: 750992, paidAmount: 0, payments: []  },
    { blockName:"A", plotNo: "A-26", size: 142.90, area: 1537.60,totalAmount: 7509915, bookingAmount: 750992, paidAmount: 0, payments: []   },
    { iblockName:"A", plotNo: "A-27", size: 142.90, area: 1537.60, totalAmount: 7509915, bookingAmount: 750992, paidAmount: 0, payments: []  },
    // Block B
    { blockName: "B", plotNo: "B-1", size: 166.01, area: 1786.22, totalAmount: 8037990, bookingAmount: 803799, paidAmount: 0, payments: [] },
    { blockName: "B", plotNo: "B-2", size: 111.25, area: 1197.00, totalAmount: 5386500, bookingAmount: 538650, paidAmount: 0, payments: [] },
    { blockName: "B", plotNo: "B-3", size: 111.24, area: 1196.93, totalAmount: 5386185, bookingAmount: 538619, paidAmount: 0, payments: [] },
    {blockName: "B",plotNo: "B-4", size: "111.227", area: "1196.8", totalAmount: 5386185, bookingAmount: 538619, paidAmount: 0, payments: []},
    {blockName: "B",plotNo: "B-5", size: "111.125", area: "1195.7", totalAmount: 5386185, bookingAmount: 538619, paidAmount: 0, payments: []},
    {blockName: "B",plotNo: "B-6", size: "110.943", area: "1193.7", totalAmount: 5386185, bookingAmount: 538619, paidAmount: 0, payments: []},
    {blockName: "B",plotNo: "B-7", size: "110.76", area: "1191.7", totalAmount: 5386185, bookingAmount: 538619, paidAmount: 0, payments: []},
    {blockName: "B",plotNo: "B-8", size: "110.578", area: "1189.8", totalAmount: 5386185, bookingAmount: 538619, paidAmount: 0, payments: []},
    {blockName: "B",plotNo: "B-9", size: "110.414", area: "1188", totalAmount: 5386185, bookingAmount: 538619, paidAmount: 0, payments: []},
    {blockName: "B", plotNo: "B-10", size: "110.359", area: "1187.46", totalAmount: 5386185, bookingAmount: 538619, paidAmount: 0, payments: []},
    {blockName: "B",plotNo: "B-11", size: "110.321", area: "1187", totalAmount: 5386185, bookingAmount: 538619, paidAmount: 0, payments: []},
    {blockName: "B",plotNo: "B-12", size: "110.284", area: "1186.65", totalAmount: 5386185, bookingAmount: 538619, paidAmount: 0, payments: []},
    {blockName: "B",plotNo: "B-13", size: "110.23", area: "1186", totalAmount: 5386185, bookingAmount: 538619, paidAmount: 0, payments: []},
    {blockName: "B",plotNo: "B-14", size: "109.854", area: "1182", totalAmount: 5386185, bookingAmount: 538619, paidAmount: 0, payments: []},
    {blockName: "B",plotNo: "B-15", size: "109.522", area: "1170.45", totalAmount: 5386185, bookingAmount: 538619, paidAmount: 0, payments: []},
    {blockName: "B",plotNo: "B-16", size: "111.485", area: "1199.5", totalAmount: 5386185, bookingAmount: 538619, paidAmount: 0, payments: []},
    {blockName: "B",plotNo: "B-17", size: "114.171", area: "1228.47", totalAmount: 5386185, bookingAmount: 538619, paidAmount: 0, payments: []},
    {blockName: "B",plotNo: "B-18", size: "116.857", area: "1257.38", totalAmount: 5386185, bookingAmount: 538619, paidAmount: 0, payments: []},
    {blockName: "B",plotNo: "B-19", size: "119.356", area: "1284.27", totalAmount: 5386185, bookingAmount: 538619, paidAmount: 0, payments: []},
    // Block C
    { blockName: "C", plotNo: "C-1", size: 154.68, area: 1664.00, totalAmount: 7488000, bookingAmount: 748800, paidAmount: 0, payments: [] },
    { blockName: "C", plotNo: "C-2", size: 108.00, area: 1162.00, totalAmount: 5229000, bookingAmount: 522900, paidAmount: 0, payments: [] },
    { blockName: "C", plotNo: "C-3", size: 108.00, area: 1162.00, totalAmount: 5229000, bookingAmount: 522900, paidAmount: 0, payments: [] },
    { blockName: "C",plotNo: "C-4", size: "29.5 x 39.4", areaSqM: "108",totalAmount: 7488000, bookingAmount: 748800, paidAmount: 0, payments: []},
    { blockName: "C", plotNo: "C-5", size: 108.00, area: 1162.00,totalAmount: 7488000, bookingAmount: 748800, paidAmount: 0, payments: [] },
    { blockName: "C", plotNo: "C-6", size: 108.00, area: 1162.00,totalAmount: 7488000, bookingAmount: 748800, paidAmount: 0, payments: [] },
    { blockName: "C", plotNo: "C-7", size: 108.00, area: 1162.00,totalAmount: 7488000, bookingAmount: 748800, paidAmount: 0, payments: [] },
    { blockName: "C", plotNo: "C-8", size: 108.00, area: 1162.00,totalAmount: 7488000, bookingAmount: 748800, paidAmount: 0, payments: [] },
    { blockName: "C", plotNo: "C-9", size: 108.00, area: 1162.00,totalAmount: 7488000, bookingAmount: 748800, paidAmount: 0, payments: [] },
    {blockName: "C", plotNo: "C-10", size: 108.00, area: 1162.00,totalAmount: 7488000, bookingAmount: 748800, paidAmount: 0, payments: [] },
    { blockName: "C", plotNo: "C-11", size: 108.00, area: 1162.00,totalAmount: 7488000, bookingAmount: 748800, paidAmount: 0, payments: [] },
    { iblockName: "C", plotNo: "C-12", size: 133.83, area: 1440.00,totalAmount: 7488000, bookingAmount: 748800, paidAmount: 0, payments: [] },
//block D
    {blockname: "D" , plotNo: "D-1", size: "129.956", area: "1398",  totalAmount: 6291000, bookingAmount: 629100, paidAmount: 0, payments: [] },
    { blockname: "D" , plotNo: "D-2", size: "27.9 x 39.4",area: "1097.5",  totalAmount: 6291000, bookingAmount: 629100, paidAmount: 0, payments: []},
    { blockname: "D" , plotNo: "D-3", size: "27.9 x 39.4", area: "1097.5", totalAmount: 6291000, bookingAmount: 629100, paidAmount: 0, payments: [] },
    { blockname: "D" , plotNo: "D-4", size: "27.9 x 39.4",  area: "1097.5", totalAmount: 6291000, bookingAmount: 629100, paidAmount: 0, payments: [] },
    { blockname: "D" , plotNo: "D-5", size: 102.00, area: 1097.50,totalAmount: 6291000, bookingAmount: 629100, paidAmount: 0, payments: [] },
    {blockname: "D" , plotNo: "D-6", size: 102.00, area: 1097.50, totalAmount: 6291000, bookingAmount: 629100, paidAmount: 0, payments: []},
    { blockname: "D" , plotNo: "D-7", size: 102.00, area: 1097.50,totalAmount: 6291000, bookingAmount: 629100, paidAmount: 0, payments: [] },
    { blockname: "D" , plotNo: "D-8", size: 102.00, area: 1097.50, totalAmount: 6291000, bookingAmount: 629100, paidAmount: 0, payments: []},
    { blockname: "D" , plotNo: "D-9", size: 102.00, area: 1097.50, totalAmount: 6291000, bookingAmount: 629100, paidAmount: 0, payments: []},
    { blockname: "D" , plotNo: "D-10", size: 102.00, area: 1097.50,totalAmount: 6291000, bookingAmount: 629100, paidAmount: 0, payments: [] },
    { blockname: "D" , plotNo: "D-11", size: 102.00, area: 1097.50,totalAmount: 6291000, bookingAmount: 629100, paidAmount: 0, payments: [] },
    { blockname: "D" , plotNo: "D-12", size: 109.11, area: 1174.00,totalAmount: 6291000, bookingAmount: 629100, paidAmount: 0, payments: []  },

    // Block E 
    { blockName: "E", plotNo: "E-1", size: 133.13, area: 1432.46, totalAmount: 6446070, bookingAmount: 644607, paidAmount: 0, payments: [] },
    {blockName: "E",plotNo: "E-2", size: "120.61", area: "1297.76" ,totalAmount: 6446070, bookingAmount: 644607, paidAmount: 0, payments: []},
    {blockName: "E",plotNo: "E-3", size: "121.45", area: "1308.8",totalAmount: 6446070, bookingAmount: 644607, paidAmount: 0, payments: []},
    {blockName: "E",plotNo: "E-4", size: "122.402", area: "1317",totalAmount: 6446070, bookingAmount: 644607, paidAmount: 0, payments: []},
    {blockName: "E",plotNo: "E-5", size: "123.355", area: "1327.29",totalAmount: 6446070, bookingAmount: 644607, paidAmount: 0, payments: []},
    {blockName: "E",plotNo: "E-6", size: "124.446", area: "1339",totalAmount: 6446070, bookingAmount: 644607, paidAmount: 0, payments: []},
    {blockName: "E",plotNo: "E-7", size: "126.281", area: "1358.78",totalAmount: 6446070, bookingAmount: 644607, paidAmount: 0, payments: []},
    {blockName: "E",plotNo: "E-8", size: "128.225", area: "1379.7",totalAmount: 6446070, bookingAmount: 644607, paidAmount: 0, payments: []},
    {blockName: "E",plotNo: "E-9", size: "129.703", area: "1395.6",totalAmount: 6446070, bookingAmount: 644607, paidAmount: 0, payments: []},
    {blockName: "E",plotNo: "E-10", size: "130.299", area: "1402",totalAmount: 6446070, bookingAmount: 644607, paidAmount: 0, payments: []},
    {blockName: "E",plotNo: "E-11", size: "130.647", area: "1405.76",totalAmount: 6446070, bookingAmount: 644607, paidAmount: 0, payments: []},
    {blockName: "E",plotNo: "E-12", size: "131.079", area: "1410.41",totalAmount: 6446070, bookingAmount: 644607, paidAmount: 0, payments: []},
    {blockName: "E",plotNo: "E-13", size: "131.495", area: "1414.88",totalAmount: 6446070, bookingAmount: 644607, paidAmount: 0, payments: []},
    {blockName: "E",plotNo: "E-14", size: "131.751", area: "1417.64",totalAmount: 6446070, bookingAmount: 644607, paidAmount: 0, payments: []},
    {blockName: "E",plotNo: "E-15", size: "132.008", area: "1420.4",totalAmount: 6446070, bookingAmount: 644607, paidAmount: 0, payments: []},
    {blockName: "E",plotNo: "E-16", size: "132.765", area: "1428.55",totalAmount: 6446070, bookingAmount: 644607, paidAmount: 0, payments: []},
    {blockName: "E",plotNo: "E-17", size: "133.951", area: "1441.31",totalAmount: 6446070, bookingAmount: 644607, paidAmount: 0, payments: []},
    {blockName: "E",plotNo: "E-18", size: "135.137", area: "1454",totalAmount: 6446070, bookingAmount: 644607, paidAmount: 0, payments: []},

    //block f
    { blockName: "F", plotNo: "F-1", size: 90.00, area: 968.40, totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: [] },
    {blockName: "F",plotNo: "F-2", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "F",plotNo: "F-3", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "F",plotNo: "F-4", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "F",plotNo: "F-5", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "F",plotNo: "F-6", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "F",plotNo: "F-7", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "F",plotNo: "F-8", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "F",plotNo: "F-9", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "F",plotNo: "F-10", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "F",plotNo: "F-11", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "F",plotNo: "F-12", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "F",plotNo: "F-13", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "F",plotNo: "F-14", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "F",plotNo: "F-15", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "F",plotNo: "F-16", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "F",plotNo: "F-17", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "F",plotNo: "F-18", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},

           // block lig//
            { blockName: "LIG", plotNo: "LIG-1", size: 90.00, area: 968.40, totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: [] },
            {blockName: "LIG",plotNo: "LIG-1", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "LIG",plotNo: "LIG-2", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "LIG",plotNo: "LIG-3", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "LIG",plotNo: "LIG-4", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "LIG",plotNo: "LIG-5", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "LIG",plotNo: "LIG-6", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "LIG",plotNo: "LIG-7", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "LIG",plotNo: "LIG-8", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "LIG",plotNo: "LIG-9", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "LIG",plotNo: "LIG-10", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "LIG",plotNo: "LIG-11", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "LIG",plotNo: "LIG-12", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "LIG",plotNo: "LIG-13", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "LIG",plotNo: "LIG-14", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "LIG",plotNo: "LIG-15", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "LIG",plotNo: "LIG-16", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "LIG",plotNo: "LIG-17", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []},
            {blockName: "LIG",plotNo: "LIG-18", size: "90.00", area: "968.4", dimensions: "24.6 x 39.4", totalAmount: 4357800, bookingAmount: 435780, paidAmount: 0, payments: []}
   
];

// Load properties on page load
window.onload = function() {
    loadProperties();
    loadPaymentTable();
};

// Function to open tabs
function openTab(evt, tabName) {
    const tabcontent = document.getElementsByClassName("tab-content");
    for (let i = 0; i < tabcontent.length; i++) {
        tabcontent[i].classList.remove("active");
    }
    
    const tablinks = document.getElementsByClassName("tab");
    for (let i = 0; i < tablinks.length; i++) {
        tablinks[i].classList.remove("active");
    }
    
    document.getElementById(tabName).classList.add("active");
    evt.currentTarget.classList.add("active");
}

// Load properties in the property container
function loadProperties() {
    const container = document.getElementById("propertyContainer");
    container.innerHTML = "";
    
    propertyData.forEach(property => {
        const propertyBlock = document.createElement("div");
        propertyBlock.className = "property-block";
        propertyBlock.dataset.block = property.blockName;
        propertyBlock.dataset.plotNo = property.plotNo;
        
        const paidAmount = property.paidAmount || 0;
        const balanceAmount = property.totalAmount - paidAmount;
        const paymentStatus = paidAmount === 0 ? "Not Paid" : 
                            paidAmount === property.totalAmount ? "Fully Paid" : "Partially Paid";
        
        propertyBlock.innerHTML = `
            <div class="property-header">
                <h3>Plot No: ${property.plotNo}</h3>
                <span>${property.size} Sq.M (${property.area} Sq.Ft)</span>
            </div>
            <div class="property-details">
                <div class="property-detail">
                    <p><strong>Total Amount:</strong> ₹${formatNumber(property.totalAmount)}</p>
                    <p><strong>Booking Amount:</strong> ₹${formatNumber(property.bookingAmount)}</p>
                </div>
                <div class="property-detail">
                    <p><strong>Paid Amount:</strong> ₹${formatNumber(paidAmount)}</p>
                    <p><strong>Balance:</strong> ₹${formatNumber(balanceAmount)}</p>
                </div>
                <div class="property-detail">
                    <p><strong>Status:</strong> ${paymentStatus}</p>
                    <button class="btn btn-primary" onclick="openPaymentModal('${property.plotNo}')">Receive Money</button>
                </div>
            </div>
        `;
        
        container.appendChild(propertyBlock);
    });
}

// Load payment table
function loadPaymentTable() {
    const tableBody = document.getElementById("paymentTableBody");
    tableBody.innerHTML = "";
    
    propertyData.forEach(property => {
        const row = document.createElement("tr");
        
        const paidAmount = property.paidAmount || 0;
        const balanceAmount = property.totalAmount - paidAmount;
        const paymentStatus = paidAmount === 0 ? "Not Paid" : 
                            paidAmount === property.totalAmount ? "Fully Paid" : "Partially Paid";
                            
        row.dataset.block = property.blockName;
        row.dataset.plotNo = property.plotNo;
        row.dataset.status = paidAmount === 0 ? "not_paid" : 
                            paidAmount === property.totalAmount ? "fully_paid" : "partially_paid";
        
        row.innerHTML = `
            <td>${property.plotNo}</td>
            <td>${property.size}</td>
            <td>${property.area}</td>
            <td>₹${formatNumber(property.totalAmount)}</td>
            <td>₹${formatNumber(property.bookingAmount)}</td>
            <td>₹${formatNumber(paidAmount)}</td>
            <td>₹${formatNumber(balanceAmount)}</td>
            <td>${paymentStatus}</td>
            <td><button class="btn btn-primary" onclick="openPaymentModal('${property.plotNo}')">Receive</button></td>
        `;
        
        tableBody.appendChild(row);
    });
}

// Filter properties
function filterProperties() {
    const searchText = document.getElementById("propertySearch").value.toUpperCase();
    const blockFilter = document.getElementById("blockFilter").value;
    const properties = document.querySelectorAll(".property-block");
    
    properties.forEach(property => {
        const plotNo = property.dataset.plotNo.toUpperCase();
        const block = property.dataset.block;
        
        const matchesSearch = plotNo.includes(searchText);
        const matchesBlock = blockFilter === "" || block === blockFilter;
        
        if (matchesSearch && matchesBlock) {
            property.style.display = "";
        } else {
            property.style.display = "none";
        }
    });
}

// Filter payments
function filterPayments() {
    const searchText = document.getElementById("paymentSearch").value.toUpperCase();
    const blockFilter = document.getElementById("paymentBlockFilter").value;
    const statusFilter = document.getElementById("paymentStatusFilter").value;
    const rows = document.querySelectorAll("#paymentTableBody tr");
    
    rows.forEach(row => {
        const plotNo = row.dataset.plotNo.toUpperCase();
        const block = row.dataset.block;
        const status = row.dataset.status;
        
        const matchesSearch = searchText === "" || plotNo.includes(searchText);
        const matchesBlock = blockFilter === "" || block === blockFilter;
        const matchesStatus = statusFilter === "" || status === statusFilter;
        
        if (matchesSearch && matchesBlock && matchesStatus) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}

// Reset filters
function resetFilters() {
    document.getElementById("propertySearch").value = "";
    document.getElementById("blockFilter").value = "";
    filterProperties();
}

// Open payment modal
function openPaymentModal(plotNo) {
    const modal = document.getElementById("paymentModal");
    const propertyInfo = document.getElementById("selectedPropertyInfo");
    const historyContainer = document.getElementById("paymentHistory");
    const property = propertyData.find(p => p.plotNo === plotNo);
    
    if (property) {
        document.getElementById("plotNo").value = plotNo;
        document.getElementById("paymentDate").value = getCurrentDate();
        
        const paidAmount = property.paidAmount || 0;
        const balanceAmount = property.totalAmount - paidAmount;
        
        propertyInfo.innerHTML = `
            <p><strong>Plot No:</strong> ${property.plotNo}</p>
            <p><strong>Size:</strong> ${property.size} Sq.M (${property.area} Sq.Ft)</p>
            <p><strong>Total Amount:</strong> ₹${formatNumber(property.totalAmount)}</p>
            <p><strong>Paid Amount:</strong> ₹${formatNumber(paidAmount)}</p>
            <p><strong>Balance:</strong> ₹${formatNumber(balanceAmount)}</p>
        `;
        
        // Load payment history
        historyContainer.innerHTML = "<h3>Payment History</h3>";
        if (property.payments && property.payments.length > 0) {
            property.payments.forEach((payment, index) => {
                const paymentItem = document.createElement("div");
                paymentItem.className = "payment-item";
                paymentItem.innerHTML = `
                    <p><strong>${index + 1}. Date:</strong> ${payment.date}</p>
                    <p><strong>Amount:</strong> ₹${formatNumber(payment.amount)}</p>
                    <p><strong>Mode:</strong> ${payment.mode}</p>
                    ${payment.isAdvance ? '<p><strong>Type:</strong> Advance Payment</p>' : ''}
                    ${payment.reference ? `<p><strong>Reference:</strong> ${payment.reference}</p>` : ''}
                    <button class="btn btn-secondary btn-sm" onclick="editPayment(${index}, '${plotNo}')">Edit</button>
                `;
                historyContainer.appendChild(paymentItem);
            });
        } else {
            historyContainer.innerHTML += "<p>No payment history available.</p>";
        }
        
        modal.style.display = "block";
    }
}

// Close modal
function closeModal() {
    document.getElementById("paymentModal").style.display = "none";
    document.getElementById("paymentForm").reset();
    document.getElementById("editButton").disabled = true;
}

// Get current date in YYYY-MM-DD format
function getCurrentDate() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// Format number with commas
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Edit payment
function editPayment(index, plotNo) {
    const property = propertyData.find(p => p.plotNo === plotNo);
    if (property && property.payments[index]) {
        const payment = property.payments[index];
        
        document.getElementById("paymentAmount").value = payment.amount;
        document.getElementById("paymentDate").value = payment.date;
        document.getElementById("paymentMode").value = payment.mode;
        document.getElementById("paymentReference").value = payment.reference || '';
        document.getElementById("paymentNotes").value = payment.notes || '';
        
        document.getElementById("editButton").disabled = false;
        document.getElementById("editButton").onclick = function() {
            // Remove this payment and update UI
            property.paidAmount -= payment.amount;
            property.payments.splice(index, 1);
            
            // Refresh UI
            loadProperties();
            loadPaymentTable();
            openPaymentModal(plotNo);
            
            alert("Payment removed. You can now enter the corrected details.");
        };
    }
}

// Handle form submission
document.getElementById("paymentForm").addEventListener("submit", function(e) {
    e.preventDefault();
    
    const plotNo = document.getElementById("plotNo").value;
    const amount = parseFloat(document.getElementById("paymentAmount").value);
    const date = document.getElementById("paymentDate").value;
    const mode = document.getElementById("paymentMode").value;
    const reference = document.getElementById("paymentReference").value;
    const notes = document.getElementById("paymentNotes").value;
    
    if (!plotNo || isNaN(amount) || !date || !mode) {
        alert("Please fill all required fields!");
        return;
    }
    
    const property = propertyData.find(p => p.plotNo === plotNo);
    if (property) {
        // Add payment
        const payment = {
            amount: amount,
            date: date,
            mode: mode,
            reference: reference,
            notes: notes,
            isAdvance: false
        };
        
        property.payments.push(payment);
        property.paidAmount = (property.paidAmount || 0) + amount;
        
        // Refresh UI
        loadProperties();
        loadPaymentTable();
        
        // Success message
        alert("Payment received successfully!");
        closeModal();
    }
});

// Handle advance payment
document.getElementById("advancePaymentButton").addEventListener("click", function() {
    const plotNo = document.getElementById("plotNo").value;
    const amount = parseFloat(document.getElementById("paymentAmount").value);
    const date = document.getElementById("paymentDate").value;
    const mode = document.getElementById("paymentMode").value;
    const reference = document.getElementById("paymentReference").value;
    const notes = document.getElementById("paymentNotes").value;
    
    if (!plotNo || isNaN(amount) || !date || !mode) {
        alert("Please fill all required fields!");
        return;
    }
    
    const property = propertyData.find(p => p.plotNo === plotNo);
    if (property) {
        // Add advance payment
        const payment = {
            amount: amount,
            date: date,
            mode: mode,
            reference: reference,
            notes: notes,
            isAdvance: true
        };
        
        property.payments.push(payment);
        property.paidAmount = (property.paidAmount || 0) + amount;
        
        // Refresh UI
        loadProperties();
        loadPaymentTable();
        
        // Success message
        alert("Advance payment received successfully!");
        closeModal();
    }
});

fetch("http://127.0.0.1:5000/payment", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ property_id: 1, amount: 250000.00 })
})
.then(response => response.json())
.then(data => alert(data.status))
.catch(error => console.error("Error:", error));
