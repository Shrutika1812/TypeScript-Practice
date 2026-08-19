// 1. Success Interface (Generic)
interface ApiSuccess<T> {
  status: "success";
  data: T;
}

// 2. Error Interface
interface ApiError {
  status: "error";
  message: string;
}

// 3. Type Alias (Union)
type ApiResponse<T> = ApiSuccess<T> | ApiError;

// 4. Pseudo Function
function getApiResponse1<T>(success: boolean, data?: T): ApiResponse<T> {
  if (success) {
    return {
      status: "success",
      data: data as T
    };
  } else {
    return {
      status: "error",
      message: "Failed to fetch data"
    };
  }
}

// 5. Usage
const userResponse1= getApiResponse(true, {
  name: "Shrutika",
  age: 24
});

const errorResponse1 = getApiResponse(false);

// 6. Output
console.log(userResponse1);
console.log(errorResponse1);

// 7. HTML output
const output = document.getElementById("output")!;
output.innerHTML = `
  <h3>API Response</h3>
  <pre>${JSON.stringify(userResponse1, null, 2)}</pre>
`;
