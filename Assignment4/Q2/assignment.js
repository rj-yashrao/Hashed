function createDiv(width, height, text) {

    const container = document.getElementById('container');


    const newElement = document.createElement('div');


    newElement.style.width = width + "px";
    newElement.style.height = height + "px";


    newElement.innerText = text;


    container.appendChild(newElement);
}


window.createDiv = createDiv;