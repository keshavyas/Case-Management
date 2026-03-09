const cases = JSON.parse(localStorage.getItem("cases")) || []

document.getElementById("totalCases").innerText = cases.length

let open = 0
let closed = 0

cases.forEach(c => {

if(c.status === "Open"){
open++
}

if(c.status === "Closed"){
closed++
}

})

document.getElementById("openCases").innerText = open
document.getElementById("closedCases").innerText = closed


const table = document.getElementById("casesTable")

table.innerHTML = ""

cases.slice().reverse().forEach(c => {

const row = document.createElement("tr")

row.innerHTML = `
<td class="p-2">${c.clientName}</td>
<td class="p-2">${c.caseTitle}</td>
<td class="p-2">${c.caseType}</td>
<td class="p-2 text-green-600">${c.status}</td>
`

table.appendChild(row)

})