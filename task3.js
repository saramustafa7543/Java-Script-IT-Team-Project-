

const table = document.createElement('table');
table.className = 'data-table';

function addRow(rowData) {
    const row = document.createElement('tr');
    rowData.forEach(text => {
        const cell = document.createElement('td');
        cell.textContent = text;

        cell.style.padding = '12px';
        cell.style.border = '1px solid #334155';
        row.appendChild(cell);
    });
    table.appendChild(row);
}

table.style.borderCollapse = 'collapse';
table.style.width = '100%';

const headerRow = document.createElement('tr');
['ID', 'Name', 'Role', 'Status'].forEach(text => {
    const headerCell = document.createElement('td');
    headerCell.textContent = text;
    headerCell.style.textAlign = 'center';
    headerCell.style.fontWeight = 'bold';
    headerCell.style.backgroundColor = '#1e293b';
    headerCell.style.color = 'white';
    headerRow.appendChild(headerCell);
});
table.appendChild(headerRow);



const data = [
    ['1', 'John Doe', 'Developer', 'Active'],
    ['2', 'Jane Smith', 'Designer', 'Pending']
];
data.forEach(rowData => addRow(rowData));

document.body.appendChild(table);


table.style.borderCollapse = 'collapse';
table.style.width = '100%';


const container = document.createElement('div');
container.className = 'form-container';
const idInput = document.createElement('input');
idInput.placeholder = 'ID';

const nameInput = document.createElement('input');
nameInput.placeholder = 'Name';

const roleInput = document.createElement('input');
roleInput.placeholder = 'Role';

const statusInput = document.createElement('input');
statusInput.placeholder = 'Status';

const addBtn = document.createElement('button');
addBtn.textContent = 'Add User';

container.append(idInput, nameInput, roleInput, statusInput, addBtn);
document.body.appendChild(container);


addBtn.addEventListener('click', () => {
    const newRow = [
        idInput.value,
        nameInput.value,
        roleInput.value,
        statusInput.value
    ];

    if (newRow.some(val => val.trim() === '')) {
        alert('Please fill all fields');
        return;
    }

    addRow(newRow);

    idInput.value = '';
    nameInput.value = '';
    roleInput.value = '';
    statusInput.value = '';
});