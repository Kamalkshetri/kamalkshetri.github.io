// Quizzes on the guide pages. Nothing a visitor types or picks is saved or sent.
document.addEventListener('DOMContentLoaded', function () {
  var quiz = document.querySelector('[data-quiz]');
  if (!quiz) return;
  var questions = Array.prototype.slice.call(quiz.querySelectorAll('.g-q'));
  var scoreText = document.getElementById('g-score-text');
  var done = 0, firstTry = 0;

  function updateScore() {
    if (done === 0) scoreText.textContent = 'Answer the questions above to see your score.';
    else if (done < questions.length) scoreText.textContent = 'Right first time: ' + firstTry + ' of ' + done + ' answered so far.';
    else scoreText.textContent = 'You finished. Right first time: ' + firstTry + ' of ' + questions.length + '. ' +
      (firstTry >= 8 ? 'Great work, you know this topic well.' : 'Read the explanations for the ones you missed, then try again.');
  }
  function reveal(btn) {
    var ok = btn.hasAttribute('data-ok');
    var why = document.getElementById(btn.getAttribute('data-why'));
    btn.classList.add(ok ? 'ok' : 'bad');
    btn.disabled = true;
    why.hidden = false;
  }
  function finish(q, clean) {
    q.querySelectorAll('.g-opt').forEach(function (b) { b.disabled = true; });
    done++;
    if (clean) firstTry++;
    updateScore();
  }

  questions.forEach(function (q) {
    var multi = q.hasAttribute('data-multi');
    var opts = Array.prototype.slice.call(q.querySelectorAll('.g-opt'));
    var check = q.querySelector('.g-check');
    q._missed = false;
    opts.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (multi) {
          var on = btn.getAttribute('aria-pressed') !== 'true';
          btn.setAttribute('aria-pressed', on ? 'true' : 'false');
          check.disabled = !opts.some(function (b) { return b.getAttribute('aria-pressed') === 'true'; });
          return;
        }
        reveal(btn);
        if (btn.hasAttribute('data-ok')) finish(q, !q._missed);
        else q._missed = true;
      });
    });
    if (check) check.addEventListener('click', function () {
      var clean = opts.every(function (b) {
        return b.hasAttribute('data-ok') === (b.getAttribute('aria-pressed') === 'true');
      });
      opts.forEach(reveal);
      check.hidden = true;
      var res = q.querySelector('.g-result');
      res.textContent = clean ? 'All correct.' : 'Not quite. The correct answers are in green.';
      res.hidden = false;
      finish(q, clean);
    });
  });

  document.getElementById('g-restart').addEventListener('click', function () {
    done = 0; firstTry = 0;
    questions.forEach(function (q) {
      q._missed = false;
      q.querySelectorAll('.g-opt').forEach(function (b) {
        b.disabled = false; b.classList.remove('ok', 'bad');
        if (b.hasAttribute('aria-pressed')) b.setAttribute('aria-pressed', 'false');
      });
      q.querySelectorAll('.g-why, .g-result').forEach(function (w) { w.hidden = true; });
      var c = q.querySelector('.g-check'); if (c) { c.hidden = false; c.disabled = true; }
      var t = q.querySelector('textarea'); if (t) t.value = '';
    });
    updateScore();
    document.getElementById('quiz').scrollIntoView();
  });
  updateScore();
});


// Copy button on every PowerShell / code block: copies the whole script.
(function () {
  function init() {
    document.querySelectorAll('.g-code').forEach(function (block) {
      var pre = block.querySelector('pre') || block;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'g-copy';
      btn.textContent = 'Copy';
      btn.setAttribute('aria-label', 'Copy the whole script');
      btn.addEventListener('click', function () {
        var text = pre.innerText.replace(/\n{3,}/g, '\n\n').trim() + '\n';
        function done() {
          btn.textContent = 'Copied ✓';
          btn.classList.add('copied');
          setTimeout(function () {
            btn.textContent = 'Copy';
            btn.classList.remove('copied');
          }, 2000);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () { fallback(); });
        } else { fallback(); }
        function fallback() {
          var ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); done(); } catch (e) {}
          document.body.removeChild(ta);
        }
      });
      block.appendChild(btn);
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }
})();
