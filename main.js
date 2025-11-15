const {getFullName, productType } = require("./services/products");
const products = require("./services/products");
const config = require("./services/config");
const database = require("./services/database");

async function main() {
    console.log("carrinho compras:");

    getFullName ("1", "teclado");
    products.getFullName("1", "teclado")
    // p.getFullName("408", "mousepad");
    // p.getFullName("508", "mouse");
    // p.getProductLabel("mousepad");

database.connectToDatabase("my-data");
}

main();