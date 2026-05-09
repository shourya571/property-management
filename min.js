// Property data initialization
const propertyData = [
    { status: "available", count: 90, color: "#4CD964" },
    { status: "booked", count: 20, color: "#FFBA33" },
    { status: "sold", count: 10, color: "#FF5757" },
    { status: "mortgage", count: 4, color: "#E0E0E0" }
];

// Calculate total properties
let totalProperties = propertyData.reduce((sum, item) => sum + item.count, 0);

// Set the active navigation link
document.addEventListener('DOMContentLoaded', function() {
    // Set active navigation link
    const currentPath = window.location.pathname;
    const links = document.querySelectorAll("nav a");
    
    links.forEach(link => {
        if (currentPath.includes(link.getAttribute("href"))) {
            link.classList.add("active");
        }
    });

    // Initialize the dashboard
    initializeDashboard();
});

function initializeDashboard() {
    // Update total count
    document.getElementById("total-count").textContent = totalProperties;
    
    // Calculate and display percentages
    updatePercentages();
    
    // Create the donut chart
    createDonutChart();
    
    // Add event listeners to stat cards
    document.querySelectorAll('.stat-card').forEach(card => {
        card.addEventListener('click', () => {
            const status = card.getAttribute('data-status');
            highlightSegment(status);
        });
    });
}

function updatePercentages() {
    propertyData.forEach(item => {
        const percentage = ((item.count / totalProperties) * 100).toFixed(1);
        const card = document.getElementById(`${item.status}-card`);
        if (card) {
            card.querySelector(".stat-value").textContent = item.count;
            card.querySelector(".stat-percentage").textContent = `${percentage}%`;
        }
    });
}

function createDonutChart() {
    const width = 240;
    const height = 240;
    const radius = Math.min(width, height) / 2;

    // Clear existing SVG if any
    d3.select("#property-chart").html("");

    const svg = d3.select("#property-chart")
        .append("svg")
        .attr("width", width)
        .attr("height", height)
        .append("g")
        .attr("transform", `translate(${width / 2},${height / 2})`);

    const pie = d3.pie()
        .value(d => d.count)
        .sort(null);

    const arc = d3.arc()
        .innerRadius(radius * 0.6)
        .outerRadius(radius);

    // Chart segments with animation
    const arcs = svg.selectAll(".arc")
        .data(pie(propertyData))
        .enter()
        .append("g")
        .attr("class", "arc");

    arcs.append("path")
        .attr("d", arc)
        .attr("fill", d => d.data.color)
        .attr("stroke", "#1E1E1E")
        .attr("stroke-width", 1)
        .style("cursor", "pointer")
        .on("click", function(event, d) {
            highlightSegment(d.data.status);
        })
        .transition()
        .duration(800)
        .attrTween("d", function(d) {
            const interpolate = d3.interpolate(
                { startAngle: d.startAngle, endAngle: d.startAngle },
                { startAngle: d.startAngle, endAngle: d.endAngle }
            );
            return function(t) {
                return arc(interpolate(t));
            };
        });
}

function highlightSegment(status) {
    const data = propertyData.find(item => item.status === status);
    if (!data) return;
    
    const percentage = ((data.count / totalProperties) * 100).toFixed(1);
    
    // Update center text with animation
    const centerTextP = document.querySelector('.chart-center p');
    const centerTextH2 = document.getElementById('total-count');
    
    centerTextP.style.opacity = 0;
    centerTextH2.style.opacity = 0;
    
    setTimeout(() => {
        centerTextP.textContent = status.charAt(0).toUpperCase() + status.slice(1);
        centerTextH2.textContent = `${percentage}%`;
        centerTextP.style.opacity = 1;
        centerTextH2.style.opacity = 1;
    }, 200);
    
    // Highlight the corresponding card
    document.querySelectorAll('.stat-card').forEach(card => {
        if (card.getAttribute('data-status') === status) {
            card.classList.add('highlighted');
        } else {
            card.classList.remove('highlighted');
        }
    });
    
    // Highlight the corresponding chart segment
    d3.selectAll(".arc path")
        .transition()
        .duration(300)
        .attr("opacity", function(d) {
            return d.data.status === status ? 1 : 0.5;
        })
        .attr("transform", function(d) {
            return d.data.status === status ? "scale(1.05)" : "scale(1)";
        });
    
    // Return to normal view after 3 seconds
    setTimeout(() => {
        centerTextP.style.opacity = 0;
        centerTextH2.style.opacity = 0;
        
        setTimeout(() => {
            centerTextP.textContent = 'Total';
            centerTextH2.textContent = totalProperties;
            centerTextP.style.opacity = 1;
            centerTextH2.style.opacity = 1;
        }, 200);
        
        document.querySelectorAll('.stat-card').forEach(card => {
            card.classList.remove('highlighted');
        });
        
        d3.selectAll(".arc path")
            .transition()
            .duration(300)
            .attr("opacity", 1)
            .attr("transform", "scale(1)");
    }, 3000);
}

// Function to update property count when changes occur
function updatePropertyCount(status, newCount) {
    const dataItem = propertyData.find(item => item.status === status);
    if (dataItem) {
        // Store old count for animation
        const oldCount = dataItem.count;
        
        // Update the count
        dataItem.count = newCount;
        
        // Recalculate total
        totalProperties = propertyData.reduce((sum, item) => sum + item.count, 0);
        document.getElementById("total-count").textContent = totalProperties;
        
        // Update the display with animation
        const card = document.getElementById(`${status}-card`);
        if (card) {
            // Animate value change
            animateCountChange(card.querySelector(".stat-value"), oldCount, newCount);
            
            // Update percentage
            const percentElement = card.querySelector(".stat-percentage");
            const newPercentage = `${((newCount / totalProperties) * 100).toFixed(1)}%`;
            percentElement.textContent = newPercentage;
            percentElement.classList.add('changing');
            setTimeout(() => percentElement.classList.remove('changing'), 1000);
        }
        
        // Recreate the chart with animation
        createDonutChart();
        
        // Update all percentages since the total has changed
        updatePercentages();
    }
}

// Helper function to animate count changes
function animateCountChange(element, oldValue, newValue) {
    const duration = 1000; // Animation duration in ms
    const start = performance.now();
    
    requestAnimationFrame(function animate(time) {
        // Calculate elapsed time
        const elapsed = time - start;
        
        // Calculate progress (0 to 1)
        const progress = Math.min(elapsed / duration, 1);
        
        // Calculate current value
        const value = Math.round(oldValue + (newValue - oldValue) * progress);
        
        // Update the element
        element.textContent = value;
        
        // Continue animation if not done
        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    });
}

// Example of how to use the updatePropertyCount function
// Use this when a user updates a property status
// For example, when a property is changed from available to booked:
// updatePropertyCount('available', 89); // Decrease available by 1
// updatePropertyCount('booked', 21);    // Increase booked by 1