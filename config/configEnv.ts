const environments:Record<string, string>={
    qa:"https://demoblaze.com/index.html",
    dev:"https://testautomationpractice.blogspot.com/",
    uat:"https://jqueryui.com/datepicker/",
    prod:"https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
}

const environment:string=process.env.ENV||'qa';

const baseURL:string=environments[environment];

if(!baseURL) throw new Error(`Invalid Environment ${environment}`);

console.log("Selected Environment: ",environment);
console.log("Base URL: ", baseURL);

export default baseURL;