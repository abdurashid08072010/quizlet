// Ro'yxatdan o'tish
document.getElementById('signupForm')?.addEventListener('submit', function (e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
  
    let users = JSON.parse(localStorage.getItem('users')) || {};
    if (users[username]) {
      alert("Bu foydalanuvchi nomi allaqachon mavjud!");
      return;
    }
    users[username] = { password };
    localStorage.setItem('users', JSON.stringify(users));
    alert("Muvaffaqiyatli ro'yxatdan o'tdingiz!");
    window.location.href = "login.html";
  });
  
  // Kirish
  document.getElementById('loginForm')?.addEventListener('submit', function (e) {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
  
    let users = JSON.parse(localStorage.getItem('users')) || {};
    if (!users[username] || users[username].password !== password) {
      alert("Noto‘g‘ri foydalanuvchi nomi yoki parol!");
      return;
    }
    localStorage.setItem('loggedInUser', username);
    window.location.href = "index.html";
  });
  // selectAnswer ichida:
function selectAnswer(selected, correct) {
  const options = document.querySelectorAll(".option");
  options.forEach((opt, i) => {
    if (i === correct) opt.classList.add("correct");
    else if (i === selected) opt.classList.add("incorrect");
    opt.onclick = null;
  });

  if (selected === correct) correctCount++;
  else incorrectQuestions.push(questions[current]);

  document.getElementById("nextBtn").classList.remove("hidden");
}

// keyingi tugma
document.getElementById("nextBtn").onclick = () => {
  document.getElementById("nextBtn").classList.add("hidden");
  current++;
  if (current < questions.length) {
    renderQuestion();
  } else {
    showResult();
  }
};
