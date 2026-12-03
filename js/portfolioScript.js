//Changes the color of the element (link) to light blue
function changeColor(element)
{
    element.style.color="#60A5FA";
}

//resets the color of the element (link) to grey
function resetColor(element)
{
    element.style.color="#C0C0C0";
}

//if menue is showing, hide it or vice versa
function toggleMenu() {
    let menu = document.getElementById("nav-menu");

    if (menu.style.display === "flex") {
        menu.style.display = "none";
    } else {
        menu.style.display = "flex";
    }
}