'use strict'

const nextBtns = document.querySelectorAll('button');
const labImgs = [
    document.querySelector('#labImg1'),
    document.querySelector('#labImg2'),
    document.querySelector('#labImg3')
];

const labs = [
    [
        "../assets/labs/lab1a.png",
        "../assets/labs/lab1b.png",
        "../assets/labs/lab1c.png",
        "../assets/labs/lab2a.png",
        "../assets/labs/lab2b.png",
        "../assets/labs/lab2c.png",
        "../assets/labs/lab2d.png",
        "../assets/labs/lab2e.png"
    ],
    [
        "../assets/labs/lab3a.png",
        "../assets/labs/lab3b.png",
        "../assets/labs/lab3c.png",
        "../assets/labs/lab3d.png",
        "../assets/labs/lab4a.png",
        "../assets/labs/lab4b.png"
    ],
    [
        "../assets/labs/lab5a.png",
        "../assets/labs/lab5b.png",
        "../assets/labs/lab5c.png"
    ]
];

const currentImageIndex = [0, 0, 0];

nextBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        currentImageIndex[index]++;
        if (currentImageIndex[index] >= labs[index].length) {
            currentImageIndex[index] = 0;
        }

        labImgs[index].src = labs[index][currentImageIndex[index]];
    });
});