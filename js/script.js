 // Simple, accessible mobile nav toggle
      (function () {
        const btn = document.getElementById('menuBtn');
        const panel = document.getElementById('mobileNav');

        function closePanel() {
          panel.style.display = 'none';
          btn.setAttribute('aria-expanded', 'false');
        }
        function togglePanel() {
          const open = btn.getAttribute('aria-expanded') === 'true';
          if (open) closePanel();
          else {
            panel.style.display = 'block';
            btn.setAttribute('aria-expanded', 'true');
          }
        }
        btn.addEventListener('click', togglePanel);
        panel.addEventListener('click', (e) => {
          const t = e.target;
          if (t.tagName === 'A') closePanel();
        });
        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') closePanel();
        });
      })();



      
    // Hide loader after page load
    window.addEventListener("load", () => {
      document.getElementById("loader").classList.add("hidden");
    });
 