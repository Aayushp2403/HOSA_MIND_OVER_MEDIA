{
  const $ = id => document.getElementById(id);

  // 2025 tip counts (source 4 on the page)
  const tips = [
    ['Anxiety, stress, depression, harassment', 1816],
    ['Suicide threats', 1767],
    ['Bullying', 1576],
    ['Drugs', 1153],
    ['Sexual assault, misconduct, exploitation', 1036],
  ];
  $('bars').innerHTML = tips.map(([name, n], i) =>
    `<div class="row${i < 2 ? ' top' : ''}"><span>${name}</span><div class="track"><div class="fill" style="width:${n / tips[0][1] * 100}%"></div></div><b>${n.toLocaleString('en-US')}</b></div>`
  ).join('');

  // "Who should I contact?" answers
  const cases = [
    {
      q: 'A friend posted what looks like a goodbye and isn\'t answering',
      go: 'Call 911 now',
      now: true,
      a: ['Tell them where your friend might be and what the post said.', 'Then get an adult, even if it\'s the middle of the night.', 'Don\'t wait to be sure. Being wrong is OK.'],
    },
    {
      q: 'I\'m the one who feels hopeless',
      go: 'Call or text 988',
      a: ['It\'s free, confidential and open all day and night.', 'If you might hurt yourself right now, call 911.', 'Tell one adult you trust today, such as a parent, a coach or a school counselor.'],
    },
    {
      q: 'Someone at school is getting torn apart in a group chat',
      go: 'Text OK2SAY: 652729',
      a: ['Say who is being targeted, which app it\'s on and which school.', 'Save screenshots of the messages, with dates if you can.', 'Message the person privately so they know someone noticed.'],
    },
    {
      q: 'Someone posted a threat against my school',
      go: 'Text OK2SAY: 652729',
      a: ['If it could happen soon, or they have a weapon, call 911 first.', 'Screenshot the post before it disappears, and note the account name.', 'Don\'t repost it. Sharing spreads fear and makes it harder to trace.'],
    },
    {
      q: 'My friend has seemed down for weeks and barely sleeps',
      go: 'Talk to them, then an adult',
      a: ['Try: "You haven\'t seemed like yourself. Do you want to talk?"', 'Offer to go with them to see a school counselor.', 'If you think they might hurt themselves, call or text 988 for advice or send a tip to OK2SAY. In immediate danger, call 911.'],
    },
    {
      q: 'A private photo of a classmate is being passed around',
      go: 'Text OK2SAY: 652729',
      a: ['Don\'t save, screenshot or forward the photo.', 'Report who is sharing it and where, and describe it in words.', 'Tell a trusted adult or school counselor so your classmate gets support.'],
    },
  ];
  $('options').innerHTML = cases.map((c, i) => `<button type="button" id="case-${i}" aria-pressed="false">${c.q}</button>`).join('');
  const buttons = [...$('options').children];
  const pick = i => {
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', i === j));
    const c = cases[i];
    $('answer').className = 'answer' + (c.now ? ' now' : '');
    $('answer').innerHTML = `<p class="go">${c.go}</p><ul>${c.a.map(x => `<li>${x}</li>`).join('')}</ul>`;
  };
  buttons.forEach((b, i) => b.addEventListener('click', () => {
    pick(i);
    if (matchMedia('(max-width:700px)').matches) $('answer').scrollIntoView({ block: 'nearest' });
  }));
  pick(2);

  // Tip writer. Text stays on the page: nothing is sent or stored.
  const fields = [['t-what', ''], ['t-who', 'Who: '], ['t-school', 'School: '], ['t-when', 'When: '], ['t-where', 'Where: ']];
  const example = 'People in a group chat keep telling a sophomore that nobody wants her at school. She\'s been skipping lunch and missed two days this week.\nWho: a 10th grader and four other students\nSchool: the high school\'s name and city\nWhen: every night this week\nWhere: a group chat on Instagram';
  const compose = () => fields
    .map(([id, label]) => [label, $(id).value.trim()])
    .filter(([, v]) => v)
    .map(([label, v]) => label + v)
    .join('\n');
  const draw = () => {
    const text = compose();
    $('tag').textContent = text ? 'Your draft, not sent' : 'Made-up example';
    $('bubble').textContent = text || example; // textContent, so typed text is never read as HTML
    $('status').textContent = '';
  };
  $('tip').addEventListener('input', draw);
  $('tip').addEventListener('submit', e => e.preventDefault());
  $('clear').addEventListener('click', () => { $('tip').reset(); draw(); });
  $('copy').addEventListener('click', async () => {
    const text = compose();
    if (!text) { $('status').textContent = 'Write something first.'; $('t-what').focus(); return; }
    try {
      await navigator.clipboard.writeText(text);
      $('status').textContent = 'Copied. Paste it into a text to 652729.';
    } catch {
      getSelection().selectAllChildren($('bubble'));
      $('status').textContent = 'Couldn\'t copy it for you. Your tip is selected, so copy it from there.';
    }
  });
  draw();
}
