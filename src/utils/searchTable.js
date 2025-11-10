function SearchTable() {
  document.getElementById("search-table-input").addEventListener("keyup", function () {
    var value = this.value.toLowerCase().trim();
    var rows = document.querySelectorAll("#table-search tr");

    rows.forEach(function (row, index) {
      if (index === 0) return; // Skip header row

      var cells = row.querySelectorAll("td");
      var rowVisible = false;

      cells.forEach(function (cell) {
        var id = cell.textContent.toLowerCase().trim();
        if (id.indexOf(value) !== -1) {
          rowVisible = true;
        }
      });

      if (rowVisible) {
        row.style.display = "";
      } else {
        row.style.display = "none";
      }
    });
  });
}

export default SearchTable;
