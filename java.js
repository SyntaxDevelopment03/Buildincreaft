 document.addEventListener("DOMContentLoaded", () => {
      const lazyItems = document.querySelectorAll('.lazy-content');

      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeUp');
            obs.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1
      });

      lazyItems.forEach(item => observer.observe(item));
    });
   
    function filterProducts(category, clickeditem) {
      const products = document.querySelectorAll('.product');

      products.forEach(product => {
        if (category === 'all' || product.dataset.category === category) {
          product.classList.remove('hidden');
        } else {
          product.classList.add('hidden');
        }
      });

      const items = document.querySelectorAll('.category-items');
    items.forEach(items => {
      items.classList.remove('text-[#FE9402]');
      items.classList.add('text-black');
    });
    clickeditem.classList.remove('text-black');
    clickeditem.classList.add('text-[#FE9402]');
    }


     const menuBtn = document.getElementById("menu-btn");
  const navMenu = document.getElementById("nav-menu");
  const close = document.getElementById("close");

  menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("translate-x-full");
  });
  close.addEventListener('click', function() {
      navMenu.classList.toggle('translate-x-full')
  })
const counter = document.querySelectorAll(".counter");
counter.forEach(counter => {
  counter.innerText ="0";
  const updateCounter = () => {
    const target = +counter.getAttribute('data-target');
    const current = +counter.innerText.replace("+", "");
    const increment = target / 200
    if(current < target) {
      counter.innerText = Math.ceil(current + increment);
      setTimeout(updateCounter, 10)
    }else {
      counter.innerText = target;
    }
  };
  updateCounter();
})


const perloader = document.getElementById("perloader");
    window.addEventListener("load", () => {
        perloader.style.display = "none"
    })
    function showBot() {
      const botDiv = document.getElementById("botDiv");
       botDiv.classList.toggle("invisible")
    }

    function sendMessage() {
    let input = document.getElementById("userInput");
    let message = input.value.trim();

    if(message === "") return;

    let chatBox = document.getElementById("chatBox");

    
    let userMsg = document.createElement("div");
    userMsg.className = "bg-[#FE9402] text-white p-3 rounded-lg w-fit ml-auto";
    userMsg.textContent = message;
    chatBox.appendChild(userMsg);

   
    let botMsg = document.createElement("div");
    botMsg.className = "bg-gray-200 p-3 rounded-lg w-fit";

    setTimeout(() => {
        botMsg.textContent = getBotResponse(message);
        chatBox.appendChild(botMsg);
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 800);

    input.value = "";
}

function getBotResponse(msg) {
    msg = msg.toLowerCase();

    if(msg.includes("price")) return "Please contact sales for pricing details 💰";
    if(msg.includes("hello") || msg.includes("hi")) return "Hello! How can I help you? 😊";
    if(msg.includes("website")) return "Yes! I can help you build professional websites 🚀";
    if(msg.includes("help")) return "Sure! What do you need help with?";
    
    return "Thanks for your message! Our team will respond soon 👍";
}
function contactbtn(event) {
   event.preventDefault();
const name = document.getElementById("name").value.trim();
const last = document.getElementById("last").value.trim();
const email = document.getElementById("email").value.trim();
const mes = document.getElementById("message").value.trim();
if(name === "" || last === "" || email === "" || !mes) {
  alert("All input must be filled")
}else {
  alert("Thank you for contacting us")
 
  document.getElementById("form").reset()
}

}
