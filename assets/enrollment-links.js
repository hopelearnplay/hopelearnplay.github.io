(function () {
  'use strict';
  var link = document.getElementById('continueRegistration');
  if (!link) return;
  var plan = new URLSearchParams(window.location.search).get('plan');
  var plans = ['session1', 'session2weeks', 'sessionMonthly', 'package120', 'support2weeks', 'package480', 'homeschool'];
  if (plans.indexOf(plan) === -1) return;
  var destination = new URL(link.href);
  destination.searchParams.set('program', plan === 'homeschool' ? 'fulltime' : 'parttime');
  destination.searchParams.set('funding', 'private');
  destination.searchParams.set('plan', plan);
  link.href = destination.href;
})();
