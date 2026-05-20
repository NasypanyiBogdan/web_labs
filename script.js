// Адреса твого сервера
const API_URL = "http://localhost:5000/api/printers";

// Елементи DOM
const viewPage = document.getElementById('view-page');
const createPage = document.getElementById('create-page');
const editPage = document.getElementById('edit-page');
const sidebar = document.getElementById('sidebar');
const searchSection = document.getElementById('search-section');

const printerGrid = document.getElementById('printerGrid');
const noItemsMsg = document.getElementById('no-items-msg');
const searchInput = document.getElementById('searchInput');
const sortToggle = document.getElementById('sortToggle');
const totalPriceDisplay = document.getElementById('totalPriceDisplay');
const errorModal = document.getElementById('errorModal');
const modalMsg = document.getElementById('modal-msg');

let localPrinters = [];

function showModal(message) {
    if(modalMsg && errorModal) {
        modalMsg.innerText = message;
        errorModal.classList.remove('hidden');
    } else {
        alert(message);
    }
}
function closeModal() {
    errorModal.classList.add('hidden');
}
window.onclick = function(event) {
    if (event.target == errorModal) closeModal();
}

function validatePrinterData(name, speed, price) {
    if (!name || name.trim().length < 3) {
        showModal("Error: Name must be at least 3 chars.");
        return false;
    }
    if (!speed || speed <= 0) {
        showModal("Error: Speed must be > 0.");
        return false;
    }
    if (!price || price <= 0) {
        showModal("Error: Price must be > 0.");
        return false;
    }
    return true;
}

async function fetchPrinters() {
    try {
        const response = await fetch(API_URL);
        const printers = await response.json();
        
        localPrinters = printers;
        renderPrinters(printers);
    } catch (error) {
        console.error("Error fetching data:", error);
        showModal("Server error: Could not load printers.");
    }
}

function renderPrinters(data) {
    printerGrid.innerHTML = '';
    
    if (data.length === 0) {
        printerGrid.innerHTML = '<p style="text-align:center; width:100%;">No printers found.</p>';
        return;
    }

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

const createForm = document.getElementById('createForm');
createForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('create-name').value;
    const speed = document.getElementById('create-speed').value;
    const price = document.getElementById('create-price').value;

    if (validatePrinterData(name, speed, price)) {
        const newPrinter = {
            name: name,
            printSpeed: Number(speed),
            price: Number(price)
        };

        try {
            await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newPrinter)
            });
            
            createForm.reset();
            showPage('view');
        } catch (error) {
            showModal("Error creating printer");
        }
    }
});

const editForm = document.getElementById('editForm');

window.openEditPage = (id) => {
    const printer = localPrinters.find(p => p.id === id);
    if (!printer) return;

    document.getElementById('edit-id').value = printer.id;
    document.getElementById('edit-name').value = printer.name;
    document.getElementById('edit-speed').value = printer.printSpeed;
    document.getElementById('edit-price').value = printer.price;

    showPage('edit');
};

editForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = document.getElementById('edit-id').value;
    const name = document.getElementById('edit-name').value;
    const speed = document.getElementById('edit-speed').value;
    const price = document.getElementById('edit-price').value;

    if (validatePrinterData(name, speed, price)) {
        const updatedPrinter = {
            name: name,
            printSpeed: Number(speed),
            price: Number(price)
        };

        try {
            await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedPrinter)
            });
            
            showPage('view');
        } catch (error) {
            showModal("Error updating printer");
        }
    }
});

window.deletePrinter = async (id) => {
    if (confirm("Delete this printer?")) {
        try {
            await fetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });
            fetchPrinters();
        } catch (error) {
            showModal("Error deleting printer");
        }
    }
};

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
        if(searchSection) searchSection.style.visibility = 'visible';
        
        fetchPrinters(); // ЗАВЖДИ завантажуємо свіжі дані при переході на View
    } 
    else if (pageName === 'create') {
        createPage.classList.remove('hidden');
        document.getElementById('nav-create').classList.add('active');
        sidebar.style.display = 'none';
        if(searchSection) searchSection.style.visibility = 'hidden';
    } 
    else if (pageName === 'edit') {
        editPage.classList.remove('hidden');
        sidebar.style.display = 'none';
        if(searchSection) searchSection.style.visibility = 'hidden';
    }
};

const handleSearch = () => {
    const query = searchInput.value.toLowerCase();
    let result = localPrinters.filter(p => p.name.toLowerCase().includes(query));

    if (sortToggle.checked) {
        result.sort((a, b) => b.price - a.price);
    }
    renderPrinters(result);
};

searchInput.addEventListener('input', handleSearch);
sortToggle.addEventListener('change', handleSearch);

document.getElementById('searchBtn').addEventListener('click', handleSearch);
document.getElementById('clearBtn').addEventListener('click', () => {
    searchInput.value = '';
    sortToggle.checked = false;
    renderPrinters(localPrinters);
    totalPriceDisplay.innerText = '0';
});

document.getElementById('countBtn').addEventListener('click', () => {
    const query = searchInput.value.toLowerCase();
    const visible = localPrinters.filter(p => p.name.toLowerCase().includes(query));
    const total = visible.reduce((sum, p) => sum + p.price, 0);
    totalPriceDisplay.innerText = total;
});

showPage('view');