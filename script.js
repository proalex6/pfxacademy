// PFX Academy - Interactive Elements

document.addEventListener('DOMContentLoaded', function() {

    // ===== PHASE DETECTION & SWITCHING =====
    function initializePhaseSystem() {
        const PHASE_KEY = 'pfxCoursePhase';
        const launchDate = new Date('2026-04-09').getTime();
        const currentTime = Date.now();
        const daysPassed = Math.floor((currentTime - launchDate) / (1000 * 60 * 60 * 24));
        
        // Phase 1: Days 0-6 (Enrollment) | Phase 2: Day 7+ (Cohort In Progress)
        const isPhase2 = daysPassed >= 7;
        
        if (isPhase2) {
            switchToCohortPhase();
        } else {
            switchToEnrollmentPhase();
        }
    }

    function switchToEnrollmentPhase() {
        // Show disclosure timer, pricing, mentorship
        const discountSection = document.querySelector('.logo-cta');
        const mentorshipSection = document.querySelector('.mentorship');
        const cohortPhase = document.getElementById('cohortPhase');
        const finalCTA = document.querySelector('.final-cta');
        
        if (discountSection) discountSection.style.display = 'block';
        if (mentorshipSection) mentorshipSection.style.display = 'block';
        if (cohortPhase) cohortPhase.style.display = 'none';
        if (finalCTA) finalCTA.style.display = 'block';
        
        // Update hello bar
        const helloBarText = document.getElementById('helloBarText');
        if (helloBarText) helloBarText.textContent = '📈 Limited Enrollment – PFX Academy 1.0';
    }

    function switchToCohortPhase() {
        // Hide enrollment, show cohort phase
        const discountSection = document.querySelector('.logo-cta');
        const mentorshipSection = document.querySelector('.mentorship');
        const cohortPhase = document.getElementById('cohortPhase');
        const finalCTA = document.querySelector('.final-cta');
        
        if (discountSection) discountSection.style.display = 'none';
        if (mentorshipSection) mentorshipSection.style.display = 'none';
        if (cohortPhase) cohortPhase.style.display = 'block';
        if (finalCTA) finalCTA.style.display = 'none';
        
        // Update footer
        const footerEnrollment = document.getElementById('footerEnrollment');
        const footerSocial = document.getElementById('footerSocial');
        if (footerEnrollment) footerEnrollment.style.display = 'none';
        if (footerSocial) footerSocial.style.display = 'block';
        
        // Update hello bar
        const helloBarText = document.getElementById('helloBarText');
        if (helloBarText) helloBarText.textContent = '🎯 PFX1.0 Cohort in Progress – Next Intake Coming Soon';
    }

    // Initialize phase system
    initializePhaseSystem();

    // Discount countdown timer
    function startDiscountTimer() {
        const DISCOUNT_START_KEY = 'pfxDiscountStart';
        const defaultStart = Date.now();
        let discountStart = localStorage.getItem(DISCOUNT_START_KEY);

        if (!discountStart) {
            discountStart = defaultStart.toString();
            localStorage.setItem(DISCOUNT_START_KEY, discountStart);
        }

        const discountEndDate = new Date(parseInt(discountStart, 10) + 7 * 24 * 60 * 60 * 1000);
        const priceOriginal = document.querySelector('.price-original');
        const priceDiscounted = document.querySelector('.price-discounted');
        const timerHeading = document.querySelector('.discount-timer h3');
        const urgencyText = document.querySelector('.urgency-text');
        const mentorshipCurrent = document.querySelector('.mentorship-price-current');
        const mentorshipWas = document.querySelector('.mentorship-price-was');

        const groupPayBtn = document.getElementById('groupPayBtn');
    const privatePayBtn = document.getElementById('privatePayBtn');

    function updateButtonLabels() {
        if (groupPayBtn) {
            const groupPrice = priceDiscounted && window.getComputedStyle(priceDiscounted).display !== 'none'
                ? priceDiscounted.textContent
                : priceOriginal.textContent;
            groupPayBtn.textContent = `Join PFX 1.0 - ${groupPrice}`;
        }

        if (privatePayBtn && mentorshipCurrent) {
            privatePayBtn.textContent = `Private Class - ${mentorshipCurrent.textContent}`;
        }
    }

    function applyActiveDiscount() {
        if (priceOriginal) {
            priceOriginal.textContent = '$20';
            priceOriginal.style.textDecoration = 'line-through';
            priceOriginal.style.color = '#888888';
        }
        if (priceDiscounted) {
            priceDiscounted.textContent = '$10';
            priceDiscounted.style.display = 'inline-block';
        }
        if (timerHeading) {
            timerHeading.textContent = '⏰ Special Discount Ends In:';
        }
        if (urgencyText) {
            urgencyText.textContent = "Don't miss out on this limited-time offer!";
        }
        if (mentorshipCurrent) {
            mentorshipCurrent.textContent = '$30';
        }
        if (mentorshipWas) {
            mentorshipWas.textContent = 'was $50';
            mentorshipWas.style.display = 'inline-block';
        }
        updateButtonLabels();
    }

    function applyExpiredPricing() {
        if (priceOriginal) {
            priceOriginal.textContent = '$20';
            priceOriginal.style.textDecoration = 'none';
            priceOriginal.style.color = '#10b981';
        }
        if (priceDiscounted) {
            priceDiscounted.style.display = 'none';
        }
        if (timerHeading) {
            timerHeading.textContent = '⏰ Discount Expired';
        }
        if (urgencyText) {
            urgencyText.textContent = 'Regular price: $20';
        }
        if (mentorshipCurrent) {
            mentorshipCurrent.textContent = '$50';
        }
        if (mentorshipWas) {
            mentorshipWas.style.display = 'none';
        }
        updateButtonLabels();
    }

    function updateTimer() {
        const now = Date.now();
        const distance = discountEndDate.getTime() - now;

        if (distance > 0) {
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            if (timerHeading) {
                timerHeading.textContent = '⏰ Special Discount Ends In:';
            }
            if (urgencyText) {
                urgencyText.textContent = "Don't miss out on this limited-time offer!";
            }

            document.getElementById('days').textContent = days.toString().padStart(2, '0');
            document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
            document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
            document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');

            applyActiveDiscount();
        } else {
            applyExpiredPricing();
            clearInterval(timerInterval);
        }
    }

        let timerInterval;
        updateTimer();
        timerInterval = setInterval(updateTimer, 1000);
    }

    function parseDollarAmount(text) {
        return Math.round(parseFloat(text.replace(/[^0-9.]/g, '')) * 100);
    }

    window.payGroup = function() {
        const priceDiscounted = document.querySelector('.price-discounted');
        const priceOriginal = document.querySelector('.price-original');
        let priceText = '$20';

        if (priceDiscounted && window.getComputedStyle(priceDiscounted).display !== 'none') {
            priceText = priceDiscounted.textContent;
        } else if (priceOriginal) {
            priceText = priceOriginal.textContent;
        }

        const handler = PaystackPop.setup({
            key: 'YOUR_PUBLIC_KEY',
            email: 'customer@email.com',
            amount: parseDollarAmount(priceText),
            currency: 'USD',
            callback: function(response) {
                window.location = 'success.html';
            }
        });
        handler.openIframe();
    };

    window.payPrivate = function() {
        const mentorshipCurrent = document.querySelector('.mentorship-price-current');
        let priceText = '$30';

        if (mentorshipCurrent) {
            priceText = mentorshipCurrent.textContent;
        }

        const handler = PaystackPop.setup({
            key: 'YOUR_PUBLIC_KEY',
            email: 'customer@email.com',
            amount: parseDollarAmount(priceText),
            currency: 'USD',
            callback: function(response) {
                window.location = 'private-success.html';
            }
        });
        handler.openIframe();
    };

    // Smooth scroll for CTA buttons
    function addSmoothScroll() {
        const ctaButtons = document.querySelectorAll('.cta-btn');
        ctaButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                // Only prevent default if it's a placeholder link
                if (this.getAttribute('href') === '#') {
                    e.preventDefault();
                    // Could scroll to a specific section, e.g., enrollment form if added later
                    console.log('CTA clicked - implement enrollment logic here');
                }
            });
        });
    }

    // Add hover effects to stats numbers
    function animateStats() {
        const statNumbers = document.querySelectorAll('.stat-number');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'countUp 2s ease-out';
                }
            });
        }, { threshold: 0.5 });

        statNumbers.forEach(stat => {
            observer.observe(stat);
        });
    }

    // Add floating animation to product boxes
    function floatProductBoxes() {
        const productBoxes = document.querySelectorAll('.product-box');
        productBoxes.forEach((box, index) => {
            setTimeout(() => {
                box.style.animation = `float 3s ease-in-out infinite`;
                box.style.animationDelay = `${index * 0.2}s`;
            }, 1000);
        });
    }

    // Advanced GSAP Animations (if GSAP is loaded)
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Enhanced scroll-triggered reveal animations
        gsap.utils.toArray('.product-box').forEach((box, i) => {
            gsap.from(box, {
                scrollTrigger: {
                    trigger: box,
                    start: "top bottom-=100",
                    toggleActions: "play none none reverse"
                },
                duration: 0.8,
                y: 50,
                opacity: 0,
                delay: i * 0.2,
                ease: "power2.out"
            });
        });

        // Animate features section
        gsap.from('.features h3', {
            scrollTrigger: {
                trigger: '.features',
                start: "top bottom-=100"
            },
            duration: 1,
            y: 30,
            opacity: 0,
            ease: "power2.out"
        });

        // Pulsing effect for main CTA buttons
        gsap.to('.cta-btn.primary, .cta-btn.success', {
            boxShadow: "0 0 30px rgba(168, 85, 247, 0.8)",
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

    } else {
        // Fallback floating particles for browsers without GSAP
        function createSimpleFloatingParticles() {
            const particleCount = 10;

            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'floating-particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 15 + 's';
                particle.style.animationDuration = (15 + Math.random() * 10) + 's';
                document.body.appendChild(particle);

                // Remove and recreate particle after animation
                setTimeout(() => {
                    particle.remove();
                    createSimpleFloatingParticles();
                }, (15 + Math.random() * 10) * 1000);
            }
        }

        setTimeout(createSimpleFloatingParticles, 2000);
    }

    // Initialize all functions
    startDiscountTimer();
    addSmoothScroll();
    animateStats();
    floatProductBoxes();

    // Waitlist Form Handler
    const waitlistForm = document.getElementById('waitlistForm');
    if (waitlistForm) {
        waitlistForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const whatsapp = this.querySelector('input[type="tel"]').value;
            
            // Store waitlist data (replace with actual API call in production)
            const waitlistData = {
                name: name,
                email: email,
                whatsapp: whatsapp,
                timestamp: new Date().toISOString()
            };
            
            // Simulate API call
            setTimeout(() => {
                const button = this.querySelector('button[type="submit"]');
                const originalText = button.textContent;
                button.textContent = '✓ Added to Waitlist!';
                button.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                
                this.style.display = 'none';
                
                const successMsg = document.createElement('div');
                successMsg.style.cssText = `
                    background: rgba(16, 185, 129, 0.1);
                    border: 2px solid #10b981;
                    border-radius: 15px;
                    padding: 30px;
                    text-align: center;
                    margin-top: 20px;
                `;
                successMsg.innerHTML = `
                    <h3 style="color: #10b981; margin-bottom: 10px;">🎉 Welcome to the Waitlist!</h3>
                    <p style="color: #cccccc; font-size: 1.05rem;">
                        We'll contact you at ${email} when Cohort 2 registration opens.
                    </p>
                `;
                this.parentNode.insertBefore(successMsg, this.nextSibling);
            }, 500);
        });
    }

    // Add scroll effects
    window.addEventListener('scroll', () => {
        const scrollPercent = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;

        // Add urgency effects as user scrolls down
        if (scrollPercent > 50) {
            const ctaButtons = document.querySelectorAll('.cta-btn');
            ctaButtons.forEach(btn => {
                btn.style.animation = 'glow 2s ease-in-out infinite alternate';
            });
        }

        // Scroll-triggered reveals for sections
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            if (rect.top < windowHeight && rect.bottom > 0) {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }
        });
    });

});

// Additional CSS animations via JavaScript
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-5px); }
    }

    @keyframes countUp {
        from { transform: scale(1); }
        to { transform: scale(1.05); }
    }

    @keyframes glow {
        from { box-shadow: 0 0 5px rgba(168, 85, 247, 0.5); }
        to { box-shadow: 0 0 20px rgba(168, 85, 247, 1); }
    }

    .floating-particle {
        position: absolute;
        top: 0;
        width: 2px;
        height: 2px;
        background: rgba(168, 85, 247, 0.3);
        pointer-events: none;
        animation: floatParticle 15s linear infinite;
        z-index: -1;
    }

    @keyframes floatParticle {
        from { transform: translateY(-100vh); }
        to { transform: translateY(100vh); }
    }
`;
document.head.appendChild(style);