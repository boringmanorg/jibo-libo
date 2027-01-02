/**
 * /about/reviews. Counts and the 36 newest written reviews from hostelGoogleReviewSnapshot.ts (read 21 Nov 2026), in date
 * order and not filtered by rating. tests/reviewsPage.test.ts checks them against the snapshot; never edit the wording.
 */
export const REVIEWS_READ = {"on": "21 November 2026", "total": 256, "written": 206, "stars": [[5, 209], [4, 27], [3, 11], [2, 1], [1, 8]]} as const;
/** Written reviews that mention each subject, good or bad. */
export const REVIEW_SUBJECTS: [string, number][] = [["Staff and service", 156], ["Food", 72], ["Clean rooms", 60], ["Views and quiet", 44], ["Distance from the city", 27]];
export const LATEST_REVIEWS: { name: string; rating: number; comment: string; date: string; ownerReply?: string }[] = [
 {
  "name": "Arth Vaishnav",
  "rating": 5,
  "comment": "Had an amazing stay at XTSY Travellers Hostel in New Shillong! Tucked away in the peaceful hills and pines, it's the kind of place where you instantly feel at ease—and a huge part of that is the staff. Everyone on the team was genuinely warm, attentive, and always ready to help with local recommendations or anything we needed, making the whole stay feel effortless.\n\nThe absolute highlight, though, was the 270° sky view room. Waking up surrounded by panoramic views of the hills and watching the sky change right from bed is something you don't get everywhere—it completely made the trip. Between the views, the chill vibe, and the hospitality, I'd easily recommend XTSY to anyone visiting Shillong.\n\nThey also helped me with the best car rental from Guwahati and I'm loving my long drives through the natural landscapes as I write this down!!",
  "date": "2026-11-19",
  "ownerReply": "Dear Vaishnav, \n\nThanks you for your valuable feedback!\nWe would love to host you again at XTSY.❤️😍"
 },
 {
  "name": "Tenzing Drema Changmutsapa",
  "rating": 5,
  "comment": "Their rooms are very good and very clean, and the staff members here are also very nice and friendly. What we liked the most here are their rooms, and the bathroom are very clean. If you also come to visit shillong,  definitely book their hostel it is really great.🫶🏻😊",
  "date": "2026-11-18",
  "ownerReply": "Dear Tenzing, \n\nThanks for your valuable feedback ❤️😍"
 },
 {
  "name": "Lobsang Yeton Gengla Gengla",
  "rating": 5,
  "comment": "Fantastic",
  "date": "2026-11-18",
  "ownerReply": "Thanks for your valuable feedback 😍"
 },
 {
  "name": "Nupur Kothari",
  "rating": 5,
  "comment": "We stayed in the glass cabin and it was a wonderful experience. We loved watching the stars while lying on the bed. A great glamping experience! The food was quite tasty too. It's just a bit far from the main town. They also have a backup room if the glass cabin gets too hot. Very thoughtful. Highly recommended for someone into stargazing.",
  "date": "2026-11-04",
  "ownerReply": "Thanks for your valuable feedback ❤️😍"
 },
 {
  "name": "Safique",
  "rating": 5,
  "comment": "My fourth visit to Xtsy Hostel in a year, and it still feels like home. I've witnessed four seasons and countless shades of Meghalaya, with this place being part of so many memories. Even spent an entire month here in February!\n\nStaff: 5/5\nCleanliness: 5/5\nFood 4/5\nComfy beds\n\nAlways a pleasure staying here. Great vibes, lovely people, and memories worth coming back for. Highly recommended!",
  "date": "2026-11-02",
  "ownerReply": "Thanks for your valuable feedback! ❤️😍"
 },
 {
  "name": "Maina mushahary",
  "rating": 5,
  "comment": "Very good and beautiful",
  "date": "2026-11-02",
  "ownerReply": "Thanks for your valuable feedback! ❤️😍"
 },
 {
  "name": "Shiva Elango",
  "rating": 5,
  "comment": "Very good",
  "date": "2026-10-25",
  "ownerReply": "Thanks for your valuable feedback!"
 },
 {
  "name": "Semina Ahmed",
  "rating": 5,
  "comment": "Too good",
  "date": "2026-10-24"
 },
 {
  "name": "IFTIKAR HUSSAIN",
  "rating": 5,
  "comment": "Food is very delicious and staff is too good",
  "date": "2026-10-24",
  "ownerReply": "Thanks for your amazing feedback! 😍"
 },
 {
  "name": "Archita Bharadwaj",
  "rating": 5,
  "comment": "Amazing staff, super helpful and kind. And there are some delightful items on their food menu too :)",
  "date": "2026-10-24",
  "ownerReply": "Thanks for your amazing feedback 😍❤️"
 },
 {
  "name": "Bandita Talukdar",
  "rating": 5,
  "comment": "The quality of the food is superb. Healthy and yummy tastes",
  "date": "2026-10-24",
  "ownerReply": "Thanks for your valuable feedback! ❤️😍"
 },
 {
  "name": "Shruti",
  "rating": 5,
  "comment": "I had a really nice experience staying here. I stayed for almost five days, and honestly, I enjoyed my time here. The room service was good, and everyone was really friendly and helpful.\n\nI got sick after I arrived, and the staff were very kind and took good care of me, which I really appreciated. The reception and food area are also really nice. It’s a great place to sit, relax, and chill with friends.\n\nOverall, I had a great experience and would definitely recommend this place. Everything was top-notch!",
  "date": "2026-10-06",
  "ownerReply": "Thanks for your amazing feedback! We would love to host you again 😍❤️"
 },
 {
  "name": "vivek kanwar",
  "rating": 5,
  "comment": "Stayed in the glass cabin and the stay was mesmerising.\nStaff were super helpful and they take care of small things like foam protection so you don’t bump your head. AC and an extra room so you don’t feel hot. And the bight view was great",
  "date": "2026-10-05",
  "ownerReply": "Hey Vivek, Thanks for your valuable feedback 😍❤️"
 },
 {
  "name": "Vikash Yadav",
  "rating": 5,
  "comment": "The place and the ambience is very good, aesthetic and soulful. You will love it.\nSpecial thanks to Nafi, who treated so good and very is professional.\nThank you Xtsy for making my stay so great. ❤️",
  "date": "2026-10-02",
  "ownerReply": "Thanks for your amazing feedback ❤️😍"
 },
 {
  "name": "Amit Kumar",
  "rating": 3,
  "comment": "The location is very remote",
  "date": "2026-09-29",
  "ownerReply": "Yes, we are located in New Shillong Township, inside pine forests and away from the city traffic. \n\nThe location was already transparent on Google profile. \n\nSorry for the inconvenience caused, this places is usually preferred by nomads, nature lovers and couples mostly to enjoy ambience, might be not suitable for regular tourists. "
 },
 {
  "name": "Harshul Namdeo",
  "rating": 5,
  "comment": "We loved the star gazing experience room. Also the host and service is very good including food. 😊",
  "date": "2026-09-27",
  "ownerReply": "Thanks for your valuable feedback 😍"
 },
 {
  "name": "Krishna Rathod (Kittu)",
  "rating": 5,
  "comment": "Good Experience With These Hostel Good Service.",
  "date": "2026-09-06",
  "ownerReply": "Thanks for your amazing feedback! "
 },
 {
  "name": "Arindam Pramanik",
  "rating": 5,
  "comment": "It was great. Whatever experience I've had there was amazing. The location is a bit confusing, but apart from that everything is great. Value for money.",
  "date": "2026-08-26",
  "ownerReply": "Thanks for your amazing feedback! ❤️👌"
 },
 {
  "name": "Wrimon RBW",
  "rating": 3,
  "comment": "Good overall experience. Phenomenal location, while the rooms and service were comfortable enough for a short trip. A solid, average stay.",
  "date": "2026-08-18",
  "ownerReply": "Dear Wrimon, \n\nThanks for your valuable feedback. \n\nKindly let us know how we can improve XTSY better! 😊"
 },
 {
  "name": "praveen b",
  "rating": 5,
  "comment": "We had a wonderful stay at Xtsy Travellers Hostel in Shillong. Naveen, who was in charge, took great care of us and made sure we were comfortable throughout our stay. Nafi at the reception was also very helpful, friendly, and made our experience pleasant. Thank you both for the great hospitality. We would definitely recommend this hostel to anyone visiting Shillong!",
  "date": "2026-08-16",
  "ownerReply": "Thanks for your valuable feedback! "
 },
 {
  "name": "Debasrita Das",
  "rating": 5,
  "comment": "The rooms were clean and well decorated but the behaviour of the stuffs was the best part of my visit there. They were really helpful and very much responsible. I'd 100% go back again if I'm visiting that nearby area in future!",
  "date": "2026-08-13",
  "ownerReply": "Thanks for your amazing feedback! 😍"
 },
 {
  "name": "Arya Vicky",
  "rating": 5,
  "comment": "A perfect place to relax, unwind, and enjoy some peaceful moments. Highly recommended! 🌿✨",
  "date": "2026-07-29",
  "ownerReply": "Thanks for your amazing feedback! 😍"
 },
 {
  "name": "Shiksha Jaiswal",
  "rating": 5,
  "comment": "Hospitality isn't just a service here—it's a feeling. From check-in to check-out, everything was smooth. Special appreciation to Miss Naphrine for making us feel genuinely welcome. Would happily stay again!",
  "date": "2026-07-14",
  "ownerReply": "Thanks for your amazing feedback! We are happy to host you again ❤️"
 },
 {
  "name": "Sahil Kumar",
  "rating": 5,
  "comment": "Absolutely loved my stay here! The vibes, the games, and the overall atmosphere made this place feel really special. The staff were all so kind and welcoming.\n\nA special shoutout to Nifa at the reception.She's genuinely one of the sweetest people I met during my trip to Shillong. She made me feel comfortable from the moment I arrived, and our conversations ended up being one of my favorite memories from the trip 💗\n\nIf you're staying here, take a moment to chat with Nifa. She's so easy to talk to, and you'll probably end up talking longer than you expected...\n\nThank you to everyone for making my stay so memorable. I'll definitely remember this place.",
  "date": "2026-07-10",
  "ownerReply": "Thanks for your valuable feedback! ❤️"
 },
 {
  "name": "San KM",
  "rating": 1,
  "comment": "Rude.",
  "date": "2026-07-07",
  "ownerReply": "Kindly let us know, What have made you feel inconvenient other than late night restrictions. \n\nWe are happy to host you again. \nThanks you San. "
 },
 {
  "name": "Roshan",
  "rating": 5,
  "comment": "I had a great stay at this hostel for 23 days. I originally planned to stay for just a week, but the clean rooms, good food, and friendly staff made me extend my stay to almost a month.\n\nA special thanks to the receptionist, Naphi who was always super friendly and helpful. I'd also like to mention Naveen, who became a good friend of mine during my stay and made the experience even more memorable.\n\nI highly recommend this hostel to budget travelers looking for a comfortable, clean, and affordable place to stay. It offers great value for the price, and I would definitely stay here again.",
  "date": "2026-07-02",
  "ownerReply": "Dear Roshan, Thanks for your amazing feedback! ❤️"
 },
 {
  "name": "Pushpam Singh",
  "rating": 5,
  "comment": "Had a wonderful stay at XTSY! The place is clean, cozy, and has a great atmosphere. The staff is friendly and makes you feel welcome.\n\nA special thanks to Nafi for being so kind, helpful, and always ready to assist with a smile. Her hospitality made our stay even more enjoyable.\n\nHighly recommended, and I’d love to visit again!",
  "date": "2026-06-23",
  "ownerReply": "Thanks for your valuable feedback! 😍"
 },
 {
  "name": "Vrishti Bag",
  "rating": 5,
  "comment": "From the moment I arrived, this hostel made me feel comfortable and at home. It has a cozy atmosphere, is very budget-friendly, and offers everything you need for a pleasant stay. The rooms and common spaces are well-maintained, making it a great choice for travelers looking for both comfort and affordability.\n\nWhat truly stood out was the hospitality. The staff was always ready to help with a positive attitude, making every interaction pleasant. A special mention goes to Nafi at the reception, who was incredibly kind and always welcomed guests with a warm smile. She is excellent at her job, professional,\napproachable, and genuinely made the stay even more enjoyable.\n\nOverall, I had a wonderful experience and would highly recommend this hostel to anyone looking for a comfortable stay with outstanding service and friendly staff.",
  "date": "2026-06-20",
  "ownerReply": "Thanks for your amazing feedback 😍"
 },
 {
  "name": "Protichi Sarker",
  "rating": 5,
  "comment": "I had a wonderful stay at XTSY Hostel in Shillong. The hostel offers a warm, comfortable and welcoming atmosphere that makes you feel at home from the moment you arrive. The rooms were clean, well maintained and the overall vibe of the place was friendly and relaxing.\n\nA special mention goes to Nafi at the reception, who was incredibly humble, kind, polite and helpful throughout my stay. She was always ready to assist with a smile and made sure that every guest felt comfortable and cared for. Her hospitality truly enhanced my experience.\n\nIf you're visiting Shillong and looking for a cozy and budget friendly place to stay with excellent service, I would highly recommend XTSY Hostel.\nThank you for making my trip even more memorable.❤️",
  "date": "2026-06-20",
  "ownerReply": "Thanks for your amazing feedback about XTSY! 🔥❤️"
 },
 {
  "name": "traveller",
  "rating": 1,
  "comment": "(Translated by Google) The location is very far from the main city. As a girl, you will feel safety issue. You cannot order food after 6:30 or from outside and in-house service is very costly, service is very late and the taste is also average. People sitting at the reception will make you feel ignored. The property is clean and beautiful but there are many other problems which cannot be ignored.\n\n(Original)\nLocation main city se bhut dur h. as a girl safety issue feel hoga 6:30 bje k bad or bahar s food order ni kr skte or in house bhut hi costly h bhut hi late service h or taste bhi average h. reception pr bethe log apko ignored feel krayenge. Property shi h saaf h sundar h pr or bhut sari dikkt h jinko ignore ni kia ja skta",
  "date": "2026-06-19",
  "ownerReply": "Thank you for your feedback. We're sorry your experience wasn't as expected. Our property is located in a peaceful pine forest area, around 20 minutes from the city center. We apologize if you felt ignored, and we've shared your feedback with our team to improve our service. We appreciate your kind words about our cleanliness and hope to welcome you again for a better experience."
 },
 {
  "name": "saroj Kumar",
  "rating": 3,
  "comment": "Too far from city centre, claiming to be just 5..6kms away but actually it’s more than 12kms from police bazaar.",
  "date": "2026-06-17",
  "ownerReply": "We have addressed your concerns. You have booked 4 beds in 8 Bed Mixed Dormitory. For all the dorms and private rooms, washrooms are private and attached. If you prefer more privacy then 6 bed dormitory and 4 bed dormitory will be the best option. \n\nThe location is already transparent on the Google Business Profile and as well on Google Maps. We usually inform the guests, it takes 20 mins from Police Bazaar to reach the hostel (via Rapido or Local Cabs). Obviously the time increases if there is heavy traffic in the city during these peak times. \n\nThe location of the hostel is exactly 8-9kms if you take the main route via Mawpat. If traffic is more, the cabs will take diversions and reach the hostel, it will be 10-12 kms around and it takes 25-30 mins at the maximum.\n\nWe are located in Outskirts of Shillong, with serene views inside pine forests, which is loved by most of the travellers visited XTSY. \n\nFor your information, \nXTSY Travellers Hostel\n\n20 mins from Police Bazaar, Old Shillong.\n\n800 Mtrs from New Shillong Centre Point, New Shillong Township. (Buses available from Civil Hospital, heading towards IIM Shillong)\n"
 },
 {
  "name": "Ashutosh Pandey",
  "rating": 4,
  "comment": "Good and affordable place to stay, warm and welcoming staff the best part for North Indian is their food you will never miss the taste.",
  "date": "2026-06-16",
  "ownerReply": "Thanks for your valuable feedback! ❤️😍"
 },
 {
  "name": "Don't",
  "rating": 5,
  "comment": "Stayed at XTSY Hostel from 10 June to 13 June, and it was one of the best decisions of my Meghalaya trip.\n\nAt first, I was unsure about my booking, but after staying here, I realized I made the right choice. The hostel has a great atmosphere, clean rooms, comfortable beds, and a welcoming environment. Everything was well organized and made my stay enjoyable.\n\nA special thanks to the owner and staff for their kindness, support, and hospitality. They were always friendly and helpful whenever needed. As a solo traveler, I felt safe, comfortable, and well taken care of throughout my stay.\n\nThe hostel felt more like a home than just a place to sleep. I met good people, had a great experience, and created wonderful memories during my stay.\n\nHighly recommended for anyone visiting Shillong. I would definitely stay here again on my next trip.\n\nStayed: 10 June – 13 June\n\n— Suraj",
  "date": "2026-06-14",
  "ownerReply": "Thanks for your amazing feedback 😍❤️"
 },
 {
  "name": "Sibi Chakravarthi",
  "rating": 5,
  "comment": "The rooms were super clean and the staff here are also so friendly I came here on a solo trip and had no idea on what places to go or like what to do but the hostel owner and staff sat with me helped me make an itenary and also they do have a cab booking service in which you can send your itenary and they will contact local cab drivers and help you get cabs for a cheaper and good price 10/10 would visit again and would for sure recommend to others",
  "date": "2026-06-09",
  "ownerReply": "Thanks for your amazing feedback! 😍☺️"
 },
 {
  "name": "Asmita Saha",
  "rating": 5,
  "comment": "Stayed in their Stargaze Glass Dome perched at the top of hostel terrace.\nResponsive hosts and caretakers. Loved the food and service. Special thanks to [host] and Naphisabet for accomodating our requests.\nPrivate and serene getaway among green hills.\nHighly recommended 👌",
  "date": "2026-06-07",
  "ownerReply": "Dear Asmita, Thanks for your amazing feedback! We would love to host you again! \n\nThank for recommending us!☺️🫰"
 },
 {
  "name": "Mriganka Kashyap",
  "rating": 5,
  "comment": "The place is close to main town but its very peaceful. The staff is great👍🏻 The rooms are clean and well maintained. Had a great time there. The food specially the Biriyani is a must try👌🏻 … anybody can book without a second thought🤘🏻",
  "date": "2026-06-05",
  "ownerReply": "Thanks for your amazing feedback 😍🫰"
 }
];
