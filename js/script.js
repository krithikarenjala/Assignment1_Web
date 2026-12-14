// Simple jQuery and JavaScript functions

$(document).ready(function () {

  // 1. Print button on Resume and Bio-Data pages
  $(".print-btn").click(function () {
    window.print();
  });

  // 2. Filter skills on Resume page
  $(".filter-btn").click(function () {
    var category = $(this).data("category");

    $(".filter-btn").removeClass("active");
    $(this).addClass("active");

    if (category === "all") {
      $(".skill-tag").show();
    } else {
      $(".skill-tag").hide();
      $('.skill-tag[data-category="' + category + '"]').show();
    }
  });

  // 3. Show or hide project details on Resume page
  $(".project-title").click(function () {
    $(this).next(".project-info").slideToggle();
  });

  // 4. Simple form validation on Contact page
  $("#contactForm").submit(function (event) {
    event.preventDefault();

    var name = $("#name").val().trim();
    var email = $("#email").val().trim();
    var message = $("#message").val().trim();
    var statusBox = $("#formStatus");

    statusBox.removeClass("success error").hide();

    if (name === "" || email === "" || message === "") {
      statusBox.addClass("error").text("Please fill in all fields.").show();
    } else {
      statusBox
        .addClass("success")
        .text("Thank you, " + name + "! Your message has been received.")
        .show();
      $("#contactForm")[0].reset();
    }
  });

});
