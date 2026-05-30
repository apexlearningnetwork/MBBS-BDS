/**
 * MBBS&BDS Admission Guidance Interactive Script
 * Powered by Apex Learning Network
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (icon) {
                if (navMenu.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
        
        // Close menu when a link is clicked
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }

    // 2. Sticky Header Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. Lead Capture Popups (Timed & Exit-Intent)
    const popupOverlay = document.getElementById('leadPopup');
    const popupClose = document.getElementById('popupClose');
    let popupShown = false;

    // Open Popup function
    function openLeadPopup() {
        if (popupShown) return;
        if (popupOverlay) {
            popupOverlay.classList.add('active');
            popupShown = true;
            localStorage.setItem('lead_popup_shown', 'true');
        }
    }

    // Close Popup function
    if (popupClose && popupOverlay) {
        popupClose.addEventListener('click', () => {
            popupOverlay.classList.remove('active');
        });
        
        // Close on clicking outside container
        popupOverlay.addEventListener('click', (e) => {
            if (e.target === popupOverlay) {
                popupOverlay.classList.remove('active');
            }
        });
    }

    // Check if popup was already shown in session
    const hasBeenShown = localStorage.getItem('lead_popup_shown');
    if (!hasBeenShown) {
        // Trigger timed popup (15 seconds)
        setTimeout(openLeadPopup, 15000);

        // Trigger Exit Intent popup
        document.addEventListener('mouseleave', (e) => {
            if (e.clientY < 20) {
                openLeadPopup();
            }
        });
    }

    // 4. Form Validation & Redirections
    const forms = document.querySelectorAll('.premium-form');
    
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (validateForm(form)) {
                // If form is valid, trigger submission handling
                handleFormSubmission(form);
            }
        });
    });

    function validateForm(form) {
        let isValid = true;
        const inputs = form.querySelectorAll('.form-input, .form-select');
        
        inputs.forEach(input => {
            const formGroup = input.closest('.form-group');
            if (!formGroup) return;

            // Simple validation rules
            if (input.hasAttribute('required') && !input.value.trim()) {
                showError(formGroup, 'This field is required.');
                isValid = false;
            } else if (input.type === 'email' && input.value.trim() && !validateEmail(input.value)) {
                showError(formGroup, 'Please enter a valid email address.');
                isValid = false;
            } else if (input.type === 'tel' && input.value.trim() && !validatePhone(input.value)) {
                showError(formGroup, 'Please enter a valid 10-digit mobile number.');
                isValid = false;
            } else {
                hideError(formGroup);
            }
        });

        return isValid;
    }

    function showError(group, message) {
        group.classList.add('invalid');
        const errorDiv = group.querySelector('.form-error');
        if (errorDiv) {
            errorDiv.textContent = message;
        }
    }

    function hideError(group) {
        group.classList.remove('invalid');
    }

    function validateEmail(email) {
        const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return re.test(email.toLowerCase());
    }

    function validatePhone(phone) {
        // Indian phone numbers: matches optional +91 or 0, followed by 10 digits starting with 6, 7, 8, 9
        const re = /^(?:\+91|0)?[6-9]\d{9}$/;
        return re.test(phone.replace(/[\s-]/g, ''));
    }

    // 5. WhatsApp Integration URL Compiler
    // Function to handle form redirects or builds
    function handleFormSubmission(form) {
        const name = form.querySelector('[name="name"]')?.value || '';
        const phone = form.querySelector('[name="phone"]')?.value || '';
        const email = form.querySelector('[name="email"]')?.value || '';
        const course = form.querySelector('[name="course"]')?.value || 'MBBS / BDS';
        const college = form.querySelector('[name="college"]')?.value || 'Any Medical College';
        const message = form.querySelector('[name="message"]')?.value || 'I am interested in MBBS/BDS Admission Guidance.';

        // Create success state or redirect to WhatsApp
        const waBase = "https://wa.me/916002452250";
        const textPayload = `Hello MBBS&BDS Team (Apex Learning Network),\n\nI would like to book a Free Admission Counselling session.\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Email:* ${email}\n*Course:* ${course}\n*Preferred College:* ${college}\n*Query/Message:* ${message}`;
        
        const fullWaUrl = `${waBase}?text=${encodeURIComponent(textPayload)}`;
        
        // Show simulated success message before redirecting
        const btn = form.querySelector('button[type="submit"]');
        if (btn) {
            const originalText = btn.innerHTML;
            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
            
            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-check"></i> Connected!';
                btn.style.backgroundColor = '#25D366';
                btn.style.borderColor = '#25D366';
                
                // Redirect user to WhatsApp with precompiled message
                window.open(fullWaUrl, '_blank');
                
                // Close popup if it was a popup
                if (popupOverlay) {
                    popupOverlay.classList.remove('active');
                }
                
                // Reset form
                form.reset();
                btn.disabled = false;
                btn.innerHTML = originalText;
                btn.style.backgroundColor = '';
                btn.style.borderColor = '';
            }, 1200);
        }
    }

    // Setup dedicated WhatsApp Enquiry buttons (where not standard submit)
    const waEnquiryBtns = document.querySelectorAll('.btn-whatsapp-enquiry');
    waEnquiryBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const form = btn.closest('form');
            if (form) {
                if (validateForm(form)) {
                    handleFormSubmission(form);
                }
            } else {
                // Standalone WhatsApp click redirection
                const text = "Hello MBBS&BDS, I am looking for MBBS/BDS admission guidance in private colleges. Please contact me.";
                window.open(`https://wa.me/916002452250?text=${encodeURIComponent(text)}`, '_blank');
            }
        });
    });

    // 6. Sticky Mobile CTA Button Hookups
    const stickyMobileApply = document.querySelector('.sticky-mobile-cta .apply');
    if (stickyMobileApply) {
        stickyMobileApply.addEventListener('click', (e) => {
            e.preventDefault();
            openLeadPopup();
        });
    }

    // 7. Dynamic College Detail Modals or Booking Forms Actions
    const quickEnquiryBtns = document.querySelectorAll('.btn-quick-enquiry, .btn-free-counselling');
    quickEnquiryBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const collegeName = btn.getAttribute('data-college') || '';
            const courseType = btn.getAttribute('data-course') || 'MBBS';

            // Auto-populate form if it exists
            const courseSelect = document.querySelector('select[name="course"]');
            const collegeInput = document.querySelector('input[name="college"]');
            
            if (courseSelect) {
                courseSelect.value = courseType;
            }
            if (collegeInput) {
                collegeInput.value = collegeName;
            }

            // Open lead popup and scroll to it if applicable
            openLeadPopup();
            
            // Scroll to the popup booking section on mobile if no overlay is triggered
            if (!popupOverlay) {
                const bookingSection = document.getElementById('booking');
                if (bookingSection) {
                    bookingSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});
