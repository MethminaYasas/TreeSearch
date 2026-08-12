// ==========================================
// GOOGLE SHEETS CSV URL
// ==========================================
//
// IMPORTANT:
// Replace the text below with your
// Google Sheets "Published to web" CSV URL.
//
// ==========================================

const SHEET_URL =
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vTYgaJKKo99E8odjwr89I8Lg7JmcweMX1fAn9qpU-9uI11apE1hU2FILxbnUvRuy8ynEvczB0g1llnD/pub?output=csv";



// ==========================================
// TREE DATA
// ==========================================

let trees = [];



// ==========================================
// LOAD GOOGLE SHEET
// ==========================================

async function loadTrees() {

    const status =
        document.getElementById("dataStatus");


    try {

        status.textContent =
            "🔄 Updating data...";


        // Prevent browser cache

        const separator =
            SHEET_URL.includes("?")
                ? "&"
                : "?";


        const freshURL =
            SHEET_URL +
            separator +
            "t=" +
            Date.now();


        // Download Google Sheet CSV

        const response =
            await fetch(
                freshURL,
                {
                    cache: "no-store"
                }
            );


        if (!response.ok) {

            throw new Error(
                "Could not load Google Sheet"
            );

        }


        // Read CSV

        const csvText =
            await response.text();


        // Convert CSV to tree data

        trees =
            parseCSV(csvText);


        console.log(
            "Trees loaded:",
            trees.length
        );


        // Update status

        const time =
            new Date()
                .toLocaleTimeString();


        status.textContent =
            "✅ Data updated: " + time;


    }

    catch (error) {

        console.error(error);


        status.textContent =
            "⚠️ Data update failed";

    }

}



// ==========================================
// CSV PARSER
// ==========================================

function parseCSV(csvText) {

    const lines =
        csvText
            .trim()
            .split(/\r?\n/);


    // No data

    if (lines.length <= 1) {

        return [];

    }


    // Remove header

    lines.shift();


    // Convert rows

    return lines

        .filter(
            line =>
                line.trim() !== ""
        )

        .map(
            line => {

                const columns =
                    line.split(",");


                return {

                    number:
                        (columns[0] || "")
                            .trim(),

                    name:
                        (columns[1] || "")
                            .trim(),

                    price:
                        Number(
                            (columns[2] || "0")
                                .trim()
                        ),

                    discount:
                        Number(
                            (columns[3] || "0")
                                .trim()
                        )

                };

            }
        );

}



// ==========================================
// SEARCH TREE
// ==========================================

function searchTree() {

    const input =
        document.getElementById(
            "treeNumber"
        );


    const number =
        input.value.trim();


    // Empty search

    if (!number) {

        clearResult();


        document
            .getElementById(
                "resultName"
            )
            .textContent =
            "Please enter a Tree Number.";


        input.focus();

        return;

    }


    // Find tree

    const tree =
        trees.find(
            item =>
                item.number
                    .toLowerCase() ===
                number
                    .toLowerCase()
        );


    // ==================================
    // TREE FOUND
    // ==================================

    if (tree) {


        const lastPrice =
            tree.price -
            tree.discount;


        document
            .getElementById(
                "resultNumber"
            )
            .textContent =
            tree.number;


        document
            .getElementById(
                "resultName"
            )
            .textContent =
            tree.name;


        document
            .getElementById(
                "resultPrice"
            )
            .textContent =
            formatNumber(
                tree.price
            );


        document
            .getElementById(
                "resultDiscount"
            )
            .textContent =
            formatNumber(
                tree.discount
            );


        document
            .getElementById(
                "resultLastPrice"
            )
            .textContent =
            formatNumber(
                lastPrice
            );

    }


    // ==================================
    // TREE NOT FOUND
    // ==================================

    else {

        clearResult();


        document
            .getElementById(
                "resultName"
            )
            .textContent =
            "Tree Not Found";

    }

}



// ==========================================
// NUMBER FORMAT
// ==========================================

function formatNumber(number) {

    return Number(number)
        .toLocaleString("en-US");

}



// ==========================================
// CLEAR RESULT
// ==========================================

function clearResult() {

    document
        .getElementById(
            "resultNumber"
        )
        .textContent = "-";


    document
        .getElementById(
            "resultName"
        )
        .textContent = "-";


    document
        .getElementById(
            "resultPrice"
        )
        .textContent = "-";


    document
        .getElementById(
            "resultDiscount"
        )
        .textContent = "-";


    document
        .getElementById(
            "resultLastPrice"
        )
        .textContent = "-";

}



// ==========================================
// SEARCH BUTTON
// ==========================================

document
    .getElementById(
        "searchButton"
    )
    .addEventListener(
        "click",
        searchTree
    );



// ==========================================
// ENTER KEY SEARCH
// ==========================================

document
    .getElementById(
        "treeNumber"
    )
    .addEventListener(
        "keydown",
        function(event) {

            if (
                event.key === "Enter"
            ) {

                event.preventDefault();

                searchTree();

            }

        }
    );



// ==========================================
// REFRESH BUTTON
// ==========================================

document
    .getElementById(
        "refreshButton"
    )
    .addEventListener(
        "click",
        loadTrees
    );



// ==========================================
// AUTOMATIC REFRESH
// ==========================================
//
// Every 5 seconds
//
// 5000 milliseconds = 5 seconds
//

setInterval(
    loadTrees,
    5000
);



// ==========================================
// LOAD DATA WHEN WEBSITE OPENS
// ==========================================

loadTrees();