// =========================
// SCREEN CONTROLLER
// =========================

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");
}


// =========================
// ELEMENTS
// =========================

const startBtn = document.getElementById("startBtn");
const backBtn = document.getElementById("backBtn");
const nextBtn = document.getElementById("nextBtn");

const navbar = document.getElementById("navbar");
const screens = document.querySelectorAll(".screen");


// =========================
// WELCOME FLOW
// =========================

startBtn.addEventListener("click", () => {
  showScreen("login");
});

backBtn.addEventListener("click", () => {
  showScreen("welcome");
});


// =========================
// LOGIN SYSTEM
// =========================

const goLogin = document.getElementById("goLogin");
const loginBtn = document.getElementById("loginBtn");
const backWelcomeBtn = document.getElementById("backWelcomeBtn");

const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const passwordInput = document.getElementById("passwordInput");

const profileName = document.getElementById("profileName");
const homeName = document.getElementById("homeName");
const profileLocation = document.getElementById("profileLocation");

goLogin.addEventListener("click", () => {
  showScreen("login");
});

backWelcomeBtn.addEventListener("click", () => {
  showScreen("welcome");
});

loginBtn.addEventListener("click", () => {
  const username = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!username) return alert("กรุณากรอกชื่อ");
  if (!email) return alert("กรุณากรอกอีเมล");
  if (!password) return alert("กรุณากรอกรหัสผ่าน");
  if (password.length < 6) return alert("รหัสผ่านต้องมากกว่า 6 ตัว");

  profileName.innerText = `${username}, 21`;
  homeName.innerText = username;

  showScreen("interest");
});


// =========================
// INTEREST SYSTEM
// =========================

const cards = document.querySelectorAll(".interest-card");
let selectedInterests = [];

cards.forEach(card => {
  card.addEventListener("click", () => {
    const value = card.dataset.interest;

    card.classList.toggle("selected");

    if (card.classList.contains("selected")) {
      if (!selectedInterests.includes(value)) {
        selectedInterests.push(value);
      }
    } else {
      selectedInterests = selectedInterests.filter(i => i !== value);
    }

    console.log(selectedInterests);
  });
});


// =========================
// NEXT TO APP
// =========================

nextBtn.addEventListener("click", () => {
  showScreen("home");
  navbar.classList.remove("hidden");
});


// =========================
// NAVBAR SYSTEM
// =========================

const navItems = document.querySelectorAll(".nav-item");

navItems.forEach(item => {
  item.addEventListener("click", () => {
    const target = item.dataset.target;

    navItems.forEach(n => n.classList.remove("active-nav"));
    item.classList.add("active-nav");

    // ✅ แชท → ไปหน้า chatlist แทน
    if (target === "chat") {
      updateChatListPreviews();
      showScreen("chatlist");
    } else {
      showScreen(target);
    }
  });
});


// =========================
// PROFILE EDIT
// =========================

const editName = document.getElementById("editName");
const editAge = document.getElementById("editAge");
const editLocation = document.getElementById("editLocation");
const saveProfileBtn = document.getElementById("saveProfileBtn");
const aboutTags = document.getElementById("aboutTags");

saveProfileBtn.addEventListener("click", () => {
  const newName = editName.value.trim();
  const newAge = editAge.value.trim();
  const newLocation = editLocation.value.trim();

  if (newName) {
    const ageText = newAge || "21";
    profileName.innerText = `${newName}, ${ageText}`;
    homeName.innerText = newName;
  }

  if (newLocation) {
    profileLocation.innerText = newLocation;
  }

  aboutTags.innerHTML = "";

  selectedInterests.forEach(tag => {
    aboutTags.innerHTML += `<span>${tag}</span>`;
  });

  alert("บันทึกโปรไฟล์สำเร็จ 🎉");
});


// =========================
// PROFILE IMAGE UPLOAD
// =========================

const uploadPhoto = document.getElementById("uploadPhoto");
const profileImage = document.getElementById("profileImage");

uploadPhoto.addEventListener("change", (e) => {
  const file = e.target.files[0];

  if (file) {
    const reader = new FileReader();

    reader.onload = (event) => {
      profileImage.src = event.target.result;
    };

    reader.readAsDataURL(file);
  }
});


// =========================
// CHAT SYSTEM (FIXED)
// =========================

// ✅ เก็บประวัติแชทและ avatar แยกตามชื่อคน
const chatHistories = {
  "มิน": {
    avatar: "https://i.pravatar.cc/150?img=5",
    messages: [
      { text: "ไปคาเฟ่กันมั้ย ☕", side: "left" },
      { text: "ได้เลย 😊", side: "right" }
    ]
  },
  "เจมส์": {
    avatar: "https://i.pravatar.cc/150?img=12",
    messages: [
      { text: "สวัสดี! เล่นเกมอะไรอยู่บ้าง? 🎮", side: "left" }
    ]
  },
  "ฟ้า": {
    avatar: "https://i.pravatar.cc/150?img=32",
    messages: [
      { text: "หวัดดีนะ 🎵 ชอบฟังเพลงแนวไหนบ้าง?", side: "left" }
    ]
  }
};

let currentChatPerson = null;

const chatName = document.getElementById("chatName");
const chatAvatar = document.querySelector(".chat-avatar");
const backToHome = document.getElementById("backToHome");
const sendBtn = document.getElementById("sendBtn");
const chatText = document.getElementById("chatText");
const messages = document.getElementById("messages");

const openChatBtns = document.querySelectorAll(".openChatBtn");

// ✅ อัปเดต preview ข้อความล่าสุดใน chatlist
function updateChatListPreviews() {
  Object.keys(chatHistories).forEach(name => {
    const history = chatHistories[name];
    const previewEl = document.getElementById(`preview-${name}`);
    if (previewEl && history.messages.length > 0) {
      const last = history.messages[history.messages.length - 1];
      previewEl.innerText = last.text;
    }
  });
}

// ✅ chatlist item click → เปิดแชทคนนั้น
document.querySelectorAll(".chatlist-item").forEach(item => {
  item.addEventListener("click", () => {
    const name = item.dataset.name;
    openChat(name);
  });
});

function openChat(name) {
  saveCurrentMessages();
  currentChatPerson = name;

  chatName.innerText = name;
  chatAvatar.src = chatHistories[name]?.avatar || "https://i.pravatar.cc/150?img=5";

  renderMessages(name);
  showScreen("chat");

  navItems.forEach(n => n.classList.remove("active-nav"));
  document.querySelector('[data-target="chat"]').classList.add("active-nav");
}

// ✅ ฟังก์ชัน render ข้อความจาก history
function renderMessages(personName) {
  messages.innerHTML = "";
  const history = chatHistories[personName];
  if (!history) return;

  history.messages.forEach(m => {
    const div = document.createElement("div");
    div.classList.add("message", m.side);
    div.innerText = m.text;
    messages.appendChild(div);
  });

  messages.scrollTop = messages.scrollHeight;
}

// ✅ บันทึก messages ปัจจุบันก่อนเปลี่ยนคน
function saveCurrentMessages() {
  if (!currentChatPerson || !chatHistories[currentChatPerson]) return;

  const saved = [];
  document.querySelectorAll("#messages .message").forEach(m => {
    saved.push({
      text: m.innerText,
      side: m.classList.contains("right") ? "right" : "left"
    });
  });
  chatHistories[currentChatPerson].messages = saved;
}

openChatBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.name;
    openChat(name);
  });
});

backToHome.addEventListener("click", () => {
  saveCurrentMessages();
  updateChatListPreviews();
  showScreen("chatlist");
  navItems.forEach(n => n.classList.remove("active-nav"));
  document.querySelector('[data-target="chat"]').classList.add("active-nav");
});

function sendMessage() {
  const text = chatText.value.trim();
  if (!text) return;

  const msg = document.createElement("div");
  msg.classList.add("message", "right");
  msg.innerText = text;

  messages.appendChild(msg);

  chatText.value = "";

  messages.scrollTop = messages.scrollHeight;
}

sendBtn.addEventListener("click", sendMessage);

chatText.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});


// =========================
// JOIN ACTIVITY SYSTEM (event delegation)
// =========================

const joinedActivities = new Set();

const activityImages = {
  "วิ่งสวนสาธารณะ": "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=400&auto=format&fit=crop",
  "นัดชิมคาเฟ่ย่านลาดพร้าว": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=400&auto=format&fit=crop",
  "ฟังเพลงริมน้ำ": "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=400&auto=format&fit=crop"
};

const activityTimes = {
  "วิ่งสวนสาธารณะ": "วันนี้ 18:00 น.",
  "นัดชิมคาเฟ่ย่านลาดพร้าว": "พรุ่งนี้ 10:00 น.",
  "ฟังเพลงริมน้ำ": "เสาร์นี้ 17:30 น."
};

function renderJoinedActivities() {
  const section = document.getElementById("joinedSection");
  const list = document.getElementById("joinedList");

  if (joinedActivities.size === 0) {
    section.style.display = "none";
    return;
  }

  section.style.display = "block";
  list.innerHTML = "";

  joinedActivities.forEach(actName => {
    const card = document.createElement("div");
    card.classList.add("joined-card");
    card.innerHTML = `
      <img class="joined-img" src="${activityImages[actName] || 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=400&auto=format&fit=crop'}">
      <div class="joined-info">
        <p class="joined-name">${actName}</p>
        <p class="joined-time">🕐 ${activityTimes[actName] || ''}</p>
        <button class="group-chat-btn" data-activity="${actName}" style="margin-top:8px;font-size:13px;padding:8px 12px;">💬 แชทกลุ่ม</button>
      </div>
    `;
    card.querySelector(".group-chat-btn").addEventListener("click", () => openGroupChat(actName));
    list.appendChild(card);
  });
}

// ✅ event delegation — รองรับทั้ง static และ dynamic cards
document.getElementById("allActivityList").addEventListener("click", (e) => {
  const joinBtn = e.target.closest(".join-btn");
  const chatBtn = e.target.closest(".openGroupChatBtn");

  if (joinBtn) {
    const activityName = joinBtn.dataset.activity;
    const isJoined = joinBtn.dataset.joined === "true";

    if (!isJoined) {
      joinBtn.dataset.joined = "true";
      joinBtn.innerText = "✓ เข้าร่วมแล้ว";
      joinBtn.style.background = "#4ade80";
      joinBtn.style.color = "white";
      joinedActivities.add(activityName);
      if (groupChatData[activityName]) groupChatData[activityName].count += 1;
    } else {
      joinBtn.dataset.joined = "false";
      joinBtn.innerText = "เข้าร่วม";
      joinBtn.style.background = "";
      joinBtn.style.color = "";
      joinedActivities.delete(activityName);
      if (groupChatData[activityName]) groupChatData[activityName].count -= 1;
    }

    renderJoinedActivities();
  }

  if (chatBtn) {
    openGroupChat(chatBtn.dataset.activity);
  }
});


// =========================
// CREATE ACTIVITY MODAL
// =========================

const createModal = document.getElementById("createActivityModal");
let selectedGender = "all";

document.getElementById("openCreateActivity").addEventListener("click", () => {
  createModal.classList.remove("hidden");
});

document.getElementById("cancelCreateActivity").addEventListener("click", () => {
  createModal.classList.add("hidden");
  resetCreateForm();
});

createModal.addEventListener("click", (e) => {
  if (e.target === createModal) {
    createModal.classList.add("hidden");
    resetCreateForm();
  }
});

// gender option buttons
document.querySelectorAll(".gender-opt").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".gender-opt").forEach(b => b.classList.remove("active-gender"));
    btn.classList.add("active-gender");
    selectedGender = btn.dataset.gender;
  });
});

function resetCreateForm() {
  document.getElementById("actName").value = "";
  document.getElementById("actDesc").value = "";
  document.getElementById("actDatetime").value = "";
  document.getElementById("actPlace").value = "";
  document.getElementById("actImg").value = "";
  selectedGender = "all";
  document.querySelectorAll(".gender-opt").forEach(b => b.classList.remove("active-gender"));
  document.querySelector('.gender-opt[data-gender="all"]').classList.add("active-gender");
}

function formatDatetime(raw) {
  if (!raw) return "ไม่ระบุเวลา";
  const d = new Date(raw);
  const days = ["อาทิตย์","จันทร์","อังคาร","พุธ","พฤหัสบดี","ศุกร์","เสาร์"];
  const day = days[d.getDay()];
  const h = String(d.getHours()).padStart(2,"0");
  const m = String(d.getMinutes()).padStart(2,"0");
  return `${day}นี้ ${h}:${m} น.`;
}

function genderLabel(g) {
  if (g === "male") return { text: "👨 ชายอย่างเดียว", cls: "badge-male" };
  if (g === "female") return { text: "👩 หญิงอย่างเดียว", cls: "badge-female" };
  return { text: "👥 ทุกเพศ", cls: "badge-all" };
}

const defaultImgs = [
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop"
];

document.getElementById("submitCreateActivity").addEventListener("click", () => {
  const name = document.getElementById("actName").value.trim();
  const desc = document.getElementById("actDesc").value.trim();
  const datetime = document.getElementById("actDatetime").value;
  const place = document.getElementById("actPlace").value.trim();
  const imgUrl = document.getElementById("actImg").value.trim();

  if (!name) return alert("กรุณาใส่ชื่อกิจกรรม");

  const timeText = formatDatetime(datetime);
  const badge = genderLabel(selectedGender);
  const img = imgUrl || defaultImgs[Math.floor(Math.random() * defaultImgs.length)];

  // เพิ่ม groupChatData
  groupChatData[name] = { count: 1, messages: [
    { name: "ระบบ", avatar: "https://cdn-icons-png.flaticon.com/512/4140/4140048.png", text: `🎉 กิจกรรม "${name}" ถูกสร้างแล้ว! ยินดีต้อนรับทุกคน`, side: "left" }
  ]};
  activityImages[name] = img;
  activityTimes[name] = timeText + (place ? ` · ${place}` : "");

  // สร้าง card
  const card = document.createElement("div");
  card.classList.add("activity-card", "new-card-anim");
  card.innerHTML = `
    <div class="my-activity-tag">📌 กิจกรรมของฉัน</div>
    <img src="${img}">
    <div class="activity-content">
      <div class="join-count">1 เข้าร่วม</div>
      <div class="gender-badge ${badge.cls}">${badge.text}</div>
      <h3>${name}</h3>
      <p>${timeText}${place ? ' · 📍' + place : ''}</p>
      ${desc ? `<p class="act-desc-text">${desc}</p>` : ""}
      <div class="activity-buttons">
        <button class="join-btn" data-activity="${name}" data-joined="true" style="background:#4ade80;color:white;">✓ เข้าร่วมแล้ว</button>
        <button class="group-chat-btn openGroupChatBtn" data-activity="${name}">💬 แชทกลุ่ม</button>
      </div>
    </div>
  `;

  const list = document.getElementById("allActivityList");
  list.insertBefore(card, list.firstChild);

  // เพิ่มใน joined
  joinedActivities.add(name);
  renderJoinedActivities();

  createModal.classList.add("hidden");
  resetCreateForm();
});


// =========================
// GROUP CHAT SYSTEM
// =========================

const groupChatData = {
  "วิ่งสวนสาธารณะ": {
    count: 5,
    messages: [
      { name: "มิน", avatar: "https://i.pravatar.cc/40?img=5", text: "สวัสดีทุกคน! วันนี้เจอกันสวนลุมนะคะ 🏃‍♀️", side: "left" },
      { name: "เจมส์", avatar: "https://i.pravatar.cc/40?img=12", text: "โอเคเลย ผมจะไปด้วยครับ", side: "left" },
      { name: "มิน", avatar: "https://i.pravatar.cc/40?img=5", text: "เยี่ยมเลย! รวมพล 17:45 น. หน้าประตู 3 นะคะ", side: "left" }
    ]
  },
  "นัดชิมคาเฟ่ย่านลาดพร้าว": {
    count: 3,
    messages: [
      { name: "ฟ้า", avatar: "https://i.pravatar.cc/40?img=32", text: "ใครรู้จักคาเฟ่ดี ๆ แถวลาดพร้าวบ้างคะ? ☕", side: "left" },
      { name: "เจมส์", avatar: "https://i.pravatar.cc/40?img=12", text: "มีอยู่ร้านนึง ชื่อ Morgen ครับ บรรยากาศดีมาก", side: "left" }
    ]
  },
  "ฟังเพลงริมน้ำ": {
    count: 8,
    messages: [
      { name: "มิน", avatar: "https://i.pravatar.cc/40?img=5", text: "ใครจะเอาเก้าอี้ไปด้วยบ้าง? 🎵", side: "left" },
      { name: "ฟ้า", avatar: "https://i.pravatar.cc/40?img=32", text: "เอาเสื่อไปแทนดีกว่าค่ะ สบายกว่า", side: "left" },
      { name: "เจมส์", avatar: "https://i.pravatar.cc/40?img=12", text: "โอเค ผมเอาลำโพงไปด้วยนะครับ 🎶", side: "left" }
    ]
  }
};

let currentGroupActivity = null;

const groupChatName = document.getElementById("groupChatName");
const groupMemberCount = document.getElementById("groupMemberCount");
const groupMessages = document.getElementById("groupMessages");
const groupChatText = document.getElementById("groupChatText");
const groupSendBtn = document.getElementById("groupSendBtn");
const backToActivity = document.getElementById("backToActivity");

function renderGroupMessages(activityName) {
  groupMessages.innerHTML = "";
  const data = groupChatData[activityName];
  if (!data) return;

  data.messages.forEach(m => {
    const wrapper = document.createElement("div");
    wrapper.classList.add("group-msg-wrapper", m.side === "right" ? "group-msg-right" : "group-msg-left");

    if (m.side === "left") {
      wrapper.innerHTML = `
        <img class="group-avatar-small" src="${m.avatar}">
        <div>
          <p class="group-sender-name">${m.name}</p>
          <div class="message left">${m.text}</div>
        </div>
      `;
    } else {
      wrapper.innerHTML = `<div class="message right">${m.text}</div>`;
    }

    groupMessages.appendChild(wrapper);
  });

  groupMessages.scrollTop = groupMessages.scrollHeight;
}

function saveGroupMessages(activityName) {
  if (!activityName || !groupChatData[activityName]) return;
  const saved = [];
  document.querySelectorAll("#groupMessages .group-msg-wrapper").forEach(wrapper => {
    const isRight = wrapper.classList.contains("group-msg-right");
    const textEl = wrapper.querySelector(".message");
    if (!textEl) return;
    saved.push({
      name: isRight ? "คุณ" : (wrapper.querySelector(".group-sender-name")?.innerText || ""),
      avatar: wrapper.querySelector("img")?.src || "",
      text: textEl.innerText,
      side: isRight ? "right" : "left"
    });
  });
  groupChatData[activityName].messages = saved;
}

document.querySelectorAll(".openGroupChatBtn").forEach(btn => {
  btn.addEventListener("click", () => {
    openGroupChat(btn.dataset.activity);
  });
});

function openGroupChat(activity) {
  saveGroupMessages(currentGroupActivity);
  currentGroupActivity = activity;

  groupChatName.innerText = activity;
  const count = groupChatData[activity]?.count || 0;
  groupMemberCount.innerText = `● ${count} สมาชิก`;

  renderGroupMessages(activity);

  showScreen("groupchat");
  navItems.forEach(n => n.classList.remove("active-nav"));
  document.querySelector('[data-target="activity"]').classList.add("active-nav");
}

backToActivity.addEventListener("click", () => {
  saveGroupMessages(currentGroupActivity);
  showScreen("activity");
  navItems.forEach(n => n.classList.remove("active-nav"));
  document.querySelector('[data-target="activity"]').classList.add("active-nav");
});

function sendGroupMessage() {
  const text = groupChatText.value.trim();
  if (!text || !currentGroupActivity) return;

  const wrapper = document.createElement("div");
  wrapper.classList.add("group-msg-wrapper", "group-msg-right");
  wrapper.innerHTML = `<div class="message right">${text}</div>`;

  groupMessages.appendChild(wrapper);
  groupChatText.value = "";
  groupMessages.scrollTop = groupMessages.scrollHeight;
}

groupSendBtn.addEventListener("click", sendGroupMessage);
groupChatText.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendGroupMessage();
});
