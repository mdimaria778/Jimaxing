/* Exercises, ranks, quests and starter workouts. Loaded before app.js. */
/* name | muscle group | flags | picture | how to do it, steps split by ;
   flags: b barbell, s timed in seconds, w bodyweight plus added weight, ~ picture shows a similar movement */
const EX=`Bench press|Chest|b|0042|Lie with your eyes under the bar, feet flat, shoulder blades squeezed together;Lower the bar to your mid chest with elbows about 45 to 70 degrees from your sides;Press up until your arms are straight, keeping your hips on the bench
Incline bench press|Chest|b|0043|Set the bench to about 30 degrees;Lower the bar to your upper chest under control;Press up and slightly back without shrugging
Dumbbell bench press|Chest||0055|Start with the dumbbells above your chest, palms facing forward;Lower until your elbows are level with or just below the bench;Press up without knocking the weights together
Incline dumbbell press|Chest||0080|Set the bench to about 30 degrees and plant your feet;Lower the dumbbells to the sides of your upper chest;Press up until your arms are straight, shoulder blades pinned back
Chest fly|Chest||0056|Hold the dumbbells above your chest with a slight bend in the elbows;Open your arms wide until you feel a stretch in your chest;Bring them back together along the same arc
Cable crossover|Chest||0048|Stand between the pulleys and lean slightly forward;Keep a soft bend in your elbows as your arms open;Bring your hands together in front, pause and return slowly
Machine chest press|Chest||0066|Set the seat so the handles line up with your mid chest;Press forward without locking your elbows hard;Return slowly until you feel a stretch in your chest
Push-up|Chest||0077|Hands just wider than your shoulders, body in one straight line;Lower until your chest is just above the floor;Push up without letting your hips sag
Dip|Chest|w|0054|Hold yourself up with straight arms and shoulders down;Lean slightly forward and lower until your upper arms are about level with the floor;Push up to straight arms without swinging
Weighted dip|Chest|w|0054|Hang the weight from a belt and hold yourself up with straight arms;Lean slightly forward and lower until your upper arms are about level with the floor;Push up smoothly, keeping the weight still
Overhead press|Shoulders|b|0004|Hold the bar at shoulder height just outside your shoulders;Brace your stomach and press straight up;Finish with the bar over the middle of your feet, then lower slowly
Dumbbell shoulder press|Shoulders||0031~|Sit with your back supported, dumbbells at ear height;Press up until your arms are straight;Lower to ear height without arching your back
Lateral raise|Shoulders||0018|Stand tall with a slight bend in the elbows;Raise your arms out to shoulder height, leading with the elbows;Lower slowly without swinging
Dumbbell lateral raise|Shoulders||0018|Stand tall with a slight bend in the elbows;Raise your arms out to shoulder height, leading with the elbows;Lower slowly without swinging
Machine lateral raise|Shoulders||0018~|Line your shoulders up with the machine's pivots;Push out and up with your elbows to shoulder height;Lower slowly and stop before the weights touch
Cable lateral raise|Shoulders||0018~|Stand side-on to a low pulley with the handle in your far hand;Raise your arm out to shoulder height with a soft elbow;Lower slowly against the pull of the cable
Face pull|Shoulders||face|Set a rope at about face height;Pull towards your forehead with your elbows high and wide;Pause with your shoulder blades squeezed, then return slowly
Rear delt fly|Shoulders||0032|Bend at the hips with your back flat, or rest your head on a bench;Raise your arms out to the sides with soft elbows;Lower slowly without swinging
Reverse pec deck|Shoulders||0020~|Sit facing the pad with the handles at shoulder height;Sweep your arms back in a wide arc with soft elbows;Pause when they line up with your body, then return slowly
Handstand push-up|Shoulders||hspu|Kick up to a handstand, against a wall if you need it;Lower your head towards the floor between your hands with elbows slightly in;Press back up until your arms are straight and your body is tight
Handstand hold (seconds)|Shoulders|s|handstand|Hands shoulder-width apart, fingers spread;Push tall through your shoulders and squeeze your glutes;Keep your ribs in and balance with your fingertips
Deadlift|Back|b|0099|Stand with the bar over the middle of your feet and grip just outside your legs;Brace, keep your back flat and push the floor away;Stand tall, then lower the bar close to your legs
Barbell row|Back|b|0028|Bend at the hips until your chest is angled towards the floor, back flat;Pull the bar to your lower ribs;Lower until your arms are straight without standing up
Dumbbell row|Back||0024|Support one hand on a bench with your back flat;Pull the dumbbell towards your hip;Lower until your arm is fully stretched
Chest-supported row|Back||csrow|Lie chest down on an incline bench with your arms hanging;Pull your elbows back and squeeze your shoulder blades together;Lower until your arms are straight, keeping your chest on the pad
Seated cable row|Back||0025|Sit tall with a slight bend in your knees;Pull the handle to your stomach and squeeze your shoulder blades;Return slowly without rounding your back
Lat pulldown|Back||0093~|Grip the bar and pin your thighs under the pad;Pull the bar to your upper chest, driving your elbows down;Let it rise slowly until your arms are straight
Neutral-grip lat pulldown|Back||0096|Use a handle with your palms facing each other;Pull it to your upper chest with your chest lifted;Let it rise slowly for a full stretch
Pull-up|Back|w|0087|Hang with straight arms, palms facing away;Pull your elbows down until your chin clears the bar;Lower all the way down under control
Weighted pull-up|Back|w|0087|Hang the weight from a belt and start with straight arms;Pull your elbows down until your chin clears the bar;Lower all the way down without swinging
Chin-up|Back|w|0090~|Hang with straight arms, palms facing you;Pull up until your chin clears the bar;Lower all the way down under control
Shrug|Back|b|0030|Hold the bar with straight arms;Lift your shoulders straight up towards your ears;Pause, then lower slowly without rolling them
Tuck front lever hold (seconds)|Back|s|lever|Hang from a bar and tuck your knees to your chest;Pull with straight arms until your back is level with the floor;Hold with your shoulder blades down and your hips level
Squat|Legs|b|0122|Rest the bar on your upper back, feet about shoulder-width apart;Brace and sit down until your thighs are at least level with the floor;Drive up through your whole foot with your knees over your toes
Front squat|Legs|b|0138|Rest the bar on the front of your shoulders with elbows high;Sit straight down, keeping your chest up;Drive up without letting your elbows drop
Romanian deadlift|Legs|b|0118|Stand tall with the bar and a slight bend in your knees;Push your hips back and slide the bar down your thighs;Stop when your hamstrings are stretched, then drive your hips forward
Hip thrust|Legs|b|0109~|Rest your upper back on a bench with the bar across your hips;Drive through your heels until your hips are level with your knees;Squeeze your glutes, then lower slowly
Leg press|Legs||0127|Place your feet about shoulder-width apart on the platform;Lower until your knees are bent about 90 degrees, hips on the seat;Press up without snapping your knees straight
Lunge|Legs||0115|Stand tall with a dumbbell in each hand;Step forward and lower until both knees are bent about 90 degrees;Push through your front foot to return
Bulgarian split squat|Legs||0147|Rest your back foot on a bench behind you;Lower straight down until your front thigh is about level with the floor;Drive up through your front foot
Leg extension|Legs||0142|Line your knees up with the machine's pivot;Straighten your legs and pause at the top;Lower slowly
Leg curl|Legs||0117|Line your knees up with the pivot, pad just above your heels;Curl your heels towards your glutes;Lower slowly without lifting your hips
Seated leg curl|Legs||0119|Line your knees up with the pivot and lock the thigh pad down;Pull your heels down and back as far as you can;Return slowly until your legs are nearly straight
Calf raise|Legs||0282|Stand on the balls of your feet with your heels hanging down;Rise as high as you can and pause;Lower slowly to a full stretch
Standing calf raise|Legs||0282|Set the pads on your shoulders, balls of your feet on the step;Rise as high as you can and pause;Lower slowly to a full stretch
Goblet squat|Legs||0152~|Hold one dumbbell upright against your chest;Sit down between your knees with your chest up;Drive up through your whole foot
Barbell curl|Arms|b|0211|Stand tall with your elbows by your sides;Curl the bar up without swinging;Lower slowly until your arms are straight
Dumbbell curl|Arms||0224|Stand tall with your elbows by your sides;Curl up, turning your palms towards you;Lower slowly until your arms are straight
Hammer curl|Arms||0227|Hold the dumbbells with your palms facing each other;Curl up with your elbows still;Lower slowly
Machine curl|Arms||0253|Set the seat so your elbows line up with the pivot;Curl up and squeeze your biceps;Lower slowly until your arms are nearly straight
Rope cable curl|Arms||0216|Attach a rope to a low pulley, palms facing each other;Curl up with your elbows by your sides;Lower slowly against the cable
Triceps pushdown|Arms||0207|Stand close to a high pulley with your elbows by your sides;Push down until your arms are straight;Return slowly without moving your elbows
V-bar triceps pushdown|Arms||0207|Use the V-bar with your elbows pinned to your sides;Push down until your arms are straight and squeeze;Return slowly to about chest height
Rope triceps extension|Arms||0206|Hold the rope with your elbows by your sides;Push down and pull the ends apart at the bottom;Return slowly without moving your elbows
Overhead triceps extension|Arms||0198|Hold the weight above your head with straight arms;Bend your elbows to lower it behind your head;Straighten your arms with your elbows pointing up
Skull crusher|Arms|b|0183|Lie on a bench with the bar above your chest;Bend your elbows to lower the bar towards your forehead;Straighten your arms without moving your upper arms
Hanging leg raise|Core||legr|Hang from a bar with straight arms;Raise your straight legs to about hip height without swinging;Lower slowly
Hanging knee raise|Core||knee|Hang from a bar with straight arms;Bring your knees up past hip height, curling your hips up;Lower slowly without swinging
Cable crunch|Core||0288~|Hold the rope beside your head below a high pulley;Curl your ribs down towards your hips;Return slowly without pulling with your arms
Ab wheel|Core||0286~|Kneel with the wheel under your shoulders;Roll forward with your stomach tight and back flat;Pull back before your lower back sags
L-sit progression (seconds)|Core|s|lsit|Push down on bars or the floor with straight arms;Lift your feet, knees tucked at first;Straighten your legs as you get stronger and hold
Core hold (seconds)|Core|s|0113|Pictured is a side plank, but any core hold counts;Keep your body in one straight line;Breathe steadily and stop when your hips drop
Farmer's walk|Core||0115*|Pick up a heavy weight in each hand with a flat back;Walk tall with short, quick steps;Keep your shoulders back and don't lean`.split('\n').map(l=>{const[n,g,f,p,how]=l.split('|');return{n,g,b:f.includes('b'),s:f.includes('s'),w:f.includes('w'),pic:p.replace(/[~*]/,''),sim:p.includes('~'),one:p.includes('*'),how:how.split(';')}});

/* xp is the total needed to reach the rank. accent is the on-screen colour, gem the emblem's own colour */
const RANKS=[
{n:'Copper',xp:0,gem:'#c96b3b',accent:'#f08a55',cut:.6,p:[[30,28],[70,28],[86,70],[14,70]]},
{n:'Bronze',xp:600,gem:'#a57c35',accent:'#d9a852',cut:.58,p:[[20,22],[80,22],[80,54],[50,86],[20,54]]},
{n:'Silver',xp:1800,gem:'#b4bfc6',accent:'#c9d4da',cut:.62,p:[[36,14],[64,14],[86,36],[86,64],[64,86],[36,86],[14,64],[14,36]]},
{n:'Gold',xp:4000,gem:'#efb52b',accent:'#ffc83d',cut:0,p:[[50,10],[60,37],[89,38],[66,56],[74,85],[50,68],[26,85],[34,56],[11,38],[40,37]]},
{n:'Diamond',xp:8000,gem:'#74d3ee',accent:'#83dcf5',cut:.5,p:[[30,24],[70,24],[88,44],[50,86],[12,44]]},
{n:'Amethyst',xp:14000,gem:'#9a5fd6',accent:'#c08bf5',cut:.42,p:[[50,8],[72,30],[72,70],[50,92],[28,70],[28,30]]},
{n:'Emerald',xp:23000,gem:'#1eab6b',accent:'#3fd492',cut:.62,p:[[36,12],[64,12],[80,28],[80,72],[64,88],[36,88],[20,72],[20,28]]},
{n:'White titanium',xp:35000,gem:'#e9eef0',accent:'#f3f6f7',cut:0,p:[[50,8],[61,31],[86,29],[72,50],[86,71],[61,69],[50,92],[39,69],[14,71],[28,50],[14,29],[39,31]]},
{n:'Obsidian',xp:52000,gem:'#4b4560',accent:'#b3a8d6',cut:.36,p:[[58,6],[76,34],[70,62],[54,94],[32,68],[24,36],[42,26]]},
{n:'Bedrock',xp:75000,gem:'#74706a',accent:'#ff8150',cut:.55,p:[[50,9],[86,30],[86,70],[50,91],[14,70],[14,30]]}];

/* m: that period's totals. kg targets are always counted in kg */
const DAILY=[
{t:'Complete 12 sets',xp:40,g:()=>12,v:m=>m.sets},
{t:'Do 80 reps',xp:40,g:()=>80,v:m=>m.reps},
{t:'Lift {}',kg:1,xp:40,g:()=>2500,v:m=>m.vol},
{t:'Train 4 different exercises',xp:40,g:()=>4,v:m=>m.ex.size},
{t:'Work 2 muscle groups',xp:40,g:()=>2,v:m=>m.gr.size}];
const WEEKLY=[
{t:'Complete 50 sets',xp:120,g:()=>50,v:m=>m.sets},
{t:'Beat 2 personal bests',xp:150,g:()=>2,v:m=>m.prs},
{t:'Do 400 reps',xp:120,g:()=>400,v:m=>m.reps},
{t:'Work all 6 muscle groups',xp:120,g:()=>6,v:m=>m.gr.size},
{t:'Lift more than last week',kg:1,xp:150,g:p=>Math.max(3000,Math.ceil((p?.vol||0)+1)),v:m=>m.vol},
{t:'Train 12 different exercises',xp:120,g:()=>12,v:m=>m.ex.size},
{t:'Train on 5 days',xp:180,g:()=>5,v:m=>m.days.size},
{t:'Lift {}',kg:1,xp:150,g:()=>15000,v:m=>m.vol}];
const ACH=[
...[[1,50,'First workout'],[10,150,'Regular'],[25,300,'Committed'],[50,500,'Iron habit'],[100,1000,'Centurion'],[250,2500,'Lifer']].map(([g,xp,n])=>({n,xp,g,t:g===1?'Finish a workout':`Finish ${g} workouts`,v:m=>m.w})),
...[[10000,150,'Heavy start'],[50000,300,'Freight mover'],[250000,800,'Crane'],[1000000,2500,'Million club']].map(([g,xp,n])=>({n,xp,g,kg:1,t:'Lift {} in total',v:m=>m.vol})),
...[[1000,150,'Rep machine'],[5000,400,'Endless reps'],[20000,1200,'Unstoppable']].map(([g,xp,n])=>({n,xp,g,t:`Do ${g.toLocaleString('en-US')} reps in total`,v:m=>m.reps})),
...[[1,50,'New heights'],[10,200,'Record breaker'],[50,800,'Peak hunter']].map(([g,xp,n])=>({n,xp,g,t:g===1?'Beat a personal best':`Beat ${g} personal bests`,v:m=>m.prs})),
...[[4,200,'Month strong'],[12,600,'Season strong'],[52,3000,'Year of iron']].map(([g,xp,n])=>({n,xp,g,t:`Train every week for ${g} weeks`,v:m=>m.streak}))];

/* added once to a phone that does not have them yet */
const SEED={"workouts":[{"id":"my-start-mon","name":"Monday","rid":"my-mon","start":1797271200000,"end":1797271260000,"unit":"kg","ex":[{"n":"Weighted dip","sets":[{"w":20,"r":12},{"w":25,"r":7},{"w":25,"r":6}]},{"n":"Incline dumbbell press","sets":[{"w":17.5,"r":12},{"w":17.5,"r":9},{"w":12,"r":4}]},{"n":"Rope triceps extension","sets":[{"w":25,"r":6},{"w":17.5,"r":6}]},{"n":"Cable crossover","sets":[{"w":7.5,"r":6}]}]},{"id":"my-start-tue","name":"Tuesday","rid":"my-tue","start":1797357600000,"end":1797357660000,"unit":"kg","ex":[{"n":"Weighted pull-up","sets":[{"w":15,"r":8},{"w":15,"r":4},{"w":10,"r":3},{"w":null,"r":2},{"w":20,"r":4},{"w":20,"r":2},{"w":10,"r":5}]},{"n":"Chest-supported row","sets":[{"w":30,"r":12},{"w":30,"r":10}]},{"n":"Reverse pec deck","sets":[{"w":42.5,"r":13},{"w":45,"r":8},{"w":45,"r":5}]},{"n":"Machine curl","sets":[{"w":50,"r":12},{"w":50,"r":8},{"w":52.5,"r":5}]}]},{"id":"my-start-wed","name":"Wednesday","rid":"my-wed","start":1797444000000,"end":1797444060000,"unit":"kg","ex":[{"n":"Handstand push-up","sets":[{"w":null,"r":12},{"w":null,"r":12},{"w":null,"r":12}]},{"n":"Tuck front lever hold (seconds)","sets":[{"w":null,"r":20},{"w":null,"r":20},{"w":null,"r":20}]}]},{"id":"my-start-thu","name":"Thursday","rid":"my-thu","start":1797530400000,"end":1797530460000,"unit":"kg","ex":[{"n":"Squat","sets":[{"w":80,"r":8}]},{"n":"Seated leg curl","sets":[{"w":54,"r":14},{"w":54,"r":12}]},{"n":"Standing calf raise","sets":[{"w":125,"r":12},{"w":135,"r":12}]}]},{"id":"my-start-fri","name":"Friday","rid":"my-fri","start":1797616800000,"end":1797616860000,"unit":"kg","ex":[{"n":"Machine chest press","sets":[{"w":80,"r":14},{"w":80,"r":12},{"w":80,"r":7}]},{"n":"Neutral-grip lat pulldown","sets":[{"w":50,"r":12},{"w":50,"r":12},{"w":50,"r":8}]},{"n":"Cable lateral raise","sets":[{"w":5,"r":12},{"w":2.5,"r":7}]},{"n":"Rope cable curl","sets":[{"w":25,"r":8},{"w":10,"r":4},{"w":25,"r":6},{"w":10,"r":2}]},{"n":"V-bar triceps pushdown","sets":[{"w":36.25,"r":6},{"w":36.25,"r":8},{"w":40,"r":4}]}]}],"routines":[{"id":"my-mon","name":"Monday","ex":[{"n":"Weighted dip","s":3,"r":0,"note":""},{"n":"Incline dumbbell press","s":3,"r":0,"note":""},{"n":"Dumbbell lateral raise","s":3,"r":0,"note":"5 kg down to 3 kg"},{"n":"Machine lateral raise","s":3,"r":0,"note":"12.5 kg"},{"n":"Rope triceps extension","s":2,"r":0,"note":""},{"n":"Cable crossover","s":2,"r":0,"note":"5 kg slow reps for overload, 7.5 kg for 6"},{"n":"Overhead triceps extension","s":3,"r":0,"note":"12.5 kg pulls"}]},{"id":"my-tue","name":"Tuesday","ex":[{"n":"Weighted pull-up","s":7,"r":0,"note":"Weight is what you add. Leave it blank for bodyweight."},{"n":"Chest-supported row","s":2,"r":0,"note":"Weight is per side"},{"n":"Reverse pec deck","s":3,"r":0,"note":""},{"n":"Machine curl","s":3,"r":0,"note":""}]},{"id":"my-wed","name":"Wednesday","ex":[{"n":"Handstand hold (seconds)","s":3,"r":0,"note":"Put seconds in the reps box"},{"n":"Handstand push-up","s":3,"r":0,"note":"Done with the holds"},{"n":"Tuck front lever hold (seconds)","s":3,"r":0,"note":"Put seconds in the reps box"},{"n":"L-sit progression (seconds)","s":3,"r":0,"note":"Put seconds in the reps box"},{"n":"Core hold (seconds)","s":3,"r":0,"note":"Put seconds in the reps box"},{"n":"Farmer's walk","s":3,"r":0,"note":"22.5 kg"}]},{"id":"my-thu","name":"Thursday","ex":[{"n":"Squat","s":3,"r":0,"note":"PR 100 kg"},{"n":"Romanian deadlift","s":3,"r":0,"note":"50 kg"},{"n":"Seated leg curl","s":2,"r":0,"note":""},{"n":"Standing calf raise","s":2,"r":0,"note":""},{"n":"Hanging knee raise","s":3,"r":0,"note":""}]},{"id":"my-fri","name":"Friday","ex":[{"n":"Machine chest press","s":3,"r":0,"note":"Last set incline"},{"n":"Neutral-grip lat pulldown","s":3,"r":0,"note":"Right side"},{"n":"Cable lateral raise","s":2,"r":0,"note":"Drop set: 5 kg for 12, then 2.5 kg for 7-8"},{"n":"Rope cable curl","s":4,"r":0,"note":"Drop sets: 25 kg, then straight to 10 kg"},{"n":"V-bar triceps pushdown","s":3,"r":0,"note":""}]}]};
