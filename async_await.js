function fetchUserData() {
    return new Promise((resolve, reject) => {
        let success = false;
        if (success) {
            resolve({
                id: 897,
                username: "Jack Smith"
            });
        } else {
            reject(new Error("Data not fetched"));
        }
    });
}

async function getUser() {
    try {
        const user = await fetchUserData();
        console.log(user);
    } catch (error) {
        console.log(`Error: ${error.message}`);
    }
}

getUser()