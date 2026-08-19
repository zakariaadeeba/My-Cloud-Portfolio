// Portfolio JavaScript

console.log("Portfolio website loaded successfully.");


// Temporary visitor counter
// We will replace this with AWS Lambda + DynamoDB later.

let visitors = localStorage.getItem("visitors");

if (!visitors) {
    visitors = 1;
} else {
    visitors = Number(visitors) + 1;
}

localStorage.setItem("visitors", visitors);

document.getElementById("visitor-count").textContent = visitors;