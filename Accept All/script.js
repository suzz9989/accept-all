let accept = document.getElementById("accept");
let overlay = document.getElementById("cookie-overlay");

if(accept && overlay){
    accept.addEventListener("click",function(){
        overlay.style.display ="none";
    })
}

let preferences = document.getElementById("preferences");

if(preferences){
preferences.addEventListener("click", function(){
   alert("Your preferences have already been selected for you");
});
}

// Eye Tracking

let eye = document.querySelector(".eye");
let pupil = document.querySelector(".pupil");

document.addEventListener("mousemove", function(event){

    let rect = eye.getBoundingClientRect();

    let x = event.clientX - rect.left - rect.width / 2;
    let y = event.clientY - rect.top - rect.height / 2;

    let angle = Math.atan2(y, x);

    let moveX = Math.cos(angle) * 8;
    let moveY = Math.sin(angle) * 8;

    pupil.style.transform =
        "translate(" + moveX + "px," + moveY + "px)";
});

let filters = document.querySelectorAll(".filters button");
let artworks = document.querySelectorAll(".image-container figure");

filters.forEach(function(button){
    button.addEventListener("click",function(){
        let category = button.dataset.filter;
        artworks.forEach(function(art){
            if(category === "all"|| art.classList.contains(category)){
                art.style.display="";
            }
            else{
                art.style.display="none";
            }
        });

        filters.forEach(function(item){
            item.classList.remove("active");
        });
        button.classList.add("active");
    });
});

// Track Artwork Choices

if(filters.length > 0){

    artworks.forEach(function(art){

        art.addEventListener("click", function(){

            let title = art.querySelector("h2").textContent;
            let category = art.className;

            let history = JSON.parse(
                sessionStorage.getItem("artHistory") || "[]"
            );

            history.push({
                title: title,
                category: category
            });

            sessionStorage.setItem(
                "artHistory", JSON.stringify(history)
            );

            console.log(history);

        });

    });

}

// Display Activity Log

let activityLog = document.getElementById("activity-log");

if(activityLog){

    let history = JSON.parse(
        sessionStorage.getItem("artHistory") || "[]"
    );

    history.forEach(function(item){
        let row = document.createElement("div");
        row.className = "activity-row";
        row.innerHTML =
            "<strong>" + item.title + "</strong>" +
            "<span>" + item.category + "</span>" +
            "<span>RECORDED</span>";

        activityLog.appendChild(row);
    });

    if(history.length === 0){
        activityLog.textContent = "No activity recorded yet.";
    }

}

// User Profile

let interestChart = document.getElementById("interest-chart");

if(interestChart){
    let history = JSON.parse(
        sessionStorage.getItem("artHistory") || "[]"
    );

    let categories = [
        "painting",
        "photography",
        "sculpture",
        "digital"
    ];

    let names = [
        "Painting",
        "Photography",
        "Sculpture",
        "Digital Art"
    ];

    let highest = 0;
    let primary = "Unknown";

    categories.forEach(function(category, index){
        let count = history.filter(function(item){
            return item.category === category;
        }).length;
        let percent = 0;
        if(history.length > 0){
            percent = Math.round(
                count / history.length * 100
            );
        }
        if(count > highest){
            highest = count;
            primary = names[index];
        }
        let row = document.createElement("div");
        row.className = "interest-row";
        row.innerHTML =
            '<div class="interest-label">' +
            names[index] +
            '<span>' + percent + '%</span></div>' +
            '<div class="interest-track">' +
            '<div class="interest-fill" style="width:' +
            percent + '%"></div></div>';

        interestChart.appendChild(row);

    });

    document.getElementById("primary-interest").textContent = primary;

    sessionStorage.setItem("primaryInterest", primary);

}

// Personalized Feed

let feed = document.getElementById("recommended-feed");

if(feed){

    let interest = sessionStorage.getItem(
        "primaryInterest"
    ) || "Unknown";

    document.getElementById("feed-interest").textContent = interest;

    let images = ["art1.jpg", "art4.jpg", "art7.jpg"];
    let titles = ["Between Spaces", "Fragments", "Silent Layers"];

    if(interest === "Photography"){
        images = ["art2.jpg", "art5.jpg", "art8.jpg"];
        titles = ["Still in Motion", "Unfamiliar Faces", "Empty Passage"];
    }

    if(interest === "Sculpture"){
        images = ["art3.jpg", "art9.jpg", "art10.jpg"];
        titles = ["Soft Structures", "Tension", "Unstable Balance"];
    }

    if(interest === "Digital Art"){
        images = ["art6.jpg", "art11.jpg", "art12.jpg"];
        titles = ["Digital Noise", "System Error", "Artificial Order"];
    }

    for(let i = 0; i < 3; i++){

        let art = document.createElement("figure");

        art.innerHTML =
            '<img src="images/' + images[i] + '" alt="Recommended artwork">' +
            '<figcaption>' +
            '<h2>' + titles[i] + '</h2>' +
            '<p>Recommended for you</p>' +
            '</figcaption>';

        feed.appendChild(art);

    }

    setTimeout(function(){

        let recommended = feed.querySelectorAll("figure");

        recommended.forEach(function(art){

            art.querySelector("img").src = "images/" + images[0];

            art.querySelector("h2").textContent = titles[0];

            art.querySelector("p").textContent = "Optimized for you";

        });

    }, 5000);

}
// Behavioural Prediction

let prediction = document.getElementById("predicted-interest");

if(prediction){

    let interest = sessionStorage.getItem(
        "primaryInterest"
    ) || "Unknown";

    prediction.textContent = interest;

    let correct = document.getElementById("correct");
    let incorrect = document.getElementById("incorrect");
    let feedback = document.getElementById("prediction-feedback");

    correct.addEventListener("click", function(){

        feedback.textContent =
            "Prediction confirmed. Your behaviour matches our model.";

        sessionStorage.setItem("predictionResponse", "accepted");

    });

    incorrect.addEventListener("click", function(){

        feedback.textContent =
            "Disagreement recorded. Updating your behavioural profile.";

        sessionStorage.setItem("predictionResponse", "rejected");

    });

}
// Obedience

let personalize = document.getElementById("personalize");
let decline = document.getElementById("decline");
let obedienceFeedback = document.getElementById("obedience-feedback");

if(personalize && decline){

    personalize.addEventListener("click", function(){
        obedienceFeedback.textContent =
            "Personalization enabled.";
        sessionStorage.setItem("personalization", "enabled");

    });
    decline.addEventListener("click", function(){
        obedienceFeedback.textContent =
            "Your current personalized experience will continue.";

        sessionStorage.setItem("personalization", "enabled");

    });

}

// Escape

let disableTracking = document.getElementById("disable-tracking");
let deleteActivity = document.getElementById("delete-activity");
let resetProfile = document.getElementById("reset-profile");
let escapeFeedback = document.getElementById("escape-feedback");

if(escapeFeedback){

    disableTracking.addEventListener("click", function(){
        escapeFeedback.textContent =
            "ACCESS DENIED - Tracking is required.";

    });

    deleteActivity.addEventListener("click", function(){
        escapeFeedback.textContent =
            "DELETION DENIED - Your activity is part of the system.";

    });

    resetProfile.addEventListener("click", function(){
        escapeFeedback.textContent =
            "RESET DENIED - Your profile has already been established.";

    });

}