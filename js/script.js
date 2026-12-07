document.addEventListener('DOMContentLoaded', () => {
    // Ensure cached portrait images immediately trigger active state
    const heroImg = document.querySelector('.hero-portrait');
    if (heroImg && heroImg.complete && heroImg.naturalWidth > 0) {
        heroImg.classList.add('is-active');
        if (heroImg.parentElement) {
            heroImg.parentElement.classList.add('has-photo');
        }
    }

    const heroWinText = document.getElementById('heroWinText');
    const heroWinDots = Array.from(document.querySelectorAll('.hero-win-dot'));
    const heroHighlights = [
        'SIH 2025: National Finalist',
        'CMR Hackfest 3.0: 1st Runner-Up',
        'AMD Slingshot 2026: Top 10 Team, Tamil Nadu',
        'AI Impact Buildathon (GUVI & HCL): National Finalist',
        'VIT Bhopal Health Hackathon: Final Round'
    ];

    if (heroWinText && heroWinDots.length === heroHighlights.length) {
        const reducedMotionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
        let currentHighlight = 0;
        let rotationTimer = null;
        let transitionTimer = null;
        let isHovered = false;

        const updateHeroWinDots = () => {
            heroWinDots.forEach((dot, index) => {
                if (index === currentHighlight) {
                    dot.setAttribute('aria-current', 'true');
                } else {
                    dot.removeAttribute('aria-current');
                }
            });
        };

        const showHeroHighlight = (index, animate) => {
            const nextIndex = (index + heroHighlights.length) % heroHighlights.length;
            currentHighlight = nextIndex;
            updateHeroWinDots();

            if (transitionTimer !== null) {
                window.clearTimeout(transitionTimer);
                transitionTimer = null;
            }

            if (!animate || reducedMotionPreference.matches) {
                heroWinText.classList.remove('is-changing');
                heroWinText.textContent = heroHighlights[nextIndex];
                return;
            }

            heroWinText.classList.add('is-changing');
            transitionTimer = window.setTimeout(() => {
                heroWinText.textContent = heroHighlights[nextIndex];
                window.requestAnimationFrame(() => {
                    heroWinText.classList.remove('is-changing');
                    transitionTimer = null;
                });
            }, 200);
        };

        const stopHeroRotation = () => {
            if (rotationTimer !== null) {
                window.clearInterval(rotationTimer);
                rotationTimer = null;
            }
        };

        const startHeroRotation = () => {
            if (reducedMotionPreference.matches || isHovered || document.hidden || rotationTimer !== null) return;
            rotationTimer = window.setInterval(() => {
                showHeroHighlight(currentHighlight + 1, true);
            }, 3500);
        };

        heroWinDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showHeroHighlight(index, true);
                stopHeroRotation();
                startHeroRotation();
            });
        });

        const heroCards = heroWinText.closest('.hero-col-right');
        if (heroCards) {
            heroCards.addEventListener('mouseenter', () => {
                isHovered = true;
                stopHeroRotation();
            });
            heroCards.addEventListener('mouseleave', () => {
                isHovered = false;
                startHeroRotation();
            });
        }

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                stopHeroRotation();
            } else {
                startHeroRotation();
            }
        });

        const handleHeroMotionChange = () => {
            stopHeroRotation();
            if (reducedMotionPreference.matches) {
                showHeroHighlight(0, false);
            } else {
                startHeroRotation();
            }
        };
        if (typeof reducedMotionPreference.addEventListener === 'function') {
            reducedMotionPreference.addEventListener('change', handleHeroMotionChange);
        }

        updateHeroWinDots();
        startHeroRotation();
    }

    const aboutImg = document.querySelector('.about-portrait-img');
    if (aboutImg && aboutImg.complete && aboutImg.naturalWidth > 0) {
        aboutImg.classList.add('is-active');
        if (aboutImg.previousElementSibling) {
            aboutImg.previousElementSibling.style.display = 'none';
        }
    }

    // 1. Loader removal
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 1200);
    }

    // 2. Hide Header on Scroll Down
    let lastScrollTop = 0;
    const header = document.getElementById('header');
    
    if (header) {
        window.addEventListener('scroll', () => {
            let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop <= 10) {
                header.classList.remove('scroll-up');
                header.classList.remove('scroll-down');
            } else if (scrollTop > lastScrollTop && scrollTop > header.offsetHeight) {
                // Scroll Down
                header.classList.remove('scroll-up');
                header.classList.add('scroll-down');
            } else if (scrollTop < lastScrollTop) {
                // Scroll Up
                header.classList.remove('scroll-down');
                header.classList.add('scroll-up');
            }
            lastScrollTop = scrollTop;
        });
    }

    // 3. Hamburger Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        const closeMenu = () => {
            navLinks.classList.remove('open');
            hamburger.classList.remove('is-active');
        };

        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            hamburger.classList.toggle('is-active');
        });

        // Close menu when clicking a link
        const links = document.querySelectorAll('.nav-links a');
        links.forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        // Close menu on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navLinks.classList.contains('open')) {
                closeMenu();
            }
        });
    }

    // 4. Scroll Reveal (Intersection Observer)
    const revealElements = document.querySelectorAll('.fade-up');
    
    if ('IntersectionObserver' in window) {
        const revealOptions = {
            threshold: 0.05,
            rootMargin: "0px 0px -30px 0px"
        };

        const revealOnScroll = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, revealOptions);

        revealElements.forEach(el => {
            revealOnScroll.observe(el);
        });
    } else {
        revealElements.forEach(el => el.classList.add('visible'));
    }

    const builtOthersSection = document.getElementById('my-works');
    if (builtOthersSection) {
        builtOthersSection.querySelectorAll('.built-others-screenshot img').forEach((image) => {
            const hideMissingScreenshot = () => {
                const screenshotLink = image.closest('.built-others-screenshot');
                if (screenshotLink) screenshotLink.hidden = true;
            };

            image.addEventListener('error', hideMissingScreenshot);
            if (image.complete && image.naturalWidth === 0) hideMissingScreenshot();
        });

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const headerTargets = Array.from(
            builtOthersSection.querySelectorAll('.built-others-heading .built-others-reveal-target')
        );
        const cardTargets = Array.from(
            builtOthersSection.querySelectorAll('.built-others-card.built-others-reveal-target')
        );

        if ('IntersectionObserver' in window && !reducedMotion) {
            const revealTarget = (target, delay) => {
                target.style.setProperty('--built-others-reveal-delay', `${delay}ms`);
                target.classList.add('is-revealing');
                window.requestAnimationFrame(() => target.classList.add('is-revealed'));
                window.setTimeout(() => {
                    target.classList.remove('is-revealing');
                    target.style.removeProperty('--built-others-reveal-delay');
                }, delay + 650);
            };

            const revealObserver = new IntersectionObserver((entries, observer) => {
                const entering = entries.filter((entry) => entry.isIntersecting);
                const enteringHeaders = entering.filter((entry) => headerTargets.includes(entry.target));
                const enteringCards = entering
                    .filter((entry) => cardTargets.includes(entry.target))
                    .sort((left, right) => cardTargets.indexOf(left.target) - cardTargets.indexOf(right.target));

                if (enteringHeaders.length) {
                    headerTargets.forEach((target, index) => {
                        if (target.classList.contains('is-revealed')) return;
                        revealTarget(target, index * 120);
                        observer.unobserve(target);
                    });
                }

                enteringCards.forEach((entry, index) => {
                    revealTarget(entry.target, (enteringHeaders.length ? 720 : 0) + index * 120);
                    observer.unobserve(entry.target);
                });
            }, { threshold: 0.1, rootMargin: '0px 0px -24px 0px' });

            builtOthersSection.classList.add('built-others-reveal-ready');
            headerTargets.concat(cardTargets).forEach((target) => revealObserver.observe(target));
        }
    }

    const contactSection = document.getElementById('contact');
    if (contactSection) {
        const contactRevealTargets = Array.from(
            contactSection.querySelectorAll('.contact-reveal-target')
        );
        const contactReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if ('IntersectionObserver' in window && !contactReducedMotion && contactRevealTargets.length) {
            const contactRevealObserver = new IntersectionObserver((entries, observer) => {
                entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((left, right) => contactRevealTargets.indexOf(left.target) - contactRevealTargets.indexOf(right.target))
                    .forEach((entry, index) => {
                        const target = entry.target;
                        target.style.setProperty('--contact-reveal-delay', `${index * 120}ms`);
                        target.classList.add('is-revealing');
                        window.requestAnimationFrame(() => target.classList.add('is-revealed'));
                        window.setTimeout(() => {
                            target.classList.remove('is-revealing');
                            target.style.removeProperty('--contact-reveal-delay');
                        }, index * 120 + 650);
                        observer.unobserve(target);
                    });
            }, { threshold: 0.1, rootMargin: '0px 0px -24px 0px' });

            contactSection.classList.add('contact-reveal-ready');
            contactRevealTargets.forEach((target) => contactRevealObserver.observe(target));
        }

        const copyEmailButton = contactSection.querySelector('#copyEmailButton');
        const copyEmailLabel = contactSection.querySelector('#copyEmailLabel');
        const copyEmailStatus = contactSection.querySelector('#copyEmailStatus');
        const emailLink = contactSection.querySelector('.contact-email');

        if (copyEmailButton && copyEmailLabel && copyEmailStatus && emailLink) {
            const email = emailLink.textContent.trim();
            let resetCopyMessageTimer = null;

            const copyUsingFallback = () => {
                const temporaryInput = document.createElement('textarea');
                temporaryInput.value = email;
                temporaryInput.setAttribute('readonly', '');
                temporaryInput.style.position = 'fixed';
                temporaryInput.style.opacity = '0';
                document.body.append(temporaryInput);

                let copied = false;
                try {
                    temporaryInput.select();
                    copied = typeof document.execCommand === 'function' && document.execCommand('copy');
                } finally {
                    temporaryInput.remove();
                    copyEmailButton.focus();
                }

                if (!copied) throw new Error('Clipboard copy is unavailable.');
            };

            copyEmailButton.addEventListener('click', async () => {
                try {
                    if (navigator.clipboard && window.isSecureContext) {
                        try {
                            await navigator.clipboard.writeText(email);
                        } catch {
                            copyUsingFallback();
                        }
                    } else {
                        copyUsingFallback();
                    }

                    copyEmailLabel.textContent = 'Copied!';
                    copyEmailStatus.textContent = 'Email copied to clipboard.';
                } catch (error) {
                    console.error('Unable to copy the email address.', error);
                    copyEmailLabel.textContent = 'Copy failed';
                    copyEmailStatus.textContent = 'Unable to copy the email address.';
                }

                if (resetCopyMessageTimer !== null) window.clearTimeout(resetCopyMessageTimer);
                resetCopyMessageTimer = window.setTimeout(() => {
                    copyEmailLabel.textContent = 'Copy email';
                    copyEmailStatus.textContent = '';
                    resetCopyMessageTimer = null;
                }, 2000);
            });
        }
    }

    // 5. Hero Subtle Mouse Parallax (Desktop & Laptop only)
    const heroSection = document.querySelector('.hero-editorial');
    const heroYinYang = document.querySelector('.hero-yin-yang-layer');
    const heroPlaceholder = document.querySelector('.hero-photo-placeholder');

    if (heroSection) {
        const resetParallax = () => {
            if (heroYinYang) {
                heroYinYang.style.transform = `translate(-50%, -50%)`;
            }
            if (heroPlaceholder) {
                heroPlaceholder.style.transform = `translate(0, 0)`;
            }
        };

        heroSection.addEventListener('mousemove', (e) => {
            if (window.innerWidth <= 960) return;

            const rect = heroSection.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            if (heroYinYang) {
                heroYinYang.style.transform = `translate(calc(-50% + ${x * 28}px), calc(-50% + ${y * 28}px))`;
            }
            if (heroPlaceholder) {
                heroPlaceholder.style.transform = `translate(${x * 14}px, ${y * 12}px)`;
            }
        });

        heroSection.addEventListener('mouseleave', resetParallax);
        window.addEventListener('resize', () => {
            if (window.innerWidth <= 960) resetParallax();
        });
    }

    // 6. Yin Yang Theme Toggle
    const themeToggle = document.querySelector('.theme-toggle');
    const htmlElement = document.documentElement;
    
    // Check saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
        const icon = themeToggle ? themeToggle.querySelector('.yin-yang-icon') : null;
        if (icon) {
            icon.style.transform = `rotate(${savedTheme === 'light' ? 180 : 0}deg)`;
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            
            const icon = themeToggle.querySelector('.yin-yang-icon');
            if (icon) {
                icon.style.transform = `rotate(${newTheme === 'light' ? 180 : 0}deg)`;
            }
        });
    }

    // 7. Rotating Skills Orbit Carousel
    const orbitWheel = document.getElementById('orbitWheel');
    const orbitNodes = document.querySelectorAll('.orbit-node');
    const activeSkillTitle = document.getElementById('activeSkillTitle');
    const activeSkillTag = document.getElementById('activeSkillTag');
    const activeSkillDesc = document.getElementById('activeSkillDesc');
    const activeSkillIcon = document.getElementById('activeSkillIcon');
    const orbitPrev = document.getElementById('orbitPrev');
    const orbitNext = document.getElementById('orbitNext');
    const orbitStage = document.getElementById('orbitStage');
    const activeCardContent = document.querySelector('.active-card-content');
    const skillsSection = document.getElementById('skills');

    if (orbitWheel && orbitNodes.length > 0) {
        let currentSkillIndex = 0;
        const totalSkills = orbitNodes.length;
        let autoRotateTimer = null;
        let cardUpdateTimer = null;
        let wheelRotation = 0;
        let isHovered = false;
        let isTouching = false;
        let isSectionVisible = !('IntersectionObserver' in window);
        let touchStart = null;
        const prefersReducedMotion = window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        orbitWheel.style.setProperty('--total', String(totalSkills));
        orbitNodes.forEach((node, index) => {
            node.style.setProperty('--i', String(index));
        });

        const stopAutoRotate = () => {
            if (autoRotateTimer) {
                clearInterval(autoRotateTimer);
                autoRotateTimer = null;
            }
        };

        const syncAutoRotate = () => {
            stopAutoRotate();
            if (prefersReducedMotion || isHovered || isTouching ||
                !isSectionVisible || document.hidden) return;

            autoRotateTimer = setInterval(() => {
                selectSkill((currentSkillIndex + 1) % totalSkills, false);
            }, 3800);
        };

        const updateCard = (index) => {
            const targetNode = orbitNodes[index];
            const nodeSvg = targetNode.querySelector('.node-svg');

            if (activeSkillTitle) activeSkillTitle.textContent = targetNode.dataset.skill;
            if (activeSkillTag) activeSkillTag.textContent = targetNode.dataset.tag;
            if (activeSkillDesc) activeSkillDesc.textContent = targetNode.dataset.desc;
            if (activeSkillIcon && nodeSvg) {
                activeSkillIcon.innerHTML = nodeSvg.outerHTML;
            }

            if (activeCardContent) activeCardContent.classList.remove('is-changing');
        };

        const selectSkill = (index, restartAutoplay) => {
            const nextIndex = (index + totalSkills) % totalSkills;
            const indexDelta = nextIndex - currentSkillIndex;
            let shortestDelta = indexDelta;

            if (shortestDelta > totalSkills / 2) shortestDelta -= totalSkills;
            if (shortestDelta < -totalSkills / 2) shortestDelta += totalSkills;

            currentSkillIndex = nextIndex;
            wheelRotation -= shortestDelta * (360 / totalSkills);
            orbitWheel.style.transform = `rotate(${wheelRotation}deg)`;

            orbitNodes.forEach((node, nodeIndex) => {
                node.style.transform = `rotate(${-wheelRotation}deg)`;
                node.classList.toggle('active', nodeIndex === nextIndex);
                node.setAttribute('aria-pressed', String(nodeIndex === nextIndex));
            });

            if (cardUpdateTimer) clearTimeout(cardUpdateTimer);
            if (activeCardContent && !prefersReducedMotion) {
                activeCardContent.classList.add('is-changing');
                cardUpdateTimer = setTimeout(() => {
                    updateCard(nextIndex);
                    cardUpdateTimer = null;
                }, 250);
            } else {
                updateCard(nextIndex);
            }

            if (restartAutoplay !== false) syncAutoRotate();
        };

        const changeSkill = (direction) => {
            selectSkill((currentSkillIndex + direction + totalSkills) % totalSkills, true);
        };

        updateCard(0);
        orbitNodes.forEach((node, index) => {
            node.addEventListener('click', () => selectSkill(index, true));
            node.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    selectSkill(index, true);
                }
            });
        });

        if (orbitPrev) {
            orbitPrev.addEventListener('click', () => changeSkill(-1));
        }

        if (orbitNext) {
            orbitNext.addEventListener('click', () => changeSkill(1));
        }

        if (orbitStage) {
            orbitStage.addEventListener('mouseenter', () => {
                isHovered = true;
                syncAutoRotate();
            });
            orbitStage.addEventListener('mouseleave', () => {
                isHovered = false;
                syncAutoRotate();
            });
            orbitStage.addEventListener('keydown', (event) => {
                if (event.key === 'ArrowRight') {
                    event.preventDefault();
                    changeSkill(1);
                } else if (event.key === 'ArrowLeft') {
                    event.preventDefault();
                    changeSkill(-1);
                }
            });
            orbitStage.addEventListener('touchstart', (event) => {
                isTouching = true;
                touchStart = event.changedTouches.length ? event.changedTouches[0].clientX : null;
                syncAutoRotate();
            }, { passive: true });
            orbitStage.addEventListener('touchend', (event) => {
                const touchEnd = event.changedTouches.length ? event.changedTouches[0].clientX : null;
                const swipeDistance = touchStart !== null && touchEnd !== null
                    ? touchEnd - touchStart
                    : 0;
                isTouching = false;
                touchStart = null;

                if (Math.abs(swipeDistance) >= 50) {
                    changeSkill(swipeDistance < 0 ? 1 : -1);
                } else {
                    syncAutoRotate();
                }
            }, { passive: true });
            orbitStage.addEventListener('touchcancel', () => {
                isTouching = false;
                touchStart = null;
                syncAutoRotate();
            }, { passive: true });
        }

        document.addEventListener('visibilitychange', syncAutoRotate);

        if (skillsSection && 'IntersectionObserver' in window) {
            const skillsObserver = new IntersectionObserver((entries) => {
                isSectionVisible = entries.some((entry) => entry.isIntersecting);
                syncAutoRotate();
            }, { threshold: 0.15 });
            skillsObserver.observe(skillsSection);
        }

        syncAutoRotate();
    }

    const certificateLightbox = document.getElementById('certificateLightbox');
    const certificateLightboxImage = document.getElementById('certificateLightboxImage');
    const certificateLightboxClose = document.getElementById('certificateLightboxClose');

    if (certificateLightbox && certificateLightboxImage && certificateLightboxClose) {
        let lastCertificateTrigger = null;
        let previousBodyOverflow = '';

        const openCertificateLightbox = (trigger, source, altText) => {
            lastCertificateTrigger = trigger;
            previousBodyOverflow = document.body.style.overflow;
            certificateLightboxImage.src = source;
            certificateLightboxImage.alt = altText;
            certificateLightbox.classList.add('is-open');
            certificateLightbox.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            certificateLightboxClose.focus();
        };

        const closeCertificateLightbox = () => {
            if (!certificateLightbox.classList.contains('is-open')) return;

            certificateLightbox.classList.remove('is-open');
            certificateLightbox.setAttribute('aria-hidden', 'true');
            certificateLightboxImage.removeAttribute('src');
            certificateLightboxImage.alt = '';
            document.body.style.overflow = previousBodyOverflow;

            if (lastCertificateTrigger) lastCertificateTrigger.focus();
        };

        document.querySelectorAll('.built-others-screenshot').forEach((link) => {
            link.addEventListener('click', (event) => {
                event.preventDefault();
                const screenshot = link.querySelector('img');
                if (!screenshot) return;

                openCertificateLightbox(link, link.href, screenshot.alt);
            });
        });

        document.querySelectorAll('.exp-certificate-button').forEach((button) => {
            button.addEventListener('click', () => {
                openCertificateLightbox(
                    button,
                    button.dataset.certificateSrc,
                    button.dataset.certificateAlt
                );
            });
        });

        certificateLightboxClose.addEventListener('click', closeCertificateLightbox);
        certificateLightbox.addEventListener('click', (event) => {
            if (event.target === certificateLightbox) closeCertificateLightbox();
        });

        document.addEventListener('keydown', (event) => {
            if (!certificateLightbox.classList.contains('is-open')) return;

            if (event.key === 'Escape') {
                closeCertificateLightbox();
            } else if (event.key === 'Tab') {
                event.preventDefault();
                certificateLightboxClose.focus();
            }
        });
    }

    const achievementCarousel = document.getElementById('achievementCarousel');
    const achievementViewport = document.getElementById('achievementViewport');
    const achievementDotsContainer = document.getElementById('achievementDots');
    const achievementProgressBar = document.getElementById('achievementProgressBar');
    const achievementPrevious = document.getElementById('achievementPrevious');
    const achievementNext = document.getElementById('achievementNext');

    if (
        achievementCarousel &&
        achievementViewport &&
        achievementDotsContainer &&
        achievementProgressBar &&
        achievementPrevious &&
        achievementNext
    ) {
        const achievements = [
            {
                title: 'SIH 2025',
                detail: 'Grand Finale',
                image: 'assets/images/achievements/sih.jpg',
                alt: 'SIH 2025 Grand Finale',
                initials: 'SIH'
            },
            {
                title: 'CMR HackFest 3.0',
                detail: '1st Runner-Up, ₹60,000 cash prize',
                image: 'assets/images/achievements/cmr.jpg',
                alt: 'CMR HackFest 3.0, 1st Runner-Up',
                initials: 'CMR'
            },
            {
                title: 'AMD Slingshot',
                detail: 'Top 10 Team in Tamil Nadu',
                image: 'assets/images/achievements/amd.jpg',
                alt: 'AMD Slingshot Top 10 Team in Tamil Nadu',
                initials: 'AMD'
            },
            {
                title: 'AI Impact Buildathon by GUVI/HCL',
                detail: 'Shortlisted for Grand Finale at Bharat Mandapam, Delhi',
                image: 'assets/images/achievements/guvi.jpg',
                alt: 'AI Impact Buildathon by GUVI/HCL',
                initials: 'GUVI'
            },
            {
                title: 'VIT Bhopal Health Hackathon',
                detail: 'Shortlisted for Grand Finale, Bhopal',
                image: 'assets/images/achievements/vit.jpg',
                alt: 'VIT Bhopal Health Hackathon',
                initials: 'VIT'
            },
            {
                title: 'ZenAI Hackathon',
                detail: 'Special Mention, ₹5,000 cash prize — Sri Shakthi Institute of Engineering and Technology',
                image: 'assets/images/achievements/zenai.jpg',
                alt: 'ZenAI Hackathon Special Mention at Sri Shakthi Institute of Engineering and Technology',
                initials: 'ZenAI'
            }
        ];
        const achievementImageCache = new Map();
        achievements.forEach((achievement, index) => {
            const image = new Image();
            image.decoding = 'async';
            image.fetchPriority = index === 0 ? 'high' : 'low';
            image.src = achievement.image;
            achievementImageCache.set(achievement.image, image);
        });
        const reducedMotionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
        const autoplayDelay = 4000;
        const transitionDuration = 450;
        const achievementDots = [];
        let currentIndex = -1;
        let autoplayTimer = null;
        let transitionTimer = null;
        let timerStartedAt = 0;
        let timeRemaining = autoplayDelay;
        let isHovered = false;
        let isTouching = false;
        let touchStartX = null;

        const createAchievementSlide = (achievement, index) => {
            const slide = document.createElement('article');
            slide.className = 'achievement-slide';
            slide.setAttribute('aria-hidden', 'false');
            slide.setAttribute('aria-label', `Achievement ${index + 1} of ${achievements.length}`);

            const imageFrame = document.createElement('div');
            imageFrame.className = 'achievement-image-frame';

            const placeholder = document.createElement('span');
            placeholder.className = 'achievement-image-placeholder';
            placeholder.setAttribute('aria-hidden', 'true');
            placeholder.textContent = achievement.initials;

            const image = document.createElement('img');
            image.className = 'achievement-slide-image';
            image.alt = achievement.alt;
            image.loading = 'eager';
            image.decoding = 'async';
            image.addEventListener('load', () => {
                if (image.naturalWidth > 0) image.classList.add('is-loaded');
            });
            image.src = achievementImageCache.get(achievement.image)?.src || achievement.image;
            if (image.complete && image.naturalWidth > 0) image.classList.add('is-loaded');

            imageFrame.append(placeholder, image);

            const copy = document.createElement('div');
            copy.className = 'achievement-slide-copy';

            const title = document.createElement('h3');
            title.textContent = achievement.title;

            const detail = document.createElement('p');
            detail.textContent = achievement.detail;

            copy.append(title, detail);
            slide.append(imageFrame, copy);
            return slide;
        };

        const updateAchievementDots = () => {
            achievementDots.forEach((dot, index) => {
                if (index === currentIndex) {
                    dot.setAttribute('aria-current', 'true');
                } else {
                    dot.removeAttribute('aria-current');
                }
            });
        };

        const resetAchievementProgress = () => {
            achievementProgressBar.classList.remove('is-running');
            achievementProgressBar.style.animationDuration = `${autoplayDelay}ms`;
            if (reducedMotionPreference.matches) return;

            void achievementProgressBar.offsetWidth;
            achievementProgressBar.classList.add('is-running');
        };

        function pauseAchievementAutoplay() {
            if (autoplayTimer !== null) {
                window.clearTimeout(autoplayTimer);
                autoplayTimer = null;
                timeRemaining = Math.max(0, timeRemaining - (performance.now() - timerStartedAt));
            }
            achievementCarousel.classList.add('is-paused');
        }

        function resumeAchievementAutoplay() {
            if (
                reducedMotionPreference.matches ||
                isHovered ||
                isTouching ||
                document.hidden
            ) {
                pauseAchievementAutoplay();
                return;
            }

            achievementCarousel.classList.remove('is-paused');
            if (autoplayTimer !== null) return;
            if (timeRemaining <= 0) timeRemaining = autoplayDelay;

            timerStartedAt = performance.now();
            autoplayTimer = window.setTimeout(() => {
                autoplayTimer = null;
                timeRemaining = autoplayDelay;
                showAchievement(currentIndex + 1, true);
            }, timeRemaining);
        }

        function showAchievement(index, animate) {
            const nextIndex = (index + achievements.length) % achievements.length;
            const activeSlide = achievementViewport.querySelector('.achievement-slide.is-active');

            if (nextIndex !== currentIndex || !activeSlide) {
                if (transitionTimer !== null) {
                    window.clearTimeout(transitionTimer);
                    transitionTimer = null;
                }
                achievementViewport.querySelectorAll('.achievement-slide.is-leaving').forEach((slide) => slide.remove());

                const nextSlide = createAchievementSlide(achievements[nextIndex], nextIndex);
                if (activeSlide && animate) {
                    activeSlide.classList.remove('is-active');
                    activeSlide.classList.add('is-leaving');
                    activeSlide.setAttribute('aria-hidden', 'true');

                    nextSlide.classList.add('is-entering');
                    achievementViewport.append(nextSlide);
                    window.requestAnimationFrame(() => {
                        nextSlide.classList.remove('is-entering');
                        nextSlide.classList.add('is-active');
                    });

                    transitionTimer = window.setTimeout(() => {
                        achievementViewport.querySelectorAll('.achievement-slide.is-leaving').forEach((slide) => slide.remove());
                        transitionTimer = null;
                    }, transitionDuration);
                } else {
                    achievementViewport.replaceChildren(nextSlide);
                    nextSlide.classList.add('is-active');
                }
                currentIndex = nextIndex;
            }

            updateAchievementDots();
            timeRemaining = autoplayDelay;
            resetAchievementProgress();
            resumeAchievementAutoplay();
        }

        achievements.forEach((achievement, index) => {
            const dot = document.createElement('button');
            dot.className = 'achievement-dot';
            dot.type = 'button';
            dot.setAttribute('aria-label', `Show achievement ${index + 1}: ${achievement.title}`);
            dot.addEventListener('click', () => showAchievement(index, true));
            achievementDotsContainer.append(dot);
            achievementDots.push(dot);
        });

        achievementPrevious.addEventListener('click', () => showAchievement(currentIndex - 1, true));
        achievementNext.addEventListener('click', () => showAchievement(currentIndex + 1, true));

        achievementCarousel.addEventListener('keydown', (event) => {
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                event.preventDefault();
                showAchievement(currentIndex + (event.key === 'ArrowRight' ? 1 : -1), true);
            }
        });

        achievementCarousel.addEventListener('mouseenter', () => {
            isHovered = true;
            pauseAchievementAutoplay();
        });
        achievementCarousel.addEventListener('mouseleave', () => {
            isHovered = false;
            resumeAchievementAutoplay();
        });

        achievementCarousel.addEventListener('touchstart', (event) => {
            isTouching = true;
            touchStartX = event.changedTouches.length ? event.changedTouches[0].clientX : null;
            pauseAchievementAutoplay();
        }, { passive: true });

        achievementCarousel.addEventListener('touchend', (event) => {
            const touchEndX = event.changedTouches.length ? event.changedTouches[0].clientX : null;
            const swipeDistance = touchStartX !== null && touchEndX !== null ? touchEndX - touchStartX : 0;
            isTouching = false;
            touchStartX = null;

            if (Math.abs(swipeDistance) >= 50) {
                showAchievement(currentIndex + (swipeDistance < 0 ? 1 : -1), true);
            } else {
                resumeAchievementAutoplay();
            }
        }, { passive: true });

        achievementCarousel.addEventListener('touchcancel', () => {
            isTouching = false;
            touchStartX = null;
            resumeAchievementAutoplay();
        }, { passive: true });

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                pauseAchievementAutoplay();
            } else {
                resumeAchievementAutoplay();
            }
        });

        const handleReducedMotionChange = () => {
            timeRemaining = autoplayDelay;
            resetAchievementProgress();
            if (reducedMotionPreference.matches) {
                pauseAchievementAutoplay();
            } else {
                resumeAchievementAutoplay();
            }
        };
        if (typeof reducedMotionPreference.addEventListener === 'function') {
            reducedMotionPreference.addEventListener('change', handleReducedMotionChange);
        }

        showAchievement(0, false);
    }

    document.querySelectorAll('.proj-preview-img').forEach((image) => {
        const revealImage = () => {
            if (image.naturalWidth > 0) image.classList.add('is-loaded');
        };

        image.addEventListener('load', revealImage);
        if (image.complete) revealImage();
    });

    document.querySelectorAll('.proj-link, .proj-github').forEach((link) => {
        const href = (link.getAttribute('href') || '').trim();
        link.hidden = !href || href === '#';
    });

    const projectMotionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    document.querySelectorAll('.proj-featured').forEach((card) => {
        card.addEventListener('pointermove', (event) => {
            if (projectMotionPreference.matches || event.pointerType !== 'mouse') return;

            const bounds = card.getBoundingClientRect();
            const x = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
            const y = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));

            card.style.setProperty('--pointer-x', `${(x * 100).toFixed(1)}%`);
            card.style.setProperty('--pointer-y', `${(y * 100).toFixed(1)}%`);
            card.style.setProperty('--tilt-x', `${((0.5 - y) * 3).toFixed(2)}deg`);
            card.style.setProperty('--tilt-y', `${((x - 0.5) * 4).toFixed(2)}deg`);
        });

        card.addEventListener('pointerleave', () => {
            card.style.setProperty('--pointer-x', '50%');
            card.style.setProperty('--pointer-y', '50%');
            card.style.setProperty('--tilt-x', '0deg');
            card.style.setProperty('--tilt-y', '0deg');
        });
    });
});