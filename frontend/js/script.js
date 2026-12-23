console.log("INFOLENS AI Loaded Successfully!");
const data = {

Education:{

title:"🎓 Education",

description:"Discover scholarships, entrance exams, universities and online learning resources.",

cards:[

{
icon:"fa-graduation-cap",
title:"Scholarships",
text:"Verified scholarship opportunities."
},

{
icon:"fa-book-open",
title:"Entrance Exams",
text:"Official exam notifications."
},

{
icon:"fa-school",
title:"Universities",
text:"Trusted university announcements."
},

{
icon:"fa-laptop-code",
title:"Online Learning",
text:"Verified online courses."
}

]

},

"Health & Fitness":{

title:"❤️ Health & Fitness",

description:"Latest verified health and wellness information.",

cards:[

{
icon:"fa-heart-pulse",
title:"Nutrition",
text:"Healthy diet information."
},

{
icon:"fa-dumbbell",
title:"Fitness",
text:"Workout and exercise tips."
},

{
icon:"fa-brain",
title:"Mental Health",
text:"Mental wellness resources."
},

{
icon:"fa-user-doctor",
title:"Medical Updates",
text:"Trusted medical news."
}

]

},

Technology:{

title:"💻 Technology",

description:"Explore AI, software and emerging technologies.",

cards:[

{
icon:"fa-robot",
title:"Artificial Intelligence",
text:"Latest AI developments."
},

{
icon:"fa-shield-halved",
title:"Cyber Security",
text:"Security alerts and protection."
},

{
icon:"fa-code",
title:"Software Development",
text:"Programming trends."
},

{
icon:"fa-microchip",
title:"Innovation",
text:"Latest gadgets and technology."
}

]

},

"Jobs & Careers":{

title:"💼 Jobs & Careers",

description:"Verified job notifications and career guidance.",

cards:[

{
icon:"fa-briefcase",
title:"Government Jobs",
text:"Latest govt jobs."
},

{
icon:"fa-building",
title:"Private Jobs",
text:"Private sector openings."
},

{
icon:"fa-user-tie",
title:"Career Guidance",
text:"Career planning resources."
},

{
icon:"fa-certificate",
title:"Skill Development",
text:"Certification programs."
}

]

},

Finance:{

title:"💰 Finance",

description:"Personal finance and investment updates.",

cards:[

{
icon:"fa-wallet",
title:"Banking",
text:"Latest banking news."
},

{
icon:"fa-chart-line",
title:"Investments",
text:"Investment opportunities."
},

{
icon:"fa-coins",
title:"Savings",
text:"Money management tips."
},

{
icon:"fa-bitcoin",
title:"Cryptocurrency",
text:"Crypto market updates."
}

]

},

"Government Services":{

title:"🏛 Government Services",

description:"Government schemes and citizen services.",

cards:[

{
icon:"fa-landmark",
title:"Schemes",
text:"Government welfare schemes."
},

{
icon:"fa-id-card",
title:"Documents",
text:"Official documentation."
},

{
icon:"fa-globe",
title:"Digital Services",
text:"Online government portals."
},

{
icon:"fa-users",
title:"Citizen Support",
text:"Public service information."
}

]

},

"Law & Legal":{

title:"⚖️ Law & Legal",

description:"Legal awareness and rights.",

cards:[

{
icon:"fa-scale-balanced",
title:"Consumer Rights",
text:"Know your rights."
},

{
icon:"fa-gavel",
title:"Court Updates",
text:"Latest legal updates."
},

{
icon:"fa-shield",
title:"Cyber Laws",
text:"Online safety laws."
},

{
icon:"fa-book",
title:"Legal Awareness",
text:"Legal education."
}

]

},

Agriculture:{

title:"🌾 Agriculture",

description:"Agriculture and farming information.",

cards:[

{
icon:"fa-seedling",
title:"Farming",
text:"Modern farming techniques."
},

{
icon:"fa-cloud-sun-rain",
title:"Weather",
text:"Weather updates."
},

{
icon:"fa-tractor",
title:"Equipment",
text:"Farm machinery."
},

{
icon:"fa-leaf",
title:"Crop Updates",
text:"Crop information."
}

]

},

"Business & Stock Market":{

title:"📈 Business & Stock Market",

description:"Business and financial market news.",

cards:[

{
icon:"fa-chart-simple",
title:"Stock Market",
text:"Market updates."
},

{
icon:"fa-building-columns",
title:"Economy",
text:"Economic news."
},

{
icon:"fa-rocket",
title:"Startups",
text:"Startup ecosystem."
},

{
icon:"fa-sack-dollar",
title:"Business",
text:"Business insights."
}

]

},

Sports:{

title:"⚽ Sports",

description:"Latest sports updates.",

cards:[

{
icon:"fa-baseball-bat-ball",
title:"Cricket",
text:"Cricket news."
},

{
icon:"fa-futbol",
title:"Football",
text:"Football updates."
},

{
icon:"fa-medal",
title:"Olympics",
text:"Olympic events."
},

{
icon:"fa-trophy",
title:"Championships",
text:"Tournament updates."
}

]

},

"News & Current Affairs":{

title:"📰 News & Current Affairs",

description:"Latest national and international news.",

cards:[

{
icon:"fa-newspaper",
title:"Breaking News",
text:"Latest headlines."
},

{
icon:"fa-earth-asia",
title:"World News",
text:"International updates."
},

{
icon:"fa-flag",
title:"National News",
text:"Country news."
},

{
icon:"fa-bullhorn",
title:"Current Affairs",
text:"Daily updates."
}

]

},

"Entertainment & Gaming":{

title:"🎮 Entertainment & Gaming",

description:"Movies, music and gaming news.",

cards:[

{
icon:"fa-film",
title:"Movies",
text:"Latest movie releases."
},

{
icon:"fa-music",
title:"Music",
text:"Trending songs."
},

{
icon:"fa-gamepad",
title:"Gaming",
text:"Game releases."
},

{
icon:"fa-tv",
title:"OTT",
text:"Streaming updates."
}

]

}

};

const buttons=document.querySelectorAll(".category-tabs button");

const title=document.getElementById("categoryTitle");

const desc=document.getElementById("categoryDescription");

const grid=document.getElementById("categoryGrid");

function loadCategory(name){

const item=data[name];

title.innerHTML=item.title;

desc.innerHTML=item.description;

grid.innerHTML="";

item.cards.forEach(card=>{

grid.innerHTML+=`

<div class="category-card">

<i class="fa-solid ${card.icon}"></i>

<h4>${card.title}</h4>

<p>${card.text}</p>

</div>

`;

});

}

buttons.forEach(button=>{

button.addEventListener("click",()=>{

buttons.forEach(btn=>btn.classList.remove("active"));

button.classList.add("active");

loadCategory(button.textContent.trim());

});

});

loadCategory("Education");
// ================= GEMINI ANALYZE =================

document.addEventListener("DOMContentLoaded", function () {

    const verifyBtn = document.getElementById("verifyBtn");
    const newsInput = document.getElementById("news");
    const result = document.getElementById("result");

    verifyBtn.addEventListener("click", async function (e) {

        e.preventDefault();

        const news = newsInput.value.trim();

        if (news === "") {
            result.innerHTML = "⚠ Please enter a news headline.";
            return;
        }

        result.innerHTML = "🔍 Analyzing...";

        const formData = new FormData();
        formData.append("news", news);

        try {
            const response = await fetch("/analyze", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            result.innerHTML = data.result;

        } catch (err) {
            result.innerHTML = "❌ Server Error";
        }

    });

});