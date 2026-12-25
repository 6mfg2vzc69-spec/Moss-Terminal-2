// Your programme: exercises, weekly weights, phases and RPE. Edit here.
// A. DATA — EXERCISES
//    X(id, full name, short name, tag, repsLow, repsHigh, startKg, restSeconds, swapExercise, cue)
//    EX.A = Workout A (squat, bench, row, face pull, leg curl, hammer curl)
//    EX.B = Workout B (deadlift, OHP, pulldown, leg press, pushdown, dead bug)
//    Compound lifts (sq, bn, dl, oh) take weights from TG below; the others use
//    startKg (reduced ~10% on deload weeks).
const X=(id,name,short,tag,lo,hi,kg,rest,alt,cue)=>({id,name,short,tag,lo,hi,kg,rest,alt,cue});
const EX={A:[X("sq","Barbell Back Squat","Back Squat","LOWER",5,7,50,180,"Hack Squat / Leg Press","Brace hard to parallel"),
X("bn","Barbell Bench Press","Bench Press","UPPER",5,7,50,180,"DB Press (45° tuck)","Tuck elbows around 45°"),
X("rw","Chest-Supported Row","Supported Row","PULL",6,8,35,150,"Seated Cable Row","Pause one second at the top; straps"),
X("fp","Cable Rope Face Pulls","Face Pull","SHOULDERS",12,15,10,90,"Band Pull-Aparts","Pull to forehead, thumbs back"),
X("lc","Seated Leg Curl","Leg Curl","LOWER",10,12,30,90,"Lying Leg Curl","Controlled stretch, no snap"),
X("hc","Cable Rope Hammer Curls","Hammer Curl","ARMS",10,12,15,90,"DB Hammer Curl","Neutral grip")],
B:[X("dl","Barbell Deadlift","Deadlift","PULL",5,5,95,210,"Trap Bar Deadlift / RDL","Double-overhand with straps"),
X("oh","Barbell Overhead Press","Overhead Press","UPPER",5,7,30,180,"Landmine Press","Ribs braced, forearms vertical"),
X("lp","Neutral-Grip Lat Pulldown","Lat Pulldown","PULL",8,10,45,120,"Assisted Pull-Up","Parallel grip to upper chest"),
X("ls","Leg Press","Leg Press","LOWER",8,10,80,120,"Goblet Squat","Two-second descent"),
X("pd","Cable Rope Pushdowns","Pushdown","ARMS",10,12,15,90,"V-Bar Pushdown","Elbows pinned at ribs"),
X("db","Dead Bug","Dead Bug","CORE",10,12,0,60,"Forearm Plank","Slow reach, lower back flat")]};
const TG={sq:[50,50,52.5,55,57.5,47.5,60,62.5,65,67.5,70,60],bn:[50,50,52.5,52.5,55,47.5,57.5,57.5,60,62.5,62.5,55],dl:[95,95,97.5,100,105,87.5,107.5,110,112.5,115,120,100],oh:[30,30,32.5,32.5,35,30,35,37.5,37.5,40,40,35]};
const PH=["ON-RAMP","ON-RAMP","BUILD I","BUILD I","BUILD I","DELOAD","BUILD II","BUILD II","BUILD II","BUILD II","BUILD II","DELOAD"];
const RPE=["6.5","7","7–8","7–8","7–8","4–5 RIR","7.5","7.5–8","8","8","8","4–5 RIR"];
