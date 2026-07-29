function register(cb){
    setTimeout(() => {
        console.log("register here")
        cb();
    }, 10000);
    
}
function login(cb){
    setTimeout(() => {
        console.log("login here")
        cb();
    }, 5000);
    
}

function getdata(cb){
    setTimeout(() => {
        console.log("fetch data here");
        cb();
    }, 4000);
    
}
function displayData(){
    setTimeout(() => {
        console.log("display data here");
    }, 6000);
}
//callback hell problem
register(
    ()=>{
        login(
            ()=>{
                getdata(
                    ()=>{
                        displayData(
                            
                        )
                    }
                )
            }
        )
    }
)

console.log("call another application");