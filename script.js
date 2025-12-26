document.addEventListener('DOMContentLoaded', function () {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains("stagger-item")) {
                    const staggerItems = entry.target.parentElement.querySelectorAll(".stagger-item");
                    staggerItems.forEach((item, index) => {
                        setTimeout(() => {
                            item.classList.add("animate");
                            if (item.classList.contains("stat-item")) {
                                animateCounter(item);
                            }
                        }, index * 200);
                    });
                } else {
                    entry.target.classList.add("animate");
                    if (entry.target.classList.contains("stats")) {
                        const statItems = entry.target.querySelectorAll(".stat-item");
                        statItems.forEach((item, index) => {
                            setTimeout(() => {
                                animateCounter(item);
                            }, index * 200);
                        });
                    }
                }
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll(".slide-left, .slide-right, .scale-up, .fade-in, .animate-on-scroll").forEach((el) => {
        observer.observe(el);
    });

    function createParticles() {
        const particlesContainer = document.querySelector(".particles");
        const particleCount = 50;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement("div");
            particle.classList.add("particle");
            particle.style.left = Math.random() * 100 + "%";
            particle.style.animationDelay = Math.random() * 15 + "s";
            particle.style.animationDuration = Math.random() * 10 + 10 + "s";
            particlesContainer.appendChild(particle);
        }
    }

    function animateCounter(statItem) {
        const numberElement = statItem.querySelector(".stat-number");
        const currentText = numberElement.textContent;

        let targetValue = 0;
        let suffix = "";

        if (currentText.includes("M+")) {
            const value = parseFloat(currentText.replace("M+", ""));
            targetValue = value * 1000000;
            suffix = "+";
        } else if (currentText.includes("%")) {
            targetValue = parseFloat(currentText.replace("%", ""));
            suffix = "%";
        } else if (currentText.includes("Gbps")) {
            targetValue = parseInt(currentText.replace("Gbps", ""));
            suffix = "Gbps";
        } else if (currentText === "24/7") {
            return;
        }

        if (targetValue > 0) {
            let startValue = 0;
            const duration = 1000;
            const startTime = Date.now();

            const formatNumber = (num) => {
                if (suffix === "+") {
                    if (num >= 1000000) {
                        return (num / 1000000).toFixed(1) + "M" + suffix;
                    }
                    return num.toLocaleString() + suffix;
                }
                if (suffix === "Gbps") {
                    return Math.round(num) + suffix;
                }
                if (suffix === "%") {
                    return num.toFixed(1) + suffix;
                }
                return num + suffix;
            };

            const animate = () => {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / duration, 1);

                const easeProgress = 1 - Math.pow(1 - progress, 3);
                const currentValue = startValue + (targetValue - startValue) * easeProgress;

                numberElement.textContent = formatNumber(currentValue);

                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    numberElement.textContent = formatNumber(targetValue);
                }
            };

            animate();
        }
    }

    createParticles();

    window.addEventListener('scroll', function () {
        const scrollIndicator = document.querySelector('.scroll-progress');
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        scrollIndicator.style.width = scrolled + '%';
    });
});