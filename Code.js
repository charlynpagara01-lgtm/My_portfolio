// Wait for the page to fully load
document.addEventListener("DOMContentLoaded", function () {

    // Get all navigation links
    const navLinks = document.querySelectorAll("nav ul li a");

    // Smooth scrolling when clicking navigation links
    navLinks.forEach(function(link) {

        link.addEventListener("click", function(e) {

            e.preventDefault(); // stop default jump behavior

            const targetId = this.getAttribute("href").substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: "smooth"
                });
            }

        });

    });

    // Highlight navigation link when scrolling
    const sections = document.querySelectorAll("section");

    window.addEventListener("scroll", function () {

        let scrollPosition = window.scrollY + 120; // offset for nav bar

        sections.forEach(function(section) {

            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute("id");

            if (
                scrollPosition >= sectionTop &&
                scrollPosition < sectionTop + sectionHeight
            ) {

                // remove active class from all links
                navLinks.forEach(function(link) {
                    link.classList.remove("active");
                });

                // add active class to the correct link
                const activeLink = document.querySelector(
                    `nav ul li a[href="#${sectionId}"]`
                );

                if (activeLink) {
                    activeLink.classList.add("active");
                }

            }

        });

    });

});