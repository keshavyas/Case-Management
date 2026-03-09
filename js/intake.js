document.getElementById("caseForm").addEventListener("submit", function(e){
e.preventDefault()
const clientName = document.getElementById("clientName").value
const email = document.getElementById("email").value
const caseType = document.getElementById("caseType").value
const caseTitle = document.getElementById("caseTitle").value
const description = document.getElementById("description").value
const files = document.getElementById("documents").files
 caseData = {
clientName,
email,
caseType,
caseTitle,
description,
documents: []
}
for(let i=0;i<files.length;i++){
caseData.documents.push(files[i].name)
}
const dataStr = JSON.stringify(caseData,null,2)
const blob = new Blob([dataStr],{type:"application/json"})
const url = URL.createObjectURL(blob)
const a = document.createElement("a")
a.href = url
a.download = "case-data.json"
a.click()
alert(" Your Case saved to your device!")
})