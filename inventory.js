const properties = [
    // Block A
    { id: 1, plotNo: "A-1", size: "153.63", areaSqM: "153.63", areaSft: "1653.00", block: "A", status: "available" },
    { id: 2, plotNo: "A-2", size: "153.190", areaSqM: "153.190", areaSft: "1648.32", block: "A", status: "sold" },
    { id: 3, plotNo: "A-3", size: "153.78", areaSqM: "153.78", areaSft: "1654.63", block: "A", status: "available" },
    { id: 4, plotNo: "A-4", size: "154.41", areaSqM: "154.41", areaSft: "1661.47", block: "A", status: "available" },
    { id: 5, plotNo: "A-5", size: "153.100", areaSqM: "153.100", areaSft: "1668.87", block: "A", status: "sold" },
    { id: 6, plotNo: "A-6", size: "155.79", areaSqM: "155.79", areaSft: "1676.26", block: "A", status: "available" },
    { id: 7, plotNo: "A-7", size: "156.48", areaSqM: "156.48", areaSft: "1683.72", block: "A", status: "sold" },
    { id: 8, plotNo: "A-8", size: "157.01", areaSqM: "157.01", areaSft: "1689.42", block: "A", status: "available" },
    { id: 9, plotNo: "A-9", size: "157.29", areaSqM: "157.29", areaSft: "1692.44", block: "A", status: "sold" },
    { id: 10, plotNo: "A-10", size: 157.55, area: 1695.23, category: "A" },
    { id: 11, plotNo: "A-11", size: 163.74, area: 1761.84, category: "A" },
    { id: 12, plotNo: "A-12", size: 152.19, area: 1637.56, category: "A" },
    { id: 13, plotNo: "A-13", size: 149.30, area: 1606.47, category: "A" },
    { id: 14, plotNo: "A-14", size: 147.45, area: 1586.56, category: "A" },
    { id: 15, plotNo: "A-15", size: 145.63, area: 1566.98, category: "A" },
    { id: 16, plotNo: "A-16", size: 143.82, area: 1547.50, category: "A" },
    { id: 17, plotNo: "A-17", size: 135.00, area: 1452.60, category: "A" },
    { id: 18, plotNo: "A-18", size: 120.00, area: 1291.00, category: "A" },
    { id: 19, plotNo: "A-19", size: 120.00, area: 1291.00, category: "A" },
    { id: 20, plotNo: "A-20", size: 120.00, area: 1291.00, category: "A" },
    { id: 21, plotNo: "A-21", size: 120.00, area: 1291.00, category: "A" },
    { id: 22, plotNo: "A-22", size: 135.00, area: 1452.60, category: "A" },
    { id: 23, plotNo: "A-23", size: 136.00, area: 1463.36, category: "A" },
    { id: 24, plotNo: "A-24", size: 137.23, area: 1476.58, category: "A" },
    { id: 25, plotNo: "A-25", size: 138.59, area: 1491.20, category: "A" },
    { id: 26, plotNo: "A-26", size: 142.90, area: 1537.60, category: "A" },
    { id: 27, plotNo: "A-27", size: 142.90, area: 1537.60, category: "A" },
    // Block B
    { id: 28, plotNo: "B-1", size: "166.006", areaSqM: "166.006", areaSft: "1786.22", block: "B", status: "sold" },
    { id: 29, plotNo: "B-2", size: "111.251", areaSqM: "111.251", areaSft: "1197.00", block: "B", status: "available" },
    { id: 30, plotNo: "B-3", size: "111.239", areaSqM: "111.239", areaSft: "1196.93", block: "B", status: "available" },
    { id: 31, plotNo: "B-4", size: "111.227", areaSqM: "111.227", areaSft: "1196.80", block: "B", status: "sold" },
    { id: 32, plotNo: "B-5", size: 111.13, area: 1195.70, category: "B" },
    { id: 33, plotNo: "B-6", size: 110.94, area: 1193.70, category: "B" },
    { id: 34, plotNo: "B-7", size: 110.76, area: 1191.70, category: "B" },
    { id: 35, plotNo: "B-8", size: 110.58, area: 1189.80, category: "B" },
    { id: 36, plotNo: "B-9", size: 110.41, area: 1188.00, category: "B" },
    { id: 37, plotNo: "B-10", size: 110.36, area: 1187.46, category: "B" },
    { id: 38, plotNo: "B-11", size: 110.32, area: 1187.00, category: "B" },
    { id: 39, plotNo: "B-12", size: 110.28, area: 1186.65, category: "B" },
    { id: 40, plotNo: "B-13", size: 110.23, area: 1186.00, category: "B" },
    { id: 41, plotNo: "B-14", size: 109.85, area: 1182.00, category: "B" },
    { id: 42, plotNo: "B-15", size: 109.52, area: 1170.45, category: "B" },
    { id: 43, plotNo: "B-16", size: 111.49, area: 1199.50, category: "B" },
    { id: 44, plotNo: "B-17", size: 114.17, area: 1228.47, category: "B" },
    { id: 45, plotNo: "B-18", size: 116.86, area: 1257.38, category: "B" },
    { id: 46, plotNo: "B-19", size: 119.36, area: 1284.27, category: "B" },
    
    // Block C
    { id: 47, plotNo: "C-1", size: "154.677", areaSqM: "154.677", areaSft: "1664.00", block: "C", status: "available" },
    { id: 48, plotNo: "C-2", size: "29.5 x 39.4", areaSqM: "108", areaSft: "1162.00", block: "C", status: "sold" },
    { id: 49, plotNo: "C-3", size: "29.5 x 39.4", areaSqM: "108", areaSft: "1162.00", block: "C", status: "available" },
    { id: 50, plotNo: "C-4", size: "29.5 x 39.4", areaSqM: "108", areaSft: "1162.00", block: "C", status: "sold" },
    { id: 51, plotNo: "C-5", size: 108.00, area: 1162.00, category: "C", dimensions: "29.5 x 39.4" },
    { id: 52, plotNo: "C-6", size: 108.00, area: 1162.00, category: "C", dimensions: "29.5 x 39.4" },
    { id: 53, plotNo: "C-7", size: 108.00, area: 1162.00, category: "C", dimensions: "29.5 x 39.4" },
    { id: 54, plotNo: "C-8", size: 108.00, area: 1162.00, category: "C", dimensions: "29.5 x 39.4" },
    { id: 55, plotNo: "C-9", size: 108.00, area: 1162.00, category: "C", dimensions: "29.5 x 39.4" },
    { id: 56, plotNo: "C-10", size: 108.00, area: 1162.00, category: "C", dimensions: "29.5 x 39.4" },
    { id: 57, plotNo: "C-11", size: 108.00, area: 1162.00, category: "C", dimensions: "29.5 x 39.4" },
    { id: 58, plotNo: "C-12", size: 133.83, area: 1440.00, category: "C" },
   
    
    // Block D
    { id: 59, plotNo: "D-1", size: "129.956", areaSqM: "129.956", areaSft: "1398.00", block: "D", status: "sold" },
    { id: 60, plotNo: "D-2", size: "27.9 x 39.4", areaSqM: "102", areaSft: "1097.50", block: "D", status: "available" },
    { id: 61, plotNo: "D-3", size: "27.9 x 39.4", areaSqM: "102", areaSft: "1097.50", block: "D", status: "sold" },
    { id: 62, plotNo: "D-4", size: "27.9 x 39.4", areaSqM: "102", areaSft: "1097.50", block: "D", status: "available" },
    { id: 63, plotNo: "D-5", size: 102.00, area: 1097.50, category: "D", dimensions: "27.9 x 39.4" },
    { id: 64, plotNo: "D-6", size: 102.00, area: 1097.50, category: "D", dimensions: "27.9 x 39.4" },
    { id: 65, plotNo: "D-7", size: 102.00, area: 1097.50, category: "D", dimensions: "27.9 x 39.4" },
    { id: 66, plotNo: "D-8", size: 102.00, area: 1097.50, category: "D", dimensions: "27.9 x 39.4" },
    { id: 67, plotNo: "D-9", size: 102.00, area: 1097.50, category: "D", dimensions: "27.9 x 39.4" },
    { id: 68, plotNo: "D-10", size: 102.00, area: 1097.50, category: "D", dimensions: "27.9 x 39.4" },
    { id: 69, plotNo: "D-11", size: 102.00, area: 1097.50, category: "D", dimensions: "27.9 x 39.4" },
    { id: 70, plotNo: "D-12", size: 109.11, area: 1174.00, category: "D" },
    // Block E
    { id: 71, plotNo: "E-1", size: "133.129", areaSqM: "133.129", areaSft: "1432.46", block: "E", status: "available" },
    { id: 72, plotNo: "E-2", size: "120.61", areaSqM: "120.61", areaSft: "1297.76", block: "E", status: "sold" },
    { id: 73, plotNo: "E-3", size: "121.45", areaSqM: "121.45", areaSft: "1308.80", block: "E", status: "available" },
    { id: 74, plotNo: "E-4", size: "122.402", areaSqM: "122.402", areaSft: "1317.00", block: "E", status: "sold" },
    { id: 75, plotNo: "E-5", size: 123.36, area: 1327.29, category: "E" },
    { id: 76, plotNo: "E-6", size: 124.45, area: 1339.00, category: "E" },
    { id: 77, plotNo: "E-7", size: 126.28, area: 1358.78, category: "E" },
    { id: 78, plotNo: "E-8", size: 128.23, area: 1379.70, category: "E" },
    { id: 79, plotNo: "E-9", size: 129.70, area: 1395.60, category: "E" },
    { id: 80, plotNo: "E-10", size: 130.30, area: 1402.00, category: "E" },
    { id: 81, plotNo: "E-11", size: 130.65, area: 1405.76, category: "E" },
    { id: 82, plotNo: "E-12", size: 131.08, area: 1410.41, category: "E" },
    { id: 83, plotNo: "E-13", size: 131.50, area: 1414.88, category: "E" },
    { id: 84, plotNo: "E-14", size: 131.75, area: 1417.64, category: "E" },
    { id: 85, plotNo: "E-15", size: 132.01, area: 1420.40, category: "E" },
    { id: 86, plotNo: "E-16", size: 132.77, area: 1428.55, category: "E" },
    { id: 87, plotNo: "E-17", size: 133.95, area: 1441.31, category: "E" },
    { id: 88, plotNo: "E-18", size: 135.14, area: 1454.00, category: "E" },
    
    // Block F
    { id: 89, plotNo: "F-1", size: "24.6 x 39.4", areaSqM: "90.00", areaSft: "968.40", block: "F", status: "available" },
    { id: 90, plotNo: "F-2", size: "24.6 x 39.4", areaSqM: "90.00", areaSft: "968.40", block: "F", status: "sold" },
    { id: 91, plotNo: "F-3", size: "24.6 x 39.4", areaSqM: "90.00", areaSft: "968.40", block: "F", status: "available" },
    { id: 92, plotNo: "F-4", size: "24.6 x 39.4", areaSqM: "90.00", areaSft: "968.40", block: "F", status: "sold" },
    { id: 93, plotNo: "F-5", size: 90.00, area: 968.40, category: "F", dimensions: "24.6 x 39.4" },
    { id: 94, plotNo: "F-6", size: 90.00, area: 968.40, category: "F", dimensions: "24.6 x 39.4" },
    { id: 95, plotNo: "F-7", size: 90.00, area: 968.40, category: "F", dimensions: "24.6 x 39.4" },
    { id: 96, plotNo: "F-8", size: 90.00, area: 968.40, category: "F", dimensions: "24.6 x 39.4" },
    { id: 97, plotNo: "F-9", size: 90.00, area: 968.40, category: "F", dimensions: "24.6 x 39.4" },
    { id: 98, plotNo: "F-10", size: 90.00, area: 968.40, category: "F", dimensions: "24.6 x 39.4" },
    { id: 99, plotNo: "F-11", size: 90.00, area: 968.40, category: "F", dimensions: "24.6 x 39.4" },
    { id: 100, plotNo: "F-12", size: 90.00, area: 968.40, category: "F", dimensions: "24.6 x 39.4" },
    { id: 101, plotNo: "F-13", size: 90.00, area: 968.40, category: "F", dimensions: "24.6 x 39.4" },
    { id: 102, plotNo: "F-14", size: 90.00, area: 968.40, category: "F", dimensions: "24.6 x 39.4" },
    { id: 103, plotNo: "F-15", size: 90.00, area: 968.40, category: "F", dimensions: "24.6 x 39.4" },
    { id: 104, plotNo: "F-16", size: 90.00, area: 968.40, category: "F", dimensions: "24.6 x 39.4" },
    { id: 105, plotNo: "F-17", size: 90.00, area: 968.40, category: "F", dimensions: "24.6 x 39.4" },
    { id: 106, plotNo: "F-18", size: 90.00, area: 968.40, category: "F", dimensions: "24.6 x 39.4" },
    
    // LIG Block
    { id: 107, plotNo: "LIG-1", size: "24.6 x 39.4", areaSqM: "90.00", areaSft: "968.40", block: "LIG", status: "available" },
    { id: 108, plotNo: "LIG-2", size: "24.6 x 39.4", areaSqM: "90.00", areaSft: "968.40", block: "LIG", status: "sold" },
    { id: 109, plotNo: "LIG-3", size: "24.6 x 39.4", areaSqM: "90.00", areaSft: "968.40", block: "LIG", status: "available" },
    { id: 110, plotNo: "LIG-4", size: "24.6 x 39.4", areaSqM: "90.00", areaSft: "968.40", block: "LIG", status: "sold" },
    { id: 111, plotNo: "LIG-5", size: 90.00, area: 968.40, category: "LIG", dimensions: "24.6 x 39.4" },
    { id: 112, plotNo: "LIG-6", size: 90.00, area: 968.40, category: "LIG", dimensions: "24.6 x 39.4" },
    { id: 113, plotNo: "LIG-7", size: 90.00, area: 968.40, category: "LIG", dimensions: "24.6 x 39.4" },
    { id: 114, plotNo: "LIG-8", size: 90.00, area: 968.40, category: "LIG", dimensions: "24.6 x 39.4" },
    { id: 115, plotNo: "LIG-9", size: 90.00, area: 968.40, category: "LIG", dimensions: "24.6 x 39.4" },
    { id: 116, plotNo: "LIG-10", size: 90.00, area: 968.40, category: "LIG", dimensions: "24.6 x 39.4" },
    { id: 117, plotNo: "LIG-11", size: 90.00, area: 968.40, category: "LIG", dimensions: "24.6 x 39.4" },
    { id: 118, plotNo: "LIG-12", size: 90.00, area: 968.40, category: "LIG", dimensions: "24.6 x 39.4" },
    { id: 119, plotNo: "LIG-13", size: 90.00, area: 968.40, category: "LIG", dimensions: "24.6 x 39.4" },
    { id: 120, plotNo: "LIG-14", size: 90.00, area: 968.40, category: "LIG", dimensions: "24.6 x 39.4" },
    { id: 121, plotNo: "LIG-15", size: 90.00, area: 968.40, category: "LIG", dimensions: "24.6 x 39.4" },
    { id: 122, plotNo: "LIG-16", size: 90.00, area: 968.40, category: "LIG", dimensions: "24.6 x 39.4" },
    { id: 123, plotNo: "LIG-17", size: 90.00, area: 968.40, category: "LIG", dimensions: "24.6 x 39.4" },
    { id: 124, plotNo: "LIG-18", size: 90.00, area: 968.40, category: "LIG", dimensions: "24.6 x 39.4" }
];

// Generate property cards
function generatePropertyCards(propertiesArray) {
    const propertyGrid = document.getElementById('propertyGrid');
    propertyGrid.innerHTML = '';
    
    if (propertiesArray.length === 0) {
        propertyGrid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; padding: 20px;">No properties found matching your criteria.</p>';
        return;
    }
    
    propertiesArray.forEach(property => {
        const card = document.createElement('div');
        card.className = 'property-card';
        card.dataset.status = property.status;
        
        const statusLabel = property.status === 'available' ? 'Available' : 'Sold';
        const statusClass = property.status === 'available' ? 'status-available' : 'status-sold';
        
        card.innerHTML = `
            <div class="property-header">
                <div class="property-title">Plot ${property.plotNo}</div>
                <div class="property-status ${statusClass}">${statusLabel}</div>
            </div>
            <div class="property-details">
                <div class="property-detail">
                    <span class="property-label">Block:</span>
                    <span class="property-value">${property.block}</span>
                </div>
                <div class="property-detail">
                    <span class="property-label">Size:</span>
                    <span class="property-value">${property.size}</span>
                </div>
                <div class="property-detail">
                    <span class="property-label">Area (Sq.M):</span>
                    <span class="property-value">${property.areaSqM}</span>
                </div>
                <div class="property-detail">
                    <span class="property-label">Area (Sq.Ft):</span>
                    <span class="property-value">${property.areaSft}</span>
                </div>
            </div>
            <div class="property-actions">
                <button class="action-btn book-btn" onclick="handleBooking(${property.id})">Book Property</button>
                <button class="action-btn quote-btn" onclick="requestQuotation(${property.id})">Get Quotation</button>
                <button class="action-btn cancel-btn" onclick="cancelBooking(${property.id})">Cancel Booking</button>
            </div>
        `;
        
        propertyGrid.appendChild(card);
    });
}

// Filter properties
function filterProperties() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
    
    let filteredProperties = properties;
    
    // Apply status filter
    if (activeFilter !== 'all') {
        filteredProperties = filteredProperties.filter(property => property.status === activeFilter);
    }
    
    // Apply search filter
    if (searchTerm) {
        filteredProperties = filteredProperties.filter(property => 
            property.plotNo.toLowerCase().includes(searchTerm) || 
            property.block.toLowerCase().includes(searchTerm)
        );
    }
    
    generatePropertyCards(filteredProperties);
}

// Button click handlers
function handleBooking(propertyId) {
    alert(`Booking initiated for Property ID: ${propertyId}`);
}

function requestQuotation(propertyId) {
   
    alert(`Quotation requested for Property ID: ${propertyId}`);
}

function cancelBooking(propertyId) {
    alert(`Booking cancelled for Property ID: ${propertyId}`);
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Generate initial property cards
    generatePropertyCards(properties);
    
    // Set up search input
    document.getElementById('searchInput').addEventListener('input', filterProperties);
    
    // Set up filter buttons
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            filterProperties();
        });
    });
    
    // Set up pagination
    document.querySelectorAll('.page-btn').forEach(button => {
        button.addEventListener('click', function() {
            document.querySelectorAll('.page-btn').forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            // In a real application, this would load the appropriate page of results
        });
    });
});
// Add this to your existing JavaScript file

// Function to handle quotation requests with an editable form
function requestQuotation(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (!property) {
        alert('Property not found!');
        return;
    }

    // Create modal container if it doesn't exist
    let quotationFormModal = document.getElementById('quotation-form-modal');
    if (!quotationFormModal) {
        quotationFormModal = document.createElement('div');
        quotationFormModal.id = 'quotation-form-modal';
        quotationFormModal.className = 'modal';
        document.body.appendChild(quotationFormModal);
    }

    // Default rate per sq ft (you may want to adjust this or make it dynamic)
    const defaultRate = 1500;
    const totalAmount = (parseFloat(property.areaSft) * defaultRate).toLocaleString('en-IN');

    // Populate the modal with the quotation form
    quotationFormModal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal" onclick="closeQuotationForm()">&times;</span>
            <h2>Request Quotation</h2>
            <h3>Plot ${property.plotNo} - Block ${property.block}</h3>
            
            <form id="quotation-request-form">
                <input type="hidden" id="property-id" value="${propertyId}">
                
                <!-- Editable Property Details Section -->
                <div class="property-details-section">
                    <h4>Property Details</h4>
                    <table class="property-details-table">
                        <tr>
                            <th>Plot Number</th>
                            <th>Size (sq.m)</th>
                            <th>Area (sq.ft)</th>
                            <th>Rate (₹/sq.ft)</th>
                            <th>Total Amount (₹)</th>
                        </tr>
                        <tr>
                            <td>${property.plotNo}</td>
                            <td>
                                <input type="number" id="edit-area-sqm" value="${property.areaSqM}" step="0.01" oninput="updateAreaCalculations('sqm')">
                            </td>
                            <td>
                                <input type="number" id="edit-area-sqft" value="${property.areaSft}" step="0.01" oninput="updateAreaCalculations('sqft')">
                            </td>
                            <td>
                                <input type="number" id="edit-rate" value="${defaultRate}" step="1" oninput="updateTotalPrice()">
                            </td>
                            <td>
                                <div id="total-price-display">₹${totalAmount}</div>
                                <input type="hidden" id="total-price-value" value="${parseFloat(property.areaSft) * defaultRate}">
                            </td>
                        </tr>
                    </table>
                </div>
                
                <div class="customer-info-section">
                    <h4>Customer Information</h4>
                    <div class="form-group">
                        <label for="customer-name">Full Name*</label>
                        <input type="text" id="customer-name" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="customer-phone">Phone Number*</label>
                        <input type="tel" id="customer-phone" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="customer-email">Email*</label>
                        <input type="email" id="customer-email" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="customer-address">Address</label>
                        <textarea id="customer-address" rows="3"></textarea>
                    </div>
                    
                    <div class="form-group">
                        <label for="customer-aadhar">Aadhar Number</label>
                        <input type="text" id="customer-aadhar" placeholder="XXXX-XXXX-XXXX">
                    </div>
                </div>
                
                <div class="form-group">
                    <label for="quotation-notes">Additional Notes</label>
                    <textarea id="quotation-notes" rows="2"></textarea>
                </div>
                
                <div class="form-actions">
                    <button type="button" onclick="closeQuotationForm()" class="btn btn-secondary">Cancel</button>
                    <button type="button" onclick="generateQuotation(${propertyId})" class="btn btn-primary">Generate Quotation</button>
                </div>
            </form>
        </div>
    `;

    // Display the modal
    quotationFormModal.classList.remove('hidden');
    
    // Add CSS if it doesn't exist yet
    if (!document.getElementById('quotation-form-styles')) {
        const styles = document.createElement('style');
        styles.id = 'quotation-form-styles';
        styles.textContent = `
            .modal {
                display: none;
                position: fixed;
                z-index: 1000;
                left: 0;
                top: 0;
                width: 100%;
                height: 100%;
                overflow: auto;
                background-color: rgba(0, 0, 0, 0.5);
            }
            
            .modal:not(.hidden) {
                display: flex;
                justify-content: center;
                align-items: center;
            }
            
            .modal-content {
                background-color: #fff;
                padding: 20px;
                border-radius: 5px;
                width: 90%;
                max-width: 700px;
                position: relative;
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
                max-height: 90vh;
                overflow-y: auto;
            }
            
            .close-modal {
                position: absolute;
                right: 15px;
                top: 10px;
                font-size: 24px;
                cursor: pointer;
                color: #666;
            }
            
            .property-details-section, .customer-info-section {
                margin-bottom: 20px;
                padding-bottom: 10px;
                border-bottom: 1px solid #eee;
            }
            
            .property-details-table {
                width: 100%;
                border-collapse: collapse;
                margin-top: 10px;
            }
            
            .property-details-table th, .property-details-table td {
                border: 1px solid #ddd;
                padding: 8px;
                text-align: center;
            }
            
            .property-details-table th {
                background-color: #f2f2f2;
            }
            
            .property-details-table input {
                width: 100%;
                padding: 4px;
                text-align: center;
                border: 1px solid #ddd;
                border-radius: 3px;
            }
            
            #total-price-display {
                font-weight: bold;
                color: #2a6f97;
            }
            
            .form-group {
                margin-bottom: 15px;
            }
            
            .form-group label {
                display: block;
                margin-bottom: 5px;
                font-weight: bold;
            }
            
            .form-group input, .form-group textarea {
                width: 100%;
                padding: 8px;
                border: 1px solid #ddd;
                border-radius: 4px;
                font-size: 14px;
            }
            
            .form-actions {
                display: flex;
                justify-content: flex-end;
                gap: 10px;
                margin-top: 20px;
            }
            
            .btn {
                padding: 8px 15px;
                border: none;
                border-radius: 4px;
                cursor: pointer;
                font-weight: bold;
            }
            
            .btn-primary {
                background-color: #4CAF50;
                color: white;
            }
            
            .btn-secondary {
                background-color: #f1f1f1;
                color: #333;
            }
            
            .hidden {
                display: none !important;
            }
        `;
        document.head.appendChild(styles);
    }
}

// Function to update area calculations when either sq.m or sq.ft is changed
function updateAreaCalculations(sourceUnit) {
    // Conversion factor: 1 sq.m = 10.764 sq.ft
    const conversionFactor = 10.764;
    
    const sqmInput = document.getElementById('edit-area-sqm');
    const sqftInput = document.getElementById('edit-area-sqft');
    
    if (sourceUnit === 'sqm') {
        // User changed sq.m, update sq.ft
        const sqmValue = parseFloat(sqmInput.value) || 0;
        const sqftValue = (sqmValue * conversionFactor).toFixed(2);
        sqftInput.value = sqftValue;
    } else {
        // User changed sq.ft, update sq.m
        const sqftValue = parseFloat(sqftInput.value) || 0;
        const sqmValue = (sqftValue / conversionFactor).toFixed(2);
        sqmInput.value = sqmValue;
    }
    
    // Update the total price based on the new area
    updateTotalPrice();
}

// Function to update the total price when area or rate changes
function updateTotalPrice() {
    const areaSqft = parseFloat(document.getElementById('edit-area-sqft').value) || 0;
    const rate = parseFloat(document.getElementById('edit-rate').value) || 0;
    
    const totalPrice = areaSqft * rate;
    document.getElementById('total-price-display').textContent = `₹${totalPrice.toLocaleString('en-IN')}`;
    document.getElementById('total-price-value').value = totalPrice;
}

// Function to close the quotation form
function closeQuotationForm() {
    const modal = document.getElementById('quotation-form-modal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

// Function to generate and display the quotation
function generateQuotation(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (!property) {
        alert('Property not found!');
        return;
    }
    
    // Get form data
    const customerName = document.getElementById('customer-name').value;
    const customerPhone = document.getElementById('customer-phone').value;
    const customerEmail = document.getElementById('customer-email').value;
    const customerAddress = document.getElementById('customer-address').value;
    const customerAadhar = document.getElementById('customer-aadhar').value;
    const quotationNotes = document.getElementById('quotation-notes').value;
    
    // Get modified property details
    const areaSqM = document.getElementById('edit-area-sqm').value;
    const areaSqFt = document.getElementById('edit-area-sqft').value;
    const ratePerSqFt = document.getElementById('edit-rate').value;
    const totalPriceValue = document.getElementById('total-price-value').value;
    const totalPriceFormatted = parseFloat(totalPriceValue).toLocaleString('en-IN');
    
    // Validate required fields
    if (!customerName || !customerPhone || !customerEmail) {
        alert('Please fill in all required fields (Name, Phone, Email)');
        return;
    }
    
    // Generate quotation ID
    const quotationId = `QT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const currentDate = new Date().toLocaleDateString('en-IN');
    
    // Close the form modal
    closeQuotationForm();
    
    // Populate the quotation details in the existing quotation modal
    document.getElementById('modal-quotation-id').textContent = quotationId;
    document.getElementById('modal-quotation-date').textContent = currentDate;
    document.getElementById('modal-customer-name').textContent = customerName;
    document.getElementById('modal-customer-phone').textContent = customerPhone;
    document.getElementById('modal-customer-email').textContent = customerEmail;
    document.getElementById('modal-customer-address').textContent = customerAddress || '-';
    document.getElementById('modal-customer-aadhar').textContent = customerAadhar || '-';
    document.getElementById('modal-plot-number').textContent = property.plotNo;
    document.getElementById('modal-plot-size').textContent = areaSqM;
    document.getElementById('modal-plot-area').textContent = areaSqFt;
    document.getElementById('modal-base-price').textContent = `₹${ratePerSqFt}`;
    document.getElementById('modal-total-price').textContent = `₹${totalPriceFormatted}`;
    document.getElementById('modal-quotation-notes').textContent = quotationNotes || '-';
    
    // Show the quotation modal
    const quotationModal = document.getElementById('quotation-modal');
    quotationModal.classList.remove('hidden');
    
    // Save customer data (in a real application, this would go to a database)
    saveCustomerQuotation({
        propertyId: propertyId,
        quotationId: quotationId,
        date: currentDate,
        name: customerName,
        phone: customerPhone,
        email: customerEmail,
        address: customerAddress,
        aadhar: customerAadhar,
        notes: quotationNotes,
        areaSqM: areaSqM,
        areaSqFt: areaSqFt,
        baseRate: ratePerSqFt,
        totalPrice: totalPriceFormatted
    });
}

// Function to save customer quotation data
function saveCustomerQuotation(quotationData) {
    // In a real application, this would send data to a server
    // For now, we'll just store it in localStorage for demo purposes
    let savedQuotations = JSON.parse(localStorage.getItem('propertyQuotations') || '{}');
    
    // Get property-specific quotations or initialize an empty array
    let propertyQuotations = savedQuotations[quotationData.propertyId] || [];
    
    // Add the new quotation
    propertyQuotations.push({
        ...quotationData,
        timestamp: new Date().toISOString()
    });
    
    // Save back to localStorage
    savedQuotations[quotationData.propertyId] = propertyQuotations;
    localStorage.setItem('propertyQuotations', JSON.stringify(savedQuotations));
    
    // Update the customer list if it's currently displayed
    updateCustomerList(quotationData.propertyId);
}

// Function to update the customer list display
function updateCustomerList(propertyId) {
    const customerList = document.getElementById('customer-list');
    if (!customerList) return; // Exit if not on a page with the customer list
    
    const noCustomersMessage = document.getElementById('no-customers-message');
    const customersTable = document.getElementById('customers-table');
    const tableBody = document.getElementById('customers-table-body');
    
    // Get saved quotations
    let savedQuotations = JSON.parse(localStorage.getItem('propertyQuotations') || '{}');
    let propertyQuotations = savedQuotations[propertyId] || [];
    
    // Clear existing table rows
    tableBody.innerHTML = '';
    
    if (propertyQuotations.length === 0) {
        noCustomersMessage.classList.remove('hidden');
        customersTable.classList.add('hidden');
    } else {
        noCustomersMessage.classList.add('hidden');
        customersTable.classList.remove('hidden');
        
        // Populate table with customer data
        propertyQuotations.forEach(quotation => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${quotation.name}</td>
                <td>${quotation.phone}</td>
                <td>${quotation.email}</td>
                <td>${quotation.date}</td>
                <td>₹${quotation.totalPrice}</td>
                <td>
                    <button class="view-btn" onclick="viewQuotation('${quotation.quotationId}', ${propertyId})">View</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }
}

// Function to view a specific quotation
function viewQuotation(quotationId, propertyId) {
    // Get saved quotations
    let savedQuotations = JSON.parse(localStorage.getItem('propertyQuotations') || '{}');
    let propertyQuotations = savedQuotations[propertyId] || [];
    
    // Find the specific quotation
    const quotation = propertyQuotations.find(q => q.quotationId === quotationId);
    if (!quotation) {
        alert('Quotation not found!');
        return;
    }
    
    // Populate the modal with quotation details
    document.getElementById('modal-quotation-id').textContent = quotation.quotationId;
    document.getElementById('modal-quotation-date').textContent = quotation.date;
    document.getElementById('modal-customer-name').textContent = quotation.name;
    document.getElementById('modal-customer-phone').textContent = quotation.phone;
    document.getElementById('modal-customer-email').textContent = quotation.email;
    document.getElementById('modal-customer-address').textContent = quotation.address || '-';
    document.getElementById('modal-customer-aadhar').textContent = quotation.aadhar || '-';
    
    document.getElementById('modal-plot-number').textContent = properties.find(p => p.id === parseInt(propertyId))?.plotNo || '-';
    document.getElementById('modal-plot-size').textContent = quotation.areaSqM;
    document.getElementById('modal-plot-area').textContent = quotation.areaSqFt;
    document.getElementById('modal-base-price').textContent = `₹${quotation.baseRate}`;
    document.getElementById('modal-total-price').textContent = `₹${quotation.totalPrice}`;
    document.getElementById('modal-quotation-notes').textContent = quotation.notes || '-';
    
    // Show the modal
    document.getElementById('quotation-modal').classList.remove('hidden');
}

// Set up event listeners for print button and modal close
document.addEventListener('DOMContentLoaded', function() {
    // Set up print functionality
    const printButton = document.getElementById('print-quotation');
    if (printButton) {
        printButton.addEventListener('click', function() {
            const modalContent = document.querySelector('.quotation-print-view');
            const originalContents = document.body.innerHTML;
            
            document.body.innerHTML = modalContent.innerHTML;
            window.print();
            document.body.innerHTML = originalContents;
            
            // Re-bind event listeners after DOM changes
            document.addEventListener('DOMContentLoaded', function() {
                // This will effectively re-run the initialization code
            });
        });
    }
    
    // Set up modal close functionality
    const closeButtons = document.querySelectorAll('.close-modal');
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                modal.classList.add('hidden');
            }
        });
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (event.target === modal) {
                modal.classList.add('hidden');
            }
        });
    });
});
// Modified generatePropertyCards function
function generatePropertyCards(propertiesArray) {
    const propertyGrid = document.getElementById('propertyGrid');
    propertyGrid.innerHTML = '';
    
    if (propertiesArray.length === 0) {
        propertyGrid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; padding: 20px;">No properties found matching your criteria.</p>';
        return;
    }
    
    propertiesArray.forEach(property => {
        const card = document.createElement('div');
        card.className = 'property-card';
        card.dataset.status = property.status;
        
        // Determine what buttons to show based on property status
        let actionButtons = '';
        
        if (property.status === 'available') {
            // Available properties: Show Book and Quote buttons
            actionButtons = `
                <button class="action-btn book-btn" onclick="handleBooking(${property.id})">Book Property</button>
                <button class="action-btn quote-btn" onclick="requestQuotation(${property.id})">Get Quotation</button>
            `;
        } else if (property.status === 'booked') {
            // Booked properties: Show only Cancel button
            actionButtons = `
                <button class="action-btn cancel-btn" onclick="cancelBooking(${property.id})">Cancel Booking</button>
            `;
        } else if (property.status === 'sold') {
            // Sold properties: Show disabled buttons
            actionButtons = `
                <button class="action-btn book-btn" disabled style="opacity: 0.5; cursor: not-allowed;">Book Property</button>
                <button class="action-btn quote-btn" disabled style="opacity: 0.5; cursor: not-allowed;">Get Quotation</button>
                <button class="action-btn cancel-btn" disabled style="opacity: 0.5; cursor: not-allowed;">Cancel Booking</button>
            `;
        }
        
        const statusLabel = property.status === 'available' ? 'Available' : 
                           property.status === 'booked' ? 'Booked' : 'Sold';
        const statusClass = property.status === 'available' ? 'status-available' : 
                           property.status === 'booked' ? 'status-booked' : 'status-sold';
        
        card.innerHTML = `
            <div class="property-header">
                <div class="property-title">Plot ${property.plotNo}</div>
                <div class="property-status ${statusClass}">${statusLabel}</div>
            </div>
            <div class="property-details">
                <div class="property-detail">
                    <span class="property-label">Block:</span>
                    <span class="property-value">${property.block}</span>
                </div>
                <div class="property-detail">
                    <span class="property-label">Size:</span>
                    <span class="property-value">${property.size}</span>
                </div>
                <div class="property-detail">
                    <span class="property-label">Area (Sq.M):</span>
                    <span class="property-value">${property.areaSqM}</span>
                </div>
                <div class="property-detail">
                    <span class="property-label">Area (Sq.Ft):</span>
                    <span class="property-value">${property.areaSft}</span>
                </div>
            </div>
            <div class="property-actions">
                ${actionButtons}
            </div>
        `;
        
        propertyGrid.appendChild(card);
    });
}
fetch("http://127.0.0.1:5000/property", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "book", property_id: 1 })
})
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.error("Error:", error));

fetch("http://127.0.0.1:5000/property", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "quote", property_id: 1 })
})
.then(response => response.json())
.then(data => alert("Property Price: $" + data.price))
.catch(error => console.error("Error:", error));




