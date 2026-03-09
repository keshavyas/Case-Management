const form = document.getElementById("caseForm");
form.addEventListener("submit", function(e){
e.preventDefault()
const clientName = document.getElementById("clientName").value
const email = document.getElementById("email").value
const caseType = document.getElementById("caseType").value
const caseTitle = document.getElementById("caseTitle").value
const description = document.getElementById("description").value
caseData = {
clientName,
email,
caseType,
caseTitle,
description,
status:"Open"
}
let cases = JSON.parse(localStorage.getItem("cases")) || []
cases.push(caseData)
localStorage.setItem("cases", JSON.stringify(cases))
alert("Case Added Successfully!")
window.location.href = "dashboard.html"
})