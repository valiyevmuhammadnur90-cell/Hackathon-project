let bigFirstH1 = document.getElementById("bigFirstH1");
let observer = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    bigFirstH1.parentElement.classList.add("show");
  } else {
    bigFirstH1.parentElement.classList.remove("show");
  }
}, {});
observer.observe(bigFirstH1);

let cntr = document.querySelector(".cntr");
let observer2 = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting) {
      cntr.classList.add("show");
    } else {
      cntr.classList.remove("show");
    }
  },
  {
    threshold: 0.3,
  }
);
observer2.observe(cntr);

let sec = document.querySelector(".sec");
let observer3 = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting) {
      sec.classList.add("show");
    } else {
      sec.classList.remove("show");
    }
  },
  {
    threshold: 0.4,
  }
);
observer3.observe(sec);

let secImg = document.querySelector(".sec-img");
let observer4 = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting) {
      secImg.classList.add("show");
    } else {
      secImg.classList.remove("show");
    }
  },
  {
    threshold: 0.8,
  }
);
observer4.observe(secImg);

let txt = document.querySelector(".txt");
let observer5 = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting) {
      txt.classList.add("show");
    } else {
      txt.classList.remove("show");
    }
  },
  {
    threshold: 0.2,
  }
);
observer5.observe(txt);

let myLast = document.querySelector(".mylast");
let observer6 = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting) {
      myLast.classList.add("show");
    } else {
      myLast.classList.remove("show");
    }
  },
  {
    threshold: 0.3,
  }
);
observer6.observe(myLast);

let myLast1 = document.querySelector(".mylast1");
let observer7 = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting) {
      myLast1.classList.add("show");
    } else {
      myLast1.classList.remove("show");
    }
  },
  {
    threshold: 0.3,
  }
);
observer7.observe(myLast1);

// ---------------------------------------------------------

let supportNav = document.querySelector("#go");
let nimadir = document.querySelector(".in-pro");
let div = document.querySelector(".div");

function go() {
  supportNav.scrollIntoView({ behavior: "smooth", block: "center" });
}
function go2() {
  nimadir.scrollIntoView({ behavior: "smooth", block: "center" });
}
function yechim() {
  div.scrollIntoView({ behavior: "smooth", block: "center" });
}

// ---------------------------------------------------------

let justBtn = document.querySelector("#justBtn");

justBtn.addEventListener("click", () => {
  alert("Maqsadga erishildi! Siz sinovdan o'tdingiz!");
});
