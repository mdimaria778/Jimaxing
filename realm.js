/* the quote of the day. Every line was checked word for word against the book it comes from, in public domain editions
   from Project Gutenberg and Standard Ebooks. Shakespeare's spelling is modernised. QBY: name, book, who they were. QUO: [quote, number in QBY] */
const QBY=[["Marcus Aurelius","Meditations","Roman emperor, 121 to 180. He wrote these as notes to himself."],["Epictetus","Discourses","Born a slave, he became one of the great Stoic teachers. About 50 to 135."],["Epictetus","The Enchiridion","Born a slave, he became one of the great Stoic teachers. About 50 to 135."],["Seneca","Morals","Roman statesman and Stoic, about 4 BC to 65 AD."],["Ralph Waldo Emerson","Self-Reliance","American essayist, 1803 to 1882."],["Ralph Waldo Emerson","Essays","American essayist, 1803 to 1882."],["Ralph Waldo Emerson","The Conduct of Life","American essayist, 1803 to 1882."],["Henry David Thoreau","Walden","He lived two years in a cabin by a pond to find out what mattered. 1817 to 1862."],["Lao Tzu","Tao Te Ching","The old master of Taoism, by tradition the 6th century BC."],["Sun Tzu","The Art of War","Chinese general and strategist, about the 5th century BC."],["Friedrich Nietzsche","Thus Spake Zarathustra","German philosopher, 1844 to 1900."],["Francis Bacon","Essays","English philosopher and statesman, 1561 to 1626."],["William Shakespeare","Hamlet","English playwright and poet, 1564 to 1616."],["William Shakespeare","Julius Caesar","English playwright and poet, 1564 to 1616."],["Confucius","The Analects","Chinese teacher, 551 to 479 BC."],["Benjamin Franklin","Autobiography","Printer, inventor and statesman, 1706 to 1790."],["Kahlil Gibran","The Prophet","Lebanese-American poet and artist, 1883 to 1931."],["François de La Rochefoucauld","Maxims","French duke and soldier who perfected the one-line truth. 1613 to 1680."],["Theodore Roosevelt","The Strenuous Life","A sickly child who built himself up, then became the 26th US president. 1858 to 1919."],["Johann Wolfgang von Goethe","Maxims and Reflections","German poet and scientist, 1749 to 1832."],["Samuel Johnson","Rasselas","English writer who made the great dictionary. 1709 to 1784."],["Alfred, Lord Tennyson","Ulysses","English poet, 1809 to 1892."],["Walt Whitman","Leaves of Grass","American poet, 1819 to 1892."],["Herman Melville","Moby-Dick","American novelist and sailor, 1819 to 1891."],["Arthur Schopenhauer","Counsels and Maxims","German philosopher, 1788 to 1860."],["Proverbs","King James Bible","From the Hebrew Bible, in the 1611 King James translation."],["Ecclesiastes","King James Bible","From the Hebrew Bible, in the 1611 King James translation."]];
const QUO=[
["In the morning when thou risest unwillingly, let this thought be present: I am rising to the work of a human being.",0],
["Very little indeed is necessary for living a happy life.",0],
["The art of life is more like the wrestler’s art than the dancer’s.",0],
["Do not act as if thou wert going to live ten thousand years.",0],
["Look within. Within is the fountain of good, and it will ever bubble up, if thou wilt ever dig.",0],
["The best way of avenging thyself is not to become like the wrong doer.",0],
["No longer talk at all about the kind of man that a good man ought to be, but be such.",0],
["If it is not right, do not do it: if it is not true, do not say it.",0],
["Be like the promontory against which the waves continually break, but it stands firm and tames the fury of the water around it.",0],
["A man then must stand erect, not be kept erect by others.",0],
["Such as are thy habitual thoughts, such also will be the character of thy mind; for the soul is dyed by the thoughts.",0],
["The mind converts and changes every hindrance to its activity into an aid.",0],
["Practise thyself even in the things which thou despairest of accomplishing.",0],
["Do not disturb thyself by thinking of the whole of thy life.",0],
["Nothing happens to any man which he is not formed by nature to bear.",0],
["Let not future things disturb thee, for thou wilt come to them, if it shall be necessary.",0],
["It is circumstances (difficulties) which show what men are.",1],
["Every habit and faculty is maintained and increased by the corresponding actions.",1],
["Men are disturbed not by things, but by the views which they take of things.",2],
["Demand not that events should happen as you wish; but wish them to happen as they do happen, and you will go on well.",2],
["Sickness is an impediment to the body, but not to the will.",2],
["Remember that you are an actor in a drama of such sort as the Author chooses.",2],
["There are things which are within our power, and there are things which are beyond our power.",2],
["Everything has two handles: one by which it may be borne, another by which it cannot.",2],
["This instant, then, think yourself worthy of living as a man grown up and a proficient.",2],
["It is the bounty of nature that we live; but of philosophy, that we live well.",3],
["A good man is happy within himself, and independent upon fortune.",3],
["It is every man’s duty to make himself profitable to mankind.",3],
["Trust thyself: every heart vibrates to that iron string.",4],
["Nothing can bring you peace but yourself.",4],
["To be great is to be misunderstood.",4],
["Insist on yourself; never imitate.",4],
["Nothing is at last sacred but the integrity of your own mind.",4],
["The force of character is cumulative.",4],
["What I must do is all that concerns me, not what the people think.",4],
["Do your work, and I shall know you. Do your work, and you shall reinforce yourself.",4],
["Power ceases in the instant of repose; it resides in the moment of transition from a past to a new state.",4],
["Nothing great was ever achieved without enthusiasm.",5],
["The only way to have a friend is to be one.",5],
["Our strength grows out of our weakness.",5],
["The reward of a thing well done, is to have done it.",5],
["Do the thing, and you shall have the power.",5],
["A great man is always willing to be little.",5],
["The years teach much which the days never know.",5],
["Every excess causes a defect; every defect an excess.",5],
["People wish to be settled; only as far as they are unsettled is there any hope for them.",5],
["Concentration is the secret of strength.",6],
["The first wealth is health.",6],
["Practice is nine tenths.",6],
["We acquire the strength we have overcome.",6],
["Make yourself necessary to somebody.",6],
["If one advances confidently in the direction of his dreams, and endeavors to live the life which he has imagined, he will meet with a success unexpected in common hours.",7],
["If you have built castles in the air, your work need not be lost; that is where they should be. Now put the foundations under them.",7],
["I know of no more encouraging fact than the unquestionable ability of man to elevate his life by a conscious endeavor.",7],
["Our life is frittered away by detail. Simplify, simplify.",7],
["To affect the quality of the day, that is the highest of arts.",7],
["Only that day dawns to which we are awake.",7],
["Things do not change; we change.",7],
["However mean your life is, meet it and live it.",7],
["In the long run men hit only what they aim at.",7],
["Time is but the stream I go a-fishing in.",7],
["I went to the woods because I wished to live deliberately.",7],
["A man is rich in proportion to the number of things which he can afford to let alone.",7],
["There is more day to dawn. The sun is but a morning star.",7],
["The cost of a thing is the amount of what I will call life which is required to be exchanged for it, immediately or in the long run.",7],
["Every man is the builder of a temple, called his body.",7],
["We must learn to reawaken and keep ourselves awake, not by mechanical aids, but by an infinite expectation of the dawn.",7],
["What a man thinks of himself, that it is which determines, or rather indicates, his fate.",7],
["The journey of a thousand li commenced with a single step.",8],
["He who knows other men is discerning; he who knows himself is intelligent.",8],
["He who overcomes others is strong; he who overcomes himself is mighty.",8],
["The tree which fills the arms grew from the tiniest sprout.",8],
["The highest excellence is like that of water.",8],
["Who can make the muddy water clear? Let it be still, and it will gradually become clear.",8],
["Gravity is the root of lightness; stillness, the ruler of movement.",8],
["The softest thing in the world dashes against and overcomes the hardest.",8],
["All difficult things in the world are sure to arise from a previous state in which they were easy.",8],
["If you know the enemy and know yourself, you need not fear the result of a hundred battles.",9],
["The opportunity of defeating the enemy is provided by the enemy himself.",9],
["Supreme excellence consists in breaking the enemy’s resistance without fighting.",9],
["In the midst of difficulties we are always ready to seize an advantage.",9],
["Energy may be likened to the bending of a crossbow; decision, to the releasing of a trigger.",9],
["One must still have chaos in one, to give birth to a dancing star.",10],
["Man is something that is to be surpassed.",10],
["What is great in man is that he is a bridge and not a goal.",10],
["Become what thou art!",10],
["The worst enemy thou canst meet, wilt thou thyself always be.",10],
["Reading maketh a full man; conference a ready man; and writing an exact man.",11],
["Some books are to be tasted, others to be swallowed, and some few to be chewed and digested.",11],
["Virtue is like a rich stone, best plain set.",11],
["A wise man will make more opportunities than he finds.",11],
["Prosperity doth best discover vice, but adversity doth best discover virtue.",11],
["Nature is often hidden; sometimes overcome; seldom extinguished.",11],
["A man’s nature runs either to herbs or weeds; therefore let him seasonably water the one, and destroy the other.",11],
["To choose time, is to save time.",11],
["Chiefly, the mould of a man’s fortune is in his own hands.",11],
["To thine own self be true, and it must follow, as the night the day, thou canst not then be false to any man.",12],
["We know what we are, but know not what we may be.",12],
["There is a tide in the affairs of men, which, taken at the flood, leads on to fortune.",13],
["Cowards die many times before their deaths; the valiant never taste of death but once.",13],
["Men at some time are masters of their fates.",13],
["The superior man is modest in his speech, but exceeds in his actions.",14],
["When you know a thing, to hold that you know it; and when you do not know a thing, to allow that you do not know it; this is knowledge.",14],
["The superior man is satisfied and composed; the mean man is always full of distress.",14],
["Learning without thought is labour lost; thought without learning is perilous.",14],
["What the superior man seeks, is in himself. What the mean man seeks, is in others.",14],
["Virtue is not left to stand alone. He who practises it will have neighbors.",14],
["When you have faults, do not fear to abandon them.",14],
["The superior man thinks of virtue; the small man thinks of comfort.",14],
["To see what is right and not to do it is want of courage.",14],
["When we see men of worth, we should think of equalling them.",14],
["The will of even a common man cannot be taken from him.",14],
["Do not be desirous to have things done quickly; do not look at small advantages.",14],
["Resolve to perform what you ought; perform without fail what you resolve.",15],
["Lose no time; be always employ’d in something useful; cut off all unnecessary actions.",15],
["’Tis hard for an empty bag to stand upright.",15],
["Be not disturbed at trifles, or at accidents common or unavoidable.",15],
["There are no gains without pains.",15],
["Human felicity is produced not so much by great pieces of good fortune that seldom happen, as by little advantages that occur every day.",15],
["Work is love made visible.",16],
["Your pain is the breaking of the shell that encloses your understanding.",16],
["The deeper that sorrow carves into your being, the more joy you can contain.",16],
["Your reason and your passion are the rudder and the sails of your seafaring soul.",16],
["You are good when you walk to your goal firmly and with bold steps.",16],
["Forget not that the earth delights to feel your bare feet and the winds long to play with your hair.",16],
["Your body is the harp of your soul.",16],
["We have all sufficient strength to support the misfortunes of others.",17],
["Philosophy triumphs easily over past evils and future evils; but present evils triumph over it.",17],
["We have more strength than will.",17],
["Perfect valour is to do without witnesses what one would do before all the world.",17],
["To be a great man one should know how to profit by every phase of fortune.",17],
["We are never so happy or so unhappy as we suppose.",17],
["True eloquence consists in saying all that should be, not all that could be said.",17],
["Few things are impossible in themselves; application to make them succeed fails us more often than the means.",17],
["We promise according to our hopes; we perform according to our fears.",17],
["Far better it is to dare mighty things, to win glorious triumphs, even though checkered by failure, than to take rank with those poor spirits who neither enjoy much nor suffer much.",18],
["I wish to preach, not the doctrine of ignoble ease, but the doctrine of the strenuous life.",18],
["It is hard to fail, but it is worse never to have tried to succeed.",18],
["In this life we get nothing save by effort.",18],
["In life, as in a football game, the principle to follow is: Hit the line hard; don’t foul and don’t shirk, but hit the line hard!",18],
["Freedom from effort in the present merely means that there has been stored up effort in the past.",18],
["How can a man come to know himself? Never by thinking, but by doing.",19],
["Try to do your duty, and you will know at once what you are worth.",19],
["It is not enough to know, we must also apply; it is not enough to will, we must also do.",19],
["The greatest difficulties lie where we do not look for them.",19],
["Tell me with whom you associate, and I will tell you who you are.",19],
["Everything that frees our spirit without giving us control of ourselves is ruinous.",19],
["Great works are performed not by strength, but perseverance.",20],
["To strive, to seek, to find, and not to yield.",21],
["How dull it is to pause, to make an end, to rust unburnish’d, not to shine in use!",21],
["Tho’ much is taken, much abides.",21],
["I am large, I contain multitudes.",22],
["Henceforth I ask not good-fortune, I myself am good-fortune.",22],
["I celebrate myself, and sing myself.",22],
["If anything is sacred the human body is sacred.",22],
["Not I, not any one else can travel that road for you, you must travel it for yourself.",22],
["I exist as I am, that is enough.",22],
["I know not all that may be coming, but be it what it will, I’ll go to it laughing.",23],
["It is not down in any map; true places never are.",23],
["Each day is a little life.",24],
["Limitations always make for happiness.",24],
["He that is slow to anger is better than the mighty; and he that ruleth his spirit than he that taketh a city.",25],
["The hand of the diligent shall bear rule.",25],
["A just man falleth seven times, and riseth up again.",25],
["Whatsoever thy hand findeth to do, do it with thy might.",26],
["The race is not to the swift, nor the battle to the strong.",26]];
/* treasure maps, your own weapon, the pet arena, the kingdom, grudges and the comic pages: names, numbers and drawings.
   What a workout is worth is worked out in app.js. Nothing here can take XP or progress away */
const REALM=(()=>{
  const hx=(h,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*(1-Math.abs(k))+(k>0?255:0)*Math.abs(k)).toString(16).padStart(2,'0')).join(''),K='#0b0e10';
  const P=(p,f,w=2)=>`<polygon points="${p}" fill="${f}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round"/>`,D=(d,f,w=2)=>`<path d="${d}" fill="${f}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`,L=(d,c,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`,C=(x,y,r,f,w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${K}" stroke-width="${w}"/>`;
  const flip=(p,W)=>p.split(' ').map(q=>{const[x,y]=q.split(',');return(W-x)+','+y}).join(' ');

  /* ---- treasure maps: four pieces, then a trail of five steps */
  const PIECES=4,STEPS=5,PLACE=['Smuggler\'s Cove','The Sunken Garden','Widow\'s Peak','The Hollow Oak','Lantern Island','The Salt Caves','Raven\'s Bridge','The First King\'s Tomb'];
  const T=[
    ['Captain\'s compass','It points at whatever you have been avoiding.','#c79a4b',c=>C(50,50,38,hx(c,-.1))+C(50,50,29,'#efe6cd')+[0,90,180,270].map(a=>`<path d="M50 24V30" stroke="#5b4a2c" stroke-width="3" transform="rotate(${a} 50 50)"/>`).join('')+`<g transform="rotate(35 50 50)">${P('50,25 56,50 44,50','#c8402f')}${P('50,75 56,50 44,50','#3c4a54')}</g>`+C(50,50,4,c)+D('M42 13L45 5H55L58 13Z',hx(c,.2))],
    ['Sun idol','Warm to the touch, even at six in the morning.','#efb52b',c=>[...Array(12)].map((_,k)=>`<g transform="rotate(${k*30} 50 50)">${P('50,4 56,20 44,20',hx(c,k%2?.25:-.1))}</g>`).join('')+C(50,50,31,c)+C(50,50,24,hx(c,.22))+L('M39 45Q43 41 47 45M53 45Q57 41 61 45',K,3)+L('M40 57Q50 66 60 57',K,3)+P('50,46 54,55 46,55',hx(c,-.2),1.5)],
    ['Pearl of the deep','It took a long breath to find it.','#e8eef4',c=>D('M10 56Q18 18 50 16Q82 18 90 56Q70 48 50 50Q30 48 10 56Z','#7c6fa8')+L('M50 18V48M34 21L38 48M66 21L62 48M21 33L27 50M79 33L73 50',hx('#7c6fa8',-.35),2)+D('M10 60Q30 52 50 54Q70 52 90 60Q84 86 50 88Q16 86 10 60Z','#5d5286')+C(50,56,17,c)+`<ellipse cx="44" cy="49" rx="6" ry="4" fill="#fff"/>`],
    ['Jade monkey','It has seen every rep you did not count.','#3fa56f',c=>C(24,42,10,hx(c,-.15))+C(76,42,10,hx(c,-.3))+D('M28 40Q28 14 50 14Q72 14 72 40Q74 58 50 60Q26 58 28 40Z',c)+D('M34 42Q34 30 44 32L50 36L56 32Q66 30 66 42Q66 54 50 55Q34 54 34 42Z',hx(c,.45))+C(43,41,3,K,0)+C(57,41,3,K,0)+L('M43 49Q50 53 57 49',K,2)+P('30,60 70,60 78,84 22,84',hx(c,-.1))+P('16,84 84,84 88,94 12,94','#8a6a3a')],
    ['Crystal skull','Empty, so nothing can talk it out of training.','#8fd0ea',c=>P('26,20 50,8 74,20 82,44 74,60 66,64 66,82 34,82 34,64 26,60 18,44',c)+P('50,8 74,20 82,44 58,40',hx(c,.45),1)+P('26,20 50,8 58,40 34,34',hx(c,.7),1)+P('28,42 44,44 42,56 30,55','#16303e')+P('72,42 56,44 58,56 70,55','#16303e')+P('50,56 55,66 45,66','#16303e')+L('M42 70V82M50 70V82M58 70V82','#16303e',2.5)],
    ['Golden scarab','Pushes something bigger than itself uphill, every day.','#d9a03a',c=>L('M26 40L10 30M24 56L7 58M28 70L14 84M74 40L90 30M76 56L93 58M72 70L86 84',hx(c,-.35),5)+D('M50 26Q80 26 78 60Q74 90 50 92Q26 90 22 60Q20 26 50 26Z',hx('#2f8f8a',0))+L('M50 34V91',K,2.5)+D('M50 34Q68 34 72 58Q70 82 50 91Z',hx('#2f8f8a',.25),1)+D('M28 34Q32 14 50 14Q68 14 72 34Q50 42 28 34Z',c)+C(50,24,6,'#c8402f')],
    ['Dragon tooth','The dragon is fine. It was a baby tooth.','#efe3c4',c=>D('M34 14Q66 6 72 22Q76 60 38 94Q46 60 34 14Z',c)+D('M54 12Q70 12 72 22Q76 60 38 94Q62 58 54 12Z',hx(c,-.18),1)+P('28,12 74,8 78,24 30,30','#8d5a2c')+C(40,20,3.5,'#efb52b',1.5)+C(53,18.500,3.500,'#efb52b',1.5)+C(66,17,3.500,'#efb52b',1.5)+L('M30 14Q14 30 18 50M76 12Q90 26 86 44','#8d5a2c',3)],
    ['Crown of the first king','He wore it to train. The dents are from the bar.','#f0bc3a',c=>P('14,74 10,30 30,50 50,16 70,50 90,30 86,74',c)+P('50,16 70,50 90,30 86,74 50,74',hx(c,-.18),1)+P('12,72 88,72 86,88 14,88',hx(c,.2))+P('50,56 58,64 50,72 42,64','#c8402f')+C(27,80,4,'#3f7fc0',1.5)+C(50,80,4,'#3fa56f',1.5)+C(73,80,4,'#3f7fc0',1.5)+C(10,28,5,hx(c,.4),1.5)+C(50,14,6,hx(c,.4),1.5)+C(90,28,5,hx(c,.4),1.5)]];
  const relicT=i=>`<svg viewBox="0 0 100 100" aria-hidden="true">${T[i][3](T[i][2])}</svg>`;
  /* the map itself. p pieces found, s steps walked once it is whole */
  const SPOT=[[40,150],[92,118],[140,142],[190,104],[232,128],[262,62]],CUT=['0,0 156,0 148,34 162,58 150,95 100,88 62,102 0,94','156,0 300,0 300,98 252,90 206,104 150,95 162,58 148,34','0,94 62,102 100,88 150,95 158,130 146,160 154,190 0,190','150,95 206,104 252,90 300,98 300,190 154,190 146,160 158,130'];
  const tmap=(n,p,s,hero)=>{const v=n%8,ink='#6b4a24',sp=v%2?SPOT.map(([x,y])=>[300-x,y]):SPOT,full=p>=PIECES,X=sp[STEPS],m=(x,y,k=1)=>`<path d="M${x-14*k} ${y}L${x} ${y-20*k}L${x+14*k} ${y}M${x-3*k} ${y-14*k}L${x+2*k} ${y-8*k}L${x+5*k} ${y-13*k}" fill="none" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/>`,t=(x,y)=>`<path d="M${x} ${y}V${y-7}M${x-7} ${y-6}L${x} ${y-20}L${x+7} ${y-6}Z" fill="#b99a5f" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"/>`,w=(x,y)=>L(`M${x} ${y}q5 -5 10 0t10 0t10 0`,'#8b7a55',2);
    const seg=(a,b)=>`M${a[0]} ${a[1]}Q${(a[0]+b[0])/2} ${Math.min(a[1],b[1])-12} ${b[0]} ${b[1]}`;
    return`<svg viewBox="0 0 300 190" class="tmap" role="img" aria-label="${full?`Map, step ${s} of ${STEPS}`:`${p} of ${PIECES} map pieces`}"><rect width="300" height="190" rx="8" fill="#d9bf8c"/><path d="M0 0H300V190H0Z" fill="none" stroke="#a98750" stroke-width="10" opacity=".55"/><g opacity=".95">${v%2?m(108,56)+m(134,64,.8)+m(86,66,.7)+t(228,160)+t(246,166)+t(212,170)+w(196,30)+w(20,170):m(196,52)+m(172,60,.8)+m(218,62,.7)+t(70,160)+t(88,166)+t(54,170)+w(84,30)+w(248,168)}${t(150,48)}${w(120,176)}<g transform="translate(${v%2?262:38} ${v%2?34:30}) scale(.7)"><circle r="17" fill="none" stroke="${ink}" stroke-width="2"/><path d="M0 -22L5 0L0 22L-5 0Z" fill="${ink}"/><path d="M-22 0L0 -4L22 0L0 4Z" fill="none" stroke="${ink}" stroke-width="2"/></g></g>
    ${full?sp.slice(0,-1).map((a,k)=>`<path d="${seg(a,sp[k+1])}" fill="none" stroke="${k<s?'#b3301f':ink}" stroke-width="${k<s?4.5:3}" stroke-dasharray="7 7" stroke-linecap="round" opacity="${k<s?1:.55}"/>`).join('')+sp.slice(0,-1).map(([x,y],k)=>`<circle cx="${x}" cy="${y}" r="${k<=s?6:5}" fill="${k<=s?'#b3301f':'#d9bf8c'}" stroke="${ink}" stroke-width="2"/>`).join(''):''}
    <path d="M${X[0]-11} ${X[1]-11}L${X[0]+11} ${X[1]+11}M${X[0]+11} ${X[1]-11}L${X[0]-11} ${X[1]+11}" stroke="#b3301f" stroke-width="7" stroke-linecap="round"/>
    ${full&&hero?hero.replace('<svg ',`<svg x="${sp[s][0]-19}" y="${sp[s][1]-45}" width="38" height="45" `):''}
    ${CUT.map((q,k)=>k<p?'':`<polygon points="${q}" fill="#12181c" stroke="#5d6a72" stroke-width="2" stroke-dasharray="5 5"/><text x="${k%2?226:76}" y="${k>1?156:62}" text-anchor="middle" fill="#8b989f" font-family="Barlow Condensed,sans-serif" font-weight="700" font-size="34">?</text>`).join('')}${!full?CUT.map((q,k)=>k<p?`<polygon points="${q}" fill="none" stroke="#a98750" stroke-width="1.5"/>`:'').join(''):''}</svg>`};

  /* ---- your own weapon: drawn in the same place as the boss weapons, so the fighter can hold it. Head up, grip at the bottom */
  const COL=[['Steel','#aab6bf'],['Gold','#efb52b'],['Crimson','#c23a3f'],['Ocean','#2f86c4'],['Forest','#3f9a5b'],['Violet','#8a55d0'],['Midnight','#3a4470'],['Rose','#e07a9f']];
  const W=(s,ci,lv=1)=>{const c=COL[ci]?.[1]||COL[0][1],wood='#4b3a30',B=(p,a,b)=>P(p,hx(c,a))+P(flip(p,280),hx(c,b)),sh=p=>`<polygon points="${p}" fill="#fff" opacity=".28"/>`,haft=y=>P(`136,${y} 144,${y} 144,214 136,214`,wood)+P('134,196 146,196 146,216 134,216',hx(c,-.2));
    const body=[
      ()=>P('135,132 145,132 145,192 135,192',wood)+P('133,190 147,190 149,204 140,212 131,204',hx(c,-.1))+B('140,-6 126,16 129,122 140,122',.35,-.12)+L('M140 14V112',hx(c,-.4),2)+sh('134,18 137,14 138,112 133,112')+B('140,118 108,112 104,124 118,128 140,132',.1,-.3),
      ()=>haft(4)+B('136,18 116,2 100,16 95,42 104,66 136,54',.3,-.2)+B('116,2 100,16 95,42 104,66 108,42 110,20',.65,.2)+P('140,-6 147,10 140,22 133,10',hx(c,.5)),
      ()=>haft(40)+P('98,10 182,10 188,20 188,48 182,58 98,58 92,48 92,20',c)+P('98,10 182,10 188,20 92,20',hx(c,.4),1)+P('92,48 188,48 182,58 98,58',hx(c,-.35),1)+P('128,6 152,6 152,62 128,62',hx(c,-.15))+P('140,22 150,34 140,46 130,34',hx(c,.6)),
      ()=>haft(56)+B('140,-8 133,8 134,56 140,60',.45,.05)+B('136,58 112,50 104,14 114,24 120,42 136,46',.2,-.25)+P('130,54 150,54 148,66 132,66',hx(c,-.25)),
      ()=>haft(10)+D('M146 8Q112 -14 76 34Q104 10 146 30Z',c)+D('M146 8Q112 -14 76 34Q106 2 146 17Z',hx(c,.5),1)+P('130,4 152,4 152,34 130,34',hx(c,-.25)),
      ()=>haft(20)+P('140,-10 148,14 140,34 132,14',hx(c,.5))+D('M136 22Q112 8 98 34Q104 60 136 58Z',hx(c,.1))+D('M136 22Q112 8 98 34Q104 60 108 58Q104 36 136 30Z',hx(c,.5),1)+P('144,28 176,36 168,44 144,48',hx(c,-.25))][s%6]();
    const run=lv>5?['M138 78L142 84L138 90','M142 98L138 104L142 110','M138 118L142 124L138 130'].slice(0,lv-5).map(d=>L(d,'#ffe9a0',2.6)).join(''):'',gem=lv>2?P('140,64 146,72 140,80 134,72',lv>8?'#ffe9a0':'#c8402f'):'';
    return`${lv>3?`<g class="au"><circle cx="140" cy="38" r="${36+lv*2}" fill="${c}" opacity="${(.08+lv*.016).toFixed(2)}"/>${lv>6?ART.twink(104,4,7,'#fff',.3)+ART.twink(180,22,6,'#ffe9a0',1.1):''}${lv>9?ART.twink(168,78,8,'#ffe9a0',1.7)+ART.twink(108,70,6,'#fff',.8):''}</g>`:''}${body}${run}${gem}`};
  const SHAPE=['Longsword','Twin axe','War hammer','Trident','Scythe','Halberd'],LV=[0,3,8,15,25,40,60,85,115,150];
  const wpic=(s,c,lv)=>`<svg viewBox="${s?'70 -22 140 140':'70 -14 140 150'}" aria-hidden="true">${W(s,c,lv)}</svg>`;
  /* metal from each rarity: common, uncommon, rare, epic, legendary, mythical, secret, raid, fused, holiday, season, tower */
  const METAL=[1,2,3,4,6,8,0,5,0,3,3,4],COST=6,BUY=40,TEMP=4;
  const lvl=n=>LV.filter(x=>n>=x).length,power=(l,t)=>({b:8+2*l+3*t,f:4+2*l});

  /* ---- a scar for a boss that came back */
  const scar='<g fill="none" stroke-linecap="round"><path d="M74 26L92 62" stroke="#2a0d0d" stroke-width="7"/><path d="M74 26L92 62M76 40L86 34M82 52L92 46" stroke="#ff5a4a" stroke-width="3"/><path d="M118 92L136 122M120 108L132 100M126 118L138 110" stroke="#ff5a4a" stroke-width="3"/></g><path d="M30 78L52 70L54 80L31 88Z" fill="#d8cdb4" stroke="#0b0e10" stroke-width="2"/><path d="M34 92L53 85L52 94L36 100Z" fill="#cbbf a4" stroke="#0b0e10" stroke-width="2"/>'.replace('#cbbf a4','#cbbfa4');
  const crack='<g class="au"><path d="M118 26L128 34L122 42L134 52M160 22L152 32L160 40L150 50M140 8L136 18L143 26" fill="none" stroke="#ff5a4a" stroke-width="3" stroke-linejoin="round"/></g>';
  const GRUDGE=['It polished the dent you left, so it could look at it every morning.','It has not thawed since. It has been counting.','Moss grew over the crack. It pulled the moss out.','It asked every cloud if they had seen you.','You put its fire out. It took that personally.','It kept the broken piece on a string around its neck.','The tide goes out, the tide comes in, and it still remembers.','It wrote your name in the sand and guarded it from the wind.','It practised in the dark, where nobody would see it lose.','It had the scar welded shut. Then it had it opened again.','It told everyone it slipped.','It said it would be back when it was cold. It is cold.'];

  /* ---- the arena */
  const LEAGUE=['Meadow','Old quarry','Harbour yard','Night market','Storm ridge','Sunken fort','Sky ring','Champions\' ring'];
  const FEED={fire:'Chest',claw:'Back',ice:'Arms',rock:'Legs',leaf:'Core',dark:'Back',bolt:'Shoulders',star:'Chest',wave:'Legs'};
  const MV=[['Strike','Beats a special'],['Guard','Beats a strike'],['Special','Beats a guard']],HINT=[['is leaning forward','scrapes the ground','is staring at your paws'],['has gone very still','lowers its head','takes a step back'],['is starting to glow','breathes in deeply','makes the air hum']];

  /* ---- the kingdom: one wood for a set, ten stone for a workout */
  const BU=[['Campfire',20,'Somebody has to light the first one.'],['Woodcutter\'s hut',60,'One roof, one axe, plenty to do.'],['Well',80,'Drink your water. The whole village does.'],['Farm',120,'Strong people eat well.'],['Stone houses',160,'Word got around. People are moving in.'],['Market',200,'Everything is priced in sets.'],['Windmill',260,'It turns on rest days too.'],['Town wall',320,'Laid one stone at a time, like everything else.'],['Bell tower',380,'It rings when you finish a workout.'],['Harbour',440,'Ships come from lands you have not walked yet.'],['Library',520,'Every rep is written down.'],['Great gate',600,'It opens for anyone who turned up.'],['Keep',750,'You can see it from the canyon.'],['Royal castle',1000,'You built this. All of it.']],SIZE=[[0,'Wild land'],[1,'Camp'],[3,'Hamlet'],[5,'Village'],[8,'Town'],[11,'City'],[14,'Kingdom']];
  const kingdom=(n,o={})=>{const night=o.night,g=({winter:night?'#5d7287':'#dfe9ee',autumn:night?'#3d3420':'#a08440',spring:night?'#264231':'#62a052'})[o.sea]||(night?'#22382c':'#4f7f45'),wn=night?'#ffd97a':'#2b3a44',sky=night?['#0b1026','#26305c']:['#4b8bb8','#cfe2e6'],on=k=>n>k||o.next===k,gh=k=>o.next===k&&n<=k?' class="kgn"':'',G=(k,s)=>on(k)?`<g${gh(k)}>${s}</g>`:'';
    const box=(x,y,w,h,f)=>P(`${x},${y} ${x+w},${y} ${x+w},${y-h} ${x},${y-h}`,f,1.5),win=(x,y,s=5)=>`<rect x="${x}" y="${y}" width="${s}" height="${s*1.3}" fill="${wn}" stroke="${K}"/>`,roof=(x,y,w,h,f)=>P(`${x-4},${y} ${x+w/2},${y-h} ${x+w+4},${y}`,f,1.5),house=(x,y,w,h,f,r)=>box(x,y,w,h,f)+`<rect x="${x+w*.62}" y="${y-h}" width="${w*.38}" height="${h}" fill="#000" opacity=".16"/>`+roof(x,y-h,w,h*.8,r)+win(x+w*.2,y-h*.7)+`<rect x="${x+w*.58}" y="${y-h*.55}" width="${w*.24}" height="${h*.55}" fill="#4a3426" stroke="${K}"/>`;
    const st='#9aa3ab',st2='#7c868f',merl=(x,y,w,f)=>[...Array(Math.round(w/8))].map((_,i)=>i%2?'':box(x+i*w/Math.round(w/8),y,w/Math.round(w/8),5,f)).join(''),tower=(x,y,w,h,f,r)=>box(x,y,w,h,f)+`<rect x="${x+w*.6}" y="${y-h}" width="${w*.4}" height="${h}" fill="#000" opacity=".18"/>`+(r?roof(x-1,y-h,w+2,w*1.1,r):merl(x-1,y-h,w+2,f))+win(x+w/2-2.5,y-h+8);
    const flag=(x,y,c)=>`<path d="M${x} ${y}V${y-16}" stroke="${K}" stroke-width="2"/><path class="flg" style="transform-origin:${x}px ${y-12}px" d="M${x} ${y-16}L${x+13} ${y-12}L${x} ${y-7}Z" fill="${c}" stroke="${K}" stroke-width="1.2"/>`,c=o.c||'#f08a55';
    let s=`<svg viewBox="0 0 360 250" class="kgd" role="img" aria-label="Your kingdom, ${n} of ${BU.length} built"><defs><linearGradient id="kgs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="360" height="250" fill="url(#kgs)"/>${night?'<path d="M306 22A16 16 0 1 0 320 46A13 13 0 0 1 306 22Z" fill="#f3ecd0"/>'+[[24,24],[70,40],[118,16],[236,20],[264,44],[340,70],[40,66]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.5" fill="#fff" opacity=".8"/>`).join(''):'<circle cx="312" cy="34" r="17" fill="#ffe08a"/><path d="M34 42Q40 30 52 36Q62 26 72 38Q84 38 82 48H32Q26 44 34 42Z" fill="#fff" opacity=".7"/>'}
    <path d="M0 122L46 72L84 108L136 54L186 108L236 66L290 112L330 84L360 108V250H0Z" fill="${night?'#1b2542':'#7f9fb0'}"/><path d="M0 142Q60 118 116 126Q180 88 246 126Q310 120 360 138V250H0Z" fill="${hx(g,-.24)}"/>`;
    s+=G(13,tower(134,122,18,52,st,'#7a3b52')+tower(208,122,18,52,st,'#7a3b52')+box(150,122,60,36,hx(st,.12))+merl(150,86,60,hx(st,.12))+tower(168,122,24,70,hx(st,.2),'#8d4560')+`<path d="M172 122V108Q180 98 188 108V122Z" fill="#3a2a20" stroke="${K}"/>`+flag(180,30,c)+flag(143,54,c)+flag(217,54,c))+(on(13)?'':G(12,box(158,122,44,46,st)+merl(156,76,48,st)+win(166,86,6)+win(188,86,6)+`<path d="M173 122V108Q180 100 187 108V122Z" fill="#3a2a20" stroke="${K}"/>`+flag(180,72,c)));
    s+=`<path d="M0 166Q100 136 190 150Q290 138 360 160V250H0Z" fill="${hx(g,-.1)}"/>`;
    s+=G(7,[[8,164,96],[112,152,58],[190,151,58],[256,152,96]].map(([x,y,w])=>box(x,y,w,17,st2)+merl(x,y-17,w,st2)).join('')+tower(98,158,18,30,st)+tower(244,157,18,30,st))+G(11,tower(160,155,14,34,st,'#5b6d86')+tower(188,155,14,34,st,'#5b6d86')+box(172,155,18,24,st)+`<path d="M174 155V142Q181 134 188 142V155Z" fill="#3a2a20" stroke="${K}"/>`);
    s+=G(6,P('56,146 74,146 71,112 59,112','#d8cbb0',1.5)+roof(58,112,14,11,'#8d5a3a')+`<g class="${o.still?'':'mill'}" style="transform-origin:65px 111px">${[0,90,180,270].map(a=>`<path d="M63.500 111L62 86H69L66.500 111Z" fill="#efe6cd" stroke="${K}" stroke-width="1.200" transform="rotate(${a+20} 65 111)"/>`).join('')}</g>`+C(65,111,2.500,'#5b4a2c',1));
    s+=G(8,tower(282,150,18,48,'#c9bfa8','#5b6d86')+`<path d="M286 116V110Q291 104 296 110V116Z" fill="${wn}" stroke="${K}"/><path d="M288 115Q291 107 294 115Z" fill="#efb52b" stroke="${K}"/>`);
    s+=`<path d="M0 190Q90 166 200 176Q300 170 360 186V250H0Z" fill="${g}"/><path d="M181 152Q176 176 190 196Q204 218 178 250H214Q232 214 208 194Q190 178 187 152Z" fill="${night?'#5a4a38':'#c9ab7a'}"/>`;
    s+=G(9,D('M286 250Q276 220 312 206Q344 198 360 202V250Z',night?'#1c3f5f':'#3f8fb5',1.5)+P('292,218 330,226 328,232 290,224','#8a6a45',1.500)+L('M298 224V236M312 227V240M325 231V243','#4a3426',3)+P('326,212 356,212 350,222 332,222','#7a4a30',1.5)+`<path d="M340 212V184" stroke="${K}" stroke-width="2"/>`+P('342,186 356,206 342,208','#efe6cd',1.5));
    s+=G(10,box(232,188,42,24,'#d6cdb8')+P('226,164 253,148 280,164','#8d4560',1.500)+[236,246,256,266].map(x=>box(x,188,4,22,'#f1ead8')).join('')+box(228,190,50,4,'#b9ae96'));
    s+=G(4,house(112,184,24,18,'#b9b2a3','#7a4334')+house(140,180,20,16,'#cfc6b2','#5b6d86')+house(88,190,22,17,'#a9a294','#5f7a4a'));
    s+=G(5,[[216,212,'#c8402f'],[240,216,'#2f86c4'],[262,210,'#efb52b']].map(([x,y,q])=>box(x,y,18,8,'#8a6a45')+`<path d="M${x+1} ${y-8}V${y-20}M${x+17} ${y-8}V${y-20}" stroke="${K}" stroke-width="2"/>`+P(`${x-3},${y-16} ${x+2},${y-24} ${x+16},${y-24} ${x+21},${y-16}`,q,1.5)+C(x+6,y-9.500,2.200,'#e07a3a',.8)+C(x+11,y-9.500,2.200,'#7fae4a',.8)).join(''));
    s+=G(3,P('4,206 72,196 86,224 8,238',hx('#b98a4a',night?-.45:0),1.5)+[0,1,2,3,4].map(i=>L(`M${8+i*15} ${208-i*2.2}L${13+i*15.500} ${234-i*2.600}`,night?'#57602c':'#e4c04a',3.500)).join('')+house(20,200,26,17,'#a8432f','#6b3a2a'));
    s+=G(2,box(152,212,18,9,st)+`<path d="M153 203V190M169 203V190" stroke="#5b4030" stroke-width="2.500"/>`+roof(151,191,20,9,'#7a4334')+L('M161 190V201','#c9ab7a',1.500));
    s+=G(1,house(100,226,30,19,'#8a6040','#4f6a3a')+L('M94 226H84M95 222H85M92 218H86','#6b4a30',4)+(o.still?'':`<g class="smk" fill="#fff" opacity=".35"><circle cx="124" cy="190" r="4"/><circle cx="128" cy="181" r="5"/></g>`));
    s+=G(0,`<ellipse cx="156" cy="238" rx="17" ry="4" fill="#000" opacity=".25"/>`+L('M144 238L168 231M144 231L168 238','#6b4a30',5)+`<path class="fire" style="transform-origin:156px 234px" d="M156 208Q167 220 164 229Q162 236 156 236Q150 236 148 229Q146 222 151 217Q153 222 155 220Q157 215 156 208Z" fill="#ff8a3a" stroke="${K}" stroke-width="1.5"/><path d="M156 221Q161 227 159 231Q156 235 153 231Q151 227 156 221Z" fill="#ffe08a"/>`);
    s+=[[14,176],[344,176],[330,150],[22,152]].map(([x,y],i)=>`<g transform="translate(${x} ${y}) scale(${i>1?.6:.9})"><path d="M-2 0V-8H2V0Z" fill="#4b3a30"/><path d="M0 -34L-11 -8H11Z" fill="${hx(o.sea==='winter'?'#7f9aa0':o.sea==='autumn'?'#b8622c':'#2f6b45',night?-.4:i%2?-.1:.05)}" stroke="${K}" stroke-width="1.5"/></g>`).join('');
    s+=(o.hero?o.hero.replace('<svg ','<svg x="172" y="194" width="42" height="50" '):'')+(o.pet?o.pet.replace('<svg ','<svg x="212" y="218" width="28" height="28" '):'');
    return s+'</svg>'};

  /* ---- comic pages: one for each land you leave behind. b is the boss, h your fighter, p your pet, s the place alone */
  const COMIC=[
    ['One copper plate',[['hs','The canyon wakes before you do. You were still the first one here.',''],['h','The plate was heavier than it looked. They always are.','Again.'],['b','Something red and rusted stood up from the road.','You came BACK?'],['hp','By sunset the canyon had your footprints all the way through it.','']]],
    ['The third hill',[['s','Hill one was hard. Hill two was harder.',''],['b','On hill three, somebody was already waiting.','Nobody gets past on a Monday.'],['h','You checked. It was a Monday.','Good.'],['hp','The view from hill four is excellent.','']]],
    ['Still water',[['hs','The lake shows people where they are walking to.',''],['h','You looked for a long time.','That can\'t be me.'],['b','Behind you, the ice began to talk.','It is. Hurry up.'],['p','Your pet drank from the lake and saw a much bigger pet.','']]],
    ['Your name on the wall',[['s','Under the sand there is a wall, and on the wall there are numbers.',''],['h','You found a blank stone at the right height.','One more set, then I sign it.'],['b','The desert disagreed.','WRITE SMALLER.'],['hs','You wrote bigger.','']]],
    ['Two chairs',[['s','A hut at the top of the ice. Two chairs. Dust on only one.',''],['h','You trained outside. It felt rude not to.','Cold bar. Warm up properly.'],['b','The glacier rolled over in its sleep and opened one eye.','Five more minutes...'],['hp','When you left, there was no dust on either chair.','']]],
    ['The low note',[['s','In the caves every set makes a note.',''],['h','Yours turned out to be quite a good song.','Listen to that.'],['b','Then somebody joined in on the bass.','I know this one.'],['hp','You sang it all the way out, and the walls kept it.','']]],
    ['The empty throne',[['s','Four thrones in the jungle. One with nobody on it.',''],['b','Its owner had been standing in the shade.','Sit. You must be tired.'],['h','It was a very comfortable looking chair.','Rest day is Sunday.'],['hp','You left the throne empty. Somebody else might need it.','']]],
    ['Small canyon',[['hs','From up here you can see where you started.',''],['h','It looks close enough to step over.','That took me months.'],['b','Even the giants up here keep their voices down.','Worth it?'],['p','Your pet answered for you, very loudly, and there was an avalanche.','']]],
    ['The applause',[['s','The volcano shook with every step.',''],['h','It took you a while to work out what the sound was.','Are they... clapping?'],['b','They were. Every one of them, all the way down the road.','Go on. Finish it.'],['hp','So you went on.','']]]];
  return{PIECES,STEPS,PLACE,T,relicT,tmap,COL,W,SHAPE,LV,wpic,METAL,COST,BUY,TEMP,lvl,power,scar,crack,GRUDGE,LEAGUE,FEED,MV,HINT,BU,SIZE,kingdom,COMIC,size:n=>SIZE.findLast(x=>n>=x[0])[1]};
})();
