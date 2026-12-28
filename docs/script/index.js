// let splide = new Splide('.splide', {
//   type: 'loop',
//   perPage: 3,
//   focus: 'center',
//   autoplay: true,
// })

// splide.mount()

const filterBtn = document.querySelectorAll(".filter-btn")
const cards = document.querySelectorAll(".pr-card")

filterBtn.forEach(filter => {
    filter.addEventListener("click", () => {
        let selectFilter = filter.dataset.filter
        cards.forEach(card => {
            let selectCategory = card.dataset.category

            if (selectFilter === selectCategory || selectFilter === "all") {
                card.classList.remove("hide")
            } else {
                card.classList.add("hide")
            }

        })

        filterBtn.forEach(btn => {
            btn.classList.remove("active")
        })
        filter.classList.add("active")
    })
})