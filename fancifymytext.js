// Bigger! Button call
function makeTextBigger() 
{
  const textArea = document.getElementById("text-input");
  textArea.style.fontSize = "24pt";
  
  // Display an action alert upon pressing Bigger! button
  alert("Hello, World!");
}

// Called when Radio Buttons change
function updateStyle() 
{
  const textArea = document.getElementById("text-input");
  const fancyRadio = document.getElementById("fancy-radio");
  const boringRadio = document.getElementById("boring-radio");

  if (fancyRadio.checked) 
  {
    textArea.style.fontWeight = "bold";
    textArea.style.color = "blue";
    textArea.style.textDecoration = "underline";
  } 
  else if (boringRadio.checked) 
  {
    textArea.style.fontWeight = "normal";
    textArea.style.color = "black";
    textArea.style.textDecoration = "none";
  }
}

// Moo Button
function mooify() 
{
  const textArea = document.getElementById("text-input");
  let text = textArea.value;

  // Change all text to uppercase
  text = text.toUpperCase();

  // 2. Add "-MOO" to the last word of each sentence
  // Senetences are defined to split at "." if none, just add -MOO to the end
  let sentences = text.split(".");

  for (let i = 0; i < sentences.length; i++) 
  {
    let sentence = sentences[i].trim();
    if (sentence.length > 0) 
    {
      let words = sentence.split(" ");
      words[words.length - 1] = words[words.length - 1] + "-MOO";
      sentences[i] = words.join(" ");
    }
  }

  // Rejoin the sentences
  text = sentences.join(". ");
  textArea.value = text;
}
