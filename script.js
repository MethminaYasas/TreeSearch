// Tree data
const trees = [

    {
        number: "001",
        name: "Mango",
        price: 5000,
        discount: 500,
        lastPrice: 4500
    },

    {
        number: "002",
        name: "Coconut",
        price: 3000,
        discount: 300,
        lastPrice: 2700
    },

    {
        number: "003",
        name: "Jackfruit",
        price: 7000,
        discount: 700,
        lastPrice: 6300
    },

    {
        number: "004",
        name: "Avocado",
        price: 6000,
        discount: 600,
        lastPrice: 5400
    },

    {
        number: "005",
        name: "Papaya",
        price: 2500,
        discount: 250,
        lastPrice: 2250
    }

];


// Search function

function searchTree() {

    // Get number entered by user

    const number =
        document.getElementById("treeNumber").value.trim();


    // Find matching tree

    const tree = trees.find(
        item => item.number === number
    );


    // If tree is found

    if (tree) {

        document.getElementById("resultNumber").textContent =
            tree.number;

        document.getElementById("resultName").textContent =
            tree.name;

        document.getElementById("resultPrice").textContent =
            tree.price.toLocaleString();

        document.getElementById("resultDiscount").textContent =
            tree.discount.toLocaleString();

        document.getElementById("resultLastPrice").textContent =
            tree.lastPrice.toLocaleString();

    }

    // If tree is not found

    else {

        document.getElementById("resultNumber").textContent =
            "-";

        document.getElementById("resultName").textContent =
            "Tree Not Found";

        document.getElementById("resultPrice").textContent =
            "-";

        document.getElementById("resultDiscount").textContent =
            "-";

        document.getElementById("resultLastPrice").textContent =
            "-";
    }

}