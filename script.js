const printers = [
    { id: 1, name: "Canon Pixma", printSpeed: 15, price: 3500 },
    { id: 2, name: "HP LaserJet Pro", printSpeed: 30, price: 8200 },
    { id: 3, name: "Epson EcoTank", printSpeed: 10, price: 6700 },
    { id: 4, name: "Brother HL-L23", printSpeed: 26, price: 5400 },
    { id: 5, name: "Xerox Phaser", printSpeed: 35, price: 9000 },
    { id: 6, name: "Kyocera Ecosys", printSpeed: 40, price: 12500 },
];

const printerGrid = document.getElementById('printerGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const clearBtn = document.getElementById('clearBtn');
const sortToggle = document.getElementById('sortToggle');
const countBtn = document.getElementById('countBtn');
const totalPriceDisplay = document.getElementById('totalPriceDisplay');

const renderPrinters = (data) => {
    printerGrid.innerHTML = '';

    const html = data.map(printer => `
        <li class="card">
            <div class="card-img-placeholder">235x180</div>
            <h3>${printer.name}</h3>
            <p>Speed: ${printer.printSpeed} ppm</p>
            <p class="card-price">${printer.price} UAH</p>
            
            <div class="card-actions">
                <button class="btn btn-card-edit">Edit</button>
                <button class="btn btn-card-remove">Remove</button>
            </div>
        </li>
    `).join('');

    printerGrid.innerHTML = html;
};

const handleSearch = () => {
    const query = searchInput.value.toLowerCase();
    
    const filteredPrinters = printers.filter(printer => 
        printer.name.toLowerCase().includes(query)
    );

    if (sortToggle.checked) {
        filteredPrinters.sort((a, b) => b.price - a.price);
    }

    renderPrinters(filteredPrinters);
};

searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('input', handleSearch);

clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    sortToggle.checked = false;
    renderPrinters(printers);
    totalPriceDisplay.innerText = '0';
});

sortToggle.addEventListener('change', () => {
    const query = searchInput.value.toLowerCase();
    
    let currentData = printers.filter(printer => 
        printer.name.toLowerCase().includes(query)
    );

    if (sortToggle.checked) {
        currentData.sort((a, b) => b.price - a.price);
    }
    else {
        currentData.sort((a, b) => a.id - b.id);
    }

    renderPrinters(currentData);
});

countBtn.addEventListener('click', () => {
    
    const query = searchInput.value.toLowerCase();
    const visiblePrinters = printers.filter(printer => 
        printer.name.toLowerCase().includes(query)
    );

    const total = visiblePrinters.reduce((sum, printer) => sum + printer.price, 0);
    
    totalPriceDisplay.innerText = total;
});

renderPrinters(printers);