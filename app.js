const menuButton = document.getElementById("menuButton");
const navMenu = document.getElementById("navigation");
const menuIcon = menuButton.querySelector("img");

menuIcon.addEventListener("click", () => {
  console.log("menu btn clicked");
  navMenu.classList.toggle("active");
  if (navMenu.classList.contains("active")) {
    menuIcon.src = "../images/icon-close.svg";
  } else {
    menuIcon.src = "../images/icon-menu.svg";
  }
});

//////////////////////////////////////////////////////////////////

//Product Images Array of Obj

let productImagesArr = [
  {
    id: 1,
    thumbImg: "./images/image-product-1-thumbnail.jpg",
    largeImg: "./images/image-product-1.jpg",
  },
  {
    id: 2,
    thumbImg: "./images/image-product-2-thumbnail.jpg",
    largeImg: "./images/image-product-2.jpg",
  },
  {
    id: 3,
    thumbImg: "./images/image-product-3-thumbnail.jpg",
    largeImg: "./images/image-product-3.jpg",
  },
  {
    id: 4,
    thumbImg: "./images/image-product-4-thumbnail.jpg",
    largeImg: "./images/image-product-4.jpg",
  },
];

// image change
const arrowButtons = document.querySelectorAll(".arrow-button");
const displayedImage = document.getElementById("displayedImage");
const displayedImageModal = document.getElementById("displayedImageModal");
let thumbnails = document.querySelectorAll(".thumbnail");

let lightbox = document.querySelector(".modal");
let lightboxThumbnails = lightbox.querySelectorAll(".thumbnail-lightbox");
let closeLightbox = document.getElementById("closeLightbox");
displayedImage.addEventListener("click", () => {
  const viewportWidth = window.innerWidth;
  if (viewportWidth >= 720) {
    console.log(viewportWidth, "open lightbox");
    lightbox.classList.toggle("active");
  }
});

closeLightbox.addEventListener("click", () => {
  lightbox.classList.toggle("active");
});

function updateProductImage() {
  
}

function displayAsLargeImage(index) {
  //   console.log(index);
  displayedImage.src = productImagesArr[index].largeImg;
  displayedImageModal.src = productImagesArr[index].largeImg;
}

thumbnails.forEach((x, index) => {
  x.addEventListener("click", () => {
    displayAsLargeImage(index);
  });
});

lightboxThumbnails.forEach((x, index) => {
  x.addEventListener("click", () => {
    displayAsLargeImage(index);
  });
});

// console.log(currentIndex);

// arrows
arrowButtons.forEach((arrowButton) => {
  arrowButton.addEventListener("click", () => {
    let a = scroll(arrowButton.value);
  });
});

function scroll(direction) {
  console.log(direction);
}
