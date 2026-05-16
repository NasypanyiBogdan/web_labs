let printers = JSON.parse(localStorage.getItem('printers')) || [];

const viewPage = document.getElementById('view-page');
const createPage = document.getElementById('create-page');
const editPage = document.getElementById('edit-page');
const sidebar = document.getElementById('sidebar');
const searchSection = document.getElementById('search-section');
const mainContainer = document.querySelector('.main-container');

const printerGrid = document.getElementById('printerGrid');
const noItemsMsg = document.getElementById('no-items-msg');
const searchInput = document.getElementById('searchInput');
const sortToggle = document.getElementById('sortToggle');
const totalPriceDisplay = document.getElementById('totalPriceDisplay');

window.showPage = (pageName) => {
    viewPage.classList.add('hidden');
    createPage.classList.add('hidden');
    editPage.classList.add('hidden');
    
    document.getElementById('nav-view').classList.remove('active');
    document.getElementById('nav-create').classList.remove('active');

    if (pageName === 'view') {
        viewPage.classList.remove('hidden');
        document.getElementById('nav-view').classList.add('active');
        sidebar.style.display = 'flex';
        searchSection.style.visibility = 'visible';
        renderPrinters(printers);
    } 
    else if (pageName === 'create') {
        createPage.classList.remove('hidden');
        document.getElementById('nav-create').classList.add('active');
        sidebar.style.display = 'none';
        searchSection.style.visibility = 'hidden';
    } 
    else if (pageName === 'edit') {
        editPage.classList.remove('hidden');
        sidebar.style.display = 'none';
        searchSection.style.visibility = 'hidden';
    }
};

const createForm = document.getElementById('createForm');

createForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('create-name').value;
    const speed = document.getElementById('create-speed').value;
    const price = document.getElementById('create-price').value;

    const newPrinter = {
        id: Date.now(),
        name: name,
        printSpeed: Number(speed),
        price: Number(price)
    };

    printers.push(newPrinter);
    saveToLocal();
    
    createForm.reset();
    showPage('view');
});

const editForm = document.getElementById('editForm');

window.openEditPage = (id) => {
    const printer = printers.find(p => p.id === id);
    if (!printer) return;

    document.getElementById('edit-id').value = printer.id;
    document.getElementById('edit-name').value = printer.name;
    document.getElementById('edit-speed').value = printer.printSpeed;
    document.getElementById('edit-price').value = printer.price;

    showPage('edit');
};

editForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const id = Number(document.getElementById('edit-id').value);
    const name = document.getElementById('edit-name').value;
    const speed = document.getElementById('edit-speed').value;
    const price = document.getElementById('edit-price').value;

    const index = printers.findIndex(p => p.id === id);
    if (index !== -1) {
        printers[index] = { id, name, printSpeed: Number(speed), price: Number(price) };
        saveToLocal();
        showPage('view');
    }
});

window.deletePrinter = (id) => {
    if (confirm("Are you sure you want to delete this printer?")) {
        printers = printers.filter(p => p.id !== id);
        saveToLocal();
        renderPrinters(printers);
    }
};

function saveToLocal() {
    localStorage.setItem('printers', JSON.stringify(printers));
}

function renderPrinters(data) {
    printerGrid.innerHTML = '';

    if (data.length === 0) {
        noItemsMsg.style.display = 'block';
    } else {
        noItemsMsg.style.display = 'none';
        const html = data.map(printer => `
            <li class="card">
                <div class="card-img-placeholder">235x180</div>
                <h3>${printer.name}</h3>
                <p>Speed: ${printer.printSpeed} ppm</p>
                <p class="card-price">${printer.price} UAH</p>
                
                <div class="card-actions">
                    <button class="btn btn-card-edit" onclick="openEditPage(${printer.id})">Edit</button>
                    <button class="btn btn-card-remove" onclick="deletePrinter(${printer.id})">Remove</button>
                </div>
            </li>
        `).join('');
        printerGrid.innerHTML = html;
    }
}

const handleSearch = () => {
    const query = searchInput.value.toLowerCase();
    let currentData = printers.filter(p => p.name.toLowerCase().includes(query));

    if (sortToggle.checked) {
        currentData.sort((a, b) => b.price - a.price);
    }

    renderPrinters(currentData);
};

searchInput.addEventListener('input', handleSearch);
document.getElementById('searchBtn').addEventListener('click', handleSearch);

document.getElementById('clearBtn').addEventListener('click', () => {
    searchInput.value = '';
    sortToggle.checked = false;
    renderPrinters(printers);
    totalPriceDisplay.innerText = '0';
});

sortToggle.addEventListener('change', handleSearch);

document.getElementById('countBtn').addEventListener('click', () => {
    const query = searchInput.value.toLowerCase();
    const visible = printers.filter(p => p.name.toLowerCase().includes(query));
    const total = visible.reduce((sum, p) => sum + p.price, 0);
    totalPriceDisplay.innerText = total;
});

showPage('view');