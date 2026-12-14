/* ==========================================================================
   Resume & Bio-Data Website Scripts (jQuery + JavaScript)
   ========================================================================== */

(function () {
  "use strict";

  // Apply saved theme immediately to minimize flash
  var savedTheme = localStorage.getItem("site-theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);

  function updateThemeButton(theme) {
    var icon = document.getElementById("themeIcon");
    var label = document.getElementById("themeLabel");
    if (!icon || !label) return;
    if (theme === "dark") {
      icon.innerHTML = "&#9728;";
      label.textContent = "Light";
    } else {
      icon.innerHTML = "&#9790;";
      label.textContent = "Dark";
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    updateThemeButton(savedTheme);

    // Update footer year dynamically
    var yearEl = document.getElementById("currentYear");
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  });

  // jQuery-powered interactions
  if (window.jQuery) {
    $(function () {
      // 1. Theme toggle
      $("#themeToggle").on("click", function () {
        var current = $("html").attr("data-theme") === "dark" ? "dark" : "light";
        var next = current === "dark" ? "light" : "dark";
        $("html").attr("data-theme", next);
        localStorage.setItem("site-theme", next);
        updateThemeButton(next);
      });

      // 2. Mobile navigation menu toggle
      $("#menuToggle").on("click", function () {
        var $nav = $("#navLinks");
        $nav.toggleClass("open");
        var isExpanded = $nav.hasClass("open");
        $(this).attr("aria-expanded", isExpanded ? "true" : "false");
      });

      // Close mobile menu when a link is clicked
      $("#navLinks a").on("click", function () {
        $("#navLinks").removeClass("open");
        $("#menuToggle").attr("aria-expanded", "false");
      });

      // 3. Back to top button
      var $backToTop = $("#backToTop");
      $(window).on("scroll", function () {
        if ($(this).scrollTop() > 220) {
          $backToTop.fadeIn(200);
        } else {
          $backToTop.fadeOut(200);
        }
      });

      $backToTop.on("click", function () {
        $("html, body").animate({ scrollTop: 0 }, 400);
      });

      // 4. Print button (Resume & Bio-Data pages)
      $(".print-btn").on("click", function () {
        window.print();
      });

      // 5. Resume skills category filter
      $(".filter-btn").on("click", function () {
        var filter = $(this).data("filter");
        $(".filter-btn").removeClass("active");
        $(this).addClass("active");

        var $badges = $("#skillsList .skill-badge");
        if (filter === "all") {
          $badges.stop(true, true).fadeIn(200);
        } else {
          $badges.each(function () {
            var $badge = $(this);
            if ($badge.data("category") === filter) {
              $badge.stop(true, true).fadeIn(200);
            } else {
              $badge.stop(true, true).fadeOut(150);
            }
          });
        }
      });

      // 6. Collapsible project details on Resume page
      function toggleProjectCard($header) {
        var $details = $header.next(".project-details");
        var $indicator = $header.find(".toggle-indicator");
        var isExpanded = $header.attr("aria-expanded") === "true";

        $details.stop(true, true).slideToggle(220);
        $header.attr("aria-expanded", isExpanded ? "false" : "true");
        $indicator.html(isExpanded ? "Show Details +" : "Hide Details &minus;");
      }

      $(".project-header").on("click", function () {
        toggleProjectCard($(this));
      });

      $(".project-header").on("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleProjectCard($(this));
        }
      });

      // 7. Copy email button on Contact page
      $("#copyEmailBtn").on("click", function () {
        var email = $("#emailText").text().trim();
        var $btn = $(this);

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(function () {
            $btn.text("Copied!");
            setTimeout(function () {
              $btn.text("Copy Email");
            }, 2000);
          });
        } else {
          var $temp = $("<input>");
          $("body").append($temp);
          $temp.val(email).select();
          document.execCommand("copy");
          $temp.remove();
          $btn.text("Copied!");
          setTimeout(function () {
            $btn.text("Copy Email");
          }, 2000);
        }
      });

      // 8. Contact form validation and feedback
      $("#contactForm").on("submit", function (e) {
        e.preventDefault();
        $(".form-error").hide();
        $("#formFeedback").hide();

        var name = $.trim($("#senderName").val());
        var email = $.trim($("#senderEmail").val());
        var subject = $.trim($("#subject").val());
        var message = $.trim($("#message").val());
        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        var isValid = true;

        if (name.length < 2) {
          $("#nameError").show();
          isValid = false;
        }
        if (!emailPattern.test(email)) {
          $("#emailError").show();
          isValid = false;
        }
        if (subject.length < 2) {
          $("#subjectError").show();
          isValid = false;
        }
        if (message.length < 10) {
          $("#messageError").show();
          isValid = false;
        }

        if (isValid) {
          $("#formFeedback")
            .text("Thank you, " + name + "! Your message has been validated and prepared. You can also email directly at renjalakrithika@gmail.com.")
            .fadeIn(250);
          this.reset();
        }
      });
    });
  }
})();
