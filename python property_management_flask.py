
from flask import Flask, request, jsonify
import mysql.connector


app = Flask(__name__ )

# Database Connection
conn = mysql.connector.connect(
    host="127.0.0.1",
    user="root",
    password="sona6771",
    database="property_db"  
)
cursor = conn.cursor()

@app.route("/quotation", methods=["POST"])
def save_quotation():
    data = request.json
    customer_name = data.get("customer_name")
    customer_phone = data.get("customer_phone")
    customer_email = data.get("customer_email")
    property_id = data.get("property_id")

    # Fetch property details
    cursor.execute("SELECT name, location, sqft, price FROM properties WHERE id=%s", (property_id,))
    result = cursor.fetchone()

    if not result:
        return jsonify({"error": "Property not found"}), 404

    property_name, location, sqft, price = result
    total_amount = price  # Can be modified based on conditions

    # Insert into quotations table
    cursor.execute("""
        INSERT INTO quotations (customer_name, customer_phone, customer_email, 
                                property_id, property_name, location, sqft, price, total_amount)
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
    """, (customer_name, customer_phone, customer_email, property_id, property_name, location, sqft, price, total_amount))
    
    conn.commit()
    return jsonify({"status": "Quotation saved successfully"})

# 📌 Route 2: Get Saved Quotation
@app.route("/quotation/<int:quotation_id>", methods=["GET"])
def get_quotation(quotation_id):
    cursor.execute("SELECT * FROM quotations WHERE id=%s", (quotation_id,))
    result = cursor.fetchone()

    if not result:
        return jsonify({"error": "Quotation not found"}), 404

    quotation_data = {
        "id": result[0],
        "customer_name": result[1],
        "customer_phone": result[2],
        "customer_email": result[3],
        "property_id": result[4],
        "property_name": result[5],
        "location": result[6],
        "sqft": result[7],
        "price": result[8],
        "total_amount": result[9],
        "created_at": result[10]
    }
    return jsonify(quotation_data)

if __name__ == "__main__":
    app.run(debug=True)

# Property Booking, Cancel Booking, Get Quotation
@app.route("/property", methods=["POST"])
def manage_property():
    data = request.json
    action = data.get("action")
    property_id = data.get("property_id")

    if action == "book":
        cursor.execute("UPDATE properties SET status='Booked' WHERE id=%s", (property_id,))
    elif action == "cancel":
        cursor.execute("UPDATE properties SET status='Available' WHERE id=%s", (property_id,))
    elif action == "quote":
        cursor.execute("SELECT price FROM properties WHERE id=%s", (property_id,))
        result = cursor.fetchone()
        return jsonify({"price": result[0]})
    
    conn.commit()
    return jsonify({"status": "success"})

# Add Contact to CRM
@app.route("/contact", methods=["POST"])
def add_contact():
    data = request.json
    name = data.get("contact_name")
    phone = data.get("contact_phone")

    cursor.execute("INSERT INTO contacts (name, phone) VALUES (%s, %s)", (name, phone))
    conn.commit()
    return jsonify({"status": "success"})

if __name__ == "__main__":
    app.run(debug=True)

    # Process Payment
@app.route("/payment", methods=["POST"])
def process_payment():
    data = request.json
    property_id = data.get("property_id")
    amount = data.get("amount")

    cursor.execute("INSERT INTO payments (property_id, amount) VALUES (%s, %s)", (property_id, amount))
    conn.commit()
    return jsonify({"status": "Payment successful"})

if __name__ == "__main__":
    app.run(debug=True)
