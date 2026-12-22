
function addbook(event) {
    event.preventDefault();

    let title = document.getElementById("title").value;
    let author = document.getElementById("author").value;
    let isbn = document.getElementById("isbn").value;

    let table = document.getElementById("book-list");

    let row = document.createElement("tr");

    row.innerHTML = `
        <td>${title}</td>
        <td>${author}</td>
        <td>${isbn}</td>
    `;

    let deleteButton = document.createElement("button");

    deleteButton.textContent = "X";
    deleteButton.className = "delete";

    deleteButton.onclick = function() {
        row.remove();
    };

    let cell = document.createElement("td");
    cell.appendChild(deleteButton);

    row.appendChild(cell);
    table.appendChild(row);

    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    document.getElementById("isbn").value = "";
}
