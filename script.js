// Get form and issue list elements
const issueForm = document.getElementById("issue-form");
const issueList = document.getElementById("issues-list");

// Listen for form submission
issueForm.addEventListener("submit", function(event) {
    event.preventDefault();

    console.log("Form Submitted")

// Read form values
const title = document.getElementById("title").value;
const description = document.getElementById("description").value;
const category = document.getElementById("category").value;
const priority = document.getElementById("priority").value;

// Create issue object

const issue = {
    title: title,
    description: description,
    category: category,
    priority:  priority,
    status: "Open",
}

// Render issue to the page
addIssueToList(issue);

// Reset form
issueForm.reset();
});

// Function to display issue in the list
function addIssueToList(issue) {
    const li = document.createElement("li");
    li.className ="issue-item";

li.innerHTML =`
<h3>${issue.title}</h3>
<p>${issue.description}</p>
<p class="issue.meta">
    Category:${issue.category}|
    Priority:${issue.priority}|
    Status:<span class="status=open">${issue.status}</span>
</p>`;

issueList.appendChild(li);
}
