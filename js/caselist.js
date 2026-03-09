const cases = JSON.parse(localStorage.getItem("cases")) || []

const table = document.getElementById("caseListTable")

cases.forEach(c => {

const row = document.createElement("tr")

row.innerHTML = `
<td class="p-2">${c.clientName}</td>
<td class="p-2">${c.email}</td>
<td class="p-2">${c.caseTitle}</td>
<td class="p-2">${c.caseType}</td>
<td class="p-2 text-green-600">${c.status}</td>
`

table.appendChild(row)

})