
const heroImage =
  document.querySelector('.hero img')

const heroTitle =
  document.querySelector('.content h1')

const heroDescription =
  document.querySelector('.content p')

const thumbs =
  document.querySelectorAll('.thumb')

thumbs.forEach((thumb) => {

  thumb.addEventListener('click', () => {

    document
      .querySelector('.thumb.active')
      ?.classList.remove('active')

    thumb.classList.add('active')

    const image =
      thumb.dataset.image

    const title =
      thumb.dataset.title

    const description =
      thumb.dataset.description

    heroImage.style.opacity = 0

    setTimeout(() => {

      heroImage.src = image

      heroTitle.textContent = title

      heroDescription.textContent = description

      heroImage.style.opacity = 1

    }, 250)
  })
})

const hero =
  document.querySelector('.hero')

document.addEventListener('mousemove', (e) => {

  const x =
    (window.innerWidth / 2 - e.clientX) / 50

  const y =
    (window.innerHeight / 2 - e.clientY) / 50

  hero.style.transform =
    `rotateY(${x}deg) rotateX(${-y}deg)`
})

