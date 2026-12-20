
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Mobile navigation
menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Close menu after clicking a link
document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
  });
});

// Student search
const searchInput = document.getElementById("studentSearch");
const students = document.querySelectorAll("#studentList tr");

searchInput.addEventListener("input", () => {
  const searchValue = searchInput.value.toLowerCase();

  students.forEach(student => {
    const studentName = student.cells[0].textContent.toLowerCase();

    student.style.display = studentName.includes(searchValue)
      ? ""
      : "none";
  });
});

// Student login demo
document.getElementById("loginBtn").addEventListener("click", () => {
  alert("Student Login Portal\nLogin functionality will be available soon!");
});

// Smooth navigation active state
document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll("#navLinks a").forEach(item => {
      item.classList.remove("active");
    });

    link.classList.add("active");
  });
});
