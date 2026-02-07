$(document).ready(function () {
  $('#Explore').click(function () {
    const optionList = $('.option');
    
    // Check if the list is visible
    if (optionList.is(':visible')) {
      optionList.slideUp(); // Hide it
    } else {
      optionList.slideDown(); // Show it
    }
  });

});
