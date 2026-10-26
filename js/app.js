/**
 * Sketchly App Website Logic
 * Package: com.taptap.sketchly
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
      mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when clicking outside or on a link
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target) && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        mobileToggle.innerHTML = '☰';
      }
    });

    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.innerHTML = '☰';
      });
    });
  }

  // 2. FAQ Accordion Toggle
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    if (questionBtn && answer) {
      questionBtn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close other items
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
            const otherAnswer = otherItem.querySelector('.faq-answer');
            if (otherAnswer) otherAnswer.style.maxHeight = null;
          }
        });

        // Toggle current item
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

  // 3. Table of Contents Active Link Highlight for Legal Pages
  const tocLinks = document.querySelectorAll('.toc-link');
  const sections = document.querySelectorAll('.policy-content section');

  if (tocLinks.length > 0 && sections.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          tocLinks.forEach(link => {
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, {
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    });

    sections.forEach(section => observer.observe(section));
  }

  // 4. Copy Email to Clipboard helper
  window.copyEmail = function(emailStr, btnId) {
    navigator.clipboard.writeText(emailStr).then(() => {
      const btn = document.getElementById(btnId);
      if (btn) {
        const originalText = btn.innerHTML;
        btn.innerHTML = '✓ Copied to Clipboard!';
        btn.style.borderColor = 'var(--accent-emerald)';
        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.style.borderColor = '';
        }, 2500);
      }
    }).catch(err => {
      window.location.href = `mailto:${emailStr}`;
    });
  };

  // 5. Deletion Request Form Handler
  const deletionForm = document.getElementById('deletionForm');
  if (deletionForm) {
    deletionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const userEmail = document.getElementById('delEmail').value.trim();
      const deviceId = document.getElementById('delDeviceId')?.value.trim() || 'Not specified';
      const reason = document.getElementById('delReason')?.value.trim() || 'General user request';

      const subject = encodeURIComponent(`Data & Account Deletion Request - Sketchly (${userEmail})`);
      const body = encodeURIComponent(
        `Dear Sketchly Privacy Team,\n\nI am requesting the permanent deletion of any data associated with my use of the Sketchly App.\n\nUser Details:\n- Email Address: ${userEmail}\n- Device / User Identifier: ${deviceId}\n- Reason / Notes: ${reason}\n\nI understand that local artwork stored on my phone can be cleared directly inside the app under Settings > Clear All Data. Please purge any server logs, crash reports, or related metadata from your systems.\n\nThank you,\n${userEmail}`
      );

      // Trigger mailto
      window.location.href = `mailto:taptapcreate43@gmail.com?subject=${subject}&body=${body}`;

      const feedback = document.getElementById('deletionFeedback');
      if (feedback) {
        feedback.style.display = 'block';
        feedback.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // 6. Year in Footer Auto-update
  const yearSpans = document.querySelectorAll('.current-year');
  const currentYear = new Date().getFullYear();
  yearSpans.forEach(span => {
    span.textContent = currentYear;
  });
});
