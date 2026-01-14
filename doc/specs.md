Minesweeper Home Task Assignment
The task is to replicate a classic Windows game, Minesweeper: https://minesweeper.online
Logical Requirements:
-
Static game board size: 9x9 cells
-
Static number of mines: 10 mines
-
Start/Restart functionality to generate new random board
-
Timer clock + counter for remaining mines
-
Right-click cell flagging that decreases the mines counter
-
Left click as in the original game:
-
If mine, game over, uncovering all the mines
-
If number > 0, uncover that single field
-
If number == 0, flood uncover all neighborings where number == 0 until you
find fields != 0
-
Clear win state when all non-mine fields have been uncovered
You can use the linked website example as a general direction but there are no specific
requirements for what your version should look like. You can do a standard look, or create
your own(can be ugly, don’t need to have images, color coding etc - we care about your
coding skills in this task, not design ones). Consider any visual quality to be nice-to-have, not
mandatory.
Technical Requirements:
-
Your code project must be either fully browsable AND playable in-browser; or,
supplied via a .ZIP file, for another developer to download, install and play.
-
The project must use Angular framework but you can use whichever Angular version
you are most comfortable with.
-
Use CSS or SCSS for styling. Avoid needless repetition and use some kind of
naming / organisation system e.g. BEM, SMACSS.
-
The grid should be created fresh with each new game.
-
There is no requirement to persist data between plays nor to some central server(or
any backend for that matter)
-
There is no need for tests.
Implementation notes
-
Angular best practice / typical methodology should be used.
-
Do not worry about using "latest & greatest" technical features. Favour good code &
correct methodology over trying to tick a checklist of features.
-
It would be worthwhile to demonstrate an understanding of Observables and
Promises.
-
The code must reflect your capability of delivering Production-ready code, take a
moment to review your solution, and ensure this is exactly the version you want to
present.
-
You can use any tools you want, including AI, but you are responsible for your code.
That means:
-
-
-
-
-
You must be able to explain any part of the code
You must be able to manually modify any part of the code upon request
You must be able to add features and reason about architecture of your code
on the fly. You must have an intrinsic understanding of your solution.
Any AI mistake is your mistake. Saying ‘oh, AI did that’ is not a valid excuse
or explanation.
The same goes for structuring, code quality and consistency across the
codebase
The project will need to be presented, showing the code, running the game, and explaining
the structure and logic. Prepare to answer why you have chosen certain directions and what
other options have you considered. As part of the review meeting we may request you to
modify your solution and/or add things or refactor existing code.