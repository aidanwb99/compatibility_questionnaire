/* Generate all Likert and binary inputs automatically */
document.querySelectorAll('.likert').forEach(div => {
  const q = div.getAttribute('data-q');
  for (let i = 1; i <= 5; i++) {
    const id = `q${q}-${i}`;
    div.innerHTML += `
      <label for="${id}">
        <input type="radio" name="q${q}" id="${id}" value="${i}">
        ${i}
      </label>
    `;
  }
});

document.querySelectorAll('.binary').forEach(div => {
  const q = div.getAttribute('data-q');
  div.innerHTML = `
    <label><input type="radio" name="q${q}" value="yes"> Yes</label>
    <label><input type="radio" name="q${q}" value="no"> No</label>
  `;
});

/* Form submission logic */
document.getElementById('quizForm').addEventListener('submit', function(e) {
  e.preventDefault();

  // Validate all required answers
  for (let i = 1; i <= 40; i++) {
    const name = `q${i}`;
    if (!document.querySelector(`input[name="${name}"]:checked`)) {
      alert(`Please answer question ${i} before submitting.`);
      return;
    }
  }

  /* Calculate scores */
  function sum(start, end) {
    let total = 0;
    for (let i = start; i <= end; i++) {
      total += Number(document.querySelector(`input[name="q${i}"]:checked`).value);
    }
    return total;
  }

  const domainScores = {
    personality: sum(1, 5),
    attachment: sum(6, 10),
    conflict: sum(11, 15),
    values: sum(16, 20),
    routines: sum(21, 25),
    stress: sum(26, 30)
  };

  const totalScore = sum(1, 30);

  /* Classification */
  let classification = "";
  let className = "";

  if (totalScore >= 120) {
    classification = "High Compatibility";
    className = "high";
  } 
  else if (totalScore >= 95) {
    classification = "Good Enough Compatibility";
    className = "good";
  } 
  else if (totalScore >= 70) {
    classification = "Trade-Off Heavy Compatibility";
    className = "trade";
  } 
  else {
    classification = "High Strain Likely";
    className = "low";
  }

  /* Red flags */
  let redFlags = [];
  for (let i = 36; i <= 40; i++) {
    const val = document.querySelector(`input[name="q${i}"]:checked`).value;
    if (val === "yes") redFlags.push(i);
  }

  /* Display results */
  const resultsDiv = document.getElementById('resultsContainer');
  resultsDiv.innerHTML = `
    <div class="result-card ${className}">
      <h3>Total Score: ${totalScore}</h3>
      <p>${classification}</p>
    </div>

    <div class="result-card" style="background:#555;">
      <h3>Domain Breakdown</h3>
      <ul>
        <li>Personality Fit: ${domainScores.personality}</li>
        <li>Attachment: ${domainScores.attachment}</li>
        <li>Conflict Style: ${domainScores.conflict}</li>
        <li>Values: ${domainScores.values}</li>
        <li>Daily Routines: ${domainScores.routines}</li>
        <li>Stress Responses: ${domainScores.stress}</li>
      </ul>
    </div>

    ${
      redFlags.length > 0 
      ? `<div class="result-card low">
           <h3>Red Flags</h3>
           <p>The following red-flag questions were answered "Yes": ${redFlags.join(', ')}</p>
         </div>`
      : `<div class="result-card high">
           <h3>No Red Flags</h3>
           <p>No red-flag conditions were triggered.</p>
         </div>`
    }
  `;

  document.getElementById('results').classList.remove('hidden');
  results.scrollIntoView({ behavior: 'smooth' });
});

/* Retake */
document.getElementById('retakeBtn').addEventListener('click', () => {
  document.getElementById('quizForm').reset();
  document.getElementById('results').classList.add('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
