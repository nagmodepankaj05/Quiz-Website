// ✅ Disable Right Click
document.addEventListener("contextmenu", function(e){
  e.preventDefault();
});

// ✅ Disable Text Selection
document.addEventListener("selectstart", function(e){
  e.preventDefault();
});

// ✅ Disable Dragging
document.addEventListener("dragstart", function(e){
  e.preventDefault();
});

function ScrollCode() {
  window.scrollTo(0, 150);
}
function ScrollGk() {
  window.scrollTo(0, 500);
}
function ScrollGeo() {
  window.scrollTo(0, 900);
}
function ScrollSports() {
  window.scrollTo(0, 1300);
}
function ScrollHistory() {
  window.scrollTo(0, 1700);
}
function ScrollHome() {
  window.scrollTo(0, 0);
}
fetch("get-categories.php")
  .then(res => res.json())
  .then(data => {
    let categoryBar = document.getElementById("categoryBar");
    categoryBar.innerHTML = "";

    data.forEach(cat => {
      let btn = document.createElement("button");
      btn.className = "category-btn";
      btn.innerHTML = `<span class="icon">${cat.icon}</span> ${cat.name}`;
      
      btn.onclick = () => {
        window.location.href = `quiz.html?category=${cat.name}`;
      };

      categoryBar.appendChild(btn);
    });
  });

document.querySelectorAll('.category-btn').forEach(button => {
    button.addEventListener('click', function () {
        const targetId = this.getAttribute('data-target');
        const targetSection = document.getElementById(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});