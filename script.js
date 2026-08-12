// ==========================================
// GOOGLE SHEET URL
// ==========================================

const SHEET_URL =
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vTYgaJKKo99E8odjwr89I8Lg7JmcweMX1fAn9qpU-9uI11apE1hU2FILxbnUvRuy8ynEvczB0g1llnD/pub?output=csv";


let trees = [];


// ==========================================
// LOAD GOOGLE SHEET
// ==========================================

async function loadTrees() {

    try {

        const response =
            await fetch(SHEET_URL);

        if (!response.ok) {

            throw new Error(
                "Could not load Google Sheet"
            );

        }


        const csvText =
            await response.text();


        trees =
            parseCSV(csvText);


        console.log(
            "Trees loaded:",
            trees.length
        );

    }

    catch (error) {

        console.error(error);

        document
            .getElementById("resultName")
            .textContent =
            "Unable to load tree data.";

    }

}


// ==========================================
// READ CSV
// ==========================================

function parseCSV(csvText) {

    const lines =
        csvText
            .trim()
            .split(/\r?\n/);


    // Remove header

    lines.shift();


    return lines
        .filter(
            line => line.trim() !== ""
        )
        .map(line => {

            const columns =
                line.split(",");


            return {

                number:
                    columns[0].trim(),

                name:
                    columns[1].trim(),

                price:
                    Number(
                        columns[2].trim()
                    ),

                discount:
                    Number(
                        columns[3].trim()
                    )

            };

        });

}


// ==========================================
// SEARCH TREE
// ==========================================

function searchTree() {

    const number =
        document
            .getElementById("treeNumber")
            .value
            .trim();


    const tree =
        trees.find(
            item => item.number === number
        );


    if (tree) {

        const lastPrice =
            tree.price - tree.discount;


        document
            .getElementById("resultNumber")
            .textContent =
            tree.number;


        document
            .getElementById("resultName")
            .textContent =
            tree.name;


        document
            .getElementById("resultPrice")
            .textContent =
            tree.price.toLocaleString();


        document
            .getElementById("resultDiscount")
            .textContent =
            tree.discount.toLocaleString();


        document
            .getElementById("resultLastPrice")
            .textContent =
            lastPrice.toLocaleString();

    }

    else {

        document
            .getElementById("resultNumber")
            .textContent =
            "-";


        document
            .getElementById("resultName")
            .textContent =
            "Tree Not Found";


        document
            .getElementById("resultPrice")
            .textContent =
            "-";


        document
            .getElementById("resultDiscount")
            .textContent =
            "-";


        document
            .getElementById("resultLastPrice")
            .textContent =
            "-";

    }

}


// ==========================================
// PRESS ENTER TO SEARCH
// ==========================================

document
    .getElementById("treeNumber")
    .addEventListener(
        "keydown",
        function(event) {

            if (event.key === "Enter") {

                event.preventDefault();

                searchTree();

            }

        }
    );


// ==========================================
// LOAD DATA WHEN PAGE OPENS
// ==========================================

loadTrees();