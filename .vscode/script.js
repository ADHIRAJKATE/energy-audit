document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("surveyForm");

  // On form submission
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const electricity = parseFloat(document.getElementById("electricity").value);
      let usageLevel = "";

      if (electricity < 200) {
        usageLevel = "Low";
      } else if (electricity >= 200 && electricity <= 500) {
        usageLevel = "Moderate";
      } else {
        usageLevel = "High";
      }

      const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        electricity: electricity,
        appliances: document.getElementById("appliances").value,
        renewable: document.getElementById("renewable").value,
        comments: document.getElementById("comments").value,
        usageLevel: usageLevel,
      };

      localStorage.setItem("surveyData", JSON.stringify(data));
      window.location.href = "thankyou.html";
    });
  }

  // On thankyou page
  const submittedData = document.getElementById("submittedData");
  if (submittedData) {
    const saved = JSON.parse(localStorage.getItem("surveyData"));
    if (saved) {
      let usageColor = "green";
      let usageMessage = "";

      if (saved.usageLevel === "High") {
        usageColor = "red";
        usageMessage = "⚠️ Your energy usage is HIGH. Try saving electricity and using efficient appliances.";
      } else if (saved.usageLevel === "Moderate") {
        usageColor = "orange";
        usageMessage = "⚡ Your energy usage is MODERATE. You’re doing okay but can save more.";
      } else {
        usageColor = "green";
        usageMessage = "✅ Your energy usage is LOW. Great job conserving energy!";
      }

      submittedData.innerHTML = `
        <p><strong>Name:</strong> ${saved.name}</p>
        <p><strong>Email:</strong> ${saved.email}</p>
        <p><strong>Electricity Usage:</strong> ${saved.electricity} kWh/month</p>
        <p><strong>Appliances:</strong> ${saved.appliances}</p>
        <p><strong>Renewable Interest:</strong> ${saved.renewable}</p>
        <p><strong>Comments:</strong> ${saved.comments || "None"}</p>
        <hr>
        <p><strong>Usage Level:</strong> 
        <span style="color:${usageColor}; font-weight:bold;">${saved.usageLevel}</span></p>
        <p style="color:${usageColor};">${usageMessage}</p>
      `;

      // Create the bar chart
      const ctx = document.getElementById("usageChart").getContext("2d");
      new Chart(ctx, {
        type: "bar",
        data: {
          labels: ["Low (200)", "Moderate (500)", "Your Usage"],
          datasets: [
            {
              label: "Electricity Consumption (kWh)",
              data: [200, 500, saved.electricity],
              backgroundColor: ["green", "orange", usageColor],
              borderColor: ["darkgreen", "darkorange", usageColor],
              borderWidth: 2,
            },
          ],
        },
        options: {
          scales: {
            y: {
              beginAtZero: true,
              title: { display: true, text: "Electricity Usage (kWh/month)" },
            },
          },
          plugins: {
            legend: { display: false },
            title: { display: true, text: "Energy Usage Comparison" },
          },
        },
      });
    } else {
      submittedData.innerHTML = "<p>No data found.</p>";
    }
  }
});
