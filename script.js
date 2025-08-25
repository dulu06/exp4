// Select the main image element
const mainImage = document.getElementById("mainImage");

// Select all thumbnails
const thumbnails = document.querySelectorAll(".thumb");

// Add click event for each thumbnail
thumbnails.forEach(thumbnail => {
  thumbnail.addEventListener("click", () => {
    // Change the main image src to clicked thumbnail src
    mainImage.src = thumbnail.src;
  });
});
