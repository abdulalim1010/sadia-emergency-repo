<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Emergency Service — Responsive</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>

<body class="bg-gray-100">

  <!-- Header -->
  <header class="bg-white shadow-sm">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <nav class="flex items-center justify-between h-20">
        <div class="flex items-center gap-3">
          <img src="./assets/logo.png" alt="logo" class="h-12 w-12 object-contain" />
          <span class="text-xl font-extrabold text-green-800 leading-tight">Emergency <br> Service</span>
        </div>

        <div class="hidden md:flex items-center gap-3">
          <div class="flex items-center bg-green-50 rounded-lg px-3 py-2">
            <img src="./assets/heart.png" alt="heart" class="h-6 w-6 object-contain mr-2" />
            <span class="text-sm font-medium">0</span>
          </div>
          <div class="flex items-center bg-green-100 rounded-lg px-3 py-2">
            <img src="./assets/coin.png" alt="coin" class="h-6 w-6 object-contain mr-2" />
            <div class="text-2xl font-bold leading-none">100</div>
          </div>
          <button class="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700">2 copy</button>
        </div>

        <!-- Mobile menu button -->
        <button id="mobile-menu-button" class="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-md">
          <svg id="icon-open" class="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
            stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg id="icon-close" class="h-6 w-6 hidden" xmlns="http://www.w3.org/2000/svg" fill="none"
            viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </nav>

      <div id="mobile-menu" class="md:hidden hidden">
        <div class="pt-2 pb-4 border-t space-y-3">
          <div class="flex items-center px-3 gap-3">
            <img src="./assets/heart.png" alt="heart" class="h-7 w-7 object-contain" />
            <span class="font-medium">0</span>
          </div>
          <div class="flex items-center px-3 gap-3">
            <img src="./assets/coin.png" alt="coin" class="h-7 w-7 object-contain" />
            <div class="font-bold">100</div>
          </div>
          <div class="px-3">
            <button class="w-full bg-green-600 text-white py-2 rounded-full">2 copy</button>
          </div>
        </div>
      </div>
    </div>
  </header>

  <!-- Main -->
  <main class="grid lg:grid-cols-4 mt-10 px-3 gap-6">

    <!-- Cards Section -->
    <div class="lg:col-span-3 grid lg:grid-cols-3 gap-4">

      <!-- Array of cards -->
      <script>
        const cards = [
          { title: "Emergency", number: "999" },
          { title: "Police", number: "100" },
          { title: "Fire Service & Ambulance", number: "101" },
          { title: "নারী ও শিশু", number: "109" },
          { title: "ব্র্যাক", number: "500" },
          { title: "দিদাতুভ্রাত", number: "1010" },
          { title: "Medical Helpline", number: "102" },
          { title: "Disaster Helpline", number: "103" },
          { title: "Fire Station", number: "104" }
        ];

        document.addEventListener("DOMContentLoaded", () => {
          const cardsContainer = document.querySelector(".lg\\:col-span-3");

          cards.forEach(card => {
            const div = document.createElement("div");
            div.className = "card bg-base-100 shadow rounded-2xl";
            div.innerHTML = `
              <div class="card-body flex flex-col items-center rounded-xl text-center">
                <img src="./assets/logo.png" alt="Logo" class="w-16 h-16 mb-2">
                <h2 class="card-title">${card.title}</h2>
                <p class="text-gray-600 font-bold">${card.number}</p>
                <div class="card-actions mt-2 flex gap-2 w-full">
                  <a href="tel:${card.number}" class="flex-1 bg-green-500 text-white rounded-lg py-2 px-4 text-center hover:bg-green-600">Call</a>
                  <button class="copy-btn flex-1 bg-white text-black rounded-lg py-2 px-4 border border-gray-300 hover:bg-gray-100" data-number="${card.number}">Copy</button>
                </div>
              </div>
            `;
            cardsContainer.appendChild(div);
          });

          // Copy buttons
          document.querySelectorAll(".copy-btn").forEach(btn => {
            btn.addEventListener("click", () => {
              const number = btn.dataset.number;
              navigator.clipboard.writeText(number);
              const list = document.getElementById("copied-list");
              const item = document.createElement("div");
              item.className = "bg-gray-100 px-3 py-2 rounded shadow text-gray-800 font-medium";
              item.textContent = number;
              list.appendChild(item);
            });
          });

          // Clear sidebar
          const clearBtn = document.getElementById("clear-btn");
          clearBtn.addEventListener("click", () => {
            document.getElementById("copied-list").innerHTML = "";
          });

          // Mobile menu toggle
          const btn = document.getElementById("mobile-menu-button");
          const menu = document.getElementById("mobile-menu");
          const iconOpen = document.getElementById("icon-open");
          const iconClose = document.getElementById("icon-close");

          btn.addEventListener("click", () => {
            menu.classList.toggle("hidden");
            iconOpen.classList.toggle("hidden");
            iconClose.classList.toggle("hidden");
          });
        });
      </script>

    </div>

    <!-- Sidebar -->
    <aside class="col-span-1 bg-base-100 p-4 rounded shadow flex flex-col gap-4">
      <h2 class="text-xl font-bold">Copied Numbers</h2>
      <div id="copied-list" class="flex flex-col gap-2"></div>
      <button id="clear-btn" class="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">Clear</button>
    </aside>
  </main>

</body>

</html>
