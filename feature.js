// PROJECT FILTER, written by Biswajit Das
//
// Goal: when a visitor clicks All, Machine learning or Web,
// show only the matching projects.
//
// The page already gives you:
//   buttons   class "filter",  data-filter="all", "ml" or "web"
//   projects  class "project", data-category="ml" or "web"
//   a class called "hidden" that hides an element
//   a class called "active" that highlights a button
//   an empty paragraph with id "filter-status"

// STEP 1. Select all the buttons and all the projects.
//         Look up: document.querySelectorAll


// STEP 2. Write a function that takes one input: the chosen category.
//         a) Loop through every project.
//         b) Use an if / else. Should this project be visible?
//            Two cases mean yes: the category matches, or the choice is "all".
//         c) Add or remove the "hidden" class.
//            Look up: dataset, classList.add, classList.remove
//         d) Count the visible projects and write the number
//            in the "filter-status" paragraph. Look up: textContent


// STEP 3. Loop through the buttons. Give each one a click listener that
//         calls your function with that button's data-filter value.
//         Look up: addEventListener


// STEP 4. Move the "active" class to the clicked button, and set its
//         aria-pressed to "true" and the others to "false".
