
const productType ={
    version: "digital",
    tax: "x1",
}
//hidden const secret
const apiURL = {
    url: "www.google.com/api",
};

// todas as funções que lidam com produto
async function getFullName(codeId, productName){
    console.log("\n");
    console.log("productX: " + codeId + "--" + productName);     
}

// hidden function
async function doBreakLine (){
    console.log("\n");
}

async function getProductLabel(productName) {
    console.log("Product " + productName);
}

module.exports = {
    getFullName,
    getProductLabel,
    productType,
};