function swapTheme() {
  const mainDiv = document.getElementById('app');

  const themeBtn = document.getElementById('swap');

  if (mainDiv.className === "day" ) { 
    mainDiv.className= "night";
    themeBtn.className ="button_night";

  } else {
      mainDiv.className= "day";
      themeBtn.className ="button_day";
  }
}