// Google Maps + SOS Button Logic

// On dashboard, show map with current location and handle SOS
document.addEventListener("DOMContentLoaded", function() {
    if (document.getElementById("map")) {
        // Map
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(showMap, handleError);
        } else {
            document.getElementById("map").innerText = "Geolocation not supported.";
        }

        // SOS Button
        document.getElementById("sosButton").addEventListener("click", function() {
            if (window.currentLatLng) {
                sendSOS(window.currentLatLng.lat, window.currentLatLng.lng);
            } else {
                alert("Location not found! Please allow location access.");
            }
        });
    }
});

function showMap(position) {
    const lat = position.coords.latitude, lng = position.coords.longitude;
    window.currentLatLng = { lat, lng };
    const map = new google.maps.Map(document.getElementById('map'), {
        center: { lat, lng },
        zoom: 16
    });
    new google.maps.Marker({ position: { lat, lng }, map: map });
    // Optional: Check zone from backend, display status
    fetch(`/api/zones?lat=${lat}&lng=${lng}`)
        .then(res => res.json())
        .then(zones => {
            const zoneDiv = document.getElementById("zoneStatus");
            let status = "safe";
            zones.forEach(z => {
                // Simple range match for demo
                if (Math.abs(z.lat - lat) < 0.01 && Math.abs(z.lng - lng) < 0.01) {
                    status = z.status;
                }
            });
            zoneDiv.innerText = `Zone: ${status.toUpperCase()}`;
            zoneDiv.className = `zone-indicator ${status}`;
        });
}

function handleError(err) {
    document.getElementById("map").innerText = "Unable to access location.";
}

function sendSOS(lat, lng) {
    const email = localStorage.getItem("userEmail");
    if (!email) {
        alert("Not logged in!");
        return;
    }
    fetch("/api/alert/trigger", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `email=${encodeURIComponent(email)}&lat=${lat}&lng=${lng}`
    })
    .then(res => res.text())
    .then(msg => alert(msg));
}