// 4. Pseudo Function
function getApiResponse(success, data) {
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
var userResponse = getApiResponse(true, {
    name: "Shrutika",
    age: 24
});
var errorResponse = getApiResponse(false);
// 6. Output
console.log(userResponse);
console.log(errorResponse);
// 7. HTML output
var output = document.getElementById("output");
output.innerHTML = "\n  <h3>API Response</h3>\n  <pre>".concat(JSON.stringify(userResponse, null, 2), "</pre>\n");
