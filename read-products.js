const fs = require("fs");
const path = require("path");

// Folder containing the products
const folder = path.join(__dirname, "products");

// Output text file
const output = path.join(__dirname, "productlist.txt");

try {

    const files = fs.readdirSync(folder, { withFileTypes: true });

    const fileNames = files
        .filter(file => file.isFile())
        .map(file => path.parse(file.name).name);

    fs.writeFileSync(output, fileNames.join("\n"), "utf8");

    console.log(fileNames.length + " files saved successfully!");

}
catch (error) {
    console.error("Error:", error.message);
}