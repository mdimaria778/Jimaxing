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
Advanced tuck front lever (seconds)|Back|s|flat|Start in a tuck, then push your knees away until your back is flat;Thighs point straight up, hips level with your shoulders;Keep your arms locked and pull the bar towards your hips
One-leg front lever (seconds)|Back|s|fone|From an advanced tuck, straighten one leg;Keep your hips level and your body tight;Swap legs each set
Straddle front lever (seconds)|Back|s|fstr|Straighten both legs and open them wide;The wider your legs, the easier it is;Squeeze your glutes and keep your back flat
Front lever (seconds)|Back|s|ffull|Legs together and straight, body level with the bar;Arms locked, shoulder blades down and back;Stop when your hips drop
Pike push-up|Shoulders||pike|Hands on the floor, hips high, body in an upside-down V;Lower the top of your head to the floor just in front of your hands;Press back up without dropping your hips
Elevated pike push-up|Shoulders||epike|Put your feet on a box or bench and stack your hips over your shoulders;Lower your head to the floor in front of your hands;Press up until your arms are straight
Freestanding handstand (seconds)|Shoulders|s|handstand|Practise in clear space and learn to step out sideways first;Kick up gently and find the balance with your fingertips;Look between your hands and keep your body tight
Freestanding handstand push-up|Shoulders||hspu|Start in a steady freestanding handstand;Lean slightly forward as you lower, elbows in;Press up and back to balance
Tuck L-sit (seconds)|Core|s|lsit*|Push down on bars or the floor with straight arms;Lift your feet with your knees tucked to your chest;Keep your shoulders pushed down
One-leg L-sit (seconds)|Core|s|lone|Start in a tuck and straighten one leg in front;Keep that leg level with your hips;Swap legs each set
L-sit (seconds)|Core|s|lsitf|Both legs straight in front, toes pointed;Arms locked, shoulders pushed down;Lean back slightly to keep your legs up
L-sit progression (seconds)|Core|s|lsit|Push down on bars or the floor with straight arms;Lift your feet, knees tucked at first;Straighten your legs as you get stronger and hold
Core hold (seconds)|Core|s|0113|Pictured is a side plank, but any core hold counts;Keep your body in one straight line;Breathe steadily and stop when your hips drop
Hollow hold (seconds)|Core|s|hollow|Lie on your back, arms overhead and legs straight;Press your lower back into the floor and lift your shoulders and legs;Hold without letting your back arch. Bend your knees to make it easier
Farmer's hold (seconds)|Core|s|0115*|Stand tall with a heavy weight in each hand, or in one hand at a time;Squeeze the handles and keep your shoulders back;Don't lean, even with one weight
Farmer's walk|Core||0115*|Pick up a heavy weight in each hand with a flat back;Walk tall with short, quick steps;Keep your shoulders back and don't lean
Walk|Cardio|sc|walk|Stand tall and look ahead;Swing your arms and roll from heel to toe;A brisk pace still lets you talk
Run|Cardio|sc|run|Lean slightly forward from the ankles;Take short, quick steps that land under your hips;Keep your shoulders and hands relaxed
Treadmill walk|Cardio|sc|tread|Set the speed first, then raise the incline;Stay tall and let go of the rails if you can;Clip on the safety key
Cycling|Cardio|sc|bike|Set the seat so your knee is slightly bent at the bottom;Keep a light grip and your back flat;Pedal smoothly at a steady pace
Rowing machine|Cardio|sc|rower|Push with your legs first, then lean back, then pull to your ribs;Reverse the order on the way in;Keep your back straight
Stair climber|Cardio|sc|stairs|Put your whole foot on each step;Stay upright and hold the rails lightly;Push through your heels
Cross trainer|Cardio|sc|cross|Stand tall with your feet flat on the pedals;Push and pull the handles in time with your legs;Keep the movement smooth
Jump rope|Cardio|sc|rope|Turn the rope with your wrists, elbows close;Jump just high enough to clear it;Land softly on the balls of your feet
Side plank|Core|s|splank|Lie on your side with your elbow under your shoulder;Lift your hips until your body is one straight line;Keep your top shoulder stacked over the bottom one;Do the same time on both sides
Vertical flag|Back|s|vflag|Hold a fixed upright bar with your top hand overhand and your hands well wider than your shoulders;Push hard with your bottom arm and pull with your top arm, both straight;Lift your feet off the floor and hold your body upright beside the bar;Swap sides each set
Tuck human flag|Back|s|tflag|Start from a steady vertical flag;Bring your knees in and let your hips drift out to the side;Hold your back level with the floor, bottom arm locked;Swap sides each set
One-leg human flag|Back|s|oflag|From the tuck, straighten your top leg out to the side;Keep the other knee tucked in;Keep your hips facing forward, and swap sides each set
Straddle human flag|Back|s|sflag|Straighten both legs and open them wide;The wider your legs, the easier it is;Keep pushing with your bottom arm, and swap sides each set
Human flag|Back|s|hflag|Legs together and straight, body level with the floor;Bottom arm locked and pushing, top arm pulling;Come down slowly when your hips drop, and swap sides each set`.split('\n').map(l=>{const[n,g,f,p,how]=l.split('|');return{n,g,b:f.includes('b'),s:f.includes('s'),c:f.includes('c'),w:f.includes('w'),pic:p.replace(/[~*]/,''),sim:p.includes('~'),one:p.includes('*'),how:how.split(';')}});

/* xp is the total needed to reach the rank. accent is the on-screen colour, gem the emblem's own colour */
/* set so that five workouts a week takes about: Bronze 1 week, Silver 2.5, Gold 4.5, Diamond 7.5, Amethyst 11.5, Emerald 16.5, White titanium 22.5, Obsidian 30, Bedrock 40, and a finished Bedrock border (MAX_XP) a year */
const MAX_XP=195000;
const RANKS=[
{n:'Copper',xp:0,gem:'#c96b3b',accent:'#f08a55',cut:.6,p:[[30,28],[70,28],[86,70],[14,70]]},
{n:'Bronze',xp:3500,gem:'#a57c35',accent:'#d9a852',cut:.58,p:[[20,22],[80,22],[80,54],[50,86],[20,54]]},
{n:'Silver',xp:9500,gem:'#b4bfc6',accent:'#c9d4da',cut:.62,p:[[36,14],[64,14],[86,36],[86,64],[64,86],[36,86],[14,64],[14,36]]},
{n:'Gold',xp:18000,gem:'#efb52b',accent:'#ffc83d',cut:0,p:[[50,10],[60,37],[89,38],[66,56],[74,85],[50,68],[26,85],[34,56],[11,38],[40,37]]},
{n:'Diamond',xp:29500,gem:'#74d3ee',accent:'#83dcf5',cut:.5,p:[[30,24],[70,24],[88,44],[50,86],[12,44]]},
{n:'Amethyst',xp:44500,gem:'#9a5fd6',accent:'#c08bf5',cut:.42,p:[[50,8],[72,30],[72,70],[50,92],[28,70],[28,30]]},
{n:'Emerald',xp:62000,gem:'#1eab6b',accent:'#3fd492',cut:.62,p:[[36,12],[64,12],[80,28],[80,72],[64,88],[36,88],[20,72],[20,28]]},
{n:'White titanium',xp:83500,gem:'#e9eef0',accent:'#f3f6f7',cut:0,p:[[50,8],[61,31],[86,29],[72,50],[86,71],[61,69],[50,92],[39,69],[14,71],[28,50],[14,29],[39,31]]},
{n:'Obsidian',xp:114000,gem:'#4b4560',accent:'#b3a8d6',cut:.36,p:[[58,6],[76,34],[70,62],[54,94],[32,68],[24,36],[42,26]]},
{n:'Bedrock',xp:148000,gem:'#74706a',accent:'#ff8150',cut:.55,p:[[50,9],[86,30],[86,70],[50,91],[14,70],[14,30]]}];

/* m: that period's totals. kg targets are always counted in kg */
const DAILY=[
{t:'Complete 12 sets',xp:40,g:()=>12,v:m=>m.sets,k:'sets'},
{t:'Do 80 reps',xp:40,g:()=>80,v:m=>m.reps,k:'reps'},
{t:'Lift {}',kg:1,xp:40,g:()=>2500,v:m=>m.vol,k:'vol'},
{t:'Train 4 different exercises',xp:40,g:()=>4,v:m=>m.ex.size,k:'ex'},
{t:'Work 2 muscle groups',xp:40,g:()=>2,v:m=>m.gr.size,k:'gr'}];
const WEEKLY=[
{t:'Complete 50 sets',xp:120,g:()=>50,v:m=>m.sets,k:'sets'},
{t:'Beat 2 personal bests',xp:150,g:()=>2,v:m=>m.prs,k:'prs'},
{t:'Do 400 reps',xp:120,g:()=>400,v:m=>m.reps,k:'reps'},
{t:'Work all 6 muscle groups',xp:120,g:()=>6,v:m=>m.gr.size,k:'gr'},
{t:'Lift more than last week',kg:1,xp:150,g:p=>Math.max(3000,Math.ceil((p?.vol||0)+1)),v:m=>m.vol,k:'vol'},
{t:'Train 12 different exercises',xp:120,g:()=>12,v:m=>m.ex.size,k:'ex'},
{t:'Train on 5 days',xp:180,g:()=>5,v:m=>m.days.size,k:'days'},
{t:'Lift {}',kg:1,xp:150,g:()=>15000,v:m=>m.vol,k:'vol'}];
/* the skill tree. A chain is [goal, xp, name] steps down one column; every chain grows from its tree's root */
const ICON={
star:'<path d="M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.300L12 17.200l-5.6 3.1 1.2-6.300L3 9.600l6.3-.8z"/>',bell:'<path d="M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12"/>',fire:'<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .5 1.5 1.5 2 2 2 0-3-.5-5 1-8z"/>',load:'<path d="M5 20l2-11h10l2 11zM9 9a3 3 0 1 1 6 0"/>',rep:'<path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5"/>',up:'<path d="M12 20V5M5 12l7-7 7 7"/>',
body:'<circle cx="12" cy="5" r="2.5"/><path d="M5 10h14M12 10v6M8 21l4-5 4 5"/>',chest:'<path d="M4 7c3-2 6-1 8 1 2-2 5-3 8-1v5c-2 4-6 4-8 1-2 3-6 3-8-1zM12 8v5"/>',shoulder:'<path d="M3 18c0-7 3-11 9-11s9 4 9 11M8 18v-5M16 18v-5"/>',back:'<path d="M5 4l3 16h8l3-16M12 5v14M8 9l4 3 4-3"/>',leg:'<path d="M9 3h7l-1 9 1 7h3v2h-7l-1-9z"/>',arm:'<path d="M4 19c4 2 11 2 15-2 2-4-2-7-6-5L12 6 8 4 6 8l1 6"/>',core:'<path d="M7 3h10v18H7zM12 3v18M7 9h10M7 15h10"/>',
sword:'<path d="M20 4L9 15M20 4h-5M20 4v5M6 12l6 6M8 16l-4 4"/>',flag:'<path d="M5 21V4h13l-3 4 3 4H5"/>',tick:'<path d="M4 12l5 6L20 6"/>',drop:'<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>',lock:'<path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>'};
const TREES=[{n:'Training',icon:'star',cols:[['Discipline','bell'],['Streak','fire'],['Power','load'],['Stamina','rep'],['Records','up']]},
{n:'Muscles',icon:'body',cols:[['Chest','chest'],['Shoulders','shoulder'],['Back','back'],['Legs','leg'],['Arms','arm'],['Core','core']]},
{n:'Challenges',icon:'flag',cols:[['Bosses','sword'],['Goals','star'],['Quests','tick'],['Water','drop'],['Barbell','bell']]}];
const ACH=[];
{
const root=(tr,id,n,xp,g,t,v)=>ACH.push({id,n,xp,g,t,v,tr,c:0,r:0});
const chain=(tr,c,id,t,v,steps,kg)=>steps.forEach(([g,xp,n],i)=>ACH.push({id:id+i,n,xp,g,kg,t:t.replace('#',g.toLocaleString('en-US')).replace(/^(.*)\|(.*)\|/,(m,a,b)=>g===1?a:b),v,tr,c,r:i+1,p:i?id+(i-1):['first','body','quest'][tr]}));
root(0,'first','First workout',50,1,'Finish a workout',m=>m.w);
chain(0,0,'w','Finish # workouts',m=>m.w,[[10,150,'Regular'],[25,300,'Committed'],[50,500,'Iron habit'],[100,1000,'Centurion'],[250,2500,'Lifer']]);
chain(0,1,'s','Train every week for # weeks',m=>m.streak,[[4,200,'Month strong'],[12,600,'Season strong'],[26,1200,'Relentless'],[52,3000,'Year of iron']]);
chain(0,2,'v','Lift {} in total',m=>m.vol,[[10000,150,'Heavy start'],[50000,300,'Freight mover'],[250000,800,'Crane'],[500000,1400,'Titan'],[1000000,2500,'Million club']],1);
chain(0,3,'r','Do # reps in total',m=>m.reps,[[1000,150,'Rep machine'],[5000,400,'Endless reps'],[20000,1200,'Unstoppable'],[50000,2500,'Perpetual']]);
chain(0,4,'p','Beat a personal best|Beat # personal bests|',m=>m.prs,[[1,50,'New heights'],[10,200,'Record breaker'],[50,800,'Peak hunter'],[150,2000,'Limitless']]);
root(1,'body','Body builder',50,3,'Train 3 muscle groups',m=>m.gr.size);
['Chest','Shoulders','Back','Legs','Arms','Core'].forEach((g,c)=>chain(1,c,g.toLowerCase(),`Do # sets for ${g.toLowerCase()}`,m=>m.groups[g]||0,[[25,60,g+' I'],[100,200,g+' II'],[300,500,g+' III'],[800,1200,g+' IV']]));
root(2,'quest','Challenger',50,1,'Finish a daily or weekly training quest',m=>m.quests);
chain(2,0,'b','Beat a monthly boss|Beat # monthly bosses|',m=>m.boss,[[1,150,'Boss slayer'],[3,400,'Giant killer'],[6,800,'Monster hunter'],[12,2000,'Mythic']]);
chain(2,1,'g','Reach a lift goal|Reach # lift goals|',m=>m.goals,[[1,100,'Bullseye'],[3,250,'Sharpshooter'],[8,700,'Dead eye'],[20,1500,'Never misses']]);
chain(2,2,'q','Finish # daily or weekly training quests',m=>m.quests,[[10,100,'Adventurer'],[50,400,'Quest knight'],[150,1000,'Champion'],[400,2500,'Legend']]);
chain(2,3,'h','Hit your water target on # days',m=>m.water,[[7,60,'Refreshed'],[30,200,'Hydrated'],[100,500,'River'],[250,1200,'Ocean']]);
chain(2,4,'k','Lift {} on a barbell exercise',m=>m.bar,[[60,60,'Iron'],[100,200,'Steel'],[140,500,'Tungsten'],[180,1200,'Adamant']],1);
}

/* the last skill: opens when every other one is unlocked. Hercules had twelve labours. The laurel and lion are his */
const APEX={id:'apex',n:'The Thirteenth Labour',xp:5000,fx:{b:13,f:13},ic:'<path d="M12 6l1.700 3.500 3.900.500-2.800 2.700.700 3.800L12 14.700l-3.500 1.800.700-3.800L6.400 10l3.900-.500z"/><path d="M7 20.500C1.500 17 .500 10 4 4M17 20.500C22.500 17 23.500 10 20 4M2.200 9l3 .800M2.500 13.500l3-.500M4.500 17.500l2.500-1.800M21.800 9l-3 .800M21.500 13.500l-3-.500M19.500 17.500L17 15.700"/>'};
/* added once to a phone that does not have them yet */
/* skill paths: step, exercise, target, sets needed in one workout, and other exercises that count too */
const PATHS=[
{id:'fl',n:'Front lever',s:[['Tuck front lever','Tuck front lever hold (seconds)',20,2],['Advanced tuck','Advanced tuck front lever (seconds)',15,2],['One leg out','One-leg front lever (seconds)',10,2],['Straddle','Straddle front lever (seconds)',10,2],['Full front lever','Front lever (seconds)',5,1]]},
{id:'ls',n:'L-sit',s:[['Tuck L-sit','Tuck L-sit (seconds)',20,2,'L-sit progression (seconds)'],['One leg out','One-leg L-sit (seconds)',15,2],['Full L-sit','L-sit (seconds)',10,2],['Strong L-sit','L-sit (seconds)',30,1]]},
{id:'hs',n:'Freestanding handstand push-up',s:[['Pike push-up','Pike push-up',10,2],['Elevated pike push-up','Elevated pike push-up',8,2],['Wall handstand push-up','Handstand push-up',5,2],['Freestanding handstand','Freestanding handstand (seconds)',20,2],['Freestanding push-up','Freestanding handstand push-up',1,1]]},
{id:'hf',n:'Human flag',s:[['Side plank','Side plank',45,2,'Side plank on hand','Elbow side plank','Dumbbell side plank'],['Vertical flag','Vertical flag',15,2],['Tuck flag','Tuck human flag',10,2],['One leg out','One-leg human flag',8,2],['Straddle flag','Straddle human flag',5,2],['Full human flag','Human flag',5,1]]}];
/* Strength levels: estimated one-rep max in kg by bodyweight, beginner to elite (added weight for dips and pull-ups).
   Selected rows from strengthlevel.com, read December 2026. */
const STD={"Bench press":{m:{"50":[27,41,58,78,101],"60":[37,53,72,95,119],"70":[47,64,85,110,136],"80":[56,75,98,124,151],"90":[65,85,109,137,165],"100":[73,95,120,149,179],"110":[81,104,131,160,191]},f:{"50":[14,25,40,58,79],"60":[19,31,47,66,88],"70":[22,36,53,74,96],"80":[26,40,59,80,104],"90":[30,45,64,86,111],"100":[33,49,69,92,117],"110":[36,53,73,97,123]}},
"Incline bench press":{m:{"50":[22,34,49,66,86],"60":[32,45,62,82,103],"70":[41,56,75,96,119],"80":[50,66,87,109,134],"90":[58,76,98,122,147],"100":[66,86,108,134,160],"110":[74,94,118,145,172]},f:{"50":[11,20,33,49,67],"60":[14,25,39,56,76],"70":[18,29,45,63,84],"80":[21,34,50,69,91],"90":[24,38,55,75,97],"100":[28,42,59,80,104],"110":[30,45,64,85,109]}},
"Incline dumbbell press":{m:{"50":[10,16,24,32,42],"60":[14,21,29,39,49],"70":[18,25,34,45,56],"80":[22,29,39,50,62],"90":[25,33,44,55,68],"100":[28,37,48,60,73],"110":[31,41,52,65,78]},f:{"50":[6,10,16,23,31],"60":[7,12,19,26,35],"70":[9,14,21,29,38],"80":[10,16,23,31,41],"90":[12,18,25,34,43],"100":[13,19,27,36,46],"110":[14,20,28,38,48]}},
"Machine chest press":{m:{"50":[20,37,59,87,119],"60":[27,45,70,100,134],"70":[33,53,80,112,147],"80":[39,61,89,123,160],"90":[45,68,98,132,171],"100":[50,74,105,142,181],"110":[55,81,113,150,191]},f:{"50":[9,19,33,50,71],"60":[11,21,36,54,75],"70":[12,23,38,57,79],"80":[14,25,41,60,82],"90":[15,27,43,63,85],"100":[16,28,45,65,88],"110":[17,30,46,67,90]}},
"Weighted dip":{m:{"50":[-5,11,31,54,78],"60":[-1,17,39,64,91],"70":[2,22,46,73,101],"80":[5,26,52,81,111],"90":[6,30,57,87,118],"100":[8,32,61,92,125],"110":[8,34,64,96,130]},f:{"50":[-15,-2,14,32,52],"60":[-15,0,17,37,58],"70":[-16,0,19,40,62],"80":[-17,0,20,42,66],"90":[-19,-1,20,43,68],"100":[-21,-2,20,44,69],"110":[-24,-4,19,44,70]}},
"Overhead press":{m:{"50":[15,24,36,51,67],"60":[21,32,45,62,79],"70":[27,39,54,72,90],"80":[33,46,62,81,101],"90":[38,53,70,90,111],"100":[44,59,77,98,120],"110":[49,65,84,105,128]},f:{"50":[10,17,27,38,51],"60":[12,20,31,43,57],"70":[15,23,34,47,62],"80":[17,26,37,51,66],"90":[19,28,40,54,70],"100":[21,31,43,58,74],"110":[23,33,46,61,77]}},
"Squat":{m:{"50":[36,55,78,106,137],"60":[49,71,98,129,162],"70":[62,86,116,149,185],"80":[75,101,132,168,206],"90":[87,115,148,186,226],"100":[98,128,163,203,244],"110":[109,140,177,218,261]},f:{"50":[26,42,63,88,116],"60":[32,49,72,99,129],"70":[37,56,80,109,140],"80":[42,62,88,117,149],"90":[47,68,94,125,158],"100":[52,74,101,132,166],"110":[56,79,107,139,174]}},
"Front squat":{m:{"50":[30,45,64,87,112],"60":[40,57,79,104,130],"70":[50,69,92,119,147],"80":[59,79,104,133,163],"90":[68,90,116,146,177],"100":[76,99,127,158,190],"110":[84,108,137,169,203]},f:{"50":[26,39,54,72,91],"60":[31,44,60,79,99],"70":[35,48,65,85,106],"80":[38,53,70,90,112],"90":[41,56,75,95,118],"100":[44,60,79,100,123],"110":[47,63,82,104,127]}},
"Deadlift":{m:{"50":[46,68,96,129,164],"60":[61,86,117,153,191],"70":[75,103,137,175,216],"80":[89,119,155,196,239],"90":[102,134,172,215,260],"100":[114,148,188,232,279],"110":[126,161,203,249,298]},f:{"50":[34,52,76,105,136],"60":[40,60,86,116,149],"70":[46,68,95,126,160],"80":[52,74,102,135,170],"90":[57,80,109,143,180],"100":[61,86,116,151,188],"110":[66,91,122,158,196]}},
"Romanian deadlift":{m:{"50":[32,51,76,106,140],"60":[43,65,93,127,163],"70":[54,79,110,145,184],"80":[65,92,125,163,203],"90":[75,104,139,179,221],"100":[85,115,152,194,238],"110":[95,126,164,208,254]},f:{"50":[27,42,61,84,109],"60":[31,47,67,90,116],"70":[34,51,71,96,122],"80":[37,54,75,100,128],"90":[40,57,79,105,132],"100":[42,60,83,109,137],"110":[44,63,86,112,141]}},
"Barbell row":{m:{"50":[23,36,52,72,94],"60":[31,46,65,87,111],"70":[40,56,77,101,127],"80":[48,66,88,114,141],"90":[56,75,99,125,154],"100":[63,84,108,136,166],"110":[70,92,118,147,178]},f:{"50":[15,25,38,54,72],"60":[18,29,43,59,78],"70":[20,32,46,64,83],"80":[23,35,50,68,87],"90":[25,37,53,71,91],"100":[27,40,56,74,95],"110":[29,42,58,78,99]}},
"Lat pulldown":{m:{"50":[29,43,60,79,101],"60":[35,50,69,90,113],"70":[42,57,77,99,123],"80":[47,64,85,108,133],"90":[52,70,92,116,142],"100":[57,76,98,123,150],"110":[62,81,104,130,157]},f:{"50":[20,30,42,56,72],"60":[23,33,46,60,76],"70":[25,36,49,64,81],"80":[27,38,52,68,85],"90":[29,41,55,71,88],"100":[31,43,57,74,91],"110":[33,45,59,76,94]}},
"Weighted pull-up":{m:{"50":[-5,7,22,39,56],"60":[-4,11,27,45,64],"70":[-2,13,31,50,71],"80":[-2,14,33,54,75],"90":[-2,15,35,57,79],"100":[-3,15,36,59,82],"110":[-4,15,37,60,84]},f:{"50":[-14,-4,8,21,35],"60":[-16,-4,9,23,38],"70":[-18,-5,9,24,40],"80":[-20,-7,8,24,41],"90":[-23,-9,7,24,41],"100":[-26,-12,5,22,40],"110":[-30,-15,2,20,39]}},
"Barbell curl":{m:{"50":[11,19,30,43,58],"60":[15,24,36,50,66],"70":[18,28,41,57,74],"80":[22,33,46,63,80],"90":[25,36,51,68,87],"100":[28,40,55,73,92],"110":[31,44,60,78,97]},f:{"50":[6,12,20,31,43],"60":[8,14,23,34,47],"70":[9,16,26,37,51],"80":[11,18,28,40,54],"90":[12,20,30,43,57],"100":[13,21,32,45,59],"110":[14,23,34,47,62]}},
"Dumbbell curl":{m:{"50":[4,9,15,23,32],"60":[6,11,18,26,36],"70":[7,12,20,29,39],"80":[8,14,22,32,42],"90":[9,16,24,34,45],"100":[11,17,26,36,48],"110":[12,19,28,38,50]},f:{"50":[3,6,11,16,22],"60":[4,7,12,18,24],"70":[4,8,13,19,26],"80":[5,9,14,20,27],"90":[6,10,15,22,29],"100":[6,10,16,23,30],"110":[7,11,17,24,31]}},
"Leg press":{m:{"50":[51,89,141,204,275],"60":[71,115,173,242,319],"70":[90,139,202,277,359],"80":[109,162,230,309,395],"90":[127,184,255,338,429],"100":[144,205,280,366,460],"110":[160,224,302,392,489]},f:{"50":[39,73,122,183,252],"60":[49,87,140,204,277],"70":[58,100,155,223,299],"80":[67,111,170,240,319],"90":[76,122,183,256,337],"100":[83,132,195,270,353],"110":[91,142,206,284,369]}},
"Leg extension":{m:{"50":[29,49,75,106,142],"60":[36,57,85,119,156],"70":[42,65,95,130,169],"80":[48,72,103,140,180],"90":[53,79,111,149,191],"100":[58,85,119,158,201],"110":[63,91,126,166,209]},f:{"50":[19,34,55,80,109],"60":[22,38,59,86,115],"70":[24,41,64,91,121],"80":[27,44,67,95,126],"90":[29,47,71,99,131],"100":[31,49,74,103,135],"110":[33,52,76,106,138]}},
"Seated leg curl":{m:{"50":[23,38,58,83,111],"60":[29,45,67,94,123],"70":[34,52,76,103,134],"80":[39,58,83,112,144],"90":[44,64,90,120,152],"100":[48,69,96,127,161],"110":[52,74,102,134,168]},f:{"50":[17,28,43,62,83],"60":[19,31,47,67,88],"70":[21,34,51,70,93],"80":[23,36,53,74,97],"90":[25,39,56,77,100],"100":[26,41,59,80,103],"110":[28,42,61,83,106]}},
"Standing calf raise":{m:{"50":[22,50,92,146,210],"60":[31,63,110,168,236],"70":[40,76,126,189,260],"80":[49,88,141,207,282],"90":[57,99,155,224,302],"100":[65,110,169,240,320],"110":[73,120,181,255,337]},f:{"50":[16,40,75,121,176],"60":[21,47,84,133,190],"70":[25,53,93,144,203],"80":[30,59,101,154,215],"90":[33,65,108,163,225],"100":[37,70,115,171,234],"110":[41,74,121,178,243]}},
"V-bar triceps pushdown":{m:{"50":[10,21,36,55,78],"60":[14,26,43,64,89],"70":[18,31,50,73,98],"80":[22,36,56,80,107],"90":[25,41,62,87,115],"100":[29,46,67,93,122],"110":[32,50,72,99,129]},f:{"50":[7,14,24,38,53],"60":[9,17,28,42,59],"70":[11,19,31,46,63],"80":[12,22,34,50,67],"90":[14,24,37,53,71],"100":[16,26,40,56,75],"110":[17,28,42,59,78]}}};
const TIERS=[['Beginner',5],['Novice',20],['Intermediate',50],['Advanced',80],['Elite',95]];
/* Calories: Mifflin-St Jeor resting rate times activity.
   rate is the planned weekly loss in % of bodyweight (Helms 2014: 0.5 to 1). up is the surplus (Iraki 2019: 10 to 20%).
   p is protein in g per kg of bodyweight. */
const GOALS={shred:{n:'Shred',rate:.8,p:2.2,t:'Faster fat loss. Best for 4 to 8 weeks, then go back to maintenance.'},cut:{n:'Cut',rate:.5,p:2.2,t:'Steady fat loss that protects your muscle and strength.'},keep:{n:'Maintain',p:1.8,t:'Hold your weight while you train.'},lean:{n:'Lean bulk',up:.1,p:1.8,t:'Slow gain with little extra fat.'},bulk:{n:'Bulk',up:.18,p:1.8,t:'Faster gain, with some extra fat. Suits newer lifters best.'}};
const ACTIVITY=[[1.2,'Mostly sitting, little exercise'],[1.375,'Light: training 1 to 3 days a week'],[1.55,'Moderate: training 3 to 5 days a week'],[1.725,'Active: training 6 to 7 days a week'],[1.9,'Very active: hard training and a physical job']];
/* name | kcal | protein | carbs | fat, typical values per 100 g */
const FOODS=`Chicken breast, cooked|165|31|0|3.6
Chicken thigh, cooked|209|26|0|10.9
Beef mince, lean, cooked|217|26|0|12
Sirloin steak, cooked|206|29|0|9
Salmon, cooked|206|22|0|12
Tuna, canned in water|116|26|0|0.8
Prawns, cooked|99|24|0.2|0.3
Egg, whole (one is about 50 g)|143|12.6|0.7|9.5
Egg whites|52|11|0.7|0.2
Greek yogurt, 0% fat|59|10|3.6|0.4
Cottage cheese, low fat|82|11|4.3|2.3
Milk, semi-skimmed|50|3.4|4.8|2
Milk, whole|61|3.2|4.8|3.3
Cheddar cheese|403|23|3.1|33
Whey protein powder (one scoop is about 30 g)|400|80|8|6
Tofu, firm|144|17|2.8|9
Lentils, cooked|116|9|20|0.4
Chickpeas, cooked|164|8.9|27|2.6
Black beans, cooked|132|8.9|24|0.5
White rice, cooked|130|2.7|28|0.3
Brown rice, cooked|123|2.7|26|1
Pasta, cooked|158|5.8|31|0.9
Oats, dry|379|13|68|6.5
White bread|266|9|49|3.3
Wholemeal bread|247|13|41|3.4
Rice cakes|387|8|82|2.8
Potato, boiled|87|1.9|20|0.1
Sweet potato, baked|90|2|21|0.2
Banana|89|1.1|23|0.3
Apple|52|0.3|14|0.2
Blueberries|57|0.7|14|0.3
Orange|47|0.9|12|0.1
Avocado|160|2|9|15
Broccoli, cooked|35|2.4|7|0.4
Hummus|166|8|14|10
Peanut butter|588|25|20|50
Almonds|579|21|22|50
Olive oil (a tablespoon is about 14 g)|884|0|0|100
Butter|717|0.9|0.1|81
Honey|304|0.3|82|0
Dark chocolate|598|7.8|46|43
Pizza, cheese|266|11|33|10
Chips or fries|312|3.4|41|15
Ice cream|207|3.5|24|11
Cola|42|0|10.6|0`.split('\n').map(l=>{const[n,k,p,c,f]=l.split('|');return{n,k:+k,p:+p,c:+c,f:+f}});

/* muscle map: main muscles / helpers for each exercise */
const MNAME={ch:'Chest',sh:'Front and side delts',rd:'Rear delts',tp:'Traps',la:'Lats and upper back',lb:'Lower back',bi:'Biceps',tr:'Triceps',fo:'Forearms',ab:'Abs and obliques',gl:'Glutes',qu:'Quads',ha:'Hamstrings',ca:'Calves'};
const MUS=Object.fromEntries(`Bench press,Incline bench press,Dumbbell bench press,Incline dumbbell press,Machine chest press,Push-up,Dip,Weighted dip|ch|sh tr
Chest fly,Cable crossover|ch|sh
Overhead press,Dumbbell shoulder press,Handstand push-up,Pike push-up,Elevated pike push-up,Freestanding handstand push-up|sh|tr tp
Handstand hold (seconds),Freestanding handstand (seconds)|sh|tr ab
Lateral raise,Dumbbell lateral raise,Machine lateral raise,Cable lateral raise|sh|tp
Face pull,Rear delt fly,Reverse pec deck|rd|tp la
Deadlift|gl ha lb|qu tp la fo
Barbell row,Dumbbell row,Chest-supported row,Seated cable row|la|rd bi tp
Lat pulldown,Neutral-grip lat pulldown,Pull-up,Weighted pull-up,Chin-up|la|bi rd
Shrug|tp|fo
Tuck front lever hold (seconds),Advanced tuck front lever (seconds),One-leg front lever (seconds),Straddle front lever (seconds),Front lever (seconds)|la ab|rd
Vertical flag,Tuck human flag,One-leg human flag,Straddle human flag,Human flag|la ab sh|fo
Side plank|ab|sh gl
Squat,Front squat,Goblet squat,Leg press,Lunge,Bulgarian split squat|qu gl|ha
Romanian deadlift|ha gl|lb
Hip thrust|gl|ha
Leg extension|qu|
Leg curl,Seated leg curl|ha|
Calf raise,Standing calf raise|ca|
Barbell curl,Dumbbell curl,Machine curl,Rope cable curl|bi|fo
Hammer curl|bi fo|
Triceps pushdown,V-bar triceps pushdown,Rope triceps extension,Overhead triceps extension,Skull crusher|tr|
Hanging leg raise,Hanging knee raise|ab|fo
Cable crunch,Ab wheel,L-sit progression (seconds),Tuck L-sit (seconds),One-leg L-sit (seconds),L-sit (seconds),Core hold (seconds),Hollow hold (seconds)|ab|
Farmer's walk,Farmer's hold (seconds)|fo tp|ab`.split('\n').flatMap(l=>{const[n,a,b]=l.split('|'),k=x=>x?x.split(' '):[];return n.split(',').map(n=>[n,[k(a),k(b)]])}));
/* one half of the body; the app mirrors it */
const BODY={base:'M50.5 4C42 4 40 10 40.5 17C41 23 44 26 45 28L45 32C40 36 33 36 28 39C21 43 20.5 52 19.5 60C18 70 14.5 78 13 88C11 97 9 104 8 110L5 118L8 125L14 123L17.5 112C21 102 25 94 26.5 84L30 68C32 76 33 84 33 92C31 100 28.5 108 28.5 120C29 134 32 144 33 152C31.5 164 34 178 36 192L32 201L45 202L45.5 192C48 178 48.5 164 47 154C48.5 142 49 130 50.5 116Z',
front:[['tp','M45 32L45.5 38L34 38.5C39 37 43 35 45 32Z'],['ch','M49 42L49 60C44 65 35 64 31 57C31 49 35 43 41 41Z'],['sh','M39 40C31 38 23 43 22 56L29.5 57.5C30 50 33 44 39 40Z'],['bi','M22 59L29 60.5C29 68 27 76 24.5 81L18 78C18.5 70 20 64 22 59Z'],['fo','M17.5 81L24 84C23 93 19 102 16 109L10.5 107C12 97 14 89 17.5 81Z'],['ab','M49 66L49 108C44 103 41.5 96 41.5 88L41.5 67Z'],['ab','M39.5 66.5L39.5 90C39.5 94 37 98 34.5 101C36 90 34 78 31.5 64C34 65 37 66.5 39.5 66.5Z'],['qu','M47.5 117C47 130 45.5 142 43 151L35.5 149C31 138 29.5 122 33 105C37 111 42 114 47.5 117Z'],['ca','M35 157L44 159C45 170 44 180 42 188L38 188C35 178 34 168 35 157Z']],
back:[['tp','M49 27L46 30C45 35 39 37.5 33 39L42 46L49 73Z'],['rd','M31 40C25 42 22.5 47 22 57L29.5 55.5C31 51 35 48 39.5 46.5Z'],['la','M41 48.5C36 50 32 54 30 58.5C31 70 34 80 36.5 88L48.5 83L48.5 76Z'],['lb','M49 86L37 91C36 96 35 100 35 103L49 105Z'],['tr','M22 60L29 58.5C29 68 27 76 24.5 81L18 78C18.5 70 20 65 22 60Z'],['fo','M17.5 81L24 84C23 93 19 102 16 109L10.5 107C12 97 14 89 17.5 81Z'],['gl','M49 108C42 105 36 105 33.5 107C29 116 30 125 36 129C42 131 47 129 49 124Z'],['ha','M48 130C42 134 36 133 30.5 128C31 138 33 146 35 152L45 152C47 144 48 137 48 130Z'],['ca','M35 155L46 155C47.5 166 46 175 43 184L37.5 184C34.5 174 33.5 165 35 155Z']]};

/* ready-made plans. d is the weekday (0 is Sunday), then [exercise, sets, top of the rep range, note] */
const PLANS=[
{id:'p5',n:'Monday to Friday',t:'5 days: push, pull, legs, upper, lower',best:1,p:'Push, pull and legs, then an upper and a lower day, so every muscle gets trained about twice a week and Saturday and Sunday stay free.',who:'You train most weekdays and have some months of lifting behind you.',
 src:[['StrengthLog, push pull legs upper lower','https://www.strengthlog.com/pplul-split/'],['Hevy, 5-day version','https://www.hevyapp.com/pplul-split/']],
 w:[['Push',1,[['Bench press',3,8,'Rest 2 to 3 minutes'],['Incline dumbbell press',3,10,''],['Cable crossover',2,12,'Slow stretch'],['Dumbbell lateral raise',4,15,'Light and strict'],['Overhead triceps extension',3,12,'']]],
 ['Pull',2,[['Lat pulldown',3,10,'Or pull-ups'],['Chest-supported row',3,10,''],['Reverse pec deck',3,15,''],['Dumbbell curl',3,12,''],['Hammer curl',2,12,'']]],
 ['Legs',3,[['Squat',3,8,'Rest 2 to 3 minutes'],['Romanian deadlift',3,10,'Feel the stretch'],['Leg extension',3,12,''],['Seated leg curl',3,12,''],['Standing calf raise',4,12,'']]],
 ['Upper',4,[['Overhead press',3,8,'Rest 2 to 3 minutes'],['Weighted pull-up',3,8,'No belt needed until you can do 8'],['Machine chest press',3,10,''],['Seated cable row',3,10,''],['Cable lateral raise',2,15,''],['Barbell curl',2,10,''],['Triceps pushdown',2,12,'']]],
 ['Lower',5,[['Leg press',4,10,'Rest 2 minutes'],['Hip thrust',3,10,''],['Bulgarian split squat',2,10,'Each leg'],['Seated leg curl',3,12,''],['Standing calf raise',3,15,''],['Cable crunch',3,12,'']]]]},
{id:'p3',n:'Classic three',t:'3 days: Monday, Wednesday, Friday',p:'One push, one pull and one leg day a week with a rest day after each. Every session does a bit more, because each muscle gets one main day.',who:'You are newer to lifting, or short on time.',
 src:[['StrengthLog, push pull legs','https://www.strengthlog.com/push-pull-legs/']],
 w:[['Push',1,[['Bench press',4,8,'Rest 2 to 3 minutes'],['Overhead press',3,8,'Rest 2 minutes'],['Incline dumbbell press',3,10,''],['Dumbbell lateral raise',4,15,'Light and strict'],['Overhead triceps extension',3,12,'']]],
 ['Pull',3,[['Barbell row',3,8,'Rest 2 minutes'],['Lat pulldown',4,10,''],['Seated cable row',3,10,''],['Face pull',3,15,''],['Dumbbell curl',3,12,''],['Hammer curl',2,12,'']]],
 ['Legs',5,[['Squat',4,8,'Rest 2 to 3 minutes'],['Romanian deadlift',3,10,'Feel the stretch'],['Leg press',3,10,''],['Seated leg curl',3,12,''],['Standing calf raise',4,12,''],['Hanging knee raise',3,12,'']]]]},
{id:'p6',n:'Double round',t:'6 days, Monday to Saturday',p:'Push, pull and legs, then the same again with different lifts. The first round is heavier, the second is lighter with more reps.',who:'You recover well, sleep enough and want to be in the gym a lot. It uses Saturday.',
 src:[['The Reddit PPL, r/Fitness','https://liftvault.com/programs/strength/reddit-ppl/'],['StrengthLog, push pull legs','https://www.strengthlog.com/push-pull-legs/']],
 w:[['Push, heavy',1,[['Bench press',4,6,'Rest 2 to 3 minutes'],['Overhead press',3,8,''],['Weighted dip',3,8,''],['Dumbbell lateral raise',3,15,''],['Triceps pushdown',3,12,'']]],
 ['Pull, heavy',2,[['Deadlift',2,5,'Rest 3 minutes'],['Weighted pull-up',3,8,''],['Barbell row',3,8,''],['Face pull',3,15,''],['Barbell curl',3,10,'']]],
 ['Legs, heavy',3,[['Squat',4,6,'Rest 2 to 3 minutes'],['Romanian deadlift',3,8,''],['Leg press',3,10,''],['Seated leg curl',3,12,''],['Standing calf raise',4,12,'']]],
 ['Push, light',4,[['Incline dumbbell press',3,10,''],['Machine chest press',3,12,''],['Cable crossover',2,15,'Slow stretch'],['Cable lateral raise',3,15,''],['Overhead triceps extension',3,12,'']]],
 ['Pull, light',5,[['Lat pulldown',3,12,''],['Chest-supported row',3,12,''],['Reverse pec deck',3,15,''],['Dumbbell curl',3,12,''],['Hammer curl',2,12,'']]],
 ['Legs, light',6,[['Leg press',3,12,''],['Bulgarian split squat',3,10,'Each leg'],['Leg extension',3,15,''],['Seated leg curl',3,12,''],['Standing calf raise',3,15,''],['Cable crunch',3,12,'']]]]}];

/* sore spots. How hard an exercise is on a joint: hi is 2, lo is 1, no is 0, and ok means never more than 1.
   Anything not named falls back to the main muscles it works (m). General training guidance, not medical advice */
const HURT={
sh:{n:'Shoulder',no:/leg press|calf|hack|hammer strength leg/i,ok:/rear|reverse|face pull/i,hi:/human flag|vertical flag|overhead|shoulder press|military|push press|jerk|snatch|handstand|pike push|\bdips?\b|upright row|behind|front lever|back lever|planche|muscle.?up|bench press|incline.*press|\bfly|flye|crossover|thruster|turkish|pullover|kipping|arnold/i,lo:/side plank|press|push.?up|pull.?up|chin.?up|pull.?down|raise|\brows?\b|skull|l-sit|farmer|carry|ab wheel|hang|swing|clean|throw|^(barbell |back |front )?squat$/i,m:['sh','rd','ch','la']},
el:{n:'Elbow',no:/leg curl|hamstring|nordic|leg press|calf/i,ok:/hammer|rope/i,hi:/human flag|vertical flag|skull|overhead tri|triceps ext|french press|\bdips?\b|close.?grip|chin.?up|weighted pull|barbell curl|preacher|handstand push|jm press|muscle.?up|rope climb/i,lo:/press|push.?up|curl|push.?down|kickback|pull.?up|pull.?down|\brows?\b|front lever|handstand/i,m:['tr','bi','fo']},
wr:{n:'Wrist',no:/leg curl|hamstring|nordic|leg raise|knee raise|rowing machine|leg press/i,ok:/hammer|push.?down/i,hi:/human flag|vertical flag|push.?up|handstand|planche|l-sit|front squat|wrist|barbell curl|ab wheel|clean|snatch|crow|burpee|mountain climber/i,lo:/bench press|overhead press|barbell|dumbbell.*press|\bdips?\b|skull|curl|farmer|deadlift|\brows?\b|pull.?up|chin.?up|kettlebell/i,m:['fo']},
lb:{n:'Lower back',no:/chest-supported|seated leg curl/i,ok:/goblet|split|hack|belt squat|wall/i,hi:/deadlift|barbell row|bent.?over|good morning|squat|clean|snatch|swing|ab wheel|back ext|hyperext|superman|sit.?up|t.?bar|pendlay|atlas/i,lo:/overhead press|leg press|lunge|hip thrust|dumbbell row|cable row|farmer|leg raise|knee raise|crunch|l-sit|shrug|front lever|human flag|vertical flag|side plank|\brun|rowing|twist|standing calf/i,m:['lb']},
hp:{n:'Hip',no:/triceps|calf/i,ok:/bodyweight glute bridge/i,hi:/squat|deadlift|lunge|hip thrust|leg press|step.?up|good morning|\brun|sprint|jump|swing/i,lo:/leg raise|knee raise|l-sit|cycl|bike|stair|rowing machine|cross trainer|back ext|walk/i,m:['gl']},
kn:{n:'Knee',no:/calf|farmer/i,ok:/leg curl/i,hi:/squat|lunge|leg press|leg ext|step.?up|\brun|jump|sprint|stair|burpee|pistol|\bbox/i,lo:/deadlift|cycl|bike|rowing machine|hip thrust|cross trainer|walk|clean|snatch|swing/i,m:['qu']},
an:{n:'Ankle',no:/seated leg curl/i,ok:/seated calf/i,hi:/calf|\brun|jump|sprint|lunge|split squat|step.?up|stair|burpee|\bbox/i,lo:/squat|walk|leg press|clean|snatch|cross trainer|deadlift/i,m:['ca']}};
