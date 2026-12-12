const today = document.getElementById("today");
today.textContent = new Intl.DateTimeFormat("en-IN", {weekday:"long",day:"numeric",month:"short",year:"numeric"}).format(new Date());

const taskForm=document.getElementById("taskForm"),taskInput=document.getElementById("taskInput"),taskList=document.getElementById("taskList");
function updateTaskCount(){document.getElementById("taskCount").textContent=String([...taskList.querySelectorAll('input[type="checkbox"]')].filter(x=>!x.checked).length).padStart(2,"0");}
taskList.addEventListener("change",e=>{if(e.target.matches('input[type="checkbox"]')){e.target.closest("li").classList.toggle("done",e.target.checked);updateTaskCount();}});
taskForm.addEventListener("submit",e=>{e.preventDefault();const value=taskInput.value.trim();if(!value)return;const li=document.createElement("li"),label=document.createElement("label"),box=document.createElement("input"),span=document.createElement("span"),small=document.createElement("small");box.type="checkbox";span.textContent=value;small.textContent="Added";label.append(box,span);li.append(label,small);taskList.append(li);taskInput.value="";updateTaskCount();});updateTaskCount();

const Q=(q,a,c)=>({q,a,c});
const activities={
 web:{title:"Web Development Challenge",questions:[
 Q("Which statement about semantic HTML is most accurate?",["It only changes font styling","It gives content meaningful structure and meaning","It automatically secures a website","It replaces CSS"],1),
 Q("What is the main purpose of the CSS box model?",["To describe content, padding, border and margin","To arrange JavaScript variables","To encrypt page data","To define database tables"],0),
 Q("Which selector has the highest specificity among these?",[".menu","#menu","nav","*"],1),
 Q("What does the CSS property `box-sizing: border-box` do?",["Hides the border","Includes padding and border in the declared width and height","Adds a shadow","Changes the display to flex"],1),
 Q("Which JavaScript declaration creates a block-scoped variable that can be reassigned?",["var","let","const","static"],1),
 Q("What is the result of `typeof null` in JavaScript?",["null","undefined","object","boolean"],2),
 Q("Which array method creates a new array by transforming each element?",["forEach()","map()","pop()","findIndex()"],1),
 Q("What does `===` check in JavaScript?",["Value only after conversion","Assignment","Value and type without coercion","Whether two variables are both strings"],2),
 Q("What is event bubbling?",["An event travels from the target element toward its ancestors","A page reloads repeatedly","CSS animations overlap","A form submits twice"],0),
 Q("Which method safely converts a JSON string into a JavaScript value?",["JSON.stringify()","JSON.parse()","Object.toJSON()","parseHTML()"],1),
 Q("What does `event.preventDefault()` commonly do in a form submit handler?",["Stops the browser's default submission action","Deletes the form","Stops all JavaScript","Clears every input"],0),
 Q("Which HTTP status code means a request succeeded?",["301","400","200","500"],2),
 Q("Which HTTP method is conventionally used to retrieve a resource?",["POST","GET","PATCH","DELETE"],1),
 Q("What is the purpose of the `alt` attribute on an informative image?",["To resize the image","To provide text alternative for accessibility","To make it load faster","To add a hyperlink"],1),
 Q("Which CSS layout system is designed primarily for one-dimensional rows or columns?",["Flexbox","Table layout only","Float layout","Position fixed"],0),
 Q("What does responsive web design aim to achieve?",["A layout that adapts to different screen sizes","A site that only works on phones","A fixed 1200px layout","Automatic translation"],0),
 Q("Why should user input be validated on the server as well as the browser?",["Browser validation can be bypassed","It makes HTML shorter","It removes the need for HTTPS","It guarantees zero bugs"],0),
 Q("What is a primary benefit of using `addEventListener`?",["It attaches event handling without overwriting other handlers","It automatically stores data in a database","It compiles CSS","It blocks all user actions"],0),
 Q("Which practice helps prevent cross-site scripting (XSS)?",["Insert untrusted input with `innerHTML`","Render untrusted text safely and sanitize where appropriate","Disable all browser updates","Put passwords in URLs"],1),
 Q("What does the `defer` attribute on an external script generally do?",["Runs the script before HTML parsing starts","Downloads the script while parsing and executes after parsing, in order","Repeats the script every second","Makes the script a CSS file"],1)
 ]},
 career:{title:"Placement Readiness Challenge",questions:[
 Q("A project has 5 tasks requiring 2, 3, 4, 5 and 6 days. If done sequentially, how long will it take?",["18 days","20 days","15 days","12 days"],0),
 Q("A product marked ₹1,500 is discounted by 20%. What is its sale price?",["₹1,100","₹1,200","₹1,250","₹1,300"],1),
 Q("A train travels 180 km in 2.5 hours. What is its average speed?",["60 km/h","65 km/h","72 km/h","75 km/h"],2),
 Q("The average of 12, 18, 20 and 30 is:",["18","19","20","21"],2),
 Q("If 6 workers complete a job in 12 days at the same rate, how many days would 8 workers take?",["8","9","10","16"],1),
 Q("Choose the word closest in meaning to 'concise'.",["Brief","Confusing","Detailed","Uncertain"],0),
 Q("Choose the grammatically correct sentence.",["Each of the students have a laptop.","Each of the students has a laptop.","Each students has a laptop.","Each of students have laptop."],1),
 Q("Find the next number: 3, 8, 15, 24, 35, __",["44","46","48","50"],2),
 Q("If all developers are problem-solvers and Mira is a developer, what follows logically?",["Mira is a problem-solver","All problem-solvers are developers","Mira is a manager","No conclusion is possible"],0),
 Q("In a group of 40 candidates, 25% are selected. How many are selected?",["8","10","12","15"],1),
 Q("What is the best first step when answering a behavioural interview question?",["Give an unrelated story","Identify a relevant real example","Blame a teammate","Avoid describing your role"],1),
 Q("In the STAR interview method, what does 'A' stand for?",["Assessment","Action","Aim","Answer"],1),
 Q("Which resume statement is strongest?",["Worked on coding","Developed a library management app using Java and MySQL","Good at everything","Need a job urgently"],1),
 Q("You notice an error in a team deliverable just before submission. What is the best response?",["Hide it","Inform the team and help correct it","Blame the newest member","Submit without checking"],1),
 Q("What is the time complexity of binary search on a sorted array?",["O(n)","O(log n)","O(n²)","O(1) always"],1),
 Q("Which data structure follows LIFO order?",["Queue","Stack","Tree","Graph"],1),
 Q("Which SQL clause filters grouped results after aggregation?",["WHERE","ORDER BY","HAVING","DISTINCT"],2),
 Q("Which is the most appropriate way to handle a question you do not know in an interview?",["Invent an answer confidently","Explain what you know and how you would find the answer","Stay silent","Change the topic"],1),
 Q("A team has differing technical opinions. What is the most constructive approach?",["Choose the loudest person's idea","Compare options against requirements and evidence","Stop the project","Avoid discussion"],1),
 Q("What should you do after a technical interview?",["Send repeated messages every hour","Send a brief, professional thank-you if appropriate","Post confidential questions online","Contact the interviewer privately on personal accounts"],1)
 ]},
 digital:{title:"Digital Safety & Awareness Challenge",questions:[
 Q("What is phishing?",["A method of compressing files","A deceptive attempt to obtain sensitive information","A computer cooling technique","A type of backup"],1),
 Q("Why is reusing the same password across websites risky?",["It slows the browser","One breached account can expose other accounts","It increases screen brightness","It prevents software updates"],1),
 Q("What does HTTPS indicate?",["The site is guaranteed honest","The connection is encrypted using TLS","The website has no malware","The user is anonymous"],1),
 Q("What is multi-factor authentication?",["Using multiple browsers","Using two or more different types of verification","Changing a username often","Sharing an account"],1),
 Q("You receive an unexpected OTP. What should you do?",["Share it with the caller","Do not share it; check account security through the official app/site","Reply with your password","Post it in a group"],1),
 Q("Which backup approach offers stronger resilience?",["Only one copy on the same laptop","Multiple copies, including one separate/offline or cloud copy","No backup if antivirus is installed","Keep the only copy in Downloads"],1),
 Q("What is ransomware?",["Software that encrypts or locks data and demands payment","A safe file compression format","A password manager","A network cable standard"],0),
 Q("What is the principle of least privilege?",["Give every user administrator access","Give users only the access needed for their tasks","Disable all accounts","Share one admin account"],1),
 Q("What is a software vulnerability?",["A weakness that could be exploited","A type of monitor","A verified backup","A browser bookmark"],0),
 Q("Why are software updates important?",["They may fix bugs and security vulnerabilities","They always increase battery life","They make passwords public","They remove the need for backups"],0),
 Q("Which is safer when using public Wi-Fi?",["Access sensitive accounts without checking the network","Use trusted HTTPS services and avoid sensitive actions on unknown networks","Turn off device security","Share files with everyone nearby"],1),
 Q("What is social engineering?",["Manipulating people into revealing information or taking unsafe actions","Designing social media graphics","Building a computer network","Compressing images"],0),
 Q("What should you do before granting an app permissions?",["Allow every permission automatically","Check whether each permission is necessary for the app's function","Disable the phone lock","Share your OTP"],1),
 Q("What is a digital footprint?",["The physical size of a phone","The trail of information and activity left online","A type of malware","A Wi-Fi password"],1),
 Q("Which action helps protect personal data on a shared computer?",["Save passwords in the browser for everyone","Sign out and avoid saving credentials","Leave accounts open","Disable the screen lock"],1),
 Q("What is end-to-end encryption intended to do?",["Allow only communicating endpoints to read message content","Make messages searchable by everyone","Remove all metadata in every case","Guarantee the sender's identity"],0),
 Q("A website asks for your bank PIN to receive a prize. What is the safest response?",["Enter the PIN","Refuse and report the suspicious request","Send the PIN to customer support in chat","Try a different PIN"],1),
 Q("Why should important files be backed up and periodically tested?",["To confirm backups can actually be restored","To make files public","To remove file permissions","To avoid using passwords"],0),
 Q("What is the safest way to install mobile apps?",["From unknown links","From official app stores or verified publisher sources","From random pop-up ads","From forwarded APK files"],1),
 Q("What should you do if you suspect your account has been compromised?",["Ignore it","Use the official service to change credentials, secure sessions and enable MFA","Share your password with friends","Delete all messages only"],1)
 ]}
};

let currentKey=null,questionIndex=0,answers=[],student={name:"",roll:""};
const quizPanel=document.getElementById("quizPanel"),questionArea=document.getElementById("questionArea"),quizForm=document.getElementById("quizForm"),resultBox=document.getElementById("quizResult");
const completed=new Set();
document.querySelectorAll("[data-activity]").forEach(button=>button.addEventListener("click",()=>{
 const name=prompt("Enter your full name for the certificate:");if(!name||!name.trim()){alert("Please enter your name to start.");return;}
 const roll=prompt("Enter your college roll number:");if(!roll||!roll.trim()){alert("Please enter your roll number to start.");return;}
 student={name:name.trim().slice(0,70),roll:roll.trim().slice(0,30)};
 currentKey=button.dataset.activity;questionIndex=0;answers=[];resultBox.hidden=true;quizForm.hidden=false;quizPanel.hidden=false;renderQuestion();quizPanel.scrollIntoView({behavior:"smooth",block:"start"});
}));
function renderQuestion(){
 const item=activities[currentKey],q=item.questions[questionIndex];
 document.getElementById("quizTitle").textContent=item.title;
 document.getElementById("questionProgress").textContent=`Question ${questionIndex+1} of 20`;
 document.getElementById("progressPercent").textContent=`${Math.round((questionIndex+1)/20*100)}%`;
 document.getElementById("quizProgressBar").style.width=`${(questionIndex+1)/20*100}%`;
 questionArea.innerHTML="";const box=document.createElement("div");box.className="question";
 const heading=document.createElement("h3");heading.textContent=q.q;box.append(heading);
 q.a.forEach((choice,i)=>{const label=document.createElement("label");label.className="answer-option";const radio=document.createElement("input");radio.type="radio";radio.name="answer";radio.value=i;radio.required=true;const span=document.createElement("span");span.textContent=choice;label.append(radio,span);box.append(label);});
 questionArea.append(box);
}
quizForm.addEventListener("submit",e=>{e.preventDefault();const selected=quizForm.querySelector('input[name="answer"]:checked');if(!selected)return;answers.push(Number(selected.value));if(questionIndex<19){questionIndex++;renderQuestion();}else showResult();});
function showResult(){
 const item=activities[currentKey],score=answers.reduce((sum,a,i)=>sum+(a===item.questions[i].c?1:0),0),passed=score>=16;
 quizForm.hidden=true;resultBox.hidden=false;resultBox.className=`quiz-result ${passed?"success":"fail"}`;
 resultBox.textContent=`${student.name}, you scored ${score}/20 (${Math.round(score/20*100)}%). ${passed?"Congratulations! You passed with the required 80%.":"You need at least 16/20 (80%) to pass. Review the topic and try again."}`;
 if(passed){
  completed.add(currentKey);document.getElementById("activityCount").textContent=String(completed.size).padStart(2,"0");document.getElementById("certificateCount").textContent=String(completed.size).padStart(2,"0");
  const btn=document.createElement("button");btn.className="button certificate-button";btn.textContent="Download completion certificate";btn.addEventListener("click",()=>downloadCertificate(item.title,score));resultBox.append(btn);
 }else{const retry=document.createElement("button");retry.className="button certificate-button";retry.textContent="Retake 20-question quiz";retry.addEventListener("click",()=>{questionIndex=0;answers=[];resultBox.hidden=true;quizForm.hidden=false;renderQuestion();});resultBox.append(retry);}
}
document.getElementById("closeQuiz").addEventListener("click",()=>quizPanel.hidden=true);
function downloadCertificate(activity,score){
 const id="CP-"+new Date().toISOString().slice(0,10).replaceAll("-","")+"-"+cryptoRandom();
 const canvas=document.createElement("canvas");canvas.width=1600;canvas.height=1120;const c=canvas.getContext("2d");
 c.fillStyle="#fbfaf5";c.fillRect(0,0,1600,1120);c.strokeStyle="#243d78";c.lineWidth=20;c.strokeRect(35,35,1530,1050);c.strokeStyle="#bd9a4e";c.lineWidth=4;c.strokeRect(62,62,1476,996);
 c.textAlign="center";c.fillStyle="#243d78";c.font="bold 38px Georgia";c.fillText("VISWAM ENGINEERING COLLEGE",800,190);
 c.fillStyle="#7b8292";c.font="22px Arial";c.fillText("CAMPUSPULSE  |  CERTIFICATE OF COMPLETION",800,245);
 c.fillStyle="#b08b3f";c.font="bold 86px Georgia";c.fillText("Certificate",800,405);
 c.fillStyle="#243d78";c.font="34px Georgia";c.fillText("of Achievement",800,465);
 c.fillStyle="#626b7c";c.font="26px Arial";c.fillText("This certificate is presented to",800,570);
 c.fillStyle="#17213d";c.font="bold italic 62px Georgia";c.fillText(student.name,800,660);
 c.fillStyle="#626b7c";c.font="24px Arial";c.fillText("College Roll Number: "+student.roll,800,710);
 c.fillText("for successfully completing the CampusPulse activity",800,770);
 c.fillStyle="#243d78";c.font="bold 31px Arial";c.fillText(activity,800,825);
 c.fillStyle="#626b7c";c.font="22px Arial";c.fillText(`Assessment score: ${score}/20 (${score*5}%)  |  Date: ${new Date().toLocaleDateString("en-IN")}`,800,885);
 c.strokeStyle="#bd9a4e";c.lineWidth=2;c.beginPath();c.moveTo(560,950);c.lineTo(1040,950);c.stroke();
 c.fillStyle="#626b7c";c.font="18px Arial";c.fillText("Certificate ID: "+id,800,985);
 c.font="17px Arial";c.fillText("Issued by CampusPulse (automatically generated; not an official college credential)",800,1020);
 const link=document.createElement("a");link.download="CampusPulse-Certificate-"+id+".png";link.href=canvas.toDataURL("image/png");link.click();
}
function cryptoRandom(){if(window.crypto&&crypto.getRandomValues){const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0].toString(36).toUpperCase().slice(0,7);}return Math.random().toString(36).slice(2,9).toUpperCase();}
