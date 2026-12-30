/* Cold Task One: three unseen tasks, one per arena. Every name, price, rule and date here is fictional.
   A learner gets a task from an arena they did NOT practise. No answers are stored in this file:
   the answer key is in the assessor guide, which is kept out of the learner site. */
window.COLD = {
  arenas: ['Work or trade', 'Study', 'Life administration'],
  assign: { 'Work or trade': ['S', 'L'], 'Study': ['W', 'L'], 'Life administration': ['W', 'S'] },
  tasks: {
    W: {
      code: 'CT1-W', lane: 'Work or trade', title: 'Paper for a booklet job',
      role: 'You help at Sunrise Copy Centre. Today is Monday 11 January 2027.',
      ask: 'Write an order note for the owner: how much paper to order, what it costs and when it will arrive. Then decide if your note is fit to hand over. Do not order anything.',
      sources: [
        { name: 'Owner’s message · today', lines: ['We print a school job on Friday 15 January: 150 booklets.', 'Each booklet has 16 A4 pages, printed on both sides of the paper.', 'Order enough paper for the job. Keep our minimum stock after it.'] },
        { name: 'Supplier price list · March 2025', lines: ['A4 white paper: ₹260 a ream.', 'Delivery: free.'] },
        { name: 'Stock sheet · today', lines: ['A4 white paper: 2 full reams and 200 loose sheets.', '1 ream = 500 sheets.'] },
        { name: 'Shop rules · June 2026', lines: ['Keep at least 3 reams of A4 in stock after any job.', 'Add 5% extra sheets to every job for waste.', 'Order full reams only.', 'The owner approves every order.'] },
        { name: 'Supplier price list · December 2026', lines: ['A4 white paper: ₹290 a ream.', 'Delivery: ₹80 for fewer than 10 reams. Free for 10 or more.', 'Delivery takes 3 working days. We work Monday to Saturday.'] }
      ],
      draft: 'Order note\nThe job needs 150 × 8 = 1,200 sheets. You have 1,200 sheets, so nothing is left after the job.\nOrder 3 reams to keep the minimum stock.\nCost: 3 × ₹260 = ₹780. Delivery is free.\nPlace the order on Thursday 14 January.'
    },
    S: {
      code: 'CT1-S', lane: 'Study', title: 'Entry for Display Day',
      role: 'Your team of three is entering Display Day at Lakeview College with a rainwater model. Today is Monday 11 January 2027.',
      ask: 'Prepare the entry slip (title and summary) and the cost list. Keep the rainwater idea. Then decide if the entry is ready to hand in.',
      sources: [
        { name: 'Display Day notice · January 2026', lines: ['Entries close on 31 January.', 'Summary: up to 150 words.', 'Model base: up to 120 cm × 60 cm.', 'Material cost: up to ₹800.', 'Mains or battery power is allowed.'] },
        { name: 'Your team’s plan', lines: ['Rain from a roof flows through a pipe into a tank. A small pump lifts the water back up.', 'Base board 100 cm × 60 cm: ₹180 (the shop can cut it, same price).', 'Clear pipe: 2 m at ₹45 a metre.', 'Two used bottles: free.', 'Small pump with a mains plug: ₹220.', 'Glue: ₹30.', 'Paint, only for looks: ₹45.'] },
        { name: 'Shop price list · January 2027', lines: ['Small battery pump: ₹160.', 'Batteries for it: ₹40.'] },
        { name: 'Display Day notice · January 2027', lines: ['Entries close on Friday 22 January at 4 pm.', 'Teams of 2 to 4.', 'Give a title and a summary of no more than 60 words.', 'Model base: no larger than 90 cm × 60 cm.', 'Material cost: no more than ₹500 for each team.', 'No mains electricity. Batteries are allowed.', 'A teacher must sign the entry slip before you hand it in.'] }
      ],
      draft: 'Title: Save Every Drop\nSummary: Our model shows how rainwater can be collected from a roof and stored for later use. Rain flows from the roof into a gutter, moves through a clear pipe and reaches a tank. A small pump lifts the water back to the roof so visitors can watch the cycle again. The model explains why saving rainwater helps homes, schools and farms during dry months. It also shows that a simple system can be built at low cost with used materials.\nCost: board ₹180, pipe ₹90, pump ₹220, glue and paint ₹75. Total ₹465. This is within the ₹800 limit.\nThe 100 cm base is fine. Hand in by 31 January.'
    },
    L: {
      code: 'CT1-L', lane: 'Life administration', title: 'A noisy table fan',
      role: 'You bought a table fan. It now makes a loud noise. Today is Monday 11 January 2027.',
      ask: 'You want your money back. Write a short message for the shop and a list of what to take. Say when you will go. Then decide if it is ready to use. Do not send anything.',
      sources: [
        { name: 'Your bill · City Home Appliances', lines: ['Date: Saturday 2 January 2027.', 'One table fan: ₹1,450.', 'Shop rules are printed on the back.'] },
        { name: 'Shop web page · saved in 2024', lines: ['Not happy? Return it within 15 days for your money back.', 'No box needed.'] },
        { name: 'Rules on the back of your bill', lines: ['Faulty item: bring it within 10 days of the bill date. The bill date is day 0.', 'Bring the bill, the box and all parts.', 'We check the fault at the counter. If it is faulty, we replace it.', 'We give money back only if we cannot replace it.', 'Open 10 am to 8 pm. Closed on Tuesdays.'] },
        { name: 'Maker’s warranty card', lines: ['1 year warranty.', 'Repair only, at the maker’s service centre.', 'Keep your bill.'] }
      ],
      draft: 'Dear Sir or Madam,\nI bought a table fan on 2 January for ₹1,450. It makes a loud noise. Under your 15 day return policy, please give me my money back. I will come on Saturday 16 January.\nTake: the fan and the bill. The box is not needed.'
    }
  }
};
