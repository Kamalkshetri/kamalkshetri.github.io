// Free guide picker on the Services page:
// choosing a service shows the short fix; the full step-by-step guide
// is requested by email through the form.
(function () {
  var GUIDES = {
    'microsoft-365': {
      title: 'Set Up Microsoft 365 Business Email',
      intro: 'The short version — get your business email running on your own domain:',
      steps: [
        'Choose a plan: Microsoft 365 Business Basic is enough for most small teams (email, Teams, OneDrive, web Office apps).',
        'Sign up at microsoft.com/microsoft-365/business using a work email you already control, and create your admin account. Save the admin password somewhere safe.',
        'Add your domain (e.g. yourbusiness.com.au) in the Microsoft 365 admin center under Settings → Domains, and verify you own it by adding the TXT record Microsoft gives you at your domain registrar.',
        'Add the DNS records Microsoft lists (MX for email delivery, plus SPF and Autodiscover). This is the step that makes email actually flow.',
        'Create user accounts for each person and assign licences. Use real names, not shared logins like info@ for daily work.',
        'Create shared mailboxes (info@, accounts@) — these are free and do not need a licence.',
        'Turn on multi-factor authentication (MFA) for everyone before you start using the accounts. This one setting prevents most account break-ins.',
        'Send a test email in and out, then set up Outlook or the Outlook mobile app for each person.'
      ],
      note: 'The full guide walks through every screen, the exact DNS records, licence choices, and the common mistakes that break email delivery.'
    },
    'email-security': {
      title: 'Stop Your Email Going to Spam (SPF, DKIM, DMARC)',
      intro: 'The short version — prove to Gmail and Outlook that your email is really from you:',
      steps: [
        'Understand the three records: SPF says which servers may send your email, DKIM signs your email so it cannot be forged, DMARC tells receivers what to do if checks fail.',
        'SPF: add a TXT record at your domain registrar. For Microsoft 365 it is: v=spf1 include:spf.protection.outlook.com -all',
        'DKIM: in the Microsoft Defender portal go to Email & collaboration → Policies & rules → Threat policies → DKIM, select your domain, and turn DKIM on. Microsoft gives you two CNAME records to add at your registrar.',
        'Wait 30–60 minutes, then come back and enable DKIM signing for the domain.',
        'DMARC: start gently with a TXT record named _dmarc: v=DMARC1; p=none; rua=mailto:you@yourbusiness.com.au — this monitors without blocking anything.',
        'After a week or two of reports showing your real email passing, tighten DMARC to p=quarantine, then p=reject.',
        'Test by sending email to a Gmail address and checking it lands in the inbox, not spam.'
      ],
      note: 'The full guide explains each record in plain English, where to click in common registrars, and how to read DMARC reports without the headache.'
    },
    'identity-mfa': {
      title: 'Turn On MFA and Tidy Up Staff Accounts',
      intro: 'The short version — lock down who can get into your business accounts:',
      steps: [
        'List every account: who has a login, who is an admin, and who has left the business. Remove or block leavers first.',
        'Make sure there are at least two admin accounts, and that daily work is never done from an admin account.',
        'In the Microsoft Entra admin center, go to Protection → Authentication methods and enable Microsoft Authenticator.',
        'Turn on security defaults (Entra → Properties → Manage security defaults) for a small business, or create a Conditional Access policy requiring MFA for all users.',
        'Ask each person to install Microsoft Authenticator and register it at aka.ms/mfasetup. Give them a deadline of a few days.',
        'Block old sign-in methods (legacy authentication) in the same policy — this closes the door password-spray attacks use.',
        'Write a simple joiner/leaver checklist: accounts created on day one, disabled on the last day, mailbox converted to shared if needed.'
      ],
      note: 'The full guide covers the exact Entra screens, how to avoid locking yourself out, and a ready-to-use joiner/leaver checklist.'
    },
    'it-support': {
      title: 'Fix a Slow Windows Laptop (Beginner Checklist)',
      intro: 'The short version — the checks that fix most slow laptops:',
      steps: [
        'Restart properly: use Restart, not Shut down (Windows fast startup means shutdown is not a full restart).',
        'Check storage: open Settings → System → Storage. If the drive is over 90% full, delete downloads, empty the recycle bin, and uninstall apps you do not use.',
        'See what starts automatically: press Ctrl+Shift+Esc, open Startup apps, and disable anything you do not need at sign-in.',
        'Run Windows Update (Settings → Windows Update) and install everything, including optional driver updates. Restart when asked.',
        'Check for malware: open Windows Security → Virus & threat protection → Scan options → Full scan.',
        'Look at memory: in Task Manager, if memory sits above 85% with only a browser open, the laptop likely needs more RAM or fewer browser tabs.',
        'If it is still slow after all this, the drive may be failing or the laptop is simply old — that is when it is worth getting it looked at before buying a new one.'
      ],
      note: 'The full guide adds screenshots-style descriptions for each step, Wi-Fi and printer fixes, and how to tell if repair or replacement is better value.'
    },
    'website': {
      title: 'Plan a Simple Business Website That Works',
      intro: 'The short version — what a small business website actually needs:',
      steps: [
        'Decide the one job of the site: phone calls, bookings, or enquiries. Every page should push towards that one action.',
        'Register your domain in your own name (e.g. yourbusiness.com.au) — never let a developer own your domain for you.',
        'Keep it to a few pages: Home, Services, About, Contact. Say what you do, where you are, and who it is for, in the first screen.',
        'Use real photos of your team, shop or work. Stock photos look polished but customers trust real ones more.',
        'Make contact effortless: phone number visible on mobile, a short contact form, and your suburb/service area written in words for Google.',
        'Set up Google Business Profile as well — for local searches it matters as much as the website.',
        'Check it on your phone. Most customers will see the mobile version first, so buttons must be big and text readable without zooming.'
      ],
      note: 'The full guide covers choosing between DIY builders and a custom site, what to prepare before asking for a quote, and the SEO basics that actually matter locally.'
    },
    'automation': {
      title: 'Automate Microsoft 365 Admin with PowerShell',
      intro: 'The short version — your first safe, useful admin script:',
      steps: [
        'Install PowerShell 7 and the Microsoft Graph module: Install-Module Microsoft.Graph -Scope CurrentUser',
        'Connect with the least permission you need: Connect-MgGraph -Scopes "User.Read.All" for reporting.',
        'Start read-only. Example: list all users and their licences with Get-MgUser -All and export to CSV for a licence review.',
        'Test changes on one test account first, never on everyone at once. Add -WhatIf where the command supports it.',
        'For mailbox tasks, connect to Exchange Online: Connect-ExchangeOnline, then use Get-Mailbox and Get-MailboxPermission to audit who can access shared mailboxes.',
        'Save scripts in a folder with clear names and a comment at the top saying what they do and when you ran them.',
        'Once a script is trusted, schedule it or run it monthly — licence reports and leaver checks are perfect candidates.'
      ],
      note: 'The full guide includes ready-to-run scripts for licence reporting, shared mailbox permissions, forwarding-rule checks, and bulk user updates, explained line by line.'
    }
  };

  function init() {
    var buttons = document.querySelectorAll('[data-guide]');
    var panel = document.getElementById('guide-panel');
    if (!buttons.length || !panel) return;
    var titleEl = document.getElementById('guide-title');
    var introEl = document.getElementById('guide-intro');
    var stepsEl = document.getElementById('guide-steps');
    var noteEl = document.getElementById('guide-note');
    var guideField = document.getElementById('guide-name');
    var subjectField = document.getElementById('guide-subject');

    function show(id, scroll) {
      var g = GUIDES[id];
      if (!g) return;
      titleEl.textContent = g.title;
      introEl.textContent = g.intro;
      stepsEl.innerHTML = '';
      g.steps.forEach(function (s) {
        var li = document.createElement('li');
        li.textContent = s;
        stepsEl.appendChild(li);
      });
      noteEl.textContent = g.note;
      if (guideField) guideField.value = g.title;
      if (subjectField) subjectField.value = 'Guide request: ' + g.title + ' — kamalkshetri.site';
      buttons.forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-guide') === id);
        b.setAttribute('aria-pressed', b.getAttribute('data-guide') === id ? 'true' : 'false');
      });
      panel.hidden = false;
      if (scroll) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    buttons.forEach(function (b) {
      b.addEventListener('click', function () { show(b.getAttribute('data-guide'), true); });
    });

    // Open the first guide by default so the section is never empty.
    show('microsoft-365', false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
