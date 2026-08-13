// ================= PAGE NAVIGATION =================

function showPage(pageId) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ================= PARKING DETAILS =================

let selectedParking = {
    name: "Town Hall Parking",
    slots: 12,
    price: 10
};


function openDetails(name, slots, price) {

    selectedParking.name = name;
    selectedParking.slots = slots;
    selectedParking.price = price;

    document.getElementById("detailName").textContent = name;

    document.getElementById("detailSlots").textContent = slots;

    document.getElementById("detailPrice").textContent = price;

    document.getElementById("bookingLocation").value = name;

    showPage("details");
}


// ================= BOOKING =================

function openBooking() {

    document.getElementById("bookingLocation").value =
        selectedParking.name;

    document.getElementById("totalPrice").textContent =
        "₹" + selectedParking.price;

    showPage("booking");
}


// ================= DURATION PRICE =================

document.addEventListener("DOMContentLoaded", function () {

    const duration = document.getElementById("duration");

    if (duration) {

        duration.addEventListener("change", function () {

            const hours = Number(this.value);

            const total =
                selectedParking.price * hours;

            document.getElementById("totalPrice").textContent =
                "₹" + total;
        });
    }

});


// ================= CONFIRM BOOKING =================

function confirmBooking() {

    const vehicle =
        document.getElementById("vehicleNumber").value.trim();

    const duration =
        document.getElementById("duration").value;

    if (vehicle === "") {

        alert("Please enter your vehicle number.");

        return;
    }


    const amount =
        selectedParking.price * Number(duration);


    document.getElementById("confirmLocation").textContent =
        selectedParking.name;

    document.getElementById("confirmVehicle").textContent =
        vehicle;

    document.getElementById("confirmDuration").textContent =
        duration + " Hour" + (duration > 1 ? "s" : "");

    document.getElementById("confirmAmount").textContent =
        "₹" + amount;


    showPage("confirmation");

}


// ================= NAVIGATION =================

function navigateUser() {

    alert(
        "Navigation started!\n\n" +
        "Destination: " +
        selectedParking.name
    );

}


// ================= SEARCH =================

function searchParking() {

    const search =
        document.getElementById("searchInput").value.trim();

    if (search === "") {

        alert("Please enter a location.");

        return;
    }

    alert(
        "Searching for parking near: " +
        search
    );

    showPage("parking");

}