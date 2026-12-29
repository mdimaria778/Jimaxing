/* boss moves and powers. Only names, icons and rules. What happens on a set is in app.js.
   Moves and powers only ever add damage. Nothing here can take XP, health or progress away */
const DUN=(()=>{
  /* powers: name, what it does, extra damage in percent, sets it lasts, workouts to unlock, when it counts (s set, i exercise, last set of the exercise), icon */
  const POW=[
    ['Double strike','Your next set hits twice.',100,1,0,()=>true,'M8 30L24 14L30 20L14 36ZM18 40L34 24L40 30L24 46Z'],
    ['Heavy blow','Your next set of 6 reps or fewer, or a hold of 15 seconds or less, hits 2.5 times as hard.',150,1,0,(s,i)=>!i.c&&s.r<=(i.s?15:6),'M8 8H34V24H8ZM18 24H25V44H18Z'],
    ['Finisher','The next final set of an exercise hits 2.5 times as hard.',150,1,0,(s,i,l)=>l,'M12 6V44M12 8H40L32 17L40 26H12'],
    ['Long burn','Your next set of 12 reps or more, or a hold of 30 seconds or more, hits 2.5 times as hard.',150,1,3,(s,i)=>!i.c&&s.r>=(i.s?30:12),'M24 4L34 18L38 30L32 42L24 45L16 42L10 30L16 24L18 30Z'],
    ['Fury','Your next 3 sets hit 50% harder.',50,3,8,()=>true,'M28 3L10 27H22L18 46L38 20H26Z'],
    ['Breaker','Your next set beats the boss\'s move, whatever it is. Play it while a move is showing.',50,1,15,(s,i,l,mv)=>!!mv,'M6 24L18 18L24 5L30 18L43 24L30 30L24 43L18 30Z'],
    ['Lucky charm','Do every exercise in this workout for 5 extra shards.',0,0,25,()=>false,'M24 22L14 6L6 14L22 24L6 34L14 42L24 26L34 42L42 34L26 24L42 14L34 6Z'],
  ].map(([n,t,b,l,u,ok,d])=>({n,t,b,l,u,ok,d}));
  const icon=p=>`<svg viewBox="0 0 48 50" aria-hidden="true"><path d="${p.d}" fill="currentColor" stroke="#0b0e10" stroke-width="2" stroke-linejoin="round"/></svg>`;
  return{POW,icon,MOVE:50,OPEN:2,LAST:3,GAP:5};
})();
