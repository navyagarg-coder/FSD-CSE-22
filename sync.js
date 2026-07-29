function register(){
    waitfordelay(10000);
    console.log("register here");
}
function login(){
    waitfordelay(5000);
    console.log("login here");
}
function getdata(){
    waitfordelay(4000);
    console.log("fetch data here");
}
function displayData(){
    waitfordelay(6000);
    console.log("display data here");
}
function waitfordelay(delay){
    const mt = Date.now()+delay;
    while(Date.now()<mt){
        
    }
}
register();
login();
getdata();
displayData();
console.log("call another application");