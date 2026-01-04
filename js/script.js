document.getElementById("downloadCV").addEventListener("click", function () {
  const link = document.createElement("a");
  link.href = "img/Resume.png"; // put your CV here
  link.download = "Resume.png";
  link.click();
});
