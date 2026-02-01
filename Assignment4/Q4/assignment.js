// Select elements
const textContainer = document.getElementById('text-container');
const colorBox = document.getElementById('colorbox');
const colorBtn = document.getElementById('colorchange');
const fontSizeSlider = document.getElementById('fontsize');
const italicBtn = document.getElementById('italic');
const underlineBtn = document.getElementById('underline');
const boldBtn = document.getElementById('bold');
const fontList = document.getElementById('list');
const getStyleBtn = document.getElementById('getstyle');
const cssPropsDisplay = document.getElementById('css-props');

// 1. Change Color
colorBtn.addEventListener('click', () => {
    textContainer.style.color = colorBox.value;
});

// 2. Change Font Size
fontSizeSlider.addEventListener('input', () => {
    textContainer.style.fontSize = fontSizeSlider.value + "px";
});

// 3. Toggle Italics
italicBtn.addEventListener('click', () => {
    if (textContainer.style.fontStyle === "italic") {
        textContainer.style.fontStyle = "normal";
    } else {
        textContainer.style.fontStyle = "italic";
    }
});

// 4. Toggle Underline
underlineBtn.addEventListener('click', () => {
    if (textContainer.style.textDecoration === "underline") {
        textContainer.style.textDecoration = "none";
    } else {
        textContainer.style.textDecoration = "underline";
    }
});

// 5. Toggle Bold
boldBtn.addEventListener('click', () => {
    if (textContainer.style.fontWeight === "bold") {
        textContainer.style.fontWeight = "normal";
    } else {
        textContainer.style.fontWeight = "bold";
    }
});

// 6. Change Font Family
fontList.addEventListener('change', () => {
    textContainer.style.fontFamily = fontList.value;
});

// 7. Get Style Function
getStyleBtn.addEventListener('click', () => {
    const color = textContainer.style.color || "black";
    const fontSize = textContainer.style.fontSize || "55px";
    const fontStyle = textContainer.style.fontStyle || "normal";
    const textDecoration = textContainer.style.textDecoration || "none";
    const fontWeight = textContainer.style.fontWeight || "normal";
    const fontFamily = textContainer.style.fontFamily || "sans-serif";

    const cssString = `color: ${color}; font-size: ${fontSize}; font-style: ${fontStyle}; text-decoration: ${textDecoration}; font-weight: ${fontWeight}; font-family: ${fontFamily};`;
    
    cssPropsDisplay.innerText = cssString;
});