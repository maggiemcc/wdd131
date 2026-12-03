const bikes = [
    {
        name: "Ducati Panigale",
        company: "Ducati",
        image: "images/ducati-panigale.webp",
        price: "$27,000"
    },
    {
        name: "Harley-Davidson CVO Breakout",
        company: "Harley-Davidson",
        image: "images/cvo-hd.webp",
        price: "$18,000"
    },
    {
        name: "Honda CB400N",
        company: "Honda",
        image: "images/honda-cb400n.webp",
        price: "$7,000"
    },
    {
        name: "Honda CB350",
        company: "Honda",
        image: "images/honda-cb350.webp",
        price: "$8,000"
    },
    {
        name: "Honda CBR500R",
        company: "Honda",
        image: "images/honda-cbr500r.webp",
        price: "$6,000"
    },
    {
        name: "Ducati Scrambler",
        company: "Ducati",
        image: "images/ducati-scrambler.webp",
        price: "$10,000"
    },
    {
        name: "Yamaha MT15",
        company: "Yamaha",
        image: "images/yamaha-mt15.webp",
        price: "$5,000"
    },
    {
        name: "Yamaha R6",
        company: "Yamaha",
        image: "images/yamaha-r6.webp",
        price: "$13,000"
    }
];


let bikeGrid = document.querySelector(".motorcycles-container");
let activeBikes = document.querySelector("#active-bikes");


function createBikeCards(chosenbikes) {
    bikeGrid.innerHTML = "";

    chosenbikes.forEach(bike => {
        let card = document.createElement("section");
        card.innerHTML = `
        <div class="card-info">
        <h3>${bike.name}</h3>
        <p><span>company:</span> ${bike.company}<p>
        <p><span>price:</span> ${bike.price}</p>
        </div>
        <img src="${bike.image}" alt="${bike.name}" loading="lazy">
        `;

        bikeGrid.appendChild(card);
    });
}

createBikeCards(bikes);

// Filter Bikes by Company
document.querySelector("#all").addEventListener('click', () => {
    activeBikes.textContent = "";
    createBikeCards(bikes);
});

document.querySelector("#yamaha").addEventListener('click', () => {
    activeBikes.textContent = "Yamaha ";
    let yamahaBikes = bikes.filter(bike => bike.company === "Yamaha");
    createBikeCards(yamahaBikes);
});

document.querySelector("#ducati").addEventListener('click', () => {
    activeBikes.textContent = "Ducati ";
    let ducatiBikes = bikes.filter(bike => bike.company === "Ducati");
    createBikeCards(ducatiBikes);
});

document.querySelector("#harley-davidson").addEventListener('click', () => {
    activeBikes.textContent = "Harley-Davidson ";
    let harleyBikes = bikes.filter(bike => bike.company === "Harley-Davidson");
    createBikeCards(harleyBikes);
});

document.querySelector("#honda").addEventListener('click', () => {
    activeBikes.textContent = "Honda ";
    let hondaBikes = bikes.filter(bike => bike.company === "Honda");
    createBikeCards(hondaBikes);
});