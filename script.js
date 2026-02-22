// Function to toggle light/dark theme
function changeTheme() {
  document.body.classList.toggle("dark");
}

// Function to add a new skill dynamically
function addSkill() {
  let skillInput = document.getElementById("new-skill");
  let skillValue = skillInput.value.trim();

  if (skillValue !== "") {
    let li = document.createElement("li");
    li.textContent = skillValue;
    document.getElementById("skills-list").appendChild(li);
    skillInput.value = "";
  } else {
    alert("Please enter a skill!");
  }
}
