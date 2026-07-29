function register(){
    return new Promise((resolve,reject)=>
    {
        setTimeout(() => {
        console.log("register here")
        resolve();
    }, 10000);

    })
    
}
function login(){
    return new Promise((resolve,reject)=>
    {
        setTimeout(() => {
        console.log("login here")
        reject("failed to login");
    }, 5000);
    })
    
}

function getdata(){
    return new Promise((resolve,reject)=>
    {
        setTimeout(() => {
            console.log("fetch data here");
            resolve();
        }, 4000);
    })
}

function displayData(){
    setTimeout(() => {
        console.log("display data here");
    }, 6000);
}
// register()
//     .then(login)
//     .then(getdata)
//     .then(displayData)
//     .catch((err) => { console.log("error:", err); });

async function test(){
    try{
        await register();
        await login();
        await getdata();
        displayData();
    }
    catch (err){
        console.log("error:", err);
    }
}
test();

console.log("call another application");