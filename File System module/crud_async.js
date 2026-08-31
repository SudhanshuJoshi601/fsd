const fs = require('fs');
//callback based method

//Create a file
fs.writeFile("notes.txt", "ECE-A", (err) => {
    console.log("Data successfully written in the file")});

    fs.readFile("notes.txt", "utf-8", (err, data) => {
        if (err) {
            console.log(err);
            return;
        
        } 
        console.log(data);
    });

    //update file
    const updateData = "Hello ECE-A"
    fs.appendFile("notes.txt", updateData, (err) => {
        if (err) {
            console.log(err);
            return;
        }
        console.log("file updated successfully");
    });