/* rare titles: words you can wear under your rank, each with a look of its own. They are won all over the app, never bought.
   id, name, rarity (ART.TCOL and TIER in app.js), font, size under the rank, weight, colours (the first is also used for the glow), how to get it.
   What has to be done is counted in ttGot in app.js. The rarer it is, the more goes on: a colour blend, then a shine that runs over it, then moving colours and a glow, then sparks too */
const TITLES=[
{id:'dawn',n:'Dawn Patrol',t:2,f:'Pacifico',z:21,c:['#ff8a5c','#ffd27a','#ff9ec4'],how:'Start 10 workouts between 4 and 7 in the morning',u:'workouts',g:10},
{id:'owl',n:'Night Owl',t:2,f:'Righteous',z:22,c:['#8f9bff','#d7c6ff','#6fd0ff'],how:'Start 10 workouts after 9 at night',u:'workouts',g:10},
{id:'will',n:'Iron Will',t:2,f:'Black Ops One',z:21,c:['#9fb0ba','#f3f7f9','#7d8f9a'],d:180,how:'Get a 30 day streak',u:'days',g:30},
{id:'beach',n:'Beach King',t:2,f:'Titan One',z:20,c:['#20c5c9','#fff0c2','#ffb84a'],d:180,how:'Beat the Leg Day Shark in Crab season',g:1},
{id:'moon',n:'Moonwalker',t:2,f:'Audiowide',z:18,c:['#b8c7e6','#ffffff','#7fa0ff'],how:'Run all the way to the moon in Gym dash',u:'metres',g:1200},
{id:'beast',n:'Beast Mode',t:3,f:'Permanent Marker',z:21,c:['#a6f04a','#f2ff9a','#3fd06a'],how:'Lift {} in one workout',g:10000,kg:1},
{id:'grav',n:'Gravity Breaker',t:3,f:'Orbitron',w:900,z:15.500,c:['#4fe3ff','#d59bff','#ff7ad9'],how:'Finish every step of a skill goal',u:'steps',g:5},
{id:'raid',n:'Raid Breaker',t:3,f:'Bangers',z:24,s:.8,c:['#ff9a3d','#ffe066','#ff5a3d'],d:180,how:'Beat a raid boss',g:1},
{id:'hands',n:'Golden Hands',t:3,f:'Rye',z:18,c:['#e0a63a','#fff0b0','#c98724'],d:180,how:'Get gold mastery in 3 exercises',u:'exercises',g:3},
{id:'drag',n:'Dragon Keeper',t:4,f:'Uncial Antiqua',z:18,c:['#3fd38a','#f7e27a','#1fae9a'],how:'Raise 3 pets all the way to elder',u:'pets',g:3},
{id:'veng',n:'Vengeance',t:4,f:'New Rocker',z:24,c:['#ff4b4b','#ffb3a0','#c91f45'],how:'Settle 5 grudges with bosses that came back',u:'grudges',g:5},
{id:'pow',n:'Powerhouse',t:4,f:'Bungee',z:18,c:['#ffe23d','#ffffff','#ffae1f'],d:180,how:'Lift twice your bodyweight on a barbell exercise',g:2,bw:1},
{id:'unb',n:'Unbroken',t:4,f:'Barlow Condensed',w:700,z:26,s:3,up:1,c:['#8fe4ff','#ffffff','#58a8ff'],d:180,how:'Get a 100 day streak',u:'days',g:100},
{id:'tower',n:'Tower King',t:5,f:'Cinzel Decorative',w:900,z:19,c:['#c58bff','#ffe08a','#8a6bff'],e:'gem',how:'Reach the top of the Tower',u:'floors',g:100},
{id:'imm',n:'Immortal',t:5,f:'Metamorphous',z:22,s:1,c:['#ffe9ae','#ffffff','#e8b64c'],e:'star',how:'Finish 500 workouts',u:'workouts',g:500},
{id:'flame',n:'Eternal Flame',t:5,f:'Grenze Gotisch',w:800,z:25,c:['#ff6a2a','#ffe27a','#ff3d2e'],e:'fire',how:'Get a 365 day streak',u:'days',g:365},
{id:'reb',n:'Reborn',t:5,f:'Monoton',z:23,c:['#ff7ab8','#7ff0e0','#ffe27a','#a58bff'],e:'star',how:'Reach the top rank and start again with a prestige star',g:1}];
