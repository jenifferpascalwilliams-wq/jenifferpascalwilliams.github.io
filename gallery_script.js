const imageGallery=[
"https://food-guide.canada.ca/sites/default/files/2024-02/Baking.jpg",
"https://churchplants.b-cdn.net/wp-content/uploads/2021/06/7.19_baking-vs-cooking.jpg",
"https://www.jessicagavin.com/wp-content/uploads/2017/11/vanilla-shortbread-cookies-on-tray.jpg"
];

const imageElement = document.getElementById('gallery-image');
const prevbotton = document.getElementById('prev-btn');
const nextbutton = document.getElementById('next-btn');

let currentImageIndex = 0;

function updateImage() {
    imageElement.src = imageGallery[currentImageIndex];
}
updateImage();

nextbutton,addEventListener('click', function() {
    currentImageIndex = (currentImageIndex + 1)% imageGallery.length;
    updateImage();
});

prevbotton,addEventListener('click', function() {
    currentImageIndex = (currentImageIndex + 1)% imageGallery.length;
    updateImage();
});