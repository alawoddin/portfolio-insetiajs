import { useEffect } from "react"
import { router } from "@inertiajs/react"

const Animation = () => {

  useEffect(() => {

    const initAnimations = () => {

      /*===== MENU SHOW =====*/
      const toggle = document.getElementById('nav-toggle')
      const nav = document.getElementById('nav-menu')

      if (toggle && nav) {
        toggle.onclick = () => {
          nav.classList.toggle('show')
        }
      }

      /*===== REMOVE MENU MOBILE =====*/
      const navLinks = document.querySelectorAll('.nav__link')

      navLinks.forEach(link => {
        (link as HTMLElement).onclick = () => {
          if (nav) nav.classList.remove('show')
        }
      })

      /*===== ACTIVE LINK ON SCROLL =====*/
      const sections = document.querySelectorAll('section[id]')

      const scrollActive = () => {
        const scrollDown = window.scrollY

        sections.forEach(current => {
          const sectionHeight = (current as HTMLElement).offsetHeight
          const sectionTop = (current as HTMLElement).offsetTop - 58
          const sectionId = current.getAttribute('id')

          const sectionsClass = document.querySelector(
            '.nav__menu a[href*=' + sectionId + ']'
          )

          if (sectionsClass) {
            if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
              sectionsClass.classList.add('active-link')
            } else {
              sectionsClass.classList.remove('active-link')
            }
          }
        })
      }

      window.removeEventListener('scroll', scrollActive)
      window.addEventListener('scroll', scrollActive)

      /*===== SCROLL REVEAL =====*/
    
      sr.reveal('.home__data, .about__img, .skills__subtitle, .skills__text')
      sr.reveal('.home__img, .about__subtitle, .about__text, .skills__img', { delay: 400 })
      sr.reveal('.home__social-icon', { interval: 200 })
      sr.reveal('.skills__data, .work__img, .contact__input', { interval: 200 })
    }

    // ✅ Wait for React render
    const timer = setTimeout(initAnimations, 100)

    // ✅ Re-run after Inertia navigation
    const removeListener = router.on('success', () => {
      setTimeout(initAnimations, 100)
    })

    return () => {
      clearTimeout(timer)
      removeListener()   // ✅ VERY IMPORTANT
    }

  }, [])

  return null   // ✅ No UI needed
}

export default Animation
