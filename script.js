(function(){
  const DATABASE = {
    date: [
      "My roommate just texted — their key snapped in the lock and I'm the only one with a spare. I need to head back right now, sorry!",
      "I completely forgot my sister is flying in tonight; I promised to pick her up from the station.",
      "I just got a fraud alert on my bank account and need to call support immediately."
    ],
    neighbor: [
      "I left a pot simmering on the stove and have to get home in five minutes to turn it off.",
      "My laundry is mid-cycle and I need to move it to the dryer before it locks up.",
      "My grocery delivery requires a signature and they'll be there any minute."
    ],
    work: [
      "Sorry — my department head just walked past and I promised to hand off a brief before they leave.",
      "I got an emergency ping from the engineer: one of our pipelines went down and I need to login.",
      "I have a presentation to finalize for tomorrow morning and must prep my notes now."
    ],
    family: [
      "I promised a friend I'd help troubleshoot their laptop before their early interview tomorrow.",
      "I'm on a strict physical-therapy schedule and need to turn in early for a 5:00 AM appointment.",
      "I'm expecting an important international call from a relative in about 15 minutes."
    ]
  };

  const display = document.getElementById('excuseDisplay');
  const copyBtn = document.getElementById('copyBtn');
  const feedback = document.getElementById('feedback');

  function randomFrom(array){
    return array[Math.floor(Math.random()*array.length)];
  }

  function setMessage(text){
    display.textContent = text || '—';
    if(text){
      copyBtn.disabled = false;
      copyBtn.setAttribute('aria-disabled','false');
    } else {
      copyBtn.disabled = true;
      copyBtn.setAttribute('aria-disabled','true');
    }
  }

  function handleCategory(cat){
    if(!cat || !DATABASE[cat] || DATABASE[cat].length===0){
      console.warn('Unknown or empty category:',cat);
      setMessage("Sorry, I couldn't find an excuse for that category.");
      return;
    }
    setMessage(randomFrom(DATABASE[cat]));
  }

  // event delegation for category buttons
  document.querySelector('.grid').addEventListener('click', function(ev){
    const btn = ev.target.closest('button.cat-btn');
    if(!btn) return;
    const cat = btn.dataset.category;
    handleCategory(cat);
    // move focus to copy button for quick keyboard copying
    copyBtn.focus({preventScroll:true});
  });

  // copy to clipboard with fallback
  async function copyText(){
    const text = display.textContent && display.textContent.trim();
    if(!text) return;
    try{
      if(navigator.clipboard && navigator.clipboard.writeText){
        await navigator.clipboard.writeText(text);
      } else {
        // fallback: legacy execCommand
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly','');
        ta.style.position = 'absolute';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      // accessible feedback
      const prev = copyBtn.textContent;
      copyBtn.textContent = '✔ Copied!';
      feedback.textContent = 'Excuse copied to clipboard.';
      setTimeout(()=>{
        copyBtn.textContent = prev;
        feedback.textContent = '';
      }, 1800);
    } catch(err){
      console.error('Copy failed',err);
      feedback.textContent = 'Could not copy automatically. Select and copy manually.';
    }
  }

  copyBtn.addEventListener('click', copyText);

  // initialize: disable copy if default message
  setMessage('Select a panic button above to generate a polite exit script...');
})();
