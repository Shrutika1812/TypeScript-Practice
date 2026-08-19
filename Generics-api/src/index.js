// 4. Pseudo Function
function getApiResponse1(success, data) {
    if (success) {
        return {
            status: "success",
            data: data
        };
    }
    else {
        return {
            status: "error",
            message: "Failed to fetch data"
        };
    }
}
// 5. Usage
var userResponse1 = getApiResponse(true, {
    name: "Shrutika",
    age: 24
});
var errorResponse1 = getApiResponse(false);
// 6. Output
console.log(userResponse1);
console.log(errorResponse1);
// 7. HTML output
var output = document.getElementById("output");
output.innerHTML = "\n  <h3>API Response</h3>\n  <pre>".concat(JSON.stringify(userResponse1, null, 2), "</pre>\n");
