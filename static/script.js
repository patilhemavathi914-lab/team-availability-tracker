
const membersContainer = document.getElementById("membersContainer");
const availableCount = document.getElementById("availableCount");
const errorMessage = document.getElementById("errorMessage");

let members = [];

// Load members from database
async function loadMembers() {
    try {
        const response = await fetch("/members");

        if (!response.ok) {
            throw new Error("Unable to load members");
        }

        members = await response.json();
        renderMembers();

    } catch (error) {
        errorMessage.textContent = "Failed to load team members.";
    }
}

// Display member cards
function renderMembers() {
    membersContainer.innerHTML = "";

    const count = members.filter(member => member.available === 1).length;
    availableCount.textContent = count;

    members.forEach(member => {
        const isAvailable = member.available === 1;

        const card = document.createElement("div");
        card.className = `member-card ${isAvailable ? "available" : ""}`;

        const info = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = member.name;

        const role = document.createElement("p");
        role.textContent = member.role;

        const status = document.createElement("div");
        status.className = "status";
        status.textContent = isAvailable ? "Available" : "Not Available";

        info.append(name, role, status);

        const toggle = document.createElement("input");
        toggle.type = "checkbox";
        toggle.className = "toggle";
        toggle.checked = isAvailable;
        toggle.setAttribute("aria-label", `Availability for ${member.name}`);

        toggle.addEventListener("change", () => {
            updateAvailability(member, toggle, card, status);
        });

        card.append(info, toggle);
        membersContainer.appendChild(card);
    });
}

// Update availability in database
async function updateAvailability(member, toggle, card, status) {
    const newAvailability = toggle.checked;

    // Keep old state until server confirms
    toggle.checked = !newAvailability;
    toggle.disabled = true;
    errorMessage.textContent = "";

    try {
        const response = await fetch(`/members/${member.id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                available: newAvailability
            })
        });

        if (!response.ok) {
            throw new Error("Update failed");
        }

        const updatedMember = await response.json();

        // Change UI only after server confirmation
        member.available = updatedMember.available;
        toggle.checked = member.available === 1;

        card.classList.toggle("available", toggle.checked);

        status.textContent = toggle.checked
            ? "Available"
            : "Not Available";

        const count = members.filter(m => m.available === 1).length;
        availableCount.textContent = count;

    } catch (error) {
        toggle.checked = !newAvailability;
        errorMessage.textContent =
            "Unable to update availability. Please try again.";
    } finally {
        toggle.disabled = false;
    }
}

// Start application
loadMembers();
