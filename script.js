window.addEventListener("load", ()=>{
    document.getElementById("loader").style.display = "none";
  });
      const elements = document.querySelectorAll(".fade-in");
      
      window.addEventListener("scroll", () => {
        elements.forEach(el => {
          const position = el.getBoundingClientRect().top;
          const screenHeight = window.innerHeight;
      
          if(position < screenHeight - 100){
            el.classList.add("show");
          }
        });
      });
      const toggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("nav ul");

toggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
      // const from = document.querySelector(".contact-form");
  
  // form.addEventListener("submit", function(e){
  //   e.preventDefault();
  //   alert("Your appointment has been booked successfully ✅");
  //   form.reset();
  // });
  // const slider = document.querySelector(".doctors-slider");
  // const nextBtn = document.querySelector(".next");
  // const prevBtn = document.querySelector(".prev");
  
  // nextBtn.addEventListener("click", () => {
  //   slider.scrollLeft += 300;
  // });
  
  // prevBtn.addEventListener("click", () => {
  //   slider.scrollLeft -= 300;
  // });
  
  
  // const cards = document.querySelectorAll(".doctor-card");
  // const popup = document.querySelector(".doctor-popup");
  // const closePopup = document.querySelector(".close-popup");
  
  // cards.forEach(card => {
  //   card.addEventListener("click", () => {
  //     document.getElementById("popupName").textContent = card.dataset.name;
  //     document.getElementById("popupSpecial").textContent = card.dataset.special;
  //     document.getElementById("popupOperations").textContent = card.dataset.operations;
  //     document.getElementById("popupDegree").textContent = card.dataset.degree;
  
  //     popup.style.display = "flex";
  //   });
  // });
  
  // closePopup.addEventListener("click", () => {
  //   popup.style.display = "none";
  // });
  
  // window.addEventListener("click", (e) => {
  //   if(e.target === popup){
  //     popup.style.display = "none";
  //   }
  // });
  const slider = document.querySelector(".doctors-slider");
  const nextBtn = document.querySelector(".next");
  const prevBtn = document.querySelector(".prev");
  
  let autoSlide = setInterval(() => {
    slider.scrollLeft += 300;
  }, 3000);
  
  nextBtn.addEventListener("click", () => {
    slider.scrollLeft += 300;
    resetAuto();
  });
  
  prevBtn.addEventListener("click", () => {
    slider.scrollLeft -= 300;
    resetAuto();
  });
  
  function resetAuto(){
    clearInterval(autoSlide);
    autoSlide = setInterval(() => {
      slider.scrollLeft += 300;
    }, 3000);
  }
  
  
  // ===== POPUP =====
  const cards = document.querySelectorAll(".doctor-card");
  const popup = document.querySelector(".doctor-popup");
  const closePopup = document.querySelector(".close-popup");
  const bookBtn = document.getElementById("bookDoctor");
  const doctorSelect = document.getElementById("doctorSelect");
  
  let selectedDoctor = "";
  
  cards.forEach(card => {
    card.addEventListener("click", () => {
  
      document.getElementById("popupName").textContent = card.dataset.name;
      document.getElementById("popupSpecial").textContent = card.dataset.special;
      document.getElementById("popupOperations").textContent = card.dataset.operations;
      document.getElementById("popupDegree").textContent = card.dataset.degree;
  
      selectedDoctor = card.dataset.name;
  
      popup.style.display = "flex";
    });
  });
  
  closePopup.addEventListener("click", closeModal);
  window.addEventListener("click", (e)=>{
    if(e.target === popup) closeModal();
  });
  window.addEventListener("keydown", (e)=>{
    if(e.key === "Escape") closeModal();
  });
  
  function closeModal(){
    popup.style.display = "none";
  }
  
  
  // ===== BOOK BUTTON =====
  bookBtn.addEventListener("click", ()=>{
    doctorSelect.value = selectedDoctor;
    closeModal();
  
    document.getElementById("contact").scrollIntoView({
      behavior:"smooth"
    });
  });
  const toggleBtn = document.getElementById("darkToggle");
  
  toggleBtn.addEventListener("click", ()=>{
    document.body.classList.toggle("dark");
  
    if(document.body.classList.contains("dark")){
      toggleBtn.textContent = "☀";
    } else {
      toggleBtn.textContent = "🌙";
    }
  });
  const form = document.getElementById("appointmentForm");
  
  form.addEventListener("submit", function(e){
    e.preventDefault();
  
    const name = form.querySelector("input[type='text']").value;
    const email = form.querySelector("input[type='email']").value;
    const phone = form.querySelector("input[type='number']").value;
    const doctor = document.getElementById("doctorSelect").value;
  
    const appointment = {
      name,
      email,
      phone,
      doctor,
      date: new Date().toLocaleString()
    };
  
    let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
    appointments.push(appointment);
    localStorage.setItem("appointments", JSON.stringify(appointments));
  
    alert("Appointment booked successfully ✅");
  
    form.reset();
  });
  document.querySelectorAll(".rating").forEach(rating=>{
    const stars = rating.querySelectorAll("i");
  
    stars.forEach(star=>{
      star.addEventListener("click", ()=>{
        const value = star.dataset.rate;
  
        stars.forEach(s=> s.classList.remove("active"));
  
        for(let i=0; i<value; i++){
          stars[i].classList.add("active");
        }
      });
    });
  });
  
  
  form.addEventListener("submit", function(e){
    e.preventDefault();
  
    const name = form.querySelector("input[type='text']").value;
    const email = form.querySelector("input[type='email']").value;
    const phone = form.querySelector("input[type='number']").value;
    const doctor = document.getElementById("doctorSelect").value;
  
    const appointment = {
      name,
      email,
      phone,
      doctor,
      date: new Date().toLocaleString()
    };
  
    let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
    appointments.push(appointment);
    localStorage.setItem("appointments", JSON.stringify(appointments));
  
    alert("Appointment booked successfully ✅");
  
    form.reset();
  });
  
  document.querySelectorAll(".stars").forEach(starBox=>{
    const rating = starBox.dataset.rating;
  
    for(let i=0;i<rating;i++){
      starBox.innerHTML += "⭐";
    }
  });
  
  
  
  const roomButtons = document.querySelectorAll(".book-room");
  const roomSelect = document.getElementById("roomSelect");
  
  roomButtons.forEach(btn=>{
    btn.addEventListener("click", function(){
  
      const card = this.closest(".room-card");
      const roomName = card.dataset.room;
  
      
      let optionExists = false;
  
      for(let option of roomSelect.options){
        if(option.value === roomName){
          optionExists = true;
        }
      }
  
      if(!optionExists){
        const newOption = document.createElement("option");
        newOption.value = roomName;
        newOption.textContent = roomName + " (Room)";
        roomSelect.appendChild(newOption);
      }
  
      roomSelect.value = roomName;
  
      // ننزل تلقائياً عالفورم
      document.getElementById("appointmentForm").scrollIntoView({
        behavior:"smooth"
      });
  
    });
  });
  const amountBtns = document.querySelectorAll(".amount-btn");
  const customAmount = document.getElementById("customAmount");
  const donateBtn = document.getElementById("donateBtn");
  const progressBar = document.getElementById("progressBar");
  const totalAmountText = document.getElementById("totalAmount");
  const thankMessage = document.getElementById("thankMessage");
  
  let total = 0;
  let goal = 1000;
  

  amountBtns.forEach(btn=>{
    btn.addEventListener("click", ()=>{
      amountBtns.forEach(b=> b.classList.remove("active"));
      btn.classList.add("active");
      customAmount.value = btn.textContent.replace("$","");
    });
  });
  
  
  donateBtn.addEventListener("click", ()=>{
  
    let amount = parseInt(customAmount.value);
  
    if(!amount || amount <= 0){
      alert("Please enter a valid amount");
      return;
    }
  
    total += amount;
  
    let percentage = (total / goal) * 100;
    if(percentage > 100) percentage = 100;
  
    progressBar.style.width = percentage + "%";
    totalAmountText.textContent = "Total Donations: $" + total;
  
    thankMessage.textContent = "Thank you for your donation ❤️";
  
    customAmount.value = "";
    amountBtns.forEach(b=> b.classList.remove("active"));
  });
  const doctors = [
    {
      name: "Dr. John Smith",
      specialty: "Cardiologist",
      keywords: ["heart","chest","pressure","blood"]
    },
    {
      name: "Dr. Sarah Lee",
      specialty: "Dentist",
      keywords: ["tooth","gum","teeth","jaw"]
    },
    {
      name: "Dr. Michael Brown",
      specialty: "Ophthalmologist",
      keywords: ["eye","vision","blur","sight"]
    }, {
    name: "Dr. Mohamad Said",
      specialty: "Pediatrician",
      keywords: ["child","infant"]
    },
    {
    name: "Dr. Yaser Daher" ,
  
      specialty: "Dermatologist",
      keywords: ["sensitive","rash","skin"]
    },
    {
    name: "Dr. Mark Sami",
      specialty: "Orthopedic doctor",
      keywords: ["bones","joints","neck","back"]
    },
    {
    name: "Dr. Sami Ahmad",
      specialty: "gastroenterologist",
      keywords: ["intestines","digestion","pharynx"]
    },
  
  
  ];
  
  const chatBox = document.getElementById("chatBox");
  const sendBtn = document.getElementById("sendBtn");
  const userInput = document.getElementById("userInput");
  
  sendBtn.addEventListener("click", sendMessage);
  userInput.addEventListener("keypress", function(e){
    if(e.key === "Enter") sendMessage();
  });
  
  function sendMessage(){
    const text = userInput.value.trim();
    if(!text) return;
  
    addMessage(text,"user");
    userInput.value = "";
  
    setTimeout(()=>{
      respond(text);
    },1500);
  }
  
  function addMessage(text,type){
    const msg = document.createElement("div");
    msg.classList.add("message",type);
    msg.innerHTML = text;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
  }
  
  function respond(input){
  
    const lower = input.toLowerCase();
    let found = null;
  
    for(let doctor of doctors){
      for(let word of doctor.keywords){
        if(lower.includes(word)){
          found = doctor;
          break;
        }
      }
    }
  
    if(found){
      addMessage(`
        Based on your symptoms, we recommend:
        <br><strong>${found.name}</strong>
        <br>${found.specialty}
        <br><button onclick="autoSelectDoctor('${found.name}')" 
        style="margin-top:10px;padding:8px 15px;border:none;border-radius:15px;background:var(--primary);color:white;cursor:pointer;">
        Book Now
        </button>
      `,"bot");
    } else {
      addMessage("We recommend visiting our general physician for further examination.","bot");
    }
  }
  function autoSelectDoctor(name){
    const select = document.getElementById("doctorSelect");
  
    if(select){
      select.value = name;
    }
  
    document.getElementById("contact").scrollIntoView({
      behavior:"smooth"
    });
  }
