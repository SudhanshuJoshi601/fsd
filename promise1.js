/*
Promise((resolve , reject) => {  })
const promise = new Promise(resolve , reject)=>{  }
) => {
    success = true;
    if (success) {
        resolve({
        
        } );
    }
    else{
        reject( );
    }
}*/
const promise1 = new Promise((resolve, reject) => {
    const success = true;
    if (success) {
        resolve({
            id : 2881,
            username : "John Doe"
        })
    } else {
        reject(new Error("Data not fetched"));
    }
});

const promise2 = new Promise((resolve, reject) => {
    const success = true;
    if (success) {
        resolve({
            id : 281,
            username : "John jones"
        })
    } 
    else {
        reject(new Error("Data not fetched"));
    }
});

/*promise1
.then((response) => {
    console.log(response);
})
.catch((error) => {
    console.log(error);
});

promise2
.then((response ) => {
    console.log("DATA FETCHED");
})
.catch((error) => {
    console.log(error);
});*/

/*Promise.all([promise1, promise2])
.then((response) => {
    console.log(response);
})
.catch((error) => {
    console.log(error);
});

Promise.race([promise1, promise2])
.then((response) => {
    console.log(response);
})
.catch((error) => {
    console.log(error);
});*/

/*Promise.allSettled([promise1, promise2])
.then((response) => {
    console.log(response);
})
.catch((error) => {
    console.log(error);
});*/

promise1
.then((response) => {
    return response
})
.then((response2) => {
    console.log(response2.username);
})
.catch((error) => {
    console.log(error.message);
});






/*Promise.any([promise1, promise2])
.then((response) => {
    console.log(response);
})
.catch((error) => {
    console.log(error);
});*/

