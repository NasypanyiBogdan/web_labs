from flask import Flask, request, jsonify
from flask_cors import CORS
import time

app = Flask(__name__)

CORS(app)

printers = [
    {"id": 1, "name": "Canon Pixma", "printSpeed": 15, "price": 3500},
    {"id": 2, "name": "HP LaserJet Pro", "printSpeed": 30, "price": 8200}
]

@app.route('/api/printers', methods=['GET'])
def get_printers():
    return jsonify(printers)

@app.route('/api/printers', methods=['POST'])
def create_printer():
    data = request.get_json()
    
    new_printer = {
        "id": int(time.time() * 1000),
        "name": data.get('name'),
        "printSpeed": data.get('printSpeed'),
        "price": data.get('price')
    }
    
    printers.append(new_printer)
    return jsonify(new_printer), 201

@app.route('/api/printers/<int:printer_id>', methods=['PUT'])
def update_printer(printer_id):
    data = request.get_json()
    
    for printer in printers:
        if printer['id'] == printer_id:
            printer['name'] = data.get('name')
            printer['printSpeed'] = data.get('printSpeed')
            printer['price'] = data.get('price')
            return jsonify(printer)
            
    return jsonify({"error": "Printer not found"}), 404

@app.route('/api/printers/<int:printer_id>', methods=['DELETE'])
def delete_printer(printer_id):
    global printers
    printers = [p for p in printers if p['id'] != printer_id]
    return jsonify({"message": "Deleted successfully"})

if __name__ == '__main__':
    app.run(debug=True, port=5000)