function calculateMortgage(){
          const amount = parseFloat(document.querySelector('.js-amount').value);
          const years = parseFloat(document.querySelector('.js-year').value);
          const rate = parseFloat(document.querySelector('.js-rate').value) / 100;
          

          const placeholder = document.querySelector('.placeholder');
          const resultBox = document.querySelector('.js-result');


        if (!amount || !years || !rate) {
             resultBox.style.display = "none";
             placeholder.innerHTML = "⚠ Please fill out all fields.";
             placeholder.style.color = "red";
            return;
           }
          // Hide placeholder when result appears
             placeholder.style.display = "none";
             resultBox.style.display = "block";

           const type = document.querySelector('input[name="mortgage-type"]:checked').value;


          const monthlyRate = rate/12;
          const totalPayment = years*12;

          let monthlyPayment;

          if(type==="interest"){
             monthlyPayment=amount * monthlyRate;
          }else if(type==="repayment"){
              monthlyPayment = amount * 
          (monthlyRate * Math.pow(1 + monthlyRate, totalPayment)) /
          (Math.pow(1 + monthlyRate, totalPayment) - 1);
          }

          const totalRepay= monthlyPayment*totalPayment;

       // document.querySelector('.js-result').innerHTML = `
        //<p><strong>Monthly Payment:</strong> $${monthlyPayment.toFixed(2)}</p>
        //<p><strong>Total Repayment:</strong> $${totalRepay.toFixed(2)}</p>
     // `;
         resultBox.innerHTML = `
         <p>Your Results</p>
         <p class="result-description">Your Results are shown below based on the information you provided.To adjust the results,edit the form and click "calculate repayments" again.</p>
         <div class="answers">
       <p><strong class="top">Your monthly repayment</strong><br><span class="number"> £${monthlyPayment.toFixed(2)}</span></p>

       <p><strong class="top">Total you'll repay over the term </strong><br><span class="second-number">£${totalRepay.toFixed(2)}</span></p>
          </div>
          `;
         
        }


       function clearAll() {
  // Clear text inputs
  document.querySelector('.js-amount').value = "";
  document.querySelector('.js-year').value = "";
  document.querySelector('.js-rate').value = "";

  // Reset mortgage type to default
  document.querySelector('.js-type-interest').checked = true;

  // Reset result box
  document.querySelector('.js-result').innerHTML = "";
  document.querySelector('.js-result').style.display = "none";

  // Show the default placeholder again (optional)
  const placeholder = document.querySelector('.placeholder');
  placeholder.style.display = "block";
  placeholder.innerHTML = "Your result will appear here…";
  placeholder.style.color = "hsl(200, 24%, 40%)";
}
 