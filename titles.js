/* rare titles: words you can wear under your rank. They are won all over the app, never bought. All in the same font: the colours and the style are what make each one its own.
   id, name, rarity (ART.TCOL and TIER in app.js), z size under the rank, w weight, i italic, up capitals, s letter spacing, c colours (d:180 runs them top to bottom; the first is the glow), l lines (under, over, double, dot, wave, bolt, thru) and lc their colours, how to get it.
   What has to be done is counted in ttAll in app.js. The rarer it is, the more goes on: a colour blend, then bold with a shine that runs over it, then moving colours and a glow, then sparks too */
const TITLES=[
{id:'dawn',n:'Dawn Patrol',t:2,z:20,i:1,c:['#ff8a5c','#ffd27a','#ff9ec4'],how:'Start 10 workouts between 4 and 7 in the morning',u:'workouts',g:10},
{id:'owl',n:'Night Owl',t:2,z:20,c:['#8f9bff','#d7c6ff','#6fd0ff'],l:'dot',how:'Start 10 workouts after 9 at night',u:'workouts',g:10},
{id:'will',n:'Iron Will',t:2,z:20,up:1,s:1,c:['#8fa2ad','#ffffff','#8496a1'],d:180,how:'Get a 30 day streak',u:'days',g:30},
{id:'beach',n:'Beach King',t:2,z:20,c:['#2fd6d9','#fff0c2','#ffb84a'],d:180,l:'wave',lc:['#20c5c9','#7ff0e0'],how:'Beat the Leg Day Shark in Crab season',g:1},
{id:'moon',n:'Moonwalker',t:2,z:20,s:2,c:['#b8c7e6','#ffffff','#7fa0ff'],l:'under',how:'Run all the way to the moon in Gym dash',u:'metres',g:1200},
{id:'beast',n:'Beast Mode',t:3,z:21.5,w:800,i:1,up:1,c:['#8dea3a','#f2ff9a','#2fd06a'],l:'thru',lc:['#ffffff','#d8ff8a'],how:'Lift {} in one workout',g:10000,kg:1},
{id:'grav',n:'Gravity Breaker',t:3,z:21.5,w:800,c:['#4fe3ff','#d59bff','#ff7ad9'],l:'over under',how:'Finish every step of a skill goal',u:'steps',g:5},
{id:'raid',n:'Raid Breaker',t:3,z:21.5,w:800,up:1,s:.5,c:['#ffe066','#ff9a3d','#ff5a3d'],d:180,l:'thru',lc:['#ff4a3d','#fff0d0'],how:'Beat a raid boss',g:1},
{id:'hands',n:'Golden Hands',t:3,z:21.5,w:800,i:1,c:['#d9982c','#fff3bd','#d08a20'],d:180,l:'double',how:'Get gold mastery in 3 exercises',u:'exercises',g:3},
{id:'drag',n:'Dragon Keeper',t:4,z:22.5,w:800,c:['#3fd38a','#f7e27a','#1fc9a0'],l:'wave',how:'Raise 3 pets all the way to elder',u:'pets',g:3},
{id:'veng',n:'Vengeance',t:4,z:22.5,w:800,i:1,up:1,c:['#ff3b3b','#ffc2b0','#d3194a'],l:'thru',lc:['#ffffff','#ffb0a8'],how:'Settle 5 grudges with bosses that came back',u:'grudges',g:5},
{id:'pow',n:'Powerhouse',t:4,z:22.5,w:800,up:1,c:['#ffe23d','#ffffff','#ffae1f'],l:'bolt',lc:['#ffe23d','#fff'],how:'Lift twice your bodyweight on a barbell exercise',g:2,bw:1},
{id:'unb',n:'Unbroken',t:4,z:22.5,w:800,up:1,s:3,c:['#8fe4ff','#ffffff','#58a8ff'],l:'double',how:'Get a 100 day streak',u:'days',g:100},
{id:'tower',n:'Tower King',t:5,z:25,w:800,up:1,s:1.5,c:['#b06bff','#ffe08a','#8a6bff'],l:'over under',lc:['#ffe08a','#c58bff'],e:'gem',how:'Reach the top of the Tower',u:'floors',g:100},
{id:'imm',n:'Immortal',t:5,z:25,w:800,i:1,c:['#ffd76a','#ffffff','#ffc23d','#fff6d8'],l:'double',e:'star',how:'Finish 500 workouts',u:'workouts',g:500},
{id:'flame',n:'Eternal Flame',t:5,z:23,w:800,i:1,up:1,c:['#ff3d2e','#ff8a2a','#ffe27a','#ff6a2a'],l:'wave',lc:['#ff3d2e','#ffe27a'],e:'fire',how:'Get a 365 day streak',u:'days',g:365},
{id:'reb',n:'Reborn',t:5,z:25,w:800,i:1,up:1,s:1.5,c:['#ff5a5a','#ffb13d','#fff05a','#5af07a','#4fd8ff','#8a7bff','#ff6ad5'],l:'under thru',lc:['#ff5a5a','#fff05a','#5af07a','#4fd8ff','#ff6ad5'],e:'star',how:'Reach the top rank and start again with a prestige star',g:1}];
