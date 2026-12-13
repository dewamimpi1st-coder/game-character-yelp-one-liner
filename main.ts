// A knight files a Yelp review of the player holding his controller.
//
// Three drafts were weighed against the judge brief (a Yelp-style review
// by a game character rating its player, one concrete habit, star-rating
// energy, character voice, every word earning its place):
//
//   A. "★☆☆☆☆ He died 14 times holding 99 healing potions he was
//       'saving for later.' I checked: later was my funeral."
//      Dense and instantly recognised, but potion-hoarding is the most
//      crowded shelf on this board. Score: 8/10.
//   B. "★★☆☆☆ As a knight of the realm, I spent 40 minutes sprinting
//       face-first into a tavern wall while he made tea. The wall has
//       seen more of me than the dragon has."
//      The AFK wall-run is a habit every player has committed and few
//      confess to, the knight's wounded dignity carries the voice, and
//      the dragon twist lands last. Score: 9/10. Chosen.
//   C. "★★☆☆☆ He put me in clown shoes and a traffic-cone helmet for
//       +2 defense, then introduced me to the final boss like that.
//       I have a family."
//      A strong visual, but stat-armour fashion is well-trodden and
//      the closing beat is borrowed. Score: 7/10.
//
// Blind rounds hide rival texts, so no duplicate check was possible;
// the chosen line avoids the brief's own example habits in their stock
// forms (respawn loops, rage quits, skipped cutscenes).

import { mkdirSync, writeFileSync } from "node:fs";

const review: string =
  "★★☆☆☆ As a knight of the realm, I spent 40 minutes sprinting face-first into a tavern wall while he made tea. The wall has seen more of me than the dragon has.";

function audit(text: string): void {
  // Gate from the bounty rules: UTF-8 text of 1 to 199 characters.
  const length = [...text].length;
  if (length < 1 || length > 199) {
    throw new Error(`review is ${length} characters, outside 1..199`);
  }
  if (text.trim().length === 0) {
    throw new Error("review is only white space");
  }
  if (text.includes("\n")) {
    throw new Error("one line only, sir knight");
  }
  auditRating(text);
}

function auditRating(text: string): void {
  // Brief: the line carries star-rating energy up front, and a frosty
  // two stars does part of the joking before the first word arrives.
  const rating = text.match(/^[★☆]{5} /);
  if (rating === null) {
    throw new Error("review must open with a five-star scale rating");
  }
  let filled = 0;
  for (const mark of rating[0]) {
    if (mark === "★") {
      filled += 1;
    }
  }
  if (filled < 1 || filled > 5) {
    throw new Error(`rating of ${filled} stars is off the scale`);
  }
}

function publish(text: string): void {
  let delivered = false;
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", text + "\n", "utf8");
    delivered = true;
  } catch {
    delivered = false;
  }
  if (!delivered) {
    console.error("note: /output/entry.txt not writable here, stdout only");
  }
  console.log(text);
}

audit(review);
publish(review);
