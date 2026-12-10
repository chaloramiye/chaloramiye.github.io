# Changelog

## 2026-12-10

### Crowd survey (website)
- In Janta Ka Jawab setup, **Crowd survey** picks a set and shows a QR code and an 8-digit code. Guests scan it and answer the set's 6 board questions and tie-breaker on their own phones (no account, no names). The host sees the count live.
- **Stop and see the answers** groups the same answer typed differently (capitals, punctuation, a plural s); tap one answer then another to join two that mean the same. **Open as my set** puts the result in the My sets editor: points are the share of guests who gave each answer; the jackpot keeps the set's own (estimated) answers and says so. Save, and it is first in the set list.
- Answers are kept on the host's phone until the next survey, so a reload loses nothing. Stopping removes the questions from the relay servers. Inside Claude, the survey points to the website (guests there would need Claude accounts).

### Who's here tonight
- A box on the home screen takes the names once (one per line; a couple can share a line). They fill Think Alike, One Clue, Name Place Animal Thing and Draw and Pass setups, the Tick-Tock points table, the card score sheets for player games, and the Janta Ka Jawab player counts (split into two teams).
- Only empty or default name lists are filled; names typed inside a game, a points table with scores, and team card games are left alone. Role Dealer, Mind Meter and Jodi Match keep their own setup (head count, team names, couples).

### Random mix
- **Janta Ka Jawab:** **Random mix** above the set list picks six questions from six different sets in the chosen group, keeping the single-single-single-double-double-triple ladder, plus a tie-breaker and jackpot. Questions this phone has not asked yet come first. A reload resumes the same mix.
- **Tick-Tock:** **Random mix** at the top of the set picker deals 20 rounds from the group's sets, never the same answer twice, easy rounds first. Changing the group deals a new mix.
- **TV fix:** sets the TV does not have (a Random mix or your own sets) now travel with the game, so the TV shows the same board. Before, your own sets could show nothing or the wrong set on the TV.

### Install, offline and new versions (website)
- **Add to home screen:** the site can be installed like an app (its own icon, full screen).
- **Offline:** once opened, the site opens again without internet (the TV link still needs it). It always loads the newest copy when online.
- **New version bar:** when a newer version is published while the page is open, a bar says so with a **Reload** button. The version number is under the privacy note.

### Home: Screen games, Group games, Card games
- Under the three main games, the home screen now has three cards instead of the six screen-game tiles and the Rule book card: **Screen games** (7), **Group games** (12) and **Card games** (8).
- Each card opens its own list. Screen games start straight away (their rules are inside each game); group and card games open their rules, and card games keep their score sheets. **Back** returns to the same list.

## 2026-12-09

### Privacy note
- A short note at the foot of the home screen: no accounts, ads or tracking; games and sets stay in the browser (or the host's Claude account); the website's TV link passes the game screen, including typed names, through free public servers under the 8-digit code, which keep the latest screen until it is replaced, so use first names only; Janta Ka Jawab points are estimates. The TV box says the same in one line.

### AI helpers (Claude version only)
- Only when the game is opened inside Claude, signed in: the AI runs on each host's own Claude plan, so it costs the site nothing. The website at chaloramiye.github.io has no AI and shows none of this.
- Answer matching and voice answers on the Janta Ka Jawab board were tried and removed: a manual tick on the answer is fewer taps. The board is manual again and the page no longer asks for the microphone.
- **My sets:** **Draft with AI** turns a short description of the occasion and the people into a full Janta Ka Jawab set (6 questions, tie-breaker, jackpot) in the editor. Nothing is saved until the host checks it and taps **Save**.

### Janta Ka Jawab: late answers and 4–6 answer boards
- **Late answers:** if the answer timer runs out and gives a strike (or ends a steal), the host can still tap the right answer during the pause before the next player's clock. The timed-out strike is cancelled and the answer scores. Tapping **Stop** on the pause keeps that window open as long as needed.
- **Board size:** each question now shows 4, 5 or 6 answers on the board, fixed per question so the phone and TV always agree. Only those answers score. Any further answers are listed for the host as "Also said, no points" (and for everyone once the round ends). Your own sets still show every answer.
- Every board question in all six groups (840 boards) now has 7–8 answers, so boards split roughly evenly between 4, 5 and 6 slots and the host always has extra answers to check against.

### TV: link a new host
- While a phone is linked, the TV's top bar shows **Link a new host**. The first tap asks; a second tap within 4 seconds drops that phone and shows a fresh code (and QR square), so another phone can take over. The old phone stays connected to nothing; the game on it is untouched.

### Scores and rules live inside each game
- The home screen no longer shows **Points table** or **Card scores**; only **Link a TV** stays.
  - Tick-Tock Defuser: **Points table** and **Rules & points** on its own screen.
  - Janta Ka Jawab: its own team scoreboard and **How to play**.
  - Card games: each game's page in the Rule book opens its own score sheet.
  - Screen games: each has its own scores and a rules panel. Role Dealer and Draw and Pass keep no score, so their panel is just **Rules**.

### Kachuful score sheet
- **Setup card before round 1:**
  - Number of decks (1–4; 52, 104, 156 or 208 cards). The most cards per player is worked out as ⌊52 × decks ÷ players⌋.
  - A custom maximum, never above that limit.
  - Round order: descending first or ascending first.
  - Who calls first in round 1.
  - Game length: full cycle, a set number of rounds, or until the host ends it.
  - Start is blocked if there are not enough cards.
- **Round sequence:** cards go up and down between 1 and the chosen maximum without repeating the endpoint. The header shows the round, cards, trump, next round's cards and direction.
- **Calling order:**
  - The first caller moves one seat each round, so everyone gets a turn.
  - The dealer is the player just before the first caller and calls last.
  - The order is shown, with the current caller highlighted.
- **Calls:**
  - Calls are tap chips from 0 to the round's cards.
  - The last caller's forbidden number (the one that makes the calls add up to the cards) is greyed out, with the reason shown.
  - Next round stays locked until every call is in and valid. Calls are re-checked whenever any call is edited.
- **Results:**
  - Only a Missed button. Everyone not marked Missed made their call.
  - Points are added once, when the host taps Next round (or Finish game / End game).
  - Scoring is unchanged: 0 → 10, n → n × 10 + 1, missed → 0 (or minus, if chosen).
- **Corrections:** past and finished rounds are locked. "Correct round N" unlocks one round so its calls or Missed marks can be changed. A round can never be scored twice.
- **Duplicate cards:** with two or more decks, a later identical card beats the earlier one. It never beats a higher card, and trump still beats every other suit. A "Who won this hand?" checker applies this.
- Saved games from before this update load as 1 deck, descending, with the same caller order and totals.
- The rule-book page is updated to match.

### My sets for every game
- **★ My sets** now has tabs: Tick-Tock, Janta Ka Jawab and Party games.
- **Tick-Tock:** "Write your own round" in the set editor: level, category, hidden answer, clue (refused if it names the answer) and the other answers you will accept. Your rounds mix with picked built-in rounds and show your own valid-answer list in play.
- **Janta Ka Jawab:** write whole sets: up to 12 questions (single, double or triple points), up to 8 answers each with points, plus an optional tie-breaker and an optional 5-question jackpot round. Your sets appear first in the set list, marked with a star, for every group. "Make your own set" is on the Janta Ka Jawab set list. Without a tie-breaker a level score is a draw; without a jackpot the game ends at the final score.
- **Party games:** your own cards for Think Alike, Jodi Match, Mind Meter, the clue game and the drawing game, and your own four column names for Name, Place, Animal, Thing. Each game's setup lets you play with built-in cards, yours only, or both.
- Saved on the device and, inside Claude, to your account. Export/Import backup includes everything.

### Tick-Tock Defuser
- New question library:
  - Kids: all 20 sets. The old Kids sets are retired.
  - Teens: all 20 sets. The old Teens sets are retired.
  - Youth: all 20 sets. The old Youth sets are retired.
  - Couples: all 20 sets. The old Couples sets are retired; rounds saved in My sets are untouched.
  - Family: all 20 sets. The old Family sets are retired; rounds saved in My sets are untouched.
  - Occasions: all 20 sets, Hindu festivals only (Diwali, Holi, Navratri and Dussehra, Ganpati, Rakhi, Janmashtami, Maha Shivratri, Sankranti and Lohri, Pongal, Onam, Ram Navami and Hanuman Jayanti, vrats and Shravan, Chhath, Gudi Padwa and Ugadi, Vishu and Bihu, Rath Yatra, Kumbh Mela, Tulsi Vivah and Kartik, Ganga Dussehra and Dev Deepawali, Thaipusam). The old Occasions sets, including Set 1 · Diwali special, are retired; the new Diwali set is now the default.
- Every round was checked against all earlier rounds for repeated categories and answers.

### Janta Ka Jawab
- New survey library, 20 sets per group, 12 questions each (3 single, 2 double, 1 triple, a tie-breaker and a 5-question jackpot). Points are estimates, not a real survey.
  - Kids: all 20 sets. The old Kids survey sets are retired.
  - Teens: all 20 sets. The old Teens survey sets are retired.
  - Youth: all 20 sets. The old Youth survey sets are retired.
  - Couples: all 20 sets. The 20 old Couples "Mix" survey sets are retired.
  - Family: all 20 sets (school mornings, dinner table, road trips, grandparents, festivals at home, pets, society life, sick days, shopping, photo albums, monsoon, chores, bedtime, the family WhatsApp group, traditions). The old Family survey sets are retired.
  - Occasions: all 20 sets, Hindu festivals only (Diwali, Holi, Navratri and Dussehra, Ganpati, Rakhi and Bhai Dooj, Janmashtami, Maha Shivratri, Sankranti and Lohri, Pongal, Onam, Ram Navami and Hanuman Jayanti, vrats and Shravan, Chhath, Gudi Padwa and Ugadi, Vishu and Bihu, Rath Yatra, Kumbh Mela, Tulsi Vivah and Kartik, Ganga Dussehra and Dev Deepawali, Thaipusam). The 4 old "Occasions mix" survey sets are retired.
  - All 120 sets are done: 20 for each of the six groups.
- Answers are labelled as estimates unless a question names a real survey source.
