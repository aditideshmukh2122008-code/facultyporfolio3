var P=[["home","Home"],["about","About"],["experience","Experience"],["research","Research"],["seminars","Seminars"],["certificates","Certificates"],["awards","Awards"],["contact","Contact"]];
var D={
experience:{t:"Experience",i:"Teaching and academic roles, most recent first.",r:[
["2021 – Present","Associate Professor","Department of Computer Science, Riverside College","Teaches advanced algorithms and data science. Coordinates the final-year project programme.","Full time"],
["2018 – 2021","Assistant Professor","Department of Computer Science, Riverside College","Designed two new elective courses and mentored 40+ student projects.","Full time"],
["2015 – 2018","Lecturer","Northbridge Institute of Technology","Taught programming fundamentals and database systems to first and second-year students.","Full time"],
["2013 – 2015","Research Assistant","Applied Computing Lab, Northbridge University","Worked on machine learning research funded by a national science grant.","Research"]]},
research:{t:"Research",i:"Journal papers, conference papers and funded projects.",r:[
["2025","Adaptive Learning Paths for Undergraduate Programming","Journal of Computing Education, Vol. 18","Studies how adaptive exercises change learning outcomes in large classes.","Journal"],
["2024","Low-Cost Sensors for Campus Air Quality","IEEE Conference on Smart Systems","Presents a sensor network built by students and deployed across the campus.","Conference"],
["2023","Explainable Models for Student Retention","Educational Data Mining Review","Compares interpretable models for early-warning systems.","Journal"],
["2022 – 2024","Digital Skills for Rural Schools","Funded project, State Education Board","Principal investigator on a 25,000 grant. Trained 120 teachers.","Grant"]]},
seminars:{t:"Seminars",i:"Talks, workshops and conferences attended or hosted.",r:[
["Nov 2025","Invited Talk: AI in the Classroom","National Education Summit, New York","Keynote speaker for 400 attendees.","Speaker"],
["Aug 2025","Workshop on Research Writing","Riverside College","Two-day workshop for 60 postgraduate students.","Organiser"],
["Mar 2024","Panel: Future of Computing Curricula","Northbridge Institute of Technology","Panel member with four industry leaders.","Panelist"],
["Jan 2023","International Conference on Data Science","Boston, USA","Presented a paper and chaired one session.","Presenter"]]}
};
var C=[["2025","Certified Higher Education Teacher","Global Teaching Council"],["2024","Advanced Machine Learning Specialisation","Coursera / Stanford Online"],["2023","Online Pedagogy and Course Design","Open Learning Institute"],["2022","Research Methodology Certificate","National Research Academy"],["2021","Cloud Computing Fundamentals","Cloud Academy"],["2019","Academic Leadership Programme","State Higher Education Board"]];
var A=[["2025","Best Teacher Award","Riverside College","Chosen by student vote across all departments."],["2024","Excellence in Research","State Science Council","For the sensor network project."],["2022","Outstanding Mentor","Alumni Association","Recognised for student project guidance."],["2020","Young Faculty Fellowship","National Education Board","Awarded to five faculty members nationwide."]];
function row(r){return '<div class="row"><div class="y">'+r[0]+'</div><div><h3>'+r[1]+'</h3><p class="s">'+r[2]+'</p><p>'+r[3]+'</p></div><span class="tag">'+r[4]+'</span></div>'}
function head(t,i){return '<div class="ph"><div class="wrap" style="padding:0"><span class="kick">'+t.toUpperCase()+'</span><h2>'+t+'</h2><p>'+i+'</p></div></div>'}
function list(k){var d=D[k];return head(d.t,d.i)+'<div class="wrap rows" style="max-width:1180px">'+d.r.map(row).join('')+'</div>'}
var V={
home:function(){var d={about:"Background, education and teaching philosophy.",experience:"Roles held at colleges and institutes.",research:"Papers, projects and grants.",seminars:"Talks and workshops delivered.",certificates:"Qualifications and training.",awards:"Honours received."};
return '<section class="hero"><div class="wrap"><h1 class="big">PORTFOLIO</h1><div class="hgrid"><div><span class="kick">COLLEGE FACULTY</span><h2>Associate Professor<br>of Computer Science</h2><p>I teach, mentor and research so that students leave with skills, curiosity and confidence.</p><div class="nm">Dr. Alyssa<br>Marlowe</div></div><div class="portrait" role="img" aria-label="Portrait placeholder"><span>AM</span></div></div></div></section>'
+'<section class="dark"><div class="wrap"><span class="kick">AT A GLANCE</span><div class="stats"><div><b>12</b><small>Years teaching</small></div><div><b>28</b><small>Publications</small></div><div><b>35</b><small>Seminars</small></div><div><b>9</b><small>Awards</small></div></div></div></section>'
+'<div class="wrap"><div class="tiles">'+P.slice(1,7).map(function(p){return '<a class="tile" href="#'+p[0]+'"><h3>'+p[1]+'</h3><p>'+d[p[0]]+'</p></a>'}).join('')+'</div>'
+'<div class="quote"><q>Good teaching is not just how a subject is explained. It is how students learn to think.</q><cite>Dr. Alyssa Marlowe</cite></div></div>'},
about:function(){return head("About","Who I am, how I teach and what I study.")+'<div class="wrap two" style="max-width:1180px"><div><h3>Teaching philosophy</h3><p>I believe every classroom should make students curious first and competent second. I use real problems, short feedback loops and open discussion to build understanding that lasts beyond the exam.</p><p>Outside class I mentor student teams, supervise projects and help first-generation students find their footing.</p></div><div><h3>Education</h3><ul><li>Ph.D. in Computer Science<small>Northbridge University, 2015</small></li><li>M.Tech in Software Engineering<small>State Technical University, 2011</small></li><li>B.Sc. in Computer Science<small>Riverside College, 2009</small></li></ul><h3 style="margin-top:28px">Subjects taught</h3><ul><li>Design and Analysis of Algorithms</li><li>Data Science and Machine Learning</li><li>Database Management Systems</li></ul></div></div>'},
experience:function(){return list("experience")},
research:function(){return list("research")},
seminars:function(){return list("seminars")},
certificates:function(){return head("Certificates","Qualifications and professional training.")+'<div class="wrap cards" style="max-width:1180px">'+C.map(function(c){return '<div class="cert"><div class="in"><span class="k">'+c[0]+'</span><h3>'+c[1]+'</h3><p>'+c[2]+'</p></div></div>'}).join('')+'</div>'},
awards:function(){return head("Awards","Recognition for teaching, research and service.")+'<div class="wrap rows" style="max-width:1180px">'+A.map(function(a){return row([a[0],a[1],a[2],a[3],"Award"])}).join('')+'</div>'},
contact:function(){return head("Contact","Students, colleagues and event organisers are welcome to get in touch.")+'<div class="wrap two" style="max-width:1180px"><div><h3>Office</h3><ul><li>a.marlowe@college.edu</li><li>+1 (555) 123-4567</li><li>Room 214, Science Block, Riverside College</li><li>Office hours<small>Mon and Wed, 2:00 to 4:00 pm</small></li></ul></div><div class="cf"><input id="n" placeholder="Your name" aria-label="Your name"><input id="e" placeholder="Email address" aria-label="Email address"><textarea id="m" rows="5" placeholder="Message" aria-label="Message"></textarea><button id="s">SEND MESSAGE</button><div id="r"></div></div></div>'}
};
var nav=document.getElementById("nav"),app=document.getElementById("app");
nav.innerHTML=P.map(function(p){return '<a href="#'+p[0]+'" data-p="'+p[0]+'">'+p[1]+'</a>'}).join('');
document.getElementById("menu").onclick=function(){nav.classList.toggle("open")};
function go(){var h=location.hash.slice(1);if(!V[h])h="home";app.innerHTML=V[h]();nav.classList.remove("open");[].forEach.call(nav.children,function(a){a.classList.toggle("on",a.dataset.p===h)});window.scrollTo(0,0);document.title=(h==="home"?"":P.filter(function(p){return p[0]===h})[0][1]+" | ")+"Dr. Alyssa Marlowe";
var s=document.getElementById("s");if(s)s.onclick=function(){document.getElementById("r").innerHTML='<span class="ok">Thank you. This demo form does not send messages yet.</span>'}}
window.addEventListener("hashchange",go);go();
