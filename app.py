from flask import Flask, request, jsonify
from flask_cors import CORS
import time

app = Flask(__name__)
CORS(app)

printers = [
    {"id": 1, "name": "Canon Pixma G3411", "type": "Inkjet", "printSpeed": 15, "price": 3500},
    {"id": 2, "name": "HP LaserJet M110w", "type": "Laser", "printSpeed": 30, "price": 8200},
    {"id": 3, "name": "Epson EcoTank L3250", "type": "Inkjet", "printSpeed": 20, "price": 6100},
    {"id": 4, "name": "Brother HL-L2350DW", "type": "Laser", "printSpeed": 25, "price": 4900}
]

@app.route('/api/printers', methods=['GET'])
def get_printers():
    search_query = request.args.get('search', '').lower()
    printer_type = request.args.get('type', 'All')

    filtered_printers = printers

    if printer_type != 'All':
        filtered_printers = [p for p in filtered_printers if p['type'] == printer_type]

    if search_query:
        filtered_printers = [p for p in filtered_printers if search_query in p['name'].lower()]

    return jsonify(filtered_printers)

@app.route('/api/printers/<int:printer_id>', methods=['GET'])
def get_printer_by_id(printer_id):
    for printer in printers:
        if printer['id'] == printer_id:
            return jsonify(printer)
    return jsonify({"error": "Printer not found"}), 404

if __name__ == '__main__':
    app.run(debug=True, port=5000)