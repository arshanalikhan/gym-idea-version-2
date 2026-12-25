/* The Alpha Fitness chat. Both websites use this same file.
   It runs on the page itself: nothing a visitor types is sent or saved, until they press a WhatsApp button.

   To change an answer, edit it in FAQ below.
     ask    the text on its button
     words  what visitors may type, in English, Hinglish or Hindi. "weak" words only count a little
     en hi  the answer in English and in Hinglish
     next   the buttons shown after it
     card   what is shown with it: prices, hours, map, photo and so on
   Prices, hours and the offer are not written here. They come from the "gym facts" in index.html. */
(()=>{
const G=window.GYM;
if(!G||!window.HTMLDialogElement)return;
const{PLANS,LENGTHS,COACH,COACHING,OFFER,HOURS,WHATSAPP,offerOn,rupees,quote,istNow,span,status,setPlan}=G;

/* ---------- facts put into words ---------- */
const names=Object.keys(PLANS);
const low=s=>s[0].toLowerCase()+s.slice(1);
const mon=(l,hi)=>hi?parseInt(LENGTHS[l])+(l?' mahine':' mahina'):LENGTHS[l];
const price=(p,l)=>{const n=PLANS[p].cost[l],off=offerOn?OFFER.off[l]:0;return[n*(100-off)/100,off?n:0]};
const short=(p,l,hi)=>{const[now,was]=price(p,l);return rupees(now)+(was?(hi?', waise ':', normally ')+rupees(was):'')};
const full=(p,l,hi)=>{const[now,was]=price(p,l);return was?hi?`New Year offer mein ${rupees(now)}, waise ${rupees(was)}`:`${rupees(now)} with the New Year offer, normally ${rupees(was)}`:rupees(now)};
const at=m=>(Math.floor(m/60)%12||12)+(m%60?':'+String(m%60).padStart(2,'0'):'');
const part=m=>m<720?'subah':m<960?'dopahar':m<1200?'shaam':'raat';
const nowHi=()=>{
 const[day,m]=istNow(),first=HOURS[0][0];
 if(day!=='Sun')for(const[a,b]of HOURS){if(m<a)return`Abhi band hai, ${part(a)} ${at(a)} baje khulega.`;if(m<b)return`Abhi khula hai, ${part(b)} ${at(b)} baje tak.`}
 return`Abhi band hai, ${day==='Sat'?'Monday ko':'kal'} ${part(first)} ${at(first)} baje khulega.`;
};
const lower=PLANS.Silver.cost[0],best=Math.max(...OFFER.off);

/* prices, as exact as the question was. The numbers of whole plans are on the card */
const prices=(c,hi)=>{
 const P=c.plans,l=c.len;
 if(l===-1)return hi?'Plans 1, 3, 6 ya 12 mahine ke hote hain. Aapko kaun sa chahiye?':'Plans run for 1, 3, 6 or 12 months. Which one would you like?';
 if(P.length===1&&l>=0)return hi?`${P[0]}, ${mon(l,hi)}: ${full(P[0],l,hi)}.`:`${P[0]} for ${mon(l)} is ${full(P[0],l)}.`;
 if(P.length===1)return`${P[0]}: ${low(PLANS[P[0]].has)}.${offerOn?hi?' Kam wale daam New Year offer ke hain.':' The lower prices are the New Year offer.':''}`;
 if(P.length)return hi?'Dono saath mein dekhiye:':'Here they are side by side:';
 if(l>=0)return(hi?`${mon(l,hi)} ke plans:`:`Plans for ${mon(l)}:`)+(offerOn&&OFFER.off[l]?hi?' kam wale daam New Year offer ke hain.':' the lower prices are the New Year offer.':'');
 return(hi?`Yeh rahe plans. Lamba plan lene par mahine ka kharcha kam padta hai${offerOn?`, aur New Year offer mein ${best}% tak ki chhoot hai`:''}.`:`Here are the plans. Longer ones cost less per month${offerOn?`, and the New Year offer takes up to ${best}% off`:''}.`)
  +(c.side?'':hi?' Plan chunne mein madad karun?':' Want help picking one?');
};
const priceCard=c=>c.len===-1||c.plans.length===1&&c.len>=0?null:c.plans.length===1?{k:'plan',p:c.plans[0]}:{k:'prices',p:c.plans.length?c.plans:names,l:c.len>0?c.len:0};
const parts=p=>PLANS[p].has.split(/,| and /).length;
const photo=(src,alt,cap,tall)=>()=>({k:'photo',src,alt,cap,tall});

/* ---------- links and buttons ---------- */
const wa=(text,to=WHATSAPP)=>'https://wa.me/'+to+'?text='+encodeURIComponent(text);
const main=WHATSAPP.slice(2,7)+' '+WHATSAPP.slice(7);
const LINK={
 prices:{t:'See the price list',go:'#membership'},
 map:{t:'Open in Google Maps',href:'https://maps.app.goo.gl/WJwdQtp3mwnAosBg6'},
 team:{t:'Meet the team',go:'#trainer'},
 gym:{t:'See the gym',go:'#space'},
 results:{t:'See the photos and reviews',go:'#reviews'},
 tools:{t:'Open the tools',go:'#tools'},
 whatsapp:{t:'WhatsApp '+main,href:wa('Hi Alpha Fitness, I have a question.')},
 call:{t:'Call '+main,href:'tel:+'+WHATSAPP},
 call2:{t:'Call 98706 30040',href:'tel:+919870630040'},
 email:{t:'Email the gym',href:'mailto:alphafitnesspbt@gmail.com'},
 insta:{t:'Instagram',href:'https://www.instagram.com/alpha_fitness_pbt/'}
};
const askGym=(t,q)=>({t,href:wa('Hi Alpha Fitness, '+q)});
const MENU=['prices','hours','plan','visit','where','contact'];

/* ---------- what it knows ---------- */
const FAQ=[
 {id:'prices',ask:'What does it cost?',next:['plan','pt','offer','visit'],yes:'plan',
  words:'price,prices,pricing,fee,fees,cost,costs,charge,charges,rate,rates,amount,how much,membership,package,packages,subscription,paisa,paise,rupees,rupaye,kharcha,kharch,difference,compare,फीस,कीमत,दाम,पैसे,पैसा,रेट,खर्चा,मेंबरशिप',
  weak:'plan,plans,kitna,kitne,kitni,monthly,कितना,कितने,कितनी,प्लान',card:priceCard,en:c=>prices(c),hi:c=>prices(c,true)},
 {id:'cheap',ask:'What is the cheapest plan?',next:['prices','offer','visit'],links:[LINK.prices],
  words:'cheapest,cheap,cheaper,sasta,saste,sabse sasta,sabse kam,lowest,budget,kam paise,सस्ता',
  en:()=>`Silver is the cheapest way to start, ${rupees(lower)} for a month. Per month, the 12-month plan costs the least: Silver works out at about ${rupees(Math.round(price('Silver',3)[0]/12))} a month${offerOn?' with the New Year offer':''}.`,
  hi:()=>`Sabse sasta Silver hai, ek mahina ${rupees(lower)}. Mahine ke hisaab se 12 mahine wala plan sabse kam padta hai: Silver lagbhag ${rupees(Math.round(price('Silver',3)[0]/12))} mahina${offerOn?', New Year offer ke saath':''}.`},
 {id:'pt',ask:'How does personal training work?',next:['harsh','results','visit'],
  words:'personal training,personal trainer,personal,pt,one to one,1 to 1,one on one,1 on 1,coaching,private,recommended,coach,पर्सनल',weak:'trainer,training,weeks,hafte,ट्रेनर,ट्रेनिंग,कोच',card:()=>({k:'coach'}),
  en:()=>"Personal training is one to one, with your own training and diet plan. It's the plan the gym recommends.",
  hi:()=>'Personal training one to one hoti hai, aapke apne training aur diet plan ke saath. Gym isi plan ki salah deta hai.'},
 {id:'hours',ask:'When are you open?',next:['where','visit','prices'],card:()=>({k:'hours'}),
  words:'time,timing,timings,open,opens,opening,close,closes,closed,closing,hours,schedule,sunday,holiday,holidays,festival,diwali,holi,eid,morning,evening,baje,khula,khulta,khulti,khulega,khuli,band,samay,subah,shaam,sham,itwar,ravivar,समय,टाइम,टाइमिंग,खुला,खुलता,खुलेगा,बंद,बजे,सुबह,शाम,रविवार,संडे',weak:'when,kab,today,tomorrow,now,aaj,kal,abhi,din,monday,tuesday,wednesday,thursday,friday,saturday,mon,sat,कब,आज,कल',
  en:c=>(c.sunday?'The gym is closed on Sundays.':`The gym is ${low(status()[1])}.\nIt's closed on Sundays.`)+' On festival days, call before you come.',
  hi:c=>(c.sunday?'':nowHi()+'\n')+'Sunday ko gym band rehta hai. Tyohaar ke din aane se pehle call kar lijiye.'},
 {id:'where',ask:'Where is the gym?',next:['hours','visit','contact'],card:()=>({k:'map'}),
  words:'where,which floor,konse floor,kaunse floor,address,adress,location,located,map,maps,direction,directions,route,landmark,near,nearby,reach,how far,far,distance,station,kahan,kaha,kahaan,kidhar,rasta,jagah,pincode,pin code,s tower,reliance,कहाँ,कहां,किधर,पता,रास्ता,जगह',weak:'pata,place,city',
  en:()=>'S Tower, 1st floor, Pilibhit City Center, near Reliance Smart Point, Pilibhit 262001. Look for the lion sign, just off NH 731K.',
  hi:()=>'S Tower, 1st floor, Pilibhit City Center, Reliance Smart Point ke paas, Pilibhit 262001. Sher wala sign dekhiye, NH 731K ke bilkul paas.'},
 {id:'offer',ask:'Are there any offers?',next:['prices','plan','visit'],card:()=>offerOn?{k:'offer'}:null,
  words:'offer,offers,discount,discounts,deal,deals,sale,coupon,promo,new year,couple,couples,husband,chhoot,chhut,chut,ऑफर,छूट,डिस्काउंट',
  en:()=>(offerOn?`The New Year offer is on. ${COACHING[1][0]} of personal training also gets ${OFFER.weeks} extra weeks.\n`:'')+'Couples who join together get 10% off.',
  hi:()=>(offerOn?`New Year offer chal raha hai. 12 hafte ki personal training mein ${OFFER.weeks} hafte extra bhi milte hain.\n`:'')+'Couple saath mein join kare to 10% ki chhoot milti hai.'},
 {id:'programs',ask:'What can I do there?',next:['strength','cardio','pt','ladies'],card:photo('gym-open-floor.webp','Open wooden floor at Alpha Fitness with battle ropes and medicine balls','The open floor'),links:[LINK.gym],
  words:'program,programs,programme,programmes,service,services,class,classes,activities,do you offer,kya kya hai,kya kya milega,kya kya milta,kya milta hai',weak:'batch,batches,offer,do you have,do you provide',
  en:()=>"Strength training, cardio, personal training, ladies' batches and online training. There's also a steam bath with Platinum.",
  hi:()=>"Strength training, cardio, personal training, ladies' batches aur online training. Platinum mein steam bath bhi hai."},
 {id:'ladies',ask:"Are there ladies' batches?",next:['prices','visit','where'],plus:1,links:[askGym('Ask for the batch timings',"please tell me the timings of the ladies' batches.")],
  words:'ladies,lady,women,woman,womens,female,females,girl,girls,mahila,mahilaye,mahilaon,ladki,ladkiya,ladkiyan,ladkiyon,aurat,wife,sister,behen,mummy,महिला,महिलाओं,लेडीज,लड़की,लड़कियों,औरत',
  en:()=>"Yes, there are ladies' batches with a certified female coach. The gym can tell you the batch timings on WhatsApp.",
  hi:()=>"Haan, ladies' batches hain, certified female coach ke saath. Batch ki timing gym WhatsApp par bata dega."},
 {id:'harsh',ask:'Who are the trainers?',next:['pt','results','visit'],card:photo('harsh-tomar.webp','Harsh Tomar pointing at a framed certificate with his name on it','Harsh, left, with his Level 1 contest prep certificate',true),links:[LINK.team],
  words:'harsh,tomar,owner,malik,trainers,coaches,certified,certificate,certification,qualified,qualification,experience,experienced,team,staff,rehan,usmani,who is the trainer,who is trainer,who is the coach,who trains,who will train,trainer kaun,kaun trainer,coach kaun,kaun coach,trainer name,trainers name,trainer ka naam,coach name,contest,contest prep,competition,kaun sikhata,kaun sikhayega,हर्ष,मालिक,ट्रेनर कौन',weak:'trainer,coach,ट्रेनर',
  en:()=>"Harsh Tomar owns the gym and coaches there. He's a nutritionist too, certified by ISSA.\nRehan Usmani is also a trainer, and the ladies' batches have a certified female coach.",
  hi:()=>"Harsh Tomar gym ke owner aur coach hain. Woh nutritionist bhi hain, ISSA se certified.\nRehan Usmani bhi trainer hain, aur ladies' batches mein certified female coach hain."},
 {id:'strength',ask:'What equipment is there?',next:['cardio','prices','visit'],card:photo('gym-dumbbells.webp','Two long racks of dumbbells at Alpha Fitness','Two full sets, up to 50 kg'),links:[LINK.gym],
  words:'equipment,equipments,machine,machines,weights,weight training,weight lifting,weightlifting,dumbbell,dumbbells,dumbell,dumbells,barbell,bench,benches,squat,deadlift,strength floor,battle ropes,medicine ball,medicine balls,rope,ropes,kettlebell,saman,मशीन,डंबल',weak:'strength,kg',
  en:()=>'Benches, two full sets of dumbbells up to 50 kg and plate-loaded machines, plus an open floor with battle ropes and medicine balls. The strength floor comes with every plan.',
  hi:()=>'Benches, 50 kg tak ke dumbbells ke do poore set, plate-loaded machines, aur battle ropes aur medicine balls wala open floor. Strength floor har plan mein milta hai.'},
 {id:'cardio',ask:'Is there cardio?',next:['strength','prices','visit'],card:photo('gym-cardio.webp','Stair climber, bikes, a curved treadmill and a cross trainer at Alpha Fitness','Cardio, by the front windows'),links:[LINK.gym],
  words:'cardio,treadmill,treadmills,running,running machine,run,jogging,bike,bikes,cycle,cycling,stair,stairs,stair climber,elliptical,cross trainer,कार्डियो,ट्रेडमिल',
  en:()=>`Yes: treadmills, a stair climber, cross trainers and bikes, by the front windows. Cardio comes with Gold, from ${rupees(PLANS.Gold.cost[0])} a month, and with Platinum.`,
  hi:()=>`Haan: treadmills, stair climber, cross trainers aur bikes, saamne ki windows ke paas. Cardio Gold mein milta hai, ${rupees(PLANS.Gold.cost[0])} mahine se, aur Platinum mein bhi.`},
 {id:'steam',ask:'Is there a steam bath?',next:['prices','comforts','visit'],card:photo('gym-steam.webp','The glass door of the steam cabin at Alpha Fitness, lit from inside','The steam bath, through its glass door',true),links:[LINK.gym],
  words:'steam,steam bath,steam room,sauna,spa,bhaap,स्टीम,भाप',
  en:()=>`Yes, there's a steam bath. It comes with Platinum, from ${rupees(PLANS.Platinum.cost[0])} a month.`,
  hi:()=>`Haan, steam bath hai. Woh Platinum mein milta hai, ${rupees(PLANS.Platinum.cost[0])} mahine se.`},
 {id:'diet',ask:'Do I get a diet plan?',next:['pt','prices','visit'],
  words:'diet,diets,diet plan,diet chart,nutrition,nutritionist,food,meal,meals,khana,khaana,eat,eating,kya khaye,kya khau,protein,डाइट,खाना',
  en:()=>`A diet plan comes with Platinum, from ${rupees(PLANS.Platinum.cost[0])} a month. Personal training includes one made just for you.`,
  hi:()=>`Diet plan Platinum mein milta hai, ${rupees(PLANS.Platinum.cost[0])} mahine se. Personal training mein aapke liye alag se banaya jaata hai.`},
 {id:'online',ask:'Do you train people online?',next:['pt','contact'],links:[askGym('Ask about online training','please tell me about online training and its price.')],
  words:'online,remote,remotely,from home,at home,home workout,ghar,ghar se,ghar par,video call,ऑनलाइन,घर',
  en:()=>"Yes, there's online training for when you can't come in. Ask the gym on WhatsApp how it works and what it costs.",
  hi:()=>'Haan, jo gym nahi aa sakte unke liye online training hai. Kaise hoti hai aur kitne ki hai, yeh gym WhatsApp par bata dega.'},
 {id:'freeze',ask:'Can I freeze my plan?',next:['prices','contact'],plus:1,links:[askGym('Ask how long','for how long can I freeze my plan?')],
  words:'freeze,pause,hold,break,travelling,traveling,out of town,out of station,chutti,rok,rukwa,फ्रीज',
  en:()=>'Yes, you can freeze your plan when you need a break. Ask the gym for how long.',
  hi:()=>'Haan, zaroorat ho to plan freeze kar sakte hain. Kitne din ke liye, yeh gym se poochh lijiye.'},
 {id:'comforts',ask:'What facilities are there?',next:['steam','strength','visit'],card:photo('gym-washroom.webp','Washroom at Alpha Fitness with a lit mirror, a basin and an RO water machine','Washroom and RO drinking water'),links:[LINK.gym],
  words:'ac,air conditioned,air conditioning,airconditioned,aircon,washroom,washrooms,toilet,toilets,bathroom,water,drinking water,ro,pani,paani,clean,cleanliness,hygiene,saaf,safai,facility,facilities,suvidha,एसी,पानी,साफ,टॉयलेट,सुविधा',
  en:()=>'The gym is air-conditioned, with washrooms and RO drinking water. Several Google reviews mention how clean it is.',
  hi:()=>'Gym air-conditioned hai, washrooms aur RO drinking water ke saath. Google par kai reviews mein safai ki tareef hai.'},
 {id:'results',ask:'What results do people get?',next:['pt','fatloss','visit'],card:()=>({k:'results'}),links:[LINK.results],
  words:'result,results,weight loss result,weight loss results,review,reviews,rating,ratings,transformation,transformations,before after,before and after,proof,feedback,testimonial,testimonials,kaisa hai,gym kaisa,gym good,good gym,is it good,worth it,रिव्यू,रिजल्ट',weak:'best,good,accha,acha,achha,अच्छा',
  en:()=>'4.8 out of 5 on Google, from 64 reviews. One member went from 107 to 95 kg in 5 months with Harsh, another from 64 to 53 kg.',
  hi:()=>'Google par 64 reviews mein 4.8 out of 5. Ek member Harsh ke saath 5 mahine mein 107 se 95 kg par aaye, ek aur 64 se 53 kg par.'},
 {id:'newbie',ask:"I've never been to a gym",next:['plan','pt','visit'],
  words:'beginner,beginners,never been,kabhi gym nahi,kabhi nahi gaya,kabhi nahi gayi,never gone,first time,new to gym,new to the gym,fresher,naya,nayi,naye,pehli baar,shuruaat,नया,पहली बार,शुरुआत',weak:'new,start,shuru',
  en:()=>"That's fine. One month is enough to find your feet: Silver for weights, Gold if you want cardio too. Personal training gives you a coach from the first day.",
  hi:()=>'Koi baat nahi. Shuru karne ke liye ek mahina kaafi hai: weights ke liye Silver, cardio bhi chahiye to Gold. Personal training mein pehle din se coach milta hai.'},
 {id:'fatloss',ask:'I want to lose weight',next:['plan','pt','diet'],card:()=>({k:'results',n:1}),
  words:'weight loss,lose weight,loose weight,fat loss,lose fat,burn fat,fat,belly,slim,reduce weight,weight reduce,vajan,wajan,vajan kam,wajan kam,weight kam,motapa,mota,moti,patla,patli,pet kam,charbi,वजन,मोटापा,पेट,चर्बी,पतला',weak:'weight,pet,lose,loss,reduce',
  en:()=>`Gold suits most people for that: weights and cardio, from ${rupees(PLANS.Gold.cost[0])} a month. With personal training you also get your own diet plan. One member went from 107 to 95 kg in 5 months that way.`,
  hi:()=>`Iske liye Gold theek rehta hai: weights aur cardio, ${rupees(PLANS.Gold.cost[0])} mahine se. Personal training mein aapka apna diet plan bhi banta hai. Ek member isi tarah 5 mahine mein 107 se 95 kg par aaye.`},
 {id:'muscle',ask:'I want to build muscle',next:['plan','diet','pt'],
  words:'muscle,muscles,bulk,bulking,mass,weight gain,gain weight,gain muscle,body building,bodybuilding,bodybuilder,biceps,chest,abs,six pack,stronger,get strong,body banani,body banana,mota hona,vajan badhana,wajan badhana,weight badhana,dubla,dubli,मसल,बॉडी,दुबला',weak:'gain,strong,size,body',
  en:()=>`Every plan has the full strength floor, so Silver is enough to start, ${rupees(lower)} a month. Platinum adds a diet plan, and personal training adds a coach.`,
  hi:()=>`Poora strength floor har plan mein hai, to shuru karne ke liye Silver kaafi hai, ${rupees(lower)} mahina. Platinum mein diet plan bhi milta hai, aur personal training mein coach.`},
 {id:'contact',ask:'Talk to a person',next:['visit','hours'],card:()=>({k:'contact'}),
  words:'contact,phone,phone number,number,mobile,call,whatsapp,email,mail,instagram,insta,facebook,talk,speak,human,real person,someone,manager,baat,baat karni,sampark,नंबर,फोन,संपर्क,बात,व्हाट्सएप',weak:'person',
  en:()=>'You can reach the gym directly:',hi:()=>'Aap gym se seedhe baat kar sakte hain:'},
 {id:'tools',ask:'Check my BMI',next:['plan','fatloss'],links:[LINK.tools],
  words:'bmi,calorie,calories,tdee,ideal weight,कैलोरी',
  en:()=>'This page has a BMI check and a daily calorie estimate. Bring the results to your first visit.',
  hi:()=>'Isi page par BMI check aur roz ki calories ka hisaab hai. Result apni pehli visit par saath laiye.'},
 {id:'health',ask:'I have an injury or illness',next:['harsh','contact'],plus:2,first:true,
  words:'injury,injured,pain,pains,ache,knee,slip disc,surgery,operation,pregnant,pregnancy,diabetes,diabetic,sugar,bp,blood pressure,heart,asthma,thyroid,pcos,pcod,doctor,medicines,dawai,dard,chot,ghutna,ghutne,kamar,bimari,दर्द,चोट,शुगर,डॉक्टर,बीमारी',weak:'back',
  en:()=>"Check with your doctor first, then tell Harsh before you train, so the workouts can fit around it. I can't give medical advice here.",
  hi:()=>'Pehle apne doctor se poochh lijiye, phir training se pehle Harsh ko bataiye, taaki workout usi hisaab se ho. Yahan medical salah nahi mil sakti.'},
 {id:'unknown',ask:'',next:['contact','menu'],plus:1,own:'Ask this on WhatsApp',
  words:'protein powder,powder,sell,buy,lift,elevator,wheelchair,parking,park,locker,lockers,shower,showers,changing room,age,age limit,umar,umra,upi,gpay,google pay,paytm,phonepe,cash,credit card,debit card,pay,payment,payments,emi,instalment,instalments,installment,installments,refund,cancel membership,registration,joining fee,joining fees,admission fee,admission fees,zumba,yoga,dance,aerobics,crossfit,swimming,pool,boxing,mma,supplement,supplements,creatine,whey,steroid,steroids,towel,shoes,wifi,music,kids,children,child,bachche,bachcha,bachon,rush,crowd,crowded,bheed,job,jobs,hiring,vacancy,guest,day pass,one day,ek din,student,students,franchise,पार्किंग,उम्र,योगा,ज़ुम्बा,जुम्बा,नौकरी,बच्चे',
  en:()=>"That isn't on this website, and I don't want to guess. The gym can tell you on WhatsApp.",
  hi:()=>'Yeh website par nahi likha hai, aur andaza lagana theek nahi hoga. Gym aapko WhatsApp par bata dega.'},
 {id:'bot',ask:'',next:MENU,chat:true,links:[LINK.whatsapp],
  words:'bot,robot,chatbot,ai,is this a real person,is this a bot,real person or bot,kaun bol raha,kaun bol rahi,are you real,are you human,are you a person,are you a bot,who are you,your name,kaun ho,tum kaun,aap kaun,insaan,तुम कौन,आप कौन',
  en:()=>"I'm the gym's chat assistant: a small program on this page, not a person. For a person, message the gym on WhatsApp.",
  hi:()=>'Main gym ka chat assistant hoon: is page ka ek chhota program, insaan nahi. Kisi se baat karni ho to gym ko WhatsApp kijiye.'},
 {id:'how',ask:'',next:MENU,chat:true,words:'how are you,how r u,kaise ho,kaise hain,kaisa hai tu,kya haal',en:()=>'Doing well, thanks. What would you like to know about the gym?',hi:()=>'Sab badhiya. Gym ke baare mein kya jaanna chahenge?'},
 {id:'hello',ask:'',next:MENU,chat:true,words:'hi,hii,hello,hey,heya,hlo,helo,namaste,namaskar,good morning,good afternoon,good evening,hola,salaam,salam,ram ram,नमस्ते,नमस्कार,हेलो,हाय',en:()=>'Hi! What would you like to know?',hi:()=>'Namaste! Kya jaanna chahenge?'},
 {id:'thanks',ask:'',next:['visit','menu'],chat:true,words:'thanks,thank you,thank u,thank,thanku,thankyou,thnx,thx,shukriya,dhanyawad,dhanyavad,great,nice,cool,perfect,awesome,धन्यवाद,शुक्रिया',en:()=>"You're welcome. See you at the gym.",hi:()=>'Aapka swagat hai. Gym mein milte hain.'},
 {id:'bye',ask:'',next:[],chat:true,words:'bye,goodbye,see you,alvida,good night,बाय',en:()=>'Bye, see you at the gym.',hi:()=>'Phir milte hain, gym mein.'}
];
/* these start a short back and forth instead of giving an answer */
const TALKS=[
 {id:'plan',ask:'Find my plan',words:'which plan,what plan,which one,should i choose,should i take,best plan,right plan,plan for me,suits me,suit me,suggest,suggestion,recommend,recommendation,help me choose,help me pick,confused,konsa plan,kaunsa plan,kaun sa plan,kon sa plan,konsa lu,kaunsa lu,kaunsa sahi,find my plan,कौन सा प्लान,कौनसा प्लान,सुझाव'},
 {id:'menu',ask:'More questions',words:'menu,help,options,madad'},
 {id:'visit',ask:'Book a visit',words:'visit,trial,free trial,demo,tour,join,joining,join karna,book,booking,appointment,sign up,signup,enroll,enrol,admission,come and see,dekhna hai,dekhne aana,aana hai,aana chahta,aana chahti,जॉइन,ट्रायल,एडमिशन,आना है'}
];
const NAME={plan:'Find my plan',visit:'Book a visit',menu:'More questions'};
const GOALS=[
 {t:'Get stronger',v:'str',w:'strong,stronger,strength,muscle,body,gain,taakat'},{t:'Lose fat',v:'fat',w:'fat,weight,lose,slim,vajan,wajan,patla,patli,loss'},
 {t:'Train and eat right',v:'eat',w:'eat,diet,food,khana,healthy,fit'},{t:'Coaching just for me',v:'pt',w:'coach,coaching,personal,trainer'}];
const BEFORE=[{t:'Never or barely',v:'new',w:'never,no,new,beginner,nahi,nahin,naya,nayi,barely,pehli'},{t:'On and off',v:'some',w:'sometimes,little,some,thoda,kabhi,bit'},{t:'Years of steady training',v:'lots',w:'years,regular,regularly,saal,experienced,lot,bahut'}];
const DAYS=[{t:'2 or 3',v:'low',w:'2,3,two,three,do,teen'},{t:'4 or 5',v:'mid',w:'4,5,four,five,char,chaar,paanch,panch'},{t:'All 6',v:'high',w:'6,7,six,daily,everyday,every,all,roz,che,chhe'}];

/* ---------- how it understands ---------- */
const norm=s=>s.toLowerCase().normalize('NFKC').replace(/['’‘]/g,'').replace(/(.)\1{2,}/gu,'$1$1').replace(/[^\p{L}\p{M}\p{N}₹%/ ]+/gu,' ').replace(/\s+/g,' ').trim();
const squash=w=>w.replace(/(.)\1+/gu,'$1');
/* true when two words differ by a typo or two */
const near=(a,b,max)=>{
 if(Math.abs(a.length-b.length)>max)return false;
 let p=[...Array(b.length+1).keys()];
 for(let i=1;i<=a.length;i++){const r=[i];for(let j=1;j<=b.length;j++)r[j]=Math.min(p[j]+1,r[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));if(Math.min(...r)>max)return false;p=r}
 return p[b.length]<=max;
};
const known=new Set();   /* every single word in the lists: one that is spelled right is never a typo of another */
const hit=(w,k)=>w===k?1:known.has(w)?0:w.length>2&&k.length>2&&squash(w)===squash(k)?.95:w.length>3&&k.length>4&&w[0]===k[0]&&near(w,k,k.length>7?2:1)?.75:0;
const HINGLISH=new Set('kya kyu kyun kab kahan kaha kahaan kidhar kaun kaise kaisa kaisi kitna kitne kitni hai hain he hota hoti hote hoga hogi hoon hun ka ki ke ko mein bhi chahiye chaiye mujhe mera meri mere mujhko aap aapka aapke tum bhai bhaiya ji nahi nahin haan batao bataiye bata btao karna karni karo karu karun sakte sakta sakti milega milta milti lagega lagta lagti baje mahina mahine mahino saal din subah shaam sham aaj kal abhi aur wala wali liye lena leni paisa paise khula khulta band jana aana hafte hafta namaste shukriya koi konsa kaunsa'.split(' '));
const NUM={one:1,ek:1,'1':1,two:2,do:2,'2':2,three:3,teen:3,tin:3,'3':3,four:4,char:4,'4':4,five:5,'5':5,six:6,che:6,chhe:6,chah:6,'6':6,'8':8,'9':9,'10':10,twelve:12,barah:12,bara:12,'12':12};
const keys=s=>(s||'').split(',').filter(Boolean).map(norm);
const ALL=[...FAQ,...TALKS].map(f=>{const w=keys(f.words);return{f,strong:w.filter(k=>!k.includes(' ')),phrase:w.filter(k=>k.includes(' ')),weak:keys(f.weak)}});
ALL.forEach(k=>[...k.strong,...k.weak].forEach(w=>known.add(w)));HINGLISH.forEach(w=>known.add(w));'prime prize prince pride stream steal steel'.split(' ').forEach(w=>known.add(w));
const score=(k,text)=>{
 let s=0;const padded=' '+text+' ';
 for(const w of text.split(' ')){let b=0;for(const x of k.strong)b=Math.max(b,hit(w,x)*(3+Math.min(x.length,8)/8));for(const x of k.weak)b=Math.max(b,hit(w,x)*1.4);s+=b}
 for(const x of k.phrase)if(padded.includes(' '+x+' '))s+=2.5+1.5*x.split(' ').length;
 for(const x of k.weak)if(x.includes(' ')&&padded.includes(' '+x+' '))s+=1.4;
 return s?s+(k.f.plus||0):0;
};
const PLAIN=new Set('a an the is am are was in on at of for to from with it its this that i im me my we our you your u r do does did can could will would should have has get any some there about and or so if tell give want need know what whats which how pls plz please sir gym alpha fitness'.split(' '));
/* the best match for a piece of text. A question about health always comes first, small talk only when nothing else fits as well.
   Words that only hint at an answer are enough when the rest of a short question is plain */
const match=text=>{
 const w=text.split(' '),clear=w.length<5&&w.every(x=>PLAIN.has(x)||HINGLISH.has(x)||known.has(x)||NUM[x]||/^\d+$/.test(x));
 const r=ALL.map(k=>({f:k.f,s:score(k,text)})).filter(x=>x.s>=(clear?1:2.4)).sort((a,b)=>b.s-a.s),urgent=r.find(x=>x.f.first&&x.s>=5);
 if(urgent)return urgent;
 const real=r.find(x=>!x.f.chat);return real&&real.s>=r[0].s*.8?real:r[0];
};
const PLANWORD={Silver:'silver,सिल्वर',Gold:'gold,golden,गोल्ड',Platinum:'platinum,platinium,प्लेटिनम,प्लैटिनम'};
/* plans, lengths and days named in the text */
const read=text=>{
 const w=text.split(' '),plans=names.filter(p=>keys(PLANWORD[p]||p).some(k=>w.some(x=>hit(x,k))));
 const m=text.match(/(\S+) ?(months?|mnths?|mahin\S*|maheen\S*|महीन\S*|month\S*)( |$)/),y=/(^| )(year|yearly|annual|annually|saal|sal|salana|साल|सालाना)( |$)/.test(text),q=/(^| )quarterly( |$)/.test(text),h=/(^| )half year(ly)?( |$)/.test(text);
 let len;if(m){const n=NUM[m[1]]||parseInt(m[1]);if(n){const i=LENGTHS.findIndex(t=>parseInt(t)===n);len=i}}else if(h)len=2;else if(q)len=1;else if(y)len=3;
 const joined=text.match(/(^| )(\d+)(months?|mahin\S*|m)( |$)/);if(len===undefined&&joined)len=LENGTHS.findIndex(t=>parseInt(t)===+joined[2]);
 return{plans,len,sunday:/(^| )(sunday|sundays|itwar|ravivar|रविवार|संडे)( |$)/.test(text)};
};

/* ---------- what it remembers ---------- */
const mem={hi:false,plan:null,len:undefined,yes:null,lost:0,talk:null,goal:null};
const pick=(a,hi)=>typeof a==='function'?a:a[hi?'hi':'en'];
const button=v=>typeof v==='object'?v:{t:NAME[v]||FAQ.find(f=>f.id===v).ask,v};
const say=(en,hi)=>mem.hi?hi:en;
const answer=(f,c,raw)=>{
 mem.yes=f.yes&&!c.plans.length&&c.len===undefined?f.yes:null;
 const links=[...(f.links||[])];if(f.own)links.push(askGym(f.own,'I have a question: '+raw.trim()));
 return{text:pick(f,mem.hi)(c),card:f.card&&f.card(c),links,next:(c.len===-1?LENGTHS.map(t=>({t,v:'say:'+(c.plans[0]||'')+' '+t})):f.next).map(button)};
};

/* turns what the visitor typed into one or two replies */
const think=raw=>{
 const text=norm(raw),words=text.split(' ');
 if(!text)return[{text:say('Type a question, or pick one of these.','Apna sawaal likhiye, ya inmein se chuniye.'),next:MENU.map(button)}];
 const hindi=/[\u0900-\u097f]/.test(raw)||words.some(w=>HINGLISH.has(w));
 if(hindi)mem.hi=true;else if(words.length>2&&!mem.talk)mem.hi=false;
 const yes=/^(yes|yeah|yep|yup|ya|sure|ok|okay|please|haan|haa|han|ha|ji|ji haan|theek hai|thik hai|chalo|हाँ|हां|जी)( please| ji| bhai)?$/.test(text),no=/^(no|nope|nah|no thanks|not now|nahi|nahin|nahi ji|नहीं)$/.test(text);
 if(mem.talk)return turn(raw,text);
 if(yes&&mem.yes){const v=mem.yes;mem.yes=null;return start(v)}
 if(yes||no){mem.yes=null;return[{text:say(no?'No problem. Anything else?':'Okay. What would you like to know?',no?'Koi baat nahi. Aur kuch?':'Theek hai. Kya jaanna chahenge?'),next:MENU.map(button)}]}
 const c=read(text);
 /* two questions in one message get two answers */
 const parts=raw.split(/[,?;&\n]|\band\b|\baur\b|\balso\b|और/i).map(norm).filter(Boolean).map(t=>match(t)).filter(Boolean);
 const several=[...new Map(parts.filter(x=>!x.f.chat&&x.s>=3).map(x=>[x.f.id,x])).values()];
 let top=match(text);
 if(several.length>1&&c.plans.length<2&&(!top||top.f.id!=='plan'&&top.f.id!=='visit')&&!(top&&top.f.id==='ladies')){
  const two=several.slice(0,2).filter(x=>FAQ.includes(x.f));
  if(two.length===2){mem.lost=0;return two.map((x,i)=>({...answer(x.f,c,raw),...(i?{}:{next:[]})}))}
 }
 const named=c.plans.length||c.len!==undefined;
 /* "trainer fees" is about personal training, "gold for 6 months" about prices */
 if(top&&top.f.id==='prices'&&/(^| )(trainer|coach|personal|pt|ट्रेनर|पर्सनल)( |$)/.test(text))top={f:FAQ.find(f=>f.id==='pt'),s:9};
 if(named&&(!top||top.f.chat||top.f.id==='prices'||top.s<3||['strength','programs','newbie'].includes(top.f.id)&&c.plans.length&&top.s<4))top={f:FAQ[0],s:9};
 if(!top){
  mem.lost++;mem.yes=null;
  return[{text:mem.lost>1?say('I can only answer questions about the gym. For anything I miss, a call or a WhatsApp message works best.','Yahan sirf gym ke sawaalon ke jawab milte hain. Baaki baaton ke liye gym ko call ya WhatsApp kijiye.'):say("I'm not sure about that one. You can ask the gym on WhatsApp, or pick one of these.",'Iska jawab mere paas nahi hai. Aap gym se WhatsApp par poochh sakte hain, ya inmein se chuniye.'),
   links:[askGym('Ask this on WhatsApp','I have a question: '+raw.trim()),...(mem.lost>1?[LINK.call]:[])],next:MENU.map(button)}];
 }
 mem.lost=0;
 if(TALKS.includes(top.f))return start(top.f.id);
 /* "and for silver?" keeps the length asked about before, "and 6 months?" keeps the plan. "gold price" shows every length */
 if(top.f.id==='prices'){
  if(c.plans.length===1&&c.len===undefined&&mem.len>=0&&words.length<6&&!words.some(w=>keys(FAQ[0].words).includes(w)))c.len=mem.len;
  if(!c.plans.length&&c.len!==undefined&&mem.plan&&words.length<6)c.plans=[mem.plan];
  if(c.plans.length===1)mem.plan=c.plans[0];if(c.len>=0)mem.len=c.len;
 }
 return[answer(top.f,c,raw)];
};

/* a plan that was found or pressed: its card, and it goes on the visit pass */
const chosen=(p,l)=>{
 const pt=p===COACH;mem.match=quote(p,l).name;mem.yes='visit';if(!pt){mem.plan=p;mem.len=l}
 return{card:{k:'match',p,l,time:pt?COACHING[l][0]:LENGTHS[l],n:pt?5:parts(p)},links:[{t:'See it on the price list',go:'#membership',run:()=>setPlan(p,l)}]};
};
const picked=(p,l)=>{
 const has=p===COACH?say('That comes with your own training and diet plan.','Isme aapka apna training aur diet plan milta hai.'):say(`That comes with the ${low(PLANS[p].has)}.`,`Isme ${low(PLANS[p].has).replace(' and ',' aur ')} milta hai.`),r=chosen(p,l);
 if(mem.talk){mem.yes=null;return[{text:has,...r},...step(true)]}
 return[{text:has+' '+say('Shall I book you a visit?','Visit book kar dun?'),...r,next:['visit','plan','pt'].map(button)}];
};

/* ---------- finding a plan and booking a visit, one question at a time ---------- */
const today=()=>{const[y,m,d]=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata'}).format(new Date()).split('-');return new Date(y,m-1,d,12)};
const plusDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const long=d=>d.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'});
const shifts=d=>{const now=long(d)===long(today())?istNow()[1]:0;return HOURS.map((s,i)=>({t:(i?'Evening, ':'Morning, ')+span(s),v:(i?'Evening, ':'Morning, ')+span(s),w:i?'evening,shaam,sham,night,raat,pm,शाम':'morning,subah,am,सुबह',end:s[1]})).filter(s=>s.end-30>now)};
const openDays=()=>{const a=[];for(let i=0;a.length<4;i++){const d=plusDays(today(),i);if(d.getDay()&&shifts(d).length)a.push({t:i===0?'Today':i===1?'Tomorrow':d.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'}),v:d,w:i===0?'today,aaj,आज':i===1?'tomorrow,kal,tmrw,tomorow,कल':''})}return a};
const WEEK=['sunday,sun,itwar,ravivar','monday,mon,somvar,somwar','tuesday,tue,mangalvar,mangal','wednesday,wed,budhvar,budh','thursday,thu,guruvar','friday,fri,shukravar','saturday,sat,shanivar'];
const MONTH=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
/* "kal", "monday", "28", "28 dec": the next such day */
const dayFrom=text=>{
 const w=text.split(' '),t=today();
 if(w.some(x=>['parso','parson'].includes(x))||text.includes('day after'))return plusDays(t,2);
 const k=WEEK.findIndex(s=>w.some(x=>s.split(',').includes(x)));if(k>=0)return plusDays(t,(k-t.getDay()+7)%7);
 const n=text.match(/(^| )(\d{1,2})(st|nd|rd|th)?( |$)/);if(!n||+n[2]<1||+n[2]>31)return;
 const mm=MONTH.findIndex(s=>w.some(x=>x.startsWith(s)));let d=new Date(t.getFullYear(),mm>=0?mm:t.getMonth(),+n[2],12);
 if(d<t)d=mm>=0?new Date(t.getFullYear()+1,mm,+n[2],12):new Date(t.getFullYear(),t.getMonth()+1,+n[2],12);
 return d.getDate()===+n[2]?d:undefined;
};
const choose=(list,text)=>list.find(o=>norm(o.t)===text)||list.find(o=>keys(o.w).some(k=>text.split(' ').some(w=>hit(w,k))));
const cleanName=s=>s.replace(/^(hi|hello)[, ]+/i,'').replace(/^(my name is|i am|i'm|im|this is|its|it's|mera naam|naam|main|mai)\s+/i,'').replace(/\s+(hai|hoon|hun|here)$/i,'').replace(/[^\p{L}\p{M}.' -]/gu,'').trim().slice(0,40);
const TALK={
 plan:{back:()=>say('Now, back to finding your plan. ','Ab wapas aapke plan par. '),
  steps:[
   {key:'goal',ask:(d,again)=>again?say('What do you want most?','Aap sabse zyada kya chahte hain?'):say('Three quick questions. What do you want most?','Teen chhote sawaal. Aap sabse zyada kya chahte hain?'),pick:()=>GOALS},
   {key:'exp',ask:()=>say('How much have you trained before?','Pehle kitni training ki hai?'),pick:()=>BEFORE},
   {key:'days',ask:()=>say('How many days a week can you come in?','Hafte mein kitne din aa sakte hain?'),pick:()=>DAYS}],
  end:d=>{
   const pt=d.goal==='pt',p=pt?COACH:{str:'Silver',fat:'Gold',eat:'Platinum'}[d.goal],l=pt?(d.exp==='new'?0:1):{new:0,some:1,lots:3}[d.exp];
   mem.goal=GOALS.find(g=>g.v===d.goal).t;
   const why=say(pt?(l?'Twelve weeks gives you time for a real change.':'Four weeks is enough to learn the lifts and build a routine.'):{new:'One month is enough to find your feet.',some:'Three months gives the habit time to stick.',lots:'Twelve months costs the least per month.'}[d.exp],
    pt?(l?'Barah hafte mein asli badlav ka time milta hai.':'Chaar hafte mein lifts seekh kar routine ban jaata hai.'):{new:'Shuru karne ke liye ek mahina kaafi hai.',some:'Teen mahine mein aadat ban jaati hai.',lots:'Barah mahine ka plan mahine ke hisaab se sabse sasta hai.'}[d.exp]);
   const rest=say({low:'Two or three days a week is plenty.',mid:'Four or five days lets you train each muscle twice a week.',high:'The gym is open six days, so keep one of them light.'}[d.days],{low:'Hafte mein do ya teen din kaafi hain.',mid:'Chaar ya paanch din mein har muscle do baar train ho jaati hai.',high:'Gym chhe din khula hai, to ek din halka rakhiye.'}[d.days]);
   return{text:`${why} ${rest} ${say('Shall I book you a visit?','Visit book kar dun?')}`,
    ...chosen(p,l),next:['visit','prices','menu'].map(button)};
  }},
 visit:{back:()=>say('Now, back to your visit. ','Ab wapas aapki visit par. '),
  steps:[
   {key:'name',ask:(d,again)=>again?say("What's your name?",'Aapka naam kya hai?'):say("Come and see it first. What's your name?",'Pehle aakar dekh lijiye. Aapka naam kya hai?'),
    take:(raw,text)=>{const n=cleanName(raw);return n.replace(/[^\p{L}]/gu,'').length>1&&n.split(' ').length<5&&!/\d/.test(raw)?n:undefined},wrong:()=>say('Please type your name.','Kripya apna naam likhiye.')},
   {key:'day',ask:(d,again)=>again?say('Which day suits you?','Kaun sa din theek rahega?'):say(`Hi ${d.name.split(' ')[0]}. Which day suits you?`,`${d.name.split(' ')[0]} ji, kaun sa din theek rahega?`),pick:openDays,
    take:(raw,text)=>{const d=dayFrom(text);return d&&(d.getDay()?shifts(d).length?d:undefined:'sunday')},wrong:v=>v==='sunday'?say('The gym is closed on Sundays, please pick another day.','Sunday ko gym band rehta hai, koi aur din chuniye.'):say('Pick a day, or type one like "28 December".','Koi din chuniye, ya "28 December" jaisa likhiye.')},
   {key:'time',ask:()=>say('Morning or evening?','Subah ya shaam?'),pick:d=>shifts(d.day)},
   {key:'goal',skip:()=>mem.goal,ask:(d,again)=>again?say('What do you want most?','Aap sabse zyada kya chahte hain?'):say('Last one. What do you want most?','Aakhri sawaal. Aap sabse zyada kya chahte hain?'),pick:()=>[...GOALS.map(g=>({...g,v:g.t})),{t:'Not sure yet',v:'Not sure yet',w:'not,sure,pata,unsure'}]}],
  end:d=>{
   const lines=['Hi Alpha Fitness, I would like to visit the gym.','Name: '+d.name,'Day: '+long(d.day),'Time: '+d.time,'Goal: '+d.goal,mem.match&&'Plan: '+mem.match].filter(Boolean);
   return{text:say("Here's your visit pass. Nothing is sent until you press send in WhatsApp.",'Yeh raha aapka visit pass. Jab tak aap WhatsApp mein send nahi dabate, kuch nahi jaata.'),
    card:{k:'pass',rows:lines.slice(1).map(x=>x.split(': ')),link:{t:'Send on WhatsApp',href:wa(lines.join('\n')),then:()=>say('WhatsApp should be open with your message. Press send there.','WhatsApp aapke message ke saath khul gaya hoga. Wahan send dabaiye.')}},next:[{t:'Change something',v:'visit'},button('menu')]};
  }}
};
const start=id=>{
 if(id==='menu')return[{text:say('Pick one, or type your own question.','Inmein se chuniye, ya apna sawaal likhiye.'),next:['prices','hours','plan','visit','harsh','ladies','strength','steam','diet','offer','freeze','where','results','contact'].map(button)}];
 if(!TALK[id])return[answer(FAQ.find(f=>f.id===id),{plans:[]},'')];
 mem.talk={id,i:0,d:{}};mem.yes=null;return step();
};
const step=again=>{
 const t=mem.talk,T=TALK[t.id];
 while(T.steps[t.i]&&T.steps[t.i].skip&&T.steps[t.i].skip()){t.d[T.steps[t.i].key]=T.steps[t.i].skip();t.i++}
 const s=T.steps[t.i];
 if(!s){mem.talk=null;return[T.end(t.d)]}
 return[{text:(again?T.back():'')+s.ask(t.d,again),next:s.pick?s.pick(t.d).map(o=>({t:o.t,v:o})):[]}];
};
/* the visitor's reply while a question is open. A side question gets its answer first, then the open question again */
const turn=(raw,text,option)=>{
 const t=mem.talk,s=TALK[t.id].steps[t.i];
 if(!option&&/^(cancel|stop|exit|quit|leave it|never ?mind|menu|chhodo|chodo|rehne do|nahi chahiye|रहने दो)$/.test(text)){mem.talk=null;return[{text:say('No problem, nothing was sent. Anything else?','Koi baat nahi, kuch bheja nahi gaya. Aur kuch?'),next:MENU.map(button)}]}
 const list=s.pick?s.pick(t.d):[],o=option||choose(list,text);
 let v=o?o.v:s.take&&s.take(raw,text);
 if(!o){
  const side=match(text),asks=/\?/.test(raw)||text.split(' ').length>2&&side&&side.s>=3||s.key!=='name'&&(v===undefined);
  if(side&&asks&&!side.f.chat&&FAQ.includes(side.f)&&(s.key!=='name'||text.split(' ').length>1)){const a=answer(side.f,{...read(text),side:true},raw);mem.yes=null;return[{...a,next:[]},...step(true)]}
 }
 if(v===undefined||v==='sunday')return[{text:s.wrong?s.wrong(v):say('Please pick one of these.','Inmein se ek chuniye.'),next:list.map(x=>({t:x.t,v:x}))}];
 t.d[s.key]=v;t.i++;return step();
};

/* ---------- the button and the window ---------- */
const root=document.documentElement,phone=matchMedia('(max-width:760px)'),fine=matchMedia('(pointer:fine)'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const icon=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const ICON={
 prices:'M7 5h10M7 9.5h10M7 5h3.5a4.5 4.5 0 0 1 0 9H7l7.5 6',hours:'M12 7v5l3.5 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0',
 plan:'M2 12h3M19 12h3M5 8v8M8 5v14M16 5v14M19 8v8M8 12h8',visit:'M4 6h16v14H4zM4 10.5h16M8.5 3v4M15.5 3v4M9 15.5l2.2 2 3.8-4',
 call:'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z',
 mail:'M3 5h18v14H3zM3.5 6l8.5 7 8.5-7',insta:'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M17.5 6.5h.01',
 where:'M12 21s7-5.8 7-11a7 7 0 1 0-14 0c0 5.2 7 11 7 11zM14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0',contact:'M20 11.5a7.5 7.5 0 0 1-11 6.6L4 19.5l1.4-4.6A7.5 7.5 0 1 1 20 11.5z'};
/* the first buttons, and what they already tell */
const TILE={
 prices:['Prices',()=>`From ${rupees(PLANS[names[0]].cost[0])} a month${offerOn?`,\nup to ${best}% off`:''}`],hours:['Timings',()=>HOURS.map(span).join(',\n')],
 plan:['Find my plan',()=>'Three quick questions'],visit:['Book a visit',()=>'Pick a day and a time'],
 where:['Where it is',()=>'Pilibhit City Center'],contact:['Talk to us',()=>'Call or WhatsApp']};
/* the lion's medal. Version 1: the end of its dumbbell. Version 2: a small weight plate that turns like the one on the wall.
   Three layers, so that only the middle one moves */
const plate=G.look==='plate';
let made=0;
const medal=()=>{
 const n='ask-m'+(++made),art=(cls,body)=>`<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true">${body}</svg>`;
 const gold=`<linearGradient id="${n}g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f7e3a1"/><stop offset=".45" stop-color="#d9b24a"/><stop offset="1" stop-color="#8a6a20"/></linearGradient>`;
 const iron=(a,b,c)=>`<linearGradient id="${n}b" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".35" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
 return(plate
  ?art('ask-body',`<defs>${gold}${iron('#4b4438','#1d1a15','#0a0907')}</defs><circle cx="50" cy="50" r="49" fill="url(#${n}b)" stroke="url(#${n}g)" stroke-width="1.6"/><circle cx="50" cy="50" r="45.5" fill="#171410" stroke="#000" stroke-opacity=".6"/><circle cx="50" cy="50" r="27.5" fill="#0f0d0a"/><circle cx="50" cy="50" r="24.5" fill="url(#${n}g)"/>`)
   +art('ask-turn',`<defs><path id="${n}t" d="M50 82.5a32.5 32.5 0 1 1 .01 0"/></defs><text fill="#d9b24a" font-size="12.5" font-weight="600"><textPath href="#${n}t" textLength="202">ASK ALPHA • ASK ALPHA • </textPath></text>`)
  :art('ask-body',`<defs>${gold}${iron('#6a5f4c','#2b261e','#0b0a08')}</defs><path d="M92 50 71 86.4H29L8 50l21-36.4h42z" fill="url(#${n}g)" stroke="url(#${n}g)" stroke-width="14" stroke-linejoin="round"/><path d="M92 50 71 86.4H29L8 50l21-36.4h42z" fill="url(#${n}b)" stroke="url(#${n}b)" stroke-width="10.6" stroke-linejoin="round"/><path d="M87.5 50 68.8 82.5H31.2L12.5 50l18.7-32.5h37.6z" fill="#14110d" stroke="#14110d" stroke-width="7" stroke-linejoin="round"/>`)
   +art('ask-turn',`<circle cx="50" cy="50" r="35.5" fill="none" stroke="url(#${n}g)" stroke-width="2"/>`))
  +`<img src="assets/${plate?'logo-mark.png':'lion-gold.webp'}" alt="">`;
};
const host=el('div','ask-root '+(plate?'ask-plate':'ask-hex'));
host.innerHTML=`<button class="ask-open" type="button" aria-haspopup="dialog" aria-label="Ask Alpha, the gym's chat assistant"><span class="ask-label"><b>Ask Alpha</b>Prices, timings, plans</span><span class="ask-medal">${medal()}<span class="ask-say"><i></i><i></i><i></i></span></span></button>
<dialog class="ask-box ask-new" aria-labelledby="ask-title" tabindex="-1">
 <div class="ask-top"><div class="ask-cover"></div><span class="ask-medal">${medal()}</span><div class="ask-who"><p id="ask-title">Alpha<span>The gym's chat assistant</span></p><p class="ask-now"></p></div><button class="ask-close" type="button" aria-label="Close chat">${icon('M6 6l12 12M18 6L6 18')}</button></div>
 <div class="ask-log" role="log" aria-label="Messages" tabindex="0"></div>
 <form class="ask-form"><span class="ask-rack" aria-hidden="true"></span><label class="ask-sr" for="ask-text">Your question</label><textarea id="ask-text" rows="1" maxlength="300" placeholder="Ask in English or Hinglish" enterkeyhint="send" autocomplete="off"></textarea><button class="ask-send" type="submit" aria-label="Send">${icon('M12 19V5M6 11l6-6 6 6')}</button></form>
</dialog>`;
/* its own styles come first, so the button never shows up undressed */
const home=document.querySelector('#home'),css=el('link');css.rel='stylesheet';css.href='chat.css';css.onload=()=>{document.body.append(host);root.classList.add('has-ask');if(home&&'IntersectionObserver'in window)new IntersectionObserver(a=>host.classList.toggle('ask-wide',a[a.length-1].isIntersecting),{rootMargin:'-98% 0px 0px'}).observe(home)};document.head.append(css);
const opener=host.querySelector('.ask-open'),box=host.querySelector('.ask-box'),log=host.querySelector('.ask-log'),form=host.querySelector('.ask-form'),field=host.querySelector('#ask-text'),rack=host.querySelector('.ask-rack'),now=host.querySelector('.ask-now');
/* the newest words stay in view. A reply taller than the window starts at the question it answers */
const end=()=>{const q=[...log.querySelectorAll('.ask-you')].pop();return Math.min(log.scrollHeight-log.clientHeight,q?q.offsetTop-14:0)};
const down=()=>log.scrollTo({top:end(),behavior:calm?'auto':'smooth'});
const put=e=>{log.append(e);down();return e};
const clear=()=>log.querySelectorAll('.ask-chips,.ask-tiles').forEach(e=>e.remove());
/* the first question folds the cover away. Every question puts a plate on the bar above the text field */
const visitor=text=>{clear();box.classList.remove('ask-new');put(el('p','ask-you',text));if(rack.children.length<12)rack.append(el('i'))};

/* ---------- cards ---------- */
const link=l=>{
 const a=el('a','',l.t);a.href=l.go||l.href;
 if(!l.go&&/^https/.test(a.href)){a.target='_blank';a.rel='noopener'}
 a.addEventListener('click',()=>{if(l.run)l.run();if(l.go&&phone.matches){uncover();box.close()}if(l.then){show([{text:l.then()}]);l.then=null}});
 return a;
};
const tap=(cls,kids,b)=>{const e=el('button',cls);e.type='button';e.append(...kids);e.addEventListener('click',()=>press(b));return e};
const load=n=>{const e=el('span','ask-plates');e.innerHTML='<i></i>'.repeat(n);return e};
const cost=(n,was)=>{const e=el('span','ask-cost');e.append(el('b','',rupees(n)));if(was){const s=el('s');s.append(el('span','ask-sr','normally '),rupees(was));e.append(s)}return e};
const CARD={
 /* the price list, with a switch for the length. A plan can be pressed */
 prices:({p,l})=>{
  const c=el('div','ask-card'),tabs=el('div','ask-tabs'),rows=el('div','ask-rows');
  const draw=i=>{
   [...tabs.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
   rows.replaceChildren(...p.map(n=>{const t=el('span','ask-name');t.append(el('b','',n),PLANS[n].has);return tap('ask-row',[load(parts(n)),t,cost(...price(n,i))],{t:`${n}, ${LENGTHS[i]}`,pick:[n,i]})}));
  };
  LENGTHS.forEach((t,i)=>{const b=el('button','',t);b.type='button';b.addEventListener('click',()=>draw(i));tabs.append(b)});
  draw(l);c.append(tabs,rows);return c;
 },
 plan:({p})=>{const c=el('div','ask-card ask-grid');LENGTHS.forEach((t,i)=>c.append(tap('ask-cell',[el('span','',t),cost(...price(p,i))],{t:`${p}, ${t}`,pick:[p,i]})));return c},
 coach:()=>{const c=el('div','ask-card ask-grid');COACHING.forEach(([t,n],i)=>c.append(tap('ask-cell',[el('span','',t),cost(n),...(offerOn&&i?[el('small','',`${OFFER.weeks} extra weeks in the New Year offer`)]:[])],{t:`${COACH}, ${t}`,pick:[COACH,i]})));return c},
 offer:()=>{const c=el('div','ask-card ask-grid ask-three');OFFER.off.forEach((n,i)=>{if(n){const d=el('div','ask-cell');const b=el('b','ask-big',n+'%');b.append(el('small','','off'));d.append(b,el('span','',LENGTHS[i]));c.append(d)}});return c},
 /* the day as a bar, now marked on it, and the week under it */
 hours:()=>{
  const c=el('div','ask-card ask-hours'),d=el('div','ask-day'),at=m=>(m-300)/1080*100,[day,m]=istNow();
  HOURS.forEach(([a,b])=>{const s=el('span','',span([a,b]));s.style.left=at(a)+'%';s.style.width=at(b)-at(a)+'%';d.append(s)});
  if(day!=='Sun'&&m>300&&m<1380){const k=el('i');k.style.left=at(m)+'%';d.append(k)}
  const w=el('div','ask-week');['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].forEach(x=>w.append(el('span',(x==='Sun'?'ask-shut':'')+(x===day?' ask-today':''),x)));
  c.append(d,w);return c;
 },
 map:()=>{const a=link(LINK.map),m=document.querySelector('.map svg');a.className='ask-card ask-map';a.textContent='';if(m)a.append(m.cloneNode(true));a.append(el('span','','Get directions'));return a},
 photo:({src,alt,cap,tall})=>{const f=el('figure','ask-card ask-photo'+(tall?' ask-tall':'')),i=el('img');i.src='assets/'+src;i.alt=alt;f.append(i,el('figcaption','',cap));return f},
 results:({n=2})=>{
  const c=el('div','ask-card ask-results');
  [['member-1','107 kg','95 kg'],['member-2','64 kg','53 kg']].slice(0,n).forEach(([f,a,b])=>[['before',a],['after',b]].forEach(([w,kg])=>{const g=el('figure'),i=el('img'),src=`assets/${f}-${w}.webp`,own=document.querySelector(`img[src="${src}"]`);i.src=src;i.alt=own?own.alt:`Member ${w} training`;const k=el('figcaption');k.append(el('span','',w[0].toUpperCase()+w.slice(1)),kg);g.append(i,k);c.append(g)}));
  return c;
 },
 match:({p,l,time,n})=>{
  const pt=p===COACH,[now,was]=pt?[COACHING[l][1]]:price(p,l),c=el('div','ask-card ask-match'),t=el('p');
  t.append(el('b','',p),el('span','',time));if(was||pt&&l&&offerOn)t.append(el('small','',pt?`${OFFER.weeks} extra weeks in the New Year offer`:'New Year offer'));
  c.append(load(n),t,cost(now,was));return c;
 },
 /* the ways to reach the gym */
 contact:()=>{
  const c=el('div','ask-card'),row=(l,i,name,text)=>{const a=link(l);a.className='ask-row';a.textContent='';a.innerHTML=icon(ICON[i]);const t=el('span','ask-name');t.append(el('b','',name),text);a.append(t);c.append(a)};
  row(LINK.whatsapp,'contact','WhatsApp',main);const mark=document.querySelector('[data-wa] svg');if(mark)c.firstChild.firstChild.replaceWith(mark.cloneNode(true));
  row(LINK.call,'call','Call',main);row(LINK.call2,'call','Call','98706 30040');row(LINK.insta,'insta','Instagram','@alpha_fitness_pbt');row(LINK.email,'mail','Email','alphafitnesspbt@gmail.com');
  return c;
 },
 pass:({rows,link:l})=>{
  const c=el('div','ask-card ask-pass'),h=el('div','ask-pass-top'),d=el('dl'),i=el('img');i.src='assets/logo-mark.png';i.alt='';h.append(el('b','','Visit pass'),i);
  rows.forEach(([k,v])=>{const r=el('div');r.append(el('dt','',k),el('dd','',v));d.append(r)});
  const a=link(l);a.className='ask-main';c.append(h,d,a);return c;
 }
};

/* one reply: the words, its card, its links, then the buttons that carry on the talk */
const reply=r=>{
 put(el('p','ask-it',r.text));
 if(r.card)put(CARD[r.card.k](r.card));
 if(r.links&&r.links.length){const d=el('div','ask-links');d.append(...r.links.map(link));put(d)}
 if(r.next&&r.next.length){
  const d=el('div',r.tiles?'ask-tiles':'ask-chips');
  r.next.forEach(b=>{
   if(!r.tiles)return d.append(tap('',[b.t],b));
   const[name,fact]=TILE[b.v],e=tap('',[el('b','',name),el('small','',fact())],b);e.insertAdjacentHTML('beforeend',icon(ICON[b.v]));d.append(e);
  });
  clear();put(d);
 }
};
/* replies wait their turn, after a short pause while plates load on the bar */
let queue=Promise.resolve();
const show=list=>list.forEach(r=>{queue=queue.then(async()=>{
 const w=el('p','ask-wait');w.setAttribute('aria-hidden','true');w.innerHTML='<i></i><i></i><i></i>';put(w);
 await new Promise(f=>setTimeout(f,calm?120:Math.min(1100,450+r.text.length*2)));
 w.remove();reply(r);
})});
const press=b=>{visitor(b.t);show(b.pick?picked(...b.pick):typeof b.v==='object'?turn(b.t,norm(b.t),b.v):b.v.startsWith('say:')?think(b.v.slice(4)):start(b.v));if(fine.matches)field.focus()};
const send=()=>{const t=field.value.trim();field.value='';field.style.height='';if(!t)return;visitor(t);show(think(t))};
/* typing on a phone needs the room of the cover */
field.addEventListener('focus',()=>{if(phone.matches&&!fine.matches)box.classList.remove('ask-new')});
form.addEventListener('submit',e=>{e.preventDefault();send()});
field.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();send()}});
field.addEventListener('input',()=>{field.style.height='';field.style.height=Math.min(field.scrollHeight,120)+'px'});

/* on a phone the chat fills the screen and makes room for the keyboard */
const view=window.visualViewport;
const fit=()=>{const on=view&&box.open&&phone.matches&&view.scale<1.05;box.style.height=on?view.height+'px':'';box.style.top=on?view.offsetTop+'px':'';};
/* when the cover folds or the keyboard opens, the newest words stay in view */
if('ResizeObserver'in window)new ResizeObserver(()=>{log.scrollTop=end()}).observe(log);
if(view)['resize','scroll'].forEach(k=>view.addEventListener(k,fit));
const tip=el('button','ask-tip','Questions about the gym? Ask me');tip.type='button';
/* while the chat fills a phone, the page behind it stays put and its 3D scene rests */
const uncover=()=>{root.classList.remove('ask-full');dispatchEvent(new Event('ask-closed'))};
const open=()=>{
 const s=status(),m=istNow()[1],cover=host.querySelector('.ask-cover');
 /* "Closed now, opens on Monday at 6 AM" is too long for the top of the chat: "Closed until Monday, 6 AM" */
 now.textContent=s[1].replace('now, opens','until').replace(/until (at|on) /,'until ').replace(' at ',', ');now.classList.toggle('on',s[0]);
 if(!cover.firstChild){const i=el('img');i.src='assets/gym-outside.webp';i.alt='';cover.append(i)}
 tip.remove();opener.hidden=true;
 if(phone.matches){box.showModal();root.classList.add('ask-full')}else box.show();
 fit();
 if(!log.children.length)show([{text:`${m<240||m>1320?'Hi':m<720?'Good morning':m<1020?'Good afternoon':'Good evening'}, I'm Alpha. What would you like to know about the gym?`,next:MENU.map(button),tiles:true}]);
 (fine.matches?field:box).focus({preventScroll:true});
};
opener.addEventListener('click',open);tip.addEventListener('click',open);
host.querySelector('.ask-close').addEventListener('click',()=>box.close());
box.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();box.close()}});
/* the keyboard gets its place back on the button. Its gold ring stays away after a click or a tap */
let byKey=false;
addEventListener('pointerdown',()=>{byKey=false},true);addEventListener('keydown',()=>{byKey=true;opener.classList.remove('ask-quiet')},true);
box.addEventListener('close',()=>{uncover();fit();opener.hidden=false;opener.classList.toggle('ask-quiet',!byKey);opener.focus({preventScroll:true})});
/* a small hello, once a visit */
let met=true;try{met=sessionStorage.getItem('ask-tip')}catch(e){}
if(!met)setTimeout(()=>{if(box.open||!phone.matches&&home&&home.getBoundingClientRect().bottom>=innerHeight*.98)return;try{sessionStorage.setItem('ask-tip','1')}catch(e){}host.append(tip);setTimeout(()=>tip.remove(),9000)},8000);
})();
