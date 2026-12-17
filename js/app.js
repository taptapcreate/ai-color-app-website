/**
 * Sketchly: Photo Coloring Book — Website Logic
 * Bundle / Package ID: com.taptapcreate.aicolorsketch
 * Support: taptapcreate43@gmail.com
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      mobileToggle.innerHTML = isOpen ? '✕' : '☰';
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target) && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        mobileToggle.innerHTML = '☰';
      }
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.innerHTML = '☰';
      });
    });
  }

  // 2. FAQ Accordion Toggle
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const questionBtn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    if (questionBtn && answer) {
      questionBtn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        faqItems.forEach((otherItem) => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
            const otherAnswer = otherItem.querySelector('.faq-answer');
            if (otherAnswer) otherAnswer.style.maxHeight = null;
          }
        });

        if (isActive) {
          item.classList.remove('active');
          answer.style.maxHeight = null;
        } else {
          item.classList.add('active');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    }
  });

  // 3. Screenshot Lightbox Preview
  const lightbox = document.getElementById('screenshotLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const cards = document.querySelectorAll('[data-lightbox-src]');

  if (lightbox && lightboxImg) {
    cards.forEach((card) => {
      card.addEventListener('click', () => {
        const src = card.getAttribute('data-lightbox-src');
        const alt = card.getAttribute('data-lightbox-alt') || 'Sketchly Screenshot';
        if (src) {
          lightboxImg.src = src;
          lightboxImg.alt = alt;
          lightbox.classList.add('open');
        }
      });
    });

    const closeLightbox = () => lightbox.classList.remove('open');
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
    });
  }

  // 4. Table of Contents Active Link Highlight
  const tocLinks = document.querySelectorAll('.toc-link');
  const sections = document.querySelectorAll('.policy-content section');

  if (tocLinks.length > 0 && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            tocLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  // 5. Copy Email Helper
  window.copyEmail = function (emailStr, btnId) {
    navigator.clipboard
      .writeText(emailStr)
      .then(() => {
        const btn = document.getElementById(btnId);
        if (btn) {
          const originalText = btn.innerHTML;
          btn.innerHTML = '✓ Copied!';
          btn.style.borderColor = 'var(--accent-emerald)';
          setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.borderColor = '';
          }, 2500);
        }
      })
      .catch(() => {
        window.location.href = `mailto:${emailStr}`;
      });
  };

  // 6. Data Deletion Request Form Handler
  const deletionForm = document.getElementById('deletionForm');
  if (deletionForm) {
    deletionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const userEmail = document.getElementById('delEmail').value.trim();
      const recoveryCode = document.getElementById('delRecoveryCode')?.value.trim() || 'Not provided';
      const deviceId = document.getElementById('delDeviceId')?.value.trim() || 'Not specified';
      const reason = document.getElementById('delReason')?.value.trim() || 'General deletion request';

      const subject = encodeURIComponent(
        `Data Deletion Request - Sketchly: Photo Coloring Book (${userEmail})`
      );
      const body = encodeURIComponent(
        `Dear Sketchly Privacy Team,\n\nI am requesting the permanent deletion of server-side data associated with my use of Sketchly: Photo Coloring Book (com.taptapcreate.aicolorsketch).\n\nDetails:\n- Email Address: ${userEmail}\n- 8-Character Recovery Code: ${recoveryCode}\n- Device Model / OS: ${deviceId}\n- Notes: ${reason}\n\nPlease purge any credit-sync record, crash logs, or support correspondence associated with this identifier.\n\nThank you,\n${userEmail}`
      );

      window.location.href = `mailto:taptapcreate43@gmail.com?subject=${subject}&body=${body}`;

      const feedback = document.getElementById('deletionFeedback');
      if (feedback) {
        feedback.style.display = 'block';
        feedback.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // 7. Auto-update Footer Year
  const currentYear = String(new Date().getFullYear());
  document.querySelectorAll('.current-year').forEach((span) => {
    span.textContent = currentYear;
  });
});
