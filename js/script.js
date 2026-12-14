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

});
