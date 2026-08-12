// ==========================================
// GOOGLE SHEETS CSV URL
// ==========================================
//
// IMPORTANT:
// Replace the URL below with your
// Google Sheets published CSV URL.
//
// Example:
// https://docs.google.com/spreadsheets/d/e/XXXX/pub?output=csv
//

const SHEET_URL =
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vTYgaJKKo99E8odjwr89I8Lg7JmcweMX1fAn9qpU-9uI11apE1hU2FILxbnUvRuy8ynEvczB0g1llnD/pub?output=csv";



// ==========================================
// TREE DATA
// ==========================================

let trees = [];



// ==========================================
// LOAD DATA FROM GOOGLE SHEETS
// ==========================================

async function loadTrees() {

    try {


        // Show loading message

        const status =
            document.getElementById(
                "dataStatus"
            );


        if (status) {

            status.textContent =
                "🔄 Updating data...";

        }



        // ==================================
        // PREVENT BROWSER CACHE
        // ==================================

        const separator =
            SHEET_URL.includes("?")
                ? "&"
                : "?";


        const freshURL =
            SHEET_URL +
            separator +
            "t=" +
            Date.now();



        // ==================================
        // GET GOOGLE SHEET
        // ==================================

        const response =
            await fetch(
                freshURL,
                {
                    cache: "no-store"
                }
            );



        // Check response

        if (!response.ok) {

            throw new Error(
                "Could not load Google Sheet."
            );

        }



        // ==================================
        // READ CSV
        // ==================================

        const csvText =
            await response.text();



        // ==================================
        // CONVERT CSV TO DATA
        // ==================================

        trees =
            parseCSV(csvText);



        console.log(
            "Tree data loaded:",
            trees.length
        );



        // ==================================
        // SHOW UPDATE TIME
        // ==================================

        if (status) {

            const currentTime =
                new Date()
                    .toLocaleTimeString();


            status.textContent =
                "✅ Data updated: " +
                currentTime;

        }


    }


    catch (error) {


        console.error(
            "Error loading tree data:",
            error
        );


        const status =
            document.getElementById(
                "dataStatus"
            );


        if (status) {

            status.textContent =
                "⚠️ Could not update data";

        }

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



    // If there is no data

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


                /*
                 * For our simple CSV format:
                 *
                 * Tree Number
                 * Tree Name
                 * Price
                 * Discount
                 */

                const columns =
                    line.split(",");



                return {


                    number:
                        columns[0]
                            ?.trim() || "",


                    name:
                        columns[1]
                            ?.trim() || "",


                    price:
                        Number(
                            columns[2]
                                ?.trim() || 0
                        ),


                    discount:
                        Number(
                            columns[3]
                                ?.trim() || 0
                        )


                };

            }

        );

}



// ==========================================
// SEARCH TREE
// ==========================================

function searchTree() {


    // Get entered number

    const number =
        document
            .getElementById(
                "treeNumber"
            )
            .value
            .trim();



    // Empty search

    if (!number) {


        clearResult();


        document
            .getElementById(
                "resultName"
            )
            .textContent =
            "Please enter a Tree Number.";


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


        // Calculate last price

        const lastPrice =
            tree.price -
            tree.discount;



        // Tree Number

        document
            .getElementById(
                "resultNumber"
            )
            .textContent =
            tree.number;



        // Tree Name

        document
            .getElementById(
                "resultName"
            )
            .textContent =
            tree.name;



        // Price

        document
            .getElementById(
                "resultPrice"
            )
            .textContent =
            tree.price
                .toLocaleString();



        // Discount

        document
            .getElementById(
                "resultDiscount"
            )
            .textContent =
            tree.discount
                .toLocaleString();



        // Last Price

        document
            .getElementById(
                "resultLastPrice"
            )
            .textContent =
            lastPrice
                .toLocaleString();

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
// CLEAR RESULT
// ==========================================

function clearResult() {


    document
        .getElementById(
            "resultNumber"
        )
        .textContent =
        "-";


    document
        .getElementById(
            "resultName"
        )
        .textContent =
        "-";


    document
        .getElementById(
            "resultPrice"
        )
        .textContent =
        "-";


    document
        .getElementById(
            "resultDiscount"
        )
        .textContent =
        "-";


    document
        .getElementById(
            "resultLastPrice"
        )
        .textContent =
        "-";

}



// ==========================================
// ENTER KEY
// ==========================================

document
    .getElementById(
        "treeNumber"
    )
    .addEventListener(
        "keydown",
        function(event) {


            if (
                event.key ===
                "Enter"
            ) {


                event.preventDefault();


                searchTree();

            }

        }
    );



// ==========================================
// REFRESH BUTTON
// ==========================================

function refreshData() {


    loadTrees();

}



// ==========================================
// AUTOMATIC REFRESH
// ==========================================
//
// 30 seconds = 30000 milliseconds
//

setInterval(
    loadTrees,
    30000
);



// ==========================================
// LOAD DATA WHEN PAGE OPENS
// ==========================================

loadTrees();