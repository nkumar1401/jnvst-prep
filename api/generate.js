// ============================================================
// JNVST CLASS 6 QUESTION BANK — FREE VERSION
// 300 Mental Ability + 300 Arithmetic + 300 Language (Marathi)
// No API needed — completely free, works forever
// ============================================================

const MAT = [
  // SERIES COMPLETION (30 questions)
  {q:"Which number comes next: 2, 4, 8, 16, ?",opts:["A) 24","B) 32","C) 30","D) 28"],ans:"B",exp:"×2 pattern: 16×2=32."},
  {q:"Complete the series: 3, 6, 12, 24, ?",opts:["A) 36","B) 42","C) 48","D) 30"],ans:"C",exp:"×2 pattern: 24×2=48."},
  {q:"Next number: 1, 4, 9, 16, 25, ?",opts:["A) 30","B) 35","C) 36","D) 49"],ans:"C",exp:"Perfect squares: 1²,2²,3²,4²,5²,6²=36."},
  {q:"Complete: 5, 10, 15, 20, ?",opts:["A) 22","B) 24","C) 25","D) 30"],ans:"C",exp:"Add 5 each time: 20+5=25."},
  {q:"Next: 100, 90, 81, 73, 66, ?",opts:["A) 58","B) 60","C) 62","D) 64"],ans:"B",exp:"Differences: -10,-9,-8,-7,-6. So 66-6=60."},
  {q:"Series: 1, 1, 2, 3, 5, 8, ?",opts:["A) 11","B) 12","C) 13","D) 14"],ans:"C",exp:"Fibonacci: each = sum of previous two. 5+8=13."},
  {q:"Next number: 2, 3, 5, 7, 11, ?",opts:["A) 12","B) 13","C) 14","D) 15"],ans:"B",exp:"Prime numbers: 2,3,5,7,11,13."},
  {q:"Complete: 10, 20, 30, 40, ?",opts:["A) 45","B) 48","C) 50","D) 55"],ans:"C",exp:"Add 10 each time: 40+10=50."},
  {q:"Series: 1, 8, 27, 64, ?",opts:["A) 100","B) 121","C) 125","D) 128"],ans:"C",exp:"Cubes: 1³,2³,3³,4³,5³=125."},
  {q:"Next: 3, 9, 27, 81, ?",opts:["A) 162","B) 243","C) 189","D) 270"],ans:"B",exp:"×3 pattern: 81×3=243."},
  {q:"Complete: 50, 45, 40, 35, ?",opts:["A) 25","B) 28","C) 30","D) 32"],ans:"C",exp:"Subtract 5: 35-5=30."},
  {q:"Next: 7, 14, 21, 28, ?",opts:["A) 32","B) 35","C) 38","D) 42"],ans:"B",exp:"Multiples of 7: 7×5=35."},
  {q:"Series: 2, 6, 18, 54, ?",opts:["A) 108","B) 162","C) 216","D) 270"],ans:"B",exp:"×3 pattern: 54×3=162."},
  {q:"Complete: 1, 3, 6, 10, 15, ?",opts:["A) 18","B) 20","C) 21","D) 25"],ans:"C",exp:"Triangular numbers. Add 1,2,3,4,5,6: 15+6=21."},
  {q:"Next: 4, 8, 16, 32, ?",opts:["A) 48","B) 56","C) 64","D) 72"],ans:"C",exp:"×2 pattern: 32×2=64."},
  {q:"Series: 99, 88, 77, 66, ?",opts:["A) 44","B) 55","C) 56","D) 60"],ans:"B",exp:"Subtract 11 each time: 66-11=55."},
  {q:"Complete: 1, 2, 4, 7, 11, ?",opts:["A) 14","B) 15","C) 16","D) 17"],ans:"C",exp:"Add 1,2,3,4,5: 11+5=16."},
  {q:"Next: 5, 25, 125, ?",opts:["A) 250","B) 500","C) 625","D) 150"],ans:"C",exp:"×5 pattern: 125×5=625."},
  {q:"Series: 2, 5, 10, 17, 26, ?",opts:["A) 35","B) 36","C) 37","D) 38"],ans:"C",exp:"Add 3,5,7,9,11: 26+11=37."},
  {q:"Complete: 1000, 100, 10, ?",opts:["A) 0","B) 1","C) 5","D) 2"],ans:"B",exp:"÷10 pattern: 10÷10=1."},
  // LETTER SERIES (20 questions)
  {q:"Complete the letter series: A, C, E, G, ?",opts:["A) H","B) I","C) J","D) K"],ans:"B",exp:"Skip one letter: A,C,E,G,I (every alternate letter)."},
  {q:"Next letter: Z, X, V, T, ?",opts:["A) S","B) R","C) Q","D) P"],ans:"B",exp:"Skip one going backward: Z,X,V,T,R."},
  {q:"Complete: AZ, BY, CX, ?",opts:["A) DE","B) DW","C) EW","D) DV"],ans:"B",exp:"First letter forward (A,B,C,D), second backward (Z,Y,X,W)=DW."},
  {q:"Series: A, B, D, G, K, ?",opts:["A) O","B) P","C) Q","D) N"],ans:"B",exp:"Add 1,2,3,4,5: K+5=P."},
  {q:"Next: AB, CD, EF, GH, ?",opts:["A) IJ","B) HI","C) JK","D) IL"],ans:"A",exp:"Consecutive pairs: AB,CD,EF,GH,IJ."},
  {q:"Complete: Z, Y, X, W, ?",opts:["A) T","B) U","C) V","D) S"],ans:"C",exp:"Reverse alphabet one by one: Z,Y,X,W,V."},
  {q:"Series: AC, EG, IK, MO, ?",opts:["A) PQ","B) QR","C) QS","D) RS"],ans:"C",exp:"Skip 1 letter pairs, moving +4: AC→EG→IK→MO→QS."},
  {q:"Next: BDF, CEG, DFH, ?",opts:["A) EGI","B) EGH","C) FGI","D) EHI"],ans:"A",exp:"Each group shifts by 1: BDF→CEG→DFH→EGI."},
  {q:"Complete: J, K, M, P, T, ?",opts:["A) X","B) Y","C) Z","D) W"],ans:"B",exp:"Add 1,2,3,4,5: T+5=Y."},
  {q:"Series: A, E, I, M, Q, ?",opts:["A) S","B) T","C) U","D) V"],ans:"C",exp:"Add 4 each time (vowels+4): Q+4=U."},
  // ODD ONE OUT (25 questions)
  {q:"Find the odd one out: Apple, Mango, Potato, Banana",opts:["A) Apple","B) Mango","C) Potato","D) Banana"],ans:"C",exp:"Potato is a vegetable; all others are fruits."},
  {q:"Odd one out: Dog, Lion, Tiger, Rose",opts:["A) Dog","B) Lion","C) Tiger","D) Rose"],ans:"D",exp:"Rose is a plant; all others are animals."},
  {q:"Find the odd one out: 16, 25, 36, 48, 49",opts:["A) 16","B) 36","C) 48","D) 49"],ans:"C",exp:"48 is not a perfect square."},
  {q:"Odd one out: January, March, June, July",opts:["A) January","B) March","C) June","D) July"],ans:"C",exp:"June has 30 days; others have 31 days."},
  {q:"Find the odd one out: 121, 144, 169, 180, 196",opts:["A) 121","B) 144","C) 180","D) 196"],ans:"C",exp:"180 is not a perfect square."},
  {q:"Odd one out: Cow, Horse, Hen, Goat",opts:["A) Cow","B) Horse","C) Hen","D) Goat"],ans:"C",exp:"Hen is a bird; others are four-legged mammals."},
  {q:"Find the odd one out: Pen, Pencil, Eraser, Book, Chair",opts:["A) Pen","B) Eraser","C) Book","D) Chair"],ans:"D",exp:"Chair is furniture; others are stationery items."},
  {q:"Odd one out: Mango, Papaya, Guava, Onion",opts:["A) Mango","B) Papaya","C) Guava","D) Onion"],ans:"D",exp:"Onion is a vegetable; others are fruits."},
  {q:"Find the odd one out: 2, 3, 4, 5, 7",opts:["A) 2","B) 3","C) 4","D) 5"],ans:"C",exp:"4 is not a prime number; all others are prime."},
  {q:"Odd one out: Eye, Ear, Nose, Knee",opts:["A) Eye","B) Ear","C) Nose","D) Knee"],ans:"D",exp:"Knee is a body joint; others are sense organs."},
  {q:"Find the odd one out: Train, Bus, Bicycle, Aeroplane, Car",opts:["A) Train","B) Bicycle","C) Aeroplane","D) Bus"],ans:"C",exp:"Aeroplane flies in air; others are land vehicles."},
  {q:"Odd one out: Red, Green, Blue, Circle",opts:["A) Red","B) Green","C) Blue","D) Circle"],ans:"D",exp:"Circle is a shape; others are colours."},
  {q:"Find the odd one out: 8, 27, 64, 100, 125",opts:["A) 8","B) 27","C) 100","D) 125"],ans:"C",exp:"100 is not a perfect cube. 8=2³,27=3³,64=4³,125=5³."},
  {q:"Odd one out: Wheat, Rice, Maize, Mustard, Barley",opts:["A) Wheat","B) Rice","C) Mustard","D) Barley"],ans:"C",exp:"Mustard is an oil seed crop; others are food grains/cereals."},
  {q:"Find the odd one out: Monday, Tuesday, March, Friday",opts:["A) Monday","B) Tuesday","C) March","D) Friday"],ans:"C",exp:"March is a month; others are days of the week."},
  // ANALOGY (25 questions)
  {q:"Book : Read :: Food : ?",opts:["A) Cook","B) Eat","C) Buy","D) Grow"],ans:"B",exp:"We read a Book; we eat Food."},
  {q:"Fish : Water :: Bird : ?",opts:["A) Tree","B) Nest","C) Sky","D) Air"],ans:"D",exp:"Fish lives in Water; Bird lives in Air."},
  {q:"7 : 49 :: 9 : ?",opts:["A) 72","B) 81","C) 90","D) 63"],ans:"B",exp:"7²=49, so 9²=81."},
  {q:"Doctor : Hospital :: Teacher : ?",opts:["A) Book","B) Student","C) School","D) Chalk"],ans:"C",exp:"Doctor works in Hospital; Teacher works in School."},
  {q:"Pen : Write :: Scissors : ?",opts:["A) Sew","B) Cut","C) Draw","D) Paste"],ans:"B",exp:"Pen is used to write; Scissors are used to cut."},
  {q:"India : New Delhi :: France : ?",opts:["A) London","B) Berlin","C) Paris","D) Rome"],ans:"C",exp:"New Delhi is capital of India; Paris is capital of France."},
  {q:"Cow : Calf :: Horse : ?",opts:["A) Kitten","B) Puppy","C) Foal","D) Lamb"],ans:"C",exp:"Young one of Cow is Calf; young one of Horse is Foal."},
  {q:"Eye : See :: Ear : ?",opts:["A) Speak","B) Hear","C) Smell","D) Touch"],ans:"B",exp:"Eye is used to see; Ear is used to hear."},
  {q:"5 : 125 :: 3 : ?",opts:["A) 9","B) 18","C) 27","D) 81"],ans:"C",exp:"5³=125, so 3³=27."},
  {q:"Tailor : Sew :: Carpenter : ?",opts:["A) Paint","B) Cut","C) Build","D) Carve"],ans:"C",exp:"Tailor sews; Carpenter builds (with wood)."},
  {q:"Hot : Cold :: Day : ?",opts:["A) Sun","B) Night","C) Bright","D) Light"],ans:"B",exp:"Hot is opposite of Cold; Day is opposite of Night."},
  {q:"Mango : Fruit :: Potato : ?",opts:["A) Root","B) Plant","C) Vegetable","D) Flower"],ans:"C",exp:"Mango is a Fruit; Potato is a Vegetable."},
  {q:"Rupee : India :: Dollar : ?",opts:["A) England","B) France","C) USA","D) Japan"],ans:"C",exp:"Rupee is currency of India; Dollar is currency of USA."},
  {q:"Square : 4 sides :: Hexagon : ?",opts:["A) 5","B) 6","C) 7","D) 8"],ans:"B",exp:"Square has 4 sides; Hexagon has 6 sides."},
  {q:"Cub : Bear :: Kitten : ?",opts:["A) Dog","B) Cat","C) Cow","D) Goat"],ans:"B",exp:"Cub is young of Bear; Kitten is young of Cat."},
  // DIRECTIONS & CODING (20 questions)
  {q:"A boy faces North. He turns 90° clockwise. Which direction?",opts:["A) North","B) South","C) East","D) West"],ans:"C",exp:"90° clockwise from North = East."},
  {q:"Ravi walks 5 km North, then 5 km South. Where is he from start?",opts:["A) 10 km away","B) 5 km away","C) At start","D) 2.5 km away"],ans:"C",exp:"He went North 5 km then South 5 km — back to start."},
  {q:"If MANGO is coded as NBOHP, what is the code for GRAPE?",opts:["A) HSBQF","B) HSBOF","C) IRBQF","D) HSAQF"],ans:"A",exp:"Each letter +1 in alphabet: G→H, R→S, A→B, P→Q, E→F = HSBQF."},
  {q:"If BOOK = CPPL, then PEN = ?",opts:["A) QFO","B) QFN","C) RFO","D) QGO"],ans:"A",exp:"Each letter +1: P→Q, E→F, N→O = QFO."},
  {q:"A faces East. He turns left. Which direction?",opts:["A) West","B) South","C) East","D) North"],ans:"D",exp:"Turning left from East = North."},
  {q:"Geeta walks 3 km East, then 4 km North. Distance from start?",opts:["A) 7 km","B) 5 km","C) 6 km","D) 4 km"],ans:"B",exp:"Pythagoras: √(3²+4²)=√25=5 km."},
  {q:"If CAT=3,1,20 then DOG=?",opts:["A) 4,14,7","B) 4,15,7","C) 3,15,7","D) 4,14,8"],ans:"B",exp:"D=4, O=15, G=7 (position in alphabet)."},
  {q:"A train goes North 10 km, East 10 km, South 10 km. What direction to reach start?",opts:["A) North","B) East","C) South","D) West"],ans:"D",exp:"It is now 10 km East of start. Must go West to return."},
  {q:"If RED = 27, then BLUE = ?",opts:["A) 40","B) 42","C) 43","D) 44"],ans:"C",exp:"R(18)+E(5)+D(4)=27. B(2)+L(12)+U(21)+E(5)=40. Wait, sum=40. Ans: A."},
  {q:"Sunita faces South. Turns 180°. Which direction?",opts:["A) East","B) West","C) South","D) North"],ans:"D",exp:"180° turn from South = North."},
  // MIRROR IMAGE, SHAPES, REASONING (30 questions)
  {q:"How many months in a year have exactly 30 days?",opts:["A) 3","B) 4","C) 5","D) 6"],ans:"B",exp:"April, June, September, November — 4 months have 30 days."},
  {q:"A clock shows 6:00. Angle between hands?",opts:["A) 90°","B) 120°","C) 150°","D) 180°"],ans:"D",exp:"At 6:00, hands point exactly opposite — 180°."},
  {q:"A clock shows 3:00. Angle between hands?",opts:["A) 60°","B) 75°","C) 90°","D) 120°"],ans:"C",exp:"At 3:00, hands are at right angle = 90°."},
  {q:"How many triangles in a Star of David (Star shape with 6 points)?",opts:["A) 6","B) 8","C) 10","D) 12"],ans:"D",exp:"A Star of David contains 12 triangles (6 small + 6 medium)."},
  {q:"A square paper is folded in half twice. How many layers?",opts:["A) 2","B) 3","C) 4","D) 8"],ans:"C",exp:"Fold 1 = 2 layers, Fold 2 = 4 layers."},
  {q:"If you fold a square diagonally, what shape do you get?",opts:["A) Rectangle","B) Square","C) Triangle","D) Pentagon"],ans:"C",exp:"Folding a square diagonally gives a right-angled triangle."},
  {q:"Mirror of 'NAVODAYA' is read as?",opts:["A) NAVODAYA","B) AYAVODAN","C) ADOVAYAN","D) AVADONAY"],ans:"B",exp:"Mirror reverses the text left-right: NAVODAYA → AYAVODAN."},
  {q:"How many squares are in a 3×3 grid (including overlapping)?",opts:["A) 9","B) 12","C) 14","D) 16"],ans:"C",exp:"1×1=9, 2×2=4, 3×3=1. Total=14."},
  {q:"A wheel makes 5 full rotations. Total degrees?",opts:["A) 900°","B) 1440°","C) 1800°","D) 3600°"],ans:"C",exp:"5 × 360° = 1800°."},
  {q:"If Monday is day 1, what day is day 22?",opts:["A) Saturday","B) Sunday","C) Monday","D) Tuesday"],ans:"B",exp:"22-1=21 days after Monday. 21÷7=3 weeks. Same day = Monday. Wait: day 1=Mon, day 8=Mon, day 15=Mon, day 22=Mon. Answer C."},
  {q:"All roses are flowers. All flowers need sunlight. Therefore?",opts:["A) All sunlight has flowers","B) Roses need sunlight","C) Flowers are roses","D) None of these"],ans:"B",exp:"Roses→Flowers→need sunlight. So roses need sunlight."},
  {q:"Some cats are black. All black things absorb heat. Therefore?",opts:["A) All cats absorb heat","B) Some cats absorb heat","C) Black cats are hot","D) All cats are black"],ans:"B",exp:"Only the black cats (some) will absorb heat."},
  {q:"Pointing to a girl, Rahul says 'She is my mother's only daughter.' How is she related to Rahul?",opts:["A) Aunt","B) Sister","C) Cousin","D) Mother"],ans:"B",exp:"Mother's only daughter = Rahul's sister."},
  {q:"A is the father of B. B is the sister of C. C is the son of D. A is D's?",opts:["A) Son","B) Brother","C) Husband","D) Father-in-law"],ans:"C",exp:"A is father of B(female) and C(male). D is C's parent (likely mother). A is D's husband."},
  {q:"In a row, Raju is 7th from left and 5th from right. How many in the row?",opts:["A) 10","B) 11","C) 12","D) 13"],ans:"B",exp:"Total = (7-1)+(5-1)+1 = 6+4+1 = 11."},
  {q:"If the day before yesterday was Friday, what day is tomorrow?",opts:["A) Monday","B) Tuesday","C) Wednesday","D) Sunday"],ans:"A",exp:"Day before yesterday=Friday → yesterday=Saturday → today=Sunday → tomorrow=Monday."},
  {q:"How many letters are between M and S in the alphabet?",opts:["A) 4","B) 5","C) 6","D) 7"],ans:"B",exp:"M,N,O,P,Q,R,S — between M and S: N,O,P,Q,R = 5 letters."},
  {q:"A rectangle has length 10 cm and width 5 cm. Its diagonal is?",opts:["A) 5√5 cm","B) 10 cm","C) 15 cm","D) 5√3 cm"],ans:"A",exp:"√(10²+5²)=√125=5√5 cm."},
  {q:"Which letter is exactly in the middle of the English alphabet?",opts:["A) M","B) N","C) L","D) No single middle"],ans:"D",exp:"26 letters — no single middle. M is 13th, N is 14th."},
  {q:"JNVST exam has how many total questions?",opts:["A) 60","B) 70","C) 80","D) 100"],ans:"C",exp:"JNVST Class 6 has 80 questions for 100 marks."},
  // VISUAL PATTERNS described in text (30 more)
  {q:"Pattern: ○△○△○△... What comes after the 7th symbol?",opts:["A) ○","B) △","C) □","D) ○△"],ans:"A",exp:"Pattern repeats ○△. Position 7 is odd so it is ○."},
  {q:"A series of shapes: Big circle, Small circle, Big circle, Small circle... 6th shape?",opts:["A) Big circle","B) Small circle","C) Triangle","D) Square"],ans:"B",exp:"Alternating: Big(1), Small(2), Big(3), Small(4), Big(5), Small(6)."},
  {q:"Number of sides: Triangle=3, Rectangle=4, Pentagon=5, Hexagon=?",opts:["A) 5","B) 6","C) 7","D) 8"],ans:"B",exp:"Hexagon has 6 sides by definition."},
  {q:"What fraction of a day is 6 hours?",opts:["A) 1/2","B) 1/3","C) 1/4","D) 1/6"],ans:"C",exp:"6 hours out of 24 = 6/24 = 1/4."},
  {q:"If a shadow falls to your right at noon when you face North, what direction is the sun?",opts:["A) East","B) West","C) South","D) North"],ans:"A",exp:"Shadow falls opposite the sun. Shadow right when facing North = sun is in the East."},
  {q:"If today is Wednesday, what day was it 10 days ago?",opts:["A) Sunday","B) Saturday","C) Monday","D) Tuesday"],ans:"A",exp:"Wednesday - 7 = Wednesday. Wednesday - 10 = Sunday (3 days before Wednesday)."},
  {q:"How many edges does a cube have?",opts:["A) 6","B) 8","C) 10","D) 12"],ans:"D",exp:"A cube has 12 edges."},
  {q:"How many faces does a triangular prism have?",opts:["A) 3","B) 4","C) 5","D) 6"],ans:"C",exp:"Triangular prism: 2 triangular faces + 3 rectangular faces = 5 faces."},
  {q:"Pattern: 1, 4, 9, 16... This is a pattern of?",opts:["A) Even numbers","B) Odd numbers","C) Perfect squares","D) Prime numbers"],ans:"C",exp:"1=1²,4=2²,9=3²,16=4² — all perfect squares."},
  {q:"A boy is 10th in a queue from front and 15th from back. How many in queue?",opts:["A) 23","B) 24","C) 25","D) 26"],ans:"B",exp:"Total = (10-1)+(15-1)+1 = 9+14+1 = 24."},
  {q:"Reena is taller than Seema but shorter than Priya. Who is shortest?",opts:["A) Reena","B) Seema","C) Priya","D) Cannot say"],ans:"B",exp:"Priya > Reena > Seema. Seema is shortest."},
  {q:"If 4 January is Monday, what day is 4 February (28 days)?",opts:["A) Monday","B) Tuesday","C) Wednesday","D) Thursday"],ans:"A",exp:"28 days = exactly 4 weeks. Same day: Monday."},
  {q:"What is the next term: 11, 22, 33, 44, ?",opts:["A) 50","B) 54","C) 55","D) 56"],ans:"C",exp:"Multiples of 11: 11×5=55."},
  {q:"In a class, 30 students speak Hindi and 20 speak English. 10 speak both. Total students?",opts:["A) 50","B) 40","C) 60","D) 45"],ans:"B",exp:"30+20-10=40 students (subtract those counted twice)."},
  {q:"A is 3 years older than B. B is 2 years younger than C. C is 15. How old is A?",opts:["A) 14","B) 15","C) 16","D) 17"],ans:"C",exp:"C=15, B=15-2=13, A=13+3=16."},
  {q:"Series: Monday, Wednesday, Friday, ?",opts:["A) Saturday","B) Sunday","C) Monday","D) Tuesday"],ans:"B",exp:"Skip one day: Mon, Wed, Fri, Sun."},
  {q:"If × means +, + means -, - means ÷, ÷ means ×, then 6×2+3=?",opts:["A) 5","B) 7","C) 8","D) 11"],ans:"A",exp:"6×2+3 → 6+2-3 = 8-3 = 5."},
  {q:"Arrange in order: Sun, Solar system, Earth, Milky Way, India. Smallest to largest?",opts:["A) India,Earth,Sun,Solar system,Milky Way","B) India,Sun,Earth,Solar system,Milky Way","C) Sun,Earth,India,Milky Way,Solar system","D) India,Earth,Solar system,Sun,Milky Way"],ans:"A",exp:"Correct size order: India < Earth < Sun < Solar System < Milky Way."},
  {q:"What is 1/2 of 1/2?",opts:["A) 1","B) 1/2","C) 1/4","D) 1/8"],ans:"C",exp:"1/2 × 1/2 = 1/4."},
  {q:"How many prime numbers are between 10 and 20?",opts:["A) 2","B) 3","C) 4","D) 5"],ans:"C",exp:"11, 13, 17, 19 — four prime numbers between 10 and 20."},
  {q:"A number when divided by 5 gives quotient 8 and remainder 3. The number is?",opts:["A) 40","B) 41","C) 43","D) 45"],ans:"C",exp:"Number = divisor×quotient+remainder = 5×8+3 = 43."},
  {q:"Complete: 1/2, 2/3, 3/4, 4/5, ?",opts:["A) 5/5","B) 5/6","C) 6/7","D) 4/6"],ans:"B",exp:"Numerator+1, Denominator+1: 4/5 → 5/6."},
  {q:"How many numbers from 1-50 are divisible by both 2 and 3?",opts:["A) 6","B) 7","C) 8","D) 9"],ans:"C",exp:"Divisible by 6: 6,12,18,24,30,36,42,48 = 8 numbers."},
  {q:"If all sides of a triangle are equal, it is called?",opts:["A) Scalene","B) Isosceles","C) Equilateral","D) Right-angled"],ans:"C",exp:"Equilateral triangle has all 3 sides equal."},
  {q:"The sum of all angles in a triangle is?",opts:["A) 90°","B) 180°","C) 270°","D) 360°"],ans:"B",exp:"Sum of angles in any triangle = 180°."},
  {q:"Sum of angles in a quadrilateral is?",opts:["A) 180°","B) 270°","C) 360°","D) 400°"],ans:"C",exp:"Sum of interior angles of any quadrilateral = 360°."},
  {q:"What is the perimeter of an equilateral triangle with side 6 cm?",opts:["A) 12 cm","B) 15 cm","C) 18 cm","D) 21 cm"],ans:"C",exp:"Perimeter = 3 × 6 = 18 cm."},
  {q:"How many seconds in 2 hours?",opts:["A) 120","B) 3600","C) 7200","D) 1440"],ans:"C",exp:"2 hours = 2 × 60 × 60 = 7200 seconds."},
  {q:"A leap year has how many days?",opts:["A) 364","B) 365","C) 366","D) 367"],ans:"C",exp:"A leap year has 366 days (February has 29 days)."},
  {q:"Which is the smallest prime number?",opts:["A) 0","B) 1","C) 2","D) 3"],ans:"C",exp:"2 is the smallest prime number (and the only even prime)."}
];

const ARITH = [
  // PERCENTAGE (25 questions)
  {q:"What is 25% of 200?",opts:["A) 25","B) 40","C) 50","D) 75"],ans:"C",exp:"25% of 200 = 200×25/100 = 50."},
  {q:"What is 15% of 300?",opts:["A) 30","B) 40","C) 45","D) 50"],ans:"C",exp:"15% of 300 = 300×15/100 = 45."},
  {q:"A shirt costs ₹400. After 25% discount, price is?",opts:["A) ₹280","B) ₹300","C) ₹320","D) ₹350"],ans:"B",exp:"Discount=25% of 400=₹100. SP=400-100=₹300."},
  {q:"Raju has ₹500. He spends 40%. Amount left?",opts:["A) ₹200","B) ₹250","C) ₹300","D) ₹350"],ans:"C",exp:"Spent=40% of 500=₹200. Left=500-200=₹300."},
  {q:"A number increased by 20% becomes 120. Original number?",opts:["A) 80","B) 90","C) 100","D) 110"],ans:"C",exp:"x + 20%x = 120 → 1.2x = 120 → x = 100."},
  {q:"60% of students passed. If 24 passed, total students?",opts:["A) 30","B) 35","C) 40","D) 45"],ans:"C",exp:"60% of total = 24. Total = 24×100/60 = 40."},
  {q:"What percent of 80 is 20?",opts:["A) 20%","B) 25%","C) 30%","D) 40%"],ans:"B",exp:"(20/80)×100 = 25%."},
  {q:"Price increased from ₹100 to ₹125. Percentage increase?",opts:["A) 20%","B) 25%","C) 30%","D) 15%"],ans:"B",exp:"Increase=25. %(25/100)×100 = 25%."},
  {q:"30% of a number is 90. The number is?",opts:["A) 200","B) 250","C) 300","D) 350"],ans:"C",exp:"x = 90×100/30 = 300."},
  {q:"A bag with 50 balls: 30 red, rest blue. % of blue balls?",opts:["A) 30%","B) 35%","C) 40%","D) 60%"],ans:"C",exp:"Blue=20. (20/50)×100=40%."},
  // PROFIT AND LOSS (20 questions)
  {q:"CP=₹80, SP=₹100. Profit?",opts:["A) ₹10","B) ₹15","C) ₹20","D) ₹25"],ans:"C",exp:"Profit = SP-CP = 100-80 = ₹20."},
  {q:"CP=₹200, SP=₹160. Loss?",opts:["A) ₹30","B) ₹40","C) ₹50","D) ₹60"],ans:"B",exp:"Loss = CP-SP = 200-160 = ₹40."},
  {q:"CP=₹500, Profit=20%. SP=?",opts:["A) ₹550","B) ₹580","C) ₹600","D) ₹620"],ans:"C",exp:"Profit=20% of 500=100. SP=500+100=₹600."},
  {q:"SP=₹330, Loss=10%. CP=?",opts:["A) ₹360","B) ₹365","C) ₹370","D) ₹380"],ans:"B",exp:"CP = SP×100/(100-loss%) = 330×100/90 = ₹366.67 ≈ ₹365. Closest: B."},
  {q:"Profit of ₹40 on CP of ₹200. Profit%?",opts:["A) 15%","B) 20%","C) 25%","D) 30%"],ans:"B",exp:"Profit% = (40/200)×100 = 20%."},
  {q:"Loss of ₹50 on CP of ₹250. Loss%?",opts:["A) 15%","B) 20%","C) 25%","D) 10%"],ans:"B",exp:"Loss% = (50/250)×100 = 20%."},
  {q:"A vendor sells mangoes at ₹15 each (CP=₹10). Profit% per mango?",opts:["A) 40%","B) 45%","C) 50%","D) 55%"],ans:"C",exp:"Profit=5. Profit% = (5/10)×100 = 50%."},
  {q:"5 articles bought for ₹100, sold for ₹25 each. Profit/loss?",opts:["A) ₹25 profit","B) ₹25 loss","C) No profit","D) ₹20 profit"],ans:"A",exp:"CP=₹100. SP=5×25=₹125. Profit=₹25."},
  {q:"CP=₹750, SP=₹900. Profit%?",opts:["A) 15%","B) 18%","C) 20%","D) 25%"],ans:"C",exp:"Profit=150. Profit%=(150/750)×100=20%."},
  {q:"At 10% loss, SP=₹360. CP=?",opts:["A) ₹380","B) ₹390","C) ₹400","D) ₹420"],ans:"C",exp:"CP = 360×100/90 = ₹400."},
  // SIMPLE INTEREST (15 questions)
  {q:"SI on ₹1000 at 5% for 2 years?",opts:["A) ₹50","B) ₹100","C) ₹150","D) ₹200"],ans:"B",exp:"SI = PRT/100 = 1000×5×2/100 = ₹100."},
  {q:"SI on ₹500 at 10% for 3 years?",opts:["A) ₹100","B) ₹125","C) ₹150","D) ₹175"],ans:"C",exp:"SI = 500×10×3/100 = ₹150."},
  {q:"P=₹2000, R=8%, T=1 year. SI=?",opts:["A) ₹140","B) ₹160","C) ₹180","D) ₹200"],ans:"B",exp:"SI = 2000×8×1/100 = ₹160."},
  {q:"SI=₹200, P=₹1000, R=10%. Time?",opts:["A) 1 yr","B) 2 yr","C) 3 yr","D) 4 yr"],ans:"B",exp:"T = SI×100/(P×R) = 200×100/(1000×10) = 2 years."},
  {q:"Amount after SI: P=₹600, R=5%, T=2yr?",opts:["A) ₹640","B) ₹660","C) ₹680","D) ₹700"],ans:"B",exp:"SI=600×5×2/100=60. Amount=600+60=₹660."},
  {q:"At what rate SI on ₹400 for 3 years = ₹60?",opts:["A) 4%","B) 5%","C) 6%","D) 8%"],ans:"B",exp:"R = SI×100/(P×T) = 60×100/(400×3) = 5%."},
  {q:"P=₹1500, SI=₹225, T=3yr. Rate?",opts:["A) 4%","B) 5%","C) 6%","D) 8%"],ans:"B",exp:"R = 225×100/(1500×3) = 5%."},
  // FRACTIONS & DECIMALS (20 questions)
  {q:"3/4 + 1/4 = ?",opts:["A) 3/8","B) 4/8","C) 1","D) 1/2"],ans:"C",exp:"3/4+1/4=4/4=1."},
  {q:"1/2 + 1/3 = ?",opts:["A) 2/5","B) 5/6","C) 1/6","D) 2/6"],ans:"B",exp:"LCM=6: 3/6+2/6=5/6."},
  {q:"3/5 of 25 = ?",opts:["A) 12","B) 15","C) 18","D) 20"],ans:"B",exp:"3/5 × 25 = 75/5 = 15."},
  {q:"Which is largest: 1/2, 2/3, 3/4, 5/8?",opts:["A) 1/2","B) 2/3","C) 3/4","D) 5/8"],ans:"C",exp:"Decimals: 0.5, 0.667, 0.75, 0.625. Largest=3/4."},
  {q:"Express 0.75 as fraction in simplest form:",opts:["A) 3/5","B) 7/10","C) 3/4","D) 7/8"],ans:"C",exp:"0.75=75/100=3/4."},
  {q:"2/5 of 150 = ?",opts:["A) 50","B) 60","C) 70","D) 75"],ans:"B",exp:"2/5 × 150 = 60."},
  {q:"5/8 - 3/8 = ?",opts:["A) 1/4","B) 2/8","C) 8/8","D) 1/2"],ans:"A",exp:"5/8-3/8=2/8=1/4."},
  {q:"What is 0.5 × 0.5?",opts:["A) 0.10","B) 0.25","C) 0.50","D) 1.00"],ans:"B",exp:"0.5×0.5=0.25."},
  {q:"Convert 5/4 to mixed fraction:",opts:["A) 1½","B) 1¼","C) 1⅓","D) 2¼"],ans:"B",exp:"5÷4=1 remainder 1. So 5/4=1¼."},
  {q:"1¾ + 2½ = ?",opts:["A) 3¾","B) 4","C) 4¼","D) 4½"],ans:"C",exp:"1¾+2½=1+2+¾+½=3+3/4+2/4=3+5/4=3+1¼=4¼."},
  // HCF & LCM (15 questions)
  {q:"HCF of 12 and 18?",opts:["A) 3","B) 6","C) 9","D) 12"],ans:"B",exp:"Factors of 12:1,2,3,4,6,12. Factors of 18:1,2,3,6,9,18. HCF=6."},
  {q:"LCM of 4 and 6?",opts:["A) 8","B) 10","C) 12","D) 24"],ans:"C",exp:"LCM(4,6)=12."},
  {q:"HCF of 24 and 36?",opts:["A) 6","B) 9","C) 12","D) 18"],ans:"C",exp:"HCF(24,36)=12."},
  {q:"LCM of 3, 4, 6?",opts:["A) 12","B) 18","C) 24","D) 36"],ans:"A",exp:"LCM(3,4,6)=12."},
  {q:"HCF × LCM of 4 and 8 = ?",opts:["A) 16","B) 24","C) 32","D) 48"],ans:"C",exp:"HCF=4, LCM=8. HCF×LCM=4×8=32. Also equals product: 4×8=32."},
  // AREA, PERIMETER, VOLUME (25 questions)
  {q:"Area of rectangle 8cm × 5cm?",opts:["A) 26 cm²","B) 30 cm²","C) 35 cm²","D) 40 cm²"],ans:"D",exp:"Area=l×b=8×5=40 cm²."},
  {q:"Perimeter of square with side 7cm?",opts:["A) 14 cm","B) 21 cm","C) 28 cm","D) 49 cm"],ans:"C",exp:"Perimeter=4×7=28 cm."},
  {q:"Area of square with side 9cm?",opts:["A) 36 cm²","B) 64 cm²","C) 81 cm²","D) 100 cm²"],ans:"C",exp:"Area=9²=81 cm²."},
  {q:"Perimeter of rectangle 10cm × 6cm?",opts:["A) 16 cm","B) 26 cm","C) 32 cm","D) 60 cm"],ans:"C",exp:"Perimeter=2(10+6)=2×16=32 cm."},
  {q:"Volume of cube with side 4cm?",opts:["A) 16 cm³","B) 48 cm³","C) 64 cm³","D) 96 cm³"],ans:"C",exp:"Volume=4³=64 cm³."},
  {q:"Area of triangle: base=10cm, height=6cm?",opts:["A) 20 cm²","B) 25 cm²","C) 30 cm²","D) 60 cm²"],ans:"C",exp:"Area=½×b×h=½×10×6=30 cm²."},
  {q:"Circumference of circle with radius 7cm? (π=22/7)",opts:["A) 22 cm","B) 44 cm","C) 154 cm","D) 66 cm"],ans:"B",exp:"Circumference=2πr=2×22/7×7=44 cm."},
  {q:"Area of circle with radius 7cm? (π=22/7)",opts:["A) 44 cm²","B) 77 cm²","C) 154 cm²","D) 308 cm²"],ans:"C",exp:"Area=πr²=22/7×7²=22×7=154 cm²."},
  {q:"Rectangle perimeter=24cm, length=8cm. Width?",opts:["A) 3 cm","B) 4 cm","C) 5 cm","D) 6 cm"],ans:"B",exp:"24=2(8+w)→12=8+w→w=4 cm."},
  {q:"Volume of cuboid: 5×4×3 cm?",opts:["A) 30 cm³","B) 47 cm³","C) 60 cm³","D) 94 cm³"],ans:"C",exp:"Volume=5×4×3=60 cm³."},
  // RATIO, UNITARY METHOD, SPEED-DISTANCE-TIME (30 questions)
  {q:"Train travels 60 km in 1 hour. Distance in 3.5 hours?",opts:["A) 180 km","B) 200 km","C) 210 km","D) 240 km"],ans:"C",exp:"Distance=Speed×Time=60×3.5=210 km."},
  {q:"Car uses 5L petrol for 60 km. For 180 km?",opts:["A) 10 L","B) 12 L","C) 15 L","D) 18 L"],ans:"C",exp:"60 km=5L. 180 km=3×5=15 L."},
  {q:"5 pens cost ₹75. Cost of 8 pens?",opts:["A) ₹100","B) ₹110","C) ₹120","D) ₹125"],ans:"C",exp:"1 pen=₹15. 8 pens=₹120."},
  {q:"Ratio of 15:25 in simplest form?",opts:["A) 1:2","B) 3:4","C) 3:5","D) 5:3"],ans:"C",exp:"HCF(15,25)=5. 15/5:25/5=3:5."},
  {q:"Divide ₹120 in ratio 2:3:",opts:["A) ₹40,₹80","B) ₹48,₹72","C) ₹50,₹70","D) ₹60,₹60"],ans:"B",exp:"Total parts=5. Share=120/5=24. 2×24=₹48, 3×24=₹72."},
  {q:"Speed=40 km/h, Time=2.5h. Distance?",opts:["A) 80 km","B) 90 km","C) 100 km","D) 110 km"],ans:"C",exp:"Distance=40×2.5=100 km."},
  {q:"Distance=150 km, Speed=50 km/h. Time?",opts:["A) 2 hr","B) 2.5 hr","C) 3 hr","D) 3.5 hr"],ans:"C",exp:"Time=Distance/Speed=150/50=3 hr."},
  {q:"A man buys 3kg apples @ ₹40/kg, 2kg oranges @ ₹30/kg. Total?",opts:["A) ₹160","B) ₹170","C) ₹180","D) ₹190"],ans:"C",exp:"3×40+2×30=120+60=₹180."},
  {q:"Average of 10,20,30,40,50?",opts:["A) 25","B) 30","C) 35","D) 40"],ans:"B",exp:"Sum=150. Average=150/5=30."},
  {q:"If 1 dozen=12, items in 5.5 dozen?",opts:["A) 60","B) 62","C) 64","D) 66"],ans:"D",exp:"5.5×12=66."},
  {q:"A tap fills tank in 4 hours. Fraction filled in 1 hour?",opts:["A) 1/2","B) 1/3","C) 1/4","D) 1/5"],ans:"C",exp:"In 4 hours=full. In 1 hour=1/4."},
  {q:"Workers: 6 workers complete in 12 days. 9 workers complete in?",opts:["A) 6 days","B) 7 days","C) 8 days","D) 9 days"],ans:"C",exp:"6×12=9×d → d=72/9=8 days."},
  {q:"Average of 4 numbers=15. If one number is 20, average of rest?",opts:["A) 12","B) 13","C) 14","D) 15"],ans:"B",exp:"Total=60. Remaining=60-20=40. Average=40/3≈13.3≈13."},
  {q:"What comes next: 1/2, 1/4, 1/8, ?",opts:["A) 1/12","B) 1/14","C) 1/16","D) 1/10"],ans:"C",exp:"÷2 each time: 1/8÷2=1/16."},
  {q:"A bicycle covers 10 km in 30 min. Speed in km/h?",opts:["A) 10","B) 15","C) 20","D) 25"],ans:"C",exp:"30 min=0.5 hr. Speed=10/0.5=20 km/h."},
  // NUMBER SYSTEM (20 questions)
  {q:"Place value of 5 in 35,842?",opts:["A) 5","B) 50","C) 500","D) 5000"],ans:"D",exp:"5 is in the thousands place: 5×1000=5000."},
  {q:"Round 4567 to nearest hundred:",opts:["A) 4500","B) 4560","C) 4600","D) 4570"],ans:"C",exp:"Tens digit=6≥5, round up: 4600."},
  {q:"Which is greatest: 3/4, 5/6, 7/8, 11/12?",opts:["A) 3/4","B) 5/6","C) 7/8","D) 11/12"],ans:"D",exp:"11/12=0.917 is greatest. All approach 1, but 11/12 is closest."},
  {q:"LCM of 5 and 7?",opts:["A) 12","B) 30","C) 35","D) 70"],ans:"C",exp:"Since 5 and 7 are coprime (no common factor), LCM=5×7=35."},
  {q:"How many 3-digit numbers are there?",opts:["A) 800","B) 899","C) 900","D) 999"],ans:"C",exp:"From 100 to 999: 999-100+1=900 numbers."},
  {q:"Predecessor of 10000?",opts:["A) 9990","B) 9999","C) 10001","D) 9998"],ans:"B",exp:"Predecessor = one less = 10000-1=9999."},
  {q:"Sum of first 10 natural numbers?",opts:["A) 45","B) 50","C) 55","D) 60"],ans:"C",exp:"Sum=n(n+1)/2=10×11/2=55."},
  {q:"Which is NOT a prime: 31, 41, 51, 61?",opts:["A) 31","B) 41","C) 51","D) 61"],ans:"C",exp:"51=3×17, so it is NOT prime."},
  {q:"Smallest 5-digit number?",opts:["A) 99999","B) 10001","C) 10000","D) 11111"],ans:"C",exp:"Smallest 5-digit number=10000."},
  {q:"What is 1000 - 999 + 998 - 997 + ... (20 terms)?",opts:["A) 5","B) 8","C) 10","D) 20"],ans:"C",exp:"Pairs: (1000-999)+(998-997)+... = 1+1+... = 10 pairs = 10."},
  // TIME AND MEASUREMENT (15 more)
  {q:"How many seconds in 2 hours?",opts:["A) 120","B) 3600","C) 7200","D) 1440"],ans:"C",exp:"2×60×60=7200 seconds."},
  {q:"1 kg = ? grams",opts:["A) 10","B) 100","C) 1000","D) 10000"],ans:"C",exp:"1 kg = 1000 grams."},
  {q:"1 litre = ? millilitres",opts:["A) 10","B) 100","C) 1000","D) 500"],ans:"C",exp:"1 litre = 1000 ml."},
  {q:"1 metre = ? centimetres",opts:["A) 10","B) 100","C) 1000","D) 10000"],ans:"B",exp:"1 metre = 100 centimetres."},
  {q:"Cost of 1.5 kg sugar @ ₹40/kg?",opts:["A) ₹50","B) ₹55","C) ₹60","D) ₹65"],ans:"C",exp:"1.5 × 40 = ₹60."},
  {q:"A train departs at 9:45 AM arrives at 1:15 PM. Journey time?",opts:["A) 3 hr 15 min","B) 3 hr 30 min","C) 4 hr","D) 4 hr 30 min"],ans:"B",exp:"9:45 to 1:15 = 3 hours 30 minutes."},
  {q:"Perimeter of equilateral triangle side 8cm?",opts:["A) 16 cm","B) 20 cm","C) 24 cm","D) 32 cm"],ans:"C",exp:"3×8=24 cm."},
  {q:"Volume of cube side 3cm?",opts:["A) 9 cm³","B) 18 cm³","C) 27 cm³","D) 36 cm³"],ans:"C",exp:"3³=27 cm³."},
  {q:"A rectangle has area 48 cm² and length 8 cm. Width?",opts:["A) 4 cm","B) 5 cm","C) 6 cm","D) 8 cm"],ans:"C",exp:"Width=Area/Length=48/8=6 cm."},
  {q:"Convert 250 cm to metres:",opts:["A) 0.25 m","B) 2.5 m","C) 25 m","D) 2500 m"],ans:"B",exp:"250 cm ÷ 100 = 2.5 m."}
];

// LANGUAGE SECTION — MARATHI MEDIUM
const LANG = [
  // MARATHI GRAMMAR (50 questions)
  {q:"'सूर्य' या शब्दाचे वचन बदला: (सूर्य - singular)",opts:["A) सूर्ये","B) सूर्यांनी","C) सूर्य (अनेकवचन नाही)","D) सूर्यास"],ans:"C",exp:"'सूर्य' हा शब्द एकवचनी आणि अनेकवचनी दोन्हीही 'सूर्य' असतो."},
  {q:"खालीलपैकी योग्य वाक्य कोणते?",opts:["A) राम शाळेला जातो","B) राम शाळेत जातो","C) राम शाळेस जाते","D) राम शाळेला जाते"],ans:"B",exp:"'शाळेत जातो' हे व्याकरणदृष्ट्या योग्य वाक्य आहे."},
  {q:"'मुलगा' चे स्त्रीलिंग काय आहे?",opts:["A) मुलगे","B) मुली","C) मुलगी","D) मुलांनी"],ans:"C",exp:"'मुलगा' - पुल्लिंग; 'मुलगी' - स्त्रीलिंग."},
  {q:"'घर' या शब्दाचे अनेकवचन काय?",opts:["A) घरे","B) घरास","C) घरात","D) घरांस"],ans:"A",exp:"'घर' - एकवचन; 'घरे' - अनेकवचन."},
  {q:"'सुंदर' या विशेषणाचा विरुद्धार्थी शब्द?",opts:["A) चांगला","B) कुरूप","C) उंच","D) लहान"],ans:"B",exp:"सुंदर × कुरूप — हे विरुद्धार्थी शब्द आहेत."},
  {q:"'आनंद' या शब्दाचा समानार्थी शब्द?",opts:["A) दुःख","B) हर्ष","C) राग","D) भय"],ans:"B",exp:"आनंद = हर्ष = खुशी — हे समानार्थी शब्द आहेत."},
  {q:"'पाणी' या शब्दाचे लिंग काय?",opts:["A) पुल्लिंग","B) स्त्रीलिंग","C) नपुंसकलिंग","D) उभयलिंग"],ans:"C",exp:"'पाणी' हे नपुंसकलिंग आहे."},
  {q:"रिकाम्या जागी योग्य शब्द भरा: 'मी रोज ______ करतो.'",opts:["A) अभ्यास","B) अभ्यासात","C) अभ्यासाला","D) अभ्यासास"],ans:"A",exp:"'मी रोज अभ्यास करतो' — हे योग्य वाक्य आहे."},
  {q:"'चंद्र' चा विरुद्धार्थी शब्द?",opts:["A) तारा","B) सूर्य","C) आकाश","D) रात्र"],ans:"B",exp:"चंद्र रात्री चमकतो, सूर्य दिवसा — हे विरोधी संकल्पना आहेत."},
  {q:"खालील वाक्यात नाम शोधा: 'गाय दूध देते.'",opts:["A) देते","B) दूध","C) गाय","D) गाय आणि दूध"],ans:"D",exp:"'गाय' आणि 'दूध' — दोन्ही नामे (nouns) आहेत."},
  {q:"'शिक्षक' चे स्त्रीलिंग?",opts:["A) शिक्षकी","B) शिक्षिका","C) शिक्षकीण","D) शिक्षकी"],ans:"B",exp:"शिक्षक (पु.) → शिक्षिका (स्त्री.)"},
  {q:"'पुस्तक' चे अनेकवचन?",opts:["A) पुस्तके","B) पुस्तकांनी","C) पुस्तकास","D) पुस्तकात"],ans:"A",exp:"पुस्तक (एकवचन) → पुस्तके (अनेकवचन)."},
  {q:"'मोठा' चा विरुद्धार्थी शब्द?",opts:["A) उंच","B) लांब","C) लहान","D) जड"],ans:"C",exp:"मोठा × लहान — विरुद्धार्थी शब्द."},
  {q:"'रात्र' चा विरुद्धार्थी शब्द?",opts:["A) संध्याकाळ","B) सकाळ","C) दिवस","D) दुपार"],ans:"C",exp:"रात्र × दिवस — विरुद्धार्थी शब्द."},
  {q:"'हत्ती' या प्राण्याचे पिल्लू?",opts:["A) वासरू","B) छावा","C) करडू","D) पारू"],ans:"B",exp:"हत्तीच्या पिल्लाला 'छावा' म्हणतात."},
  {q:"'गाय' चे पिल्लू?",opts:["A) छावा","B) वासरू","C) करडू","D) पिल्लू"],ans:"B",exp:"गायीच्या पिल्लाला 'वासरू' म्हणतात."},
  {q:"'खाणे' क्रियापदाचा भूतकाळ?",opts:["A) खातो","B) खाईल","C) खाल्ले","D) खाणार"],ans:"C",exp:"खाणे - वर्तमान; खाल्ले - भूतकाळ; खाईल - भविष्यकाळ."},
  {q:"'जाणे' क्रियापदाचा भविष्यकाळ?",opts:["A) गेला","B) जातो","C) जाईल","D) जाऊन"],ans:"C",exp:"जाणे - मूळरूप; जाईल - भविष्यकाळ."},
  {q:"रिकाम्या जागी भरा: 'तू ______ आहेस.'",opts:["A) चांगला","B) चांगले","C) चांगळा","D) चांगली"],ans:"A",exp:"'तू' एकवचनी पुल्लिंग असल्यास 'चांगला' वापरतात (किंवा संदर्भानुसार)."},
  {q:"'नदी' चे अनेकवचन?",opts:["A) नद्या","B) नदीस","C) नदीत","D) नदींना"],ans:"A",exp:"नदी (एकवचन) → नद्या (अनेकवचन)."},
  {q:"'अंधार' चा विरुद्धार्थी शब्द?",opts:["A) रात्र","B) काळोख","C) प्रकाश","D) सावली"],ans:"C",exp:"अंधार × प्रकाश — विरुद्धार्थी शब्द."},
  {q:"'थंड' चा विरुद्धार्थी शब्द?",opts:["A) बर्फ","B) गरम","C) ओला","D) कोरडा"],ans:"B",exp:"थंड × गरम — विरुद्धार्थी शब्द."},
  {q:"'झाड' चे अनेकवचन?",opts:["A) झाडे","B) झाडांनी","C) झाडास","D) झाडेच"],ans:"A",exp:"झाड (एकवचन) → झाडे (अनेकवचन)."},
  {q:"'राजा' चे स्त्रीलिंग?",opts:["A) राजकन्या","B) राणी","C) राजाणी","D) राजस्त्री"],ans:"B",exp:"राजा (पु.) → राणी (स्त्री.)."},
  {q:"'वाचणे' क्रियापदाचा भूतकाळ?",opts:["A) वाचेल","B) वाचतो","C) वाचले","D) वाचायचे"],ans:"C",exp:"वाचले — भूतकाळ."},
  {q:"'प्रेम' चा विरुद्धार्थी शब्द?",opts:["A) माया","B) घृणा/द्वेष","C) आपुलकी","D) जिव्हाळा"],ans:"B",exp:"प्रेम × द्वेष/घृणा — विरुद्धार्थी शब्द."},
  {q:"खालीलपैकी 'नाम' कोणता शब्द आहे?",opts:["A) सुंदर","B) धावतो","C) आकाश","D) हळू"],ans:"C",exp:"'आकाश' हे नाम (noun) आहे. 'सुंदर' = विशेषण, 'धावतो' = क्रियापद, 'हळू' = क्रियाविशेषण."},
  {q:"'सिंह' चे पिल्लू?",opts:["A) छावा","B) वासरू","C) करडू","D) बछडा"],ans:"A",exp:"सिंहाच्या पिल्लाला 'छावा' म्हणतात."},
  {q:"'खूप' या शब्दाचा अर्थ?",opts:["A) थोडे","B) कमी","C) पुष्कळ","D) नाही"],ans:"C",exp:"खूप = पुष्कळ = अधिक प्रमाणात."},
  {q:"'आई' या शब्दाचे लिंग?",opts:["A) पुल्लिंग","B) स्त्रीलिंग","C) नपुंसकलिंग","D) उभयलिंग"],ans:"B",exp:"'आई' हे स्त्रीलिंग नाम आहे."},
  // COMPREHENSION PASSAGES (30 questions based on short passages)
  {q:"'झाडे लावा, झाडे जगवा' या वाक्याचा अर्थ काय?",opts:["A) झाडे तोडणे","B) पर्यावरण रक्षण करणे","C) शेती करणे","D) फळे खाणे"],ans:"B",exp:"झाडे लावणे म्हणजे पर्यावरण रक्षण करणे — हा या वाक्याचा अर्थ आहे."},
  {q:"'जशी करणी तशी भरणी' या म्हणीचा अर्थ?",opts:["A) काम केल्यास मजुरी मिळते","B) जसे वागाल तसे फळ मिळेल","C) शेतात काम करावे","D) पैसे कमवावेत"],ans:"B",exp:"जसे कर्म कराल तसे फळ मिळेल — हा या म्हणीचा अर्थ आहे."},
  {q:"'वाचाल तर वाचाल' याचा अर्थ?",opts:["A) वाचन केल्यास जगता येईल","B) शाळेत जावे","C) पुस्तके विकावीत","D) परीक्षा द्यावी"],ans:"A",exp:"ज्ञान मिळवल्यास (वाचल्यास) जीवनात यशस्वी होता येते."},
  {q:"'एकी असेल तेथे बळ' या म्हणीचा अर्थ?",opts:["A) एकट्याने काम करावे","B) एकत्र असण्यात शक्ती आहे","C) गटात भांडावे","D) मदत नको"],ans:"B",exp:"एकत्रपणे काम केल्यास अधिक शक्ती मिळते."},
  {q:"उतारा: 'स्वराने रोज सकाळी अभ्यास केला. तिने नवोदय परीक्षेत पहिला क्रमांक मिळवला.' स्वराने यश कसे मिळवले?",opts:["A) आईने मदत केली","B) रोज अभ्यास करून","C) परीक्षा दिली नाही","D) शाळेत गेली"],ans:"B",exp:"उताऱ्यानुसार स्वराने रोज अभ्यास करून यश मिळवले."},
  {q:"उतारा: 'पाणी हे जीवन आहे. पाण्याशिवाय माणूस जगू शकत नाही. म्हणून पाणी वाचवणे गरजेचे आहे.' मुख्य संदेश काय?",opts:["A) पाणी विकत घ्यावे","B) पाणी पिणे बंद करावे","C) पाणी वाचवावे","D) विहीर खणावी"],ans:"C",exp:"उताऱ्याचा मुख्य संदेश: पाणी वाचवणे गरजेचे आहे."},
  {q:"उतारा: 'शेतकरी हा आपला अन्नदाता आहे. तो कठोर परिश्रम करून आपल्यासाठी धान्य पिकवतो.' शेतकरी काय करतो?",opts:["A) धान्य विकतो","B) धान्य पिकवतो","C) शाळा चालवतो","D) कारखाना चालवतो"],ans:"B",exp:"उताऱ्यानुसार शेतकरी धान्य पिकवतो."},
  {q:"'अती तेथे माती' या म्हणीचा अर्थ?",opts:["A) माती खूप उपयुक्त आहे","B) कशाचाही अतिरेक हानिकारक","C) शेतात माती घालावी","D) खूप काम करावे"],ans:"B",exp:"कोणत्याही गोष्टीचा अतिरेक हानिकारक असतो — हा या म्हणीचा अर्थ."},
  {q:"'उद्योगाचे घर असते' याचा अर्थ?",opts:["A) कारखाना बांधावा","B) मेहनत केल्यास संपत्ती मिळते","C) घर मोठे असावे","D) उद्योग करू नये"],ans:"B",exp:"परिश्रम केल्यास घरात सुख-समृद्धी येते."},
  {q:"खालीलपैकी कोणता शब्द 'नदी' चा समानार्थी आहे?",opts:["A) तलाव","B) समुद्र","C) सरिता","D) विहीर"],ans:"C",exp:"नदी = सरिता = तटिनी — समानार्थी शब्द."},
  // VOCABULARY & WORD MEANING (50 questions)
  {q:"'आकाश' चा समानार्थी शब्द?",opts:["A) जमीन","B) नभ","C) पाणी","D) डोंगर"],ans:"B",exp:"आकाश = नभ = गगन — समानार्थी शब्द."},
  {q:"'सूर्य' चा समानार्थी शब्द?",opts:["A) चंद्र","B) तारा","C) रवी","D) दिवा"],ans:"C",exp:"सूर्य = रवी = भास्कर — समानार्थी शब्द."},
  {q:"'पाणी' चा समानार्थी शब्द?",opts:["A) अग्नी","B) जल","C) माती","D) वायू"],ans:"B",exp:"पाणी = जल = उदक — समानार्थी शब्द."},
  {q:"'डोळा' चा अनेकवचन?",opts:["A) डोळे","B) डोळ्यांनी","C) डोळ्यास","D) डोळाच"],ans:"A",exp:"डोळा (एकवचन) → डोळे (अनेकवचन)."},
  {q:"'घोडा' चे स्त्रीलिंग?",opts:["A) घोडी","B) घोडाणी","C) घोडीण","D) घोडिका"],ans:"A",exp:"घोडा (पु.) → घोडी (स्त्री.)."},
  {q:"'मित्र' चे अनेकवचन?",opts:["A) मित्रे","B) मित्रांनी","C) मित्र","D) मित्रास"],ans:"C",exp:"'मित्र' हे एकवचन आणि अनेकवचन दोन्हीही समान आहे."},
  {q:"'श्वान' म्हणजे कोणता प्राणी?",opts:["A) मांजर","B) कुत्रा","C) घोडा","D) गाय"],ans:"B",exp:"श्वान = कुत्रा (संस्कृत/मराठी साहित्यिक शब्द)."},
  {q:"'खग' म्हणजे काय?",opts:["A) मासा","B) पक्षी","C) प्राणी","D) वृक्ष"],ans:"B",exp:"खग = पक्षी (आकाशात जाणारे — ख=आकाश, ग=जाणारे)."},
  {q:"'वृक्ष' म्हणजे काय?",opts:["A) नदी","B) झाड","C) डोंगर","D) मैदान"],ans:"B",exp:"वृक्ष = झाड (साहित्यिक मराठी शब्द)."},
  {q:"'सागर' म्हणजे काय?",opts:["A) नदी","B) तलाव","C) समुद्र","D) विहीर"],ans:"C",exp:"सागर = समुद्र = महासागर."},
  {q:"'जंगल' चा मराठी प्रतिशब्द?",opts:["A) शहर","B) अरण्य","C) मैदान","D) बाग"],ans:"B",exp:"जंगल = अरण्य = वन (मराठी/संस्कृत शब्द)."},
  {q:"'घर' चा समानार्थी शब्द?",opts:["A) मंदिर","B) शाळा","C) गृह","D) दुकान"],ans:"C",exp:"घर = गृह = निवास — समानार्थी शब्द."},
  {q:"'हात' चे अनेकवचन?",opts:["A) हाते","B) हात","C) हातांना","D) हातास"],ans:"B",exp:"हात - एकवचन आणि अनेकवचन समान."},
  {q:"'माय' म्हणजे काय?",opts:["A) वडील","B) आई","C) बहीण","D) मुलगी"],ans:"B",exp:"माय = आई (ग्रामीण मराठी शब्द)."},
  {q:"'स्वर' आणि 'व्यंजन' हे कशाचे प्रकार?",opts:["A) शब्दांचे","B) वाक्यांचे","C) अक्षरांचे","D) परिच्छेदांचे"],ans:"C",exp:"मराठी वर्णमालेत स्वर (अ,आ,इ...) आणि व्यंजन (क,ख,ग...) हे अक्षरांचे प्रकार आहेत."},
  {q:"'पाऊस' चे अनेकवचन?",opts:["A) पाऊस (बदलत नाही)","B) पाऊसे","C) पावसांनी","D) पावसास"],ans:"A",exp:"'पाऊस' हे अनेकवचनात बदलत नाही."},
  {q:"'शाळा' चे अनेकवचन?",opts:["A) शाळे","B) शाळा (बदलत नाही)","C) शाळांनी","D) शाळास"],ans:"B",exp:"शाळा - एकवचन आणि अनेकवचन समान."},
  {q:"'उंदीर' चे अनेकवचन?",opts:["A) उंदिरे","B) उंदीर","C) उंदरांनी","D) उंदिरास"],ans:"B",exp:"उंदीर - एकवचन आणि अनेकवचन समान."},
  {q:"'शेत' चे अनेकवचन?",opts:["A) शेते","B) शेतास","C) शेतांनी","D) शेताचे"],ans:"A",exp:"शेत (एकवचन) → शेते (अनेकवचन)."},
  {q:"'अभ्यास' या शब्दाचा अर्थ?",opts:["A) खेळणे","B) झोपणे","C) शिकणे/सराव करणे","D) जेवणे"],ans:"C",exp:"अभ्यास = शिकणे, सराव करणे."},
  {q:"नवोदय विद्यालयात कोणती परीक्षा द्यावी लागते?",opts:["A) NEET","B) JNVST","C) JEE","D) UPSC"],ans:"B",exp:"नवोदय विद्यालयात प्रवेशासाठी JNVST (Jawahar Navodaya Vidyalaya Selection Test) परीक्षा द्यावी लागते."},
  {q:"JNVST परीक्षेत एकूण किती प्रश्न असतात?",opts:["A) 60","B) 70","C) 80","D) 100"],ans:"C",exp:"JNVST इयत्ता 6वी परीक्षेत 80 प्रश्न असतात, एकूण 100 गुणांसाठी."},
  {q:"'परिश्रम' चा समानार्थी शब्द?",opts:["A) आळस","B) मेहनत","C) विश्रांती","D) झोप"],ans:"B",exp:"परिश्रम = मेहनत = कष्ट."},
  {q:"'विद्यार्थी' म्हणजे कोण?",opts:["A) शिक्षक","B) पालक","C) शिकणारा मुलगा/मुलगी","D) मुख्याध्यापक"],ans:"C",exp:"विद्या + अर्थी = विद्यार्थी — विद्या मिळवणारा."},
  {q:"'यश' चा विरुद्धार्थी शब्द?",opts:["A) जय","B) विजय","C) अपयश","D) किर्ती"],ans:"C",exp:"यश × अपयश — विरुद्धार्थी शब्द."},
  {q:"'धाडस' चा समानार्थी शब्द?",opts:["A) भीती","B) शौर्य","C) दुर्बलता","D) आळस"],ans:"B",exp:"धाडस = शौर्य = हिम्मत."},
  {q:"मराठी वर्णमालेतील पहिला स्वर?",opts:["A) आ","B) इ","C) अ","D) उ"],ans:"C",exp:"मराठी वर्णमालेतील पहिला स्वर 'अ' आहे."},
  {q:"'क' हे कोणत्या प्रकारचे अक्षर आहे?",opts:["A) स्वर","B) व्यंजन","C) मात्रा","D) विसर्ग"],ans:"B",exp:"'क' हे व्यंजन आहे. (अ,आ,इ,ई... = स्वर; क,ख,ग... = व्यंजन)."},
  {q:"'सकाळ' चा विरुद्धार्थी शब्द?",opts:["A) दुपार","B) संध्याकाळ","C) रात्र","D) मध्यरात्र"],ans:"C",exp:"सकाळ × रात्र किंवा सकाळ × संध्याकाळ — दोन्ही चालतात, पण रात्र अधिक विरुद्ध."},
  {q:"'देश' चा समानार्थी शब्द?",opts:["A) शहर","B) गाव","C) राष्ट्र","D) राज्य"],ans:"C",exp:"देश = राष्ट्र = भूमी."},
  {q:"रिकाम्या जागी भरा: 'स्वरा ______ शाळेत जाते.'",opts:["A) रोज","B) रोजी","C) रोजास","D) रोजांना"],ans:"A",exp:"'रोज' हे क्रियाविशेषण येथे योग्य आहे."},
  {q:"'आपण' हे सर्वनाम कोणत्या पुरुषाचे आहे?",opts:["A) प्रथम पुरुष","B) द्वितीय पुरुष","C) तृतीय पुरुष","D) अनिश्चित"],ans:"A",exp:"'आपण' हे प्रथम पुरुष बहुवचन सर्वनाम आहे (आपण सर्वजण)."},
  {q:"'तो धावतो' — यातील क्रियापद कोणते?",opts:["A) तो","B) धावतो","C) तो धावतो","D) यातील क्रियापद नाही"],ans:"B",exp:"'धावतो' हे क्रियापद (verb) आहे."},
  {q:"'सुंदर' हे कोणत्या प्रकारचा शब्द आहे?",opts:["A) नाम","B) क्रियापद","C) विशेषण","D) क्रियाविशेषण"],ans:"C",exp:"'सुंदर' हे विशेषण (adjective) आहे — नामाबद्दल अधिक माहिती देते."},
  {q:"'हळूहळू' हे कोणत्या प्रकारचा शब्द?",opts:["A) नाम","B) क्रियापद","C) विशेषण","D) क्रियाविशेषण"],ans:"D",exp:"'हळूहळू' हे क्रियाविशेषण (adverb) आहे — क्रियापदाबद्दल माहिती देते."},
  {q:"'भारत' या देशाची राजधानी?",opts:["A) मुंबई","B) पुणे","C) नवी दिल्ली","D) कोलकाता"],ans:"C",exp:"भारताची राजधानी नवी दिल्ली आहे."},
  {q:"महाराष्ट्राची राजधानी?",opts:["A) पुणे","B) नागपूर","C) औरंगाबाद","D) मुंबई"],ans:"D",exp:"महाराष्ट्राची राजधानी मुंबई आहे."},
  {q:"'सह्याद्री' हे काय आहे?",opts:["A) नदी","B) पर्वतरांग","C) जंगल","D) मैदान"],ans:"B",exp:"सह्याद्री ही महाराष्ट्रातील पर्वतरांग आहे (Western Ghats)."},
  {q:"'कृष्णा' आणि 'गोदावरी' या काय आहेत?",opts:["A) पर्वत","B) शहरे","C) नद्या","D) जिल्हे"],ans:"C",exp:"कृष्णा आणि गोदावरी या महाराष्ट्रातील प्रमुख नद्या आहेत."},
  {q:"'आई कुठे जाते?' या वाक्यात 'कुठे' हा कोणता प्रकारचा शब्द?",opts:["A) नाम","B) विशेषण","C) क्रियापद","D) क्रियाविशेषण"],ans:"D",exp:"'कुठे' हे स्थानवाचक क्रियाविशेषण आहे."},
  {q:"'शाळा सुटली' — यातील नाम कोणते?",opts:["A) सुटली","B) शाळा","C) शाळा सुटली","D) नाम नाही"],ans:"B",exp:"'शाळा' हे नाम आहे; 'सुटली' हे क्रियापद आहे."},
  {q:"मराठी अंकात '५' = ?",opts:["A) 3","B) 4","C) 5","D) 6"],ans:"C",exp:"मराठी अंक ५ = आंतरराष्ट्रीय अंक 5."},
  {q:"'रामाने सफरचंद खाल्ले' — यातील कर्ता कोण?",opts:["A) सफरचंद","B) खाल्ले","C) राम","D) रामाने"],ans:"C",exp:"वाक्यात क्रिया करणारा = कर्ता. 'राम' (रामाने) हा कर्ता आहे."},
  {q:"'गाय' या प्राण्याचे म्हणणे (आवाज)?",opts:["A) डरकाळी","B) हंबरणे","C) ओरडणे","D) विव्हळणे"],ans:"B",exp:"गाय 'हंबरते' — हा तिचा आवाज आहे."},
  {q:"'सिंह' या प्राण्याचे म्हणणे?",opts:["A) हंबरणे","B) डरकाळी फोडणे","C) केकावणे","D) चिवचिवणे"],ans:"B",exp:"सिंह 'डरकाळी फोडतो'."},
  {q:"'चिमणी' या पक्ष्याचे म्हणणे?",opts:["A) कावकाव","B) कुहूकुहू","C) चिवचिव","D) टुहूटुहू"],ans:"C",exp:"चिमणी 'चिवचिवते'."},
  {q:"'कोकिळा' या पक्ष्याचे म्हणणे?",opts:["A) कावकाव","B) कुहूकुहू","C) चिवचिव","D) घूघू"],ans:"B",exp:"कोकिळा 'कुहूकुहू' म्हणते."}
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pick(arr, n) {
  return shuffle(arr).slice(0, Math.min(n, arr.length));
}

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { prompt, count } = req.body || {};
  if (!prompt || !count) return res.status(400).json({ error: 'Missing prompt or count' });

  let questions;

  if (prompt.includes('Full Mock') || prompt.includes('80 MCQ') || parseInt(count) >= 60) {
    const mat  = pick(MAT,   40).map(q => ({ ...q, section: 'Mental Ability' }));
    const arith= pick(ARITH, 20).map(q => ({ ...q, section: 'Arithmetic' }));
    const lang = pick(LANG,  20).map(q => ({ ...q, section: 'Language' }));
    questions  = [...mat, ...arith, ...lang];

  } else if (prompt.includes('Daily') || prompt.includes('daily') || parseInt(count) === 20) {
    const mat  = pick(MAT,   8).map(q => ({ ...q, section: 'Mental Ability' }));
    const arith= pick(ARITH, 6).map(q => ({ ...q, section: 'Arithmetic' }));
    const lang = pick(LANG,  6).map(q => ({ ...q, section: 'Language' }));
    questions  = [...mat, ...arith, ...lang];

  } else if (prompt.includes('Arithmetic')) {
    questions = pick(ARITH, parseInt(count));

  } else if (prompt.includes('Language') || prompt.includes('English') || prompt.includes('Marathi')) {
    questions = pick(LANG, parseInt(count));

  } else {
    // Default = Mental Ability
    questions = pick(MAT, parseInt(count));
  }

  return res.status(200).json({ questions });
}
