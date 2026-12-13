// Get the users container
const usersContainer = document.getElementById("users-container");

// Function to fetch users from the API
async function getUsers() {
    try {
        // Fetch data from GoRest API
        const response = await fetch("https://gorest.co.in/public/v2/users");

        // Check if the request was successful
        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        // Convert response to JSON
        const users = await response.json();

        // Display users
        displayUsers(users);

    } catch (error) {
        usersContainer.textContent = "Error loading users. Please try again.";
        console.error(error);
    }
}

// Function to display users
function displayUsers(users) {
    usersContainer.innerHTML = "";

    users.forEach(user => {

        // Create a user block
        const userCard = document.createElement("div");

        // Add classes depending on user status
        userCard.classList.add("user-card", user.status);

        // Display user's name
        userCard.textContent = user.name;

        // Add user block to the page
        usersContainer.appendChild(userCard);
    });
}

// Call the function
getUsers();
