const search = document.querySelector('[role="search"]');
const input = search.querySelector("input");
const projects = [...document.querySelectorAll("#records article")];
const empty = document.querySelector("#empty");

function filterProjects() {
  const terms = input.value.trim().toLowerCase().split(/\s+/);
  let count = 0;

  for (const project of projects) {
    const text = project.textContent.toLowerCase();
    project.hidden = !terms.every((term) => text.includes(term));
    if (!project.hidden) count++;
  }

  search.querySelector("output").textContent = `${count} of ${projects.length}`;
  empty.hidden = count > 0;
}

search.addEventListener("submit", (event) => event.preventDefault());
input.addEventListener("input", filterProjects);
empty.querySelector("button").addEventListener("click", () => {
  input.value = "";
  filterProjects();
  input.focus();
});
window.addEventListener("pageshow", filterProjects);
filterProjects();
search.hidden = false;
