# Strategy

The brief asks for a review, not a joke about a dog: rating first, then the
complaint, then the thing the reviewer keeps coming back for. The line is
built in that order so the Yelp shape is visible in the first few words and
never crowds out the comedy.

Three choices carry it:

- The star rating is drawn with star characters and then argued with. The
  verdict the dog gives the household and the verdict it gives one object in
  it do not match, and that gap is where the laugh sits: a reviewer can
  dock a place a star and still rate the one thing that matters full marks.
- The complaints are pinned to one household rather than to dog life in
  general. Late walks, a vacuum treated as a sworn enemy, and good food
  eaten in front of the reviewer are habits of a specific owner, seen from
  floor level, in the dog's own scale of values.
- The turn is emotional, not another complaint. The owner shares the blanket
  and cries into the dog's fur, which reverses who comforts whom in the
  house. That is the detail a stock grumble about kibble cannot reach, and
  it earns the closing verdict instead of just repeating the rating.

The program around the line is deliberately plain: it validates the gate
(1 to 199 characters, one line, not only whitespace), pins the exact
character count so the wording cannot drift, writes UTF-8 so the stars
survive, and reads the file back to prove the bytes on disk are the line
that was entered.

## Validation

Ran main.ts twice from a foreign working directory; output byte-identical, 184 characters, one line, within the 1-199 gate.
