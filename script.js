const users = [
  ['Alice Larson', 'alice@acme.com', 'AL', 'Admin', 'Active', 'Jun 20, 2026'],
  ['Ben Kim', 'ben@acme.com', 'BK', 'Member', 'Active', 'Jun 18, 2026'],
  ['Clara Howe', 'clara@acme.com', 'CH', 'Viewer', 'Invited', 'Jun 15, 2026'],
  ['Dan Miller', 'dan@acme.com', 'DM', 'Admin', 'Active', 'Jun 14, 2026'],
  ['Eva Nguyen', 'eva@acme.com', 'EN', 'Member', 'Suspended', 'Jun 10, 2026'],
  ['Frank Soto', 'frank@acme.com', 'FS', 'Viewer', 'Active', 'Jun 8, 2026'],
  ['Grace Wu', 'grace@acme.com', 'GW', 'Member', 'Invited', 'Jun 5, 2026'],
  ['Henry Lee', 'henry@acme.com', 'HL', 'Admin', 'Active', 'Jun 3, 2026'],
  ...['Iris Chen', 'Jack Reyes', 'Jasmine Patel', 'Kai Brooks', 'Leah Davis', 'Liam Scott', 'Maya Singh', 'Nina Clark', 'Noah Martin', 'Olivia Brown', 'Owen Blake', 'Priya Shah', 'Quinn Hall', 'Rosa Diaz', 'Sam Reed', 'Theo Park'].map((name, index) => {
    const [first, last] = name.split(' ');
    const variant = index % 3;
    return [name, `${first.toLowerCase()}@acme.com`, first[0] + last[0], ['Admin', 'Member', 'Viewer'][variant], ['Active', 'Invited', 'Suspended'][variant], '—'];
  })
];
const rows = document.querySelector('#user-rows');
const search = document.querySelector('#search');
const role = document.querySelector('#role-filter');
const status = document.querySelector('#status-filter');
const profileMenu = document.querySelector('.profile-menu');
const profileToggle = document.querySelector('#profile-toggle');
const profileDropdown = document.querySelector('#profile-dropdown');
const previous = document.querySelector('#previous');
const next = document.querySelector('#next');
const themeToggle = document.querySelector('#theme-toggle');
const pageSize = 8;
let page = 0;

function render() {
  const query = search.value.trim().toLowerCase();
  const filtered = users.filter(u => (!query || u[0].toLowerCase().includes(query) || u[1].toLowerCase().includes(query)) && (!role.value || u[3] === role.value) && (!status.value || u[4] === status.value));
  const start = page * pageSize;
  const visible = filtered.slice(start, start + pageSize);
  rows.innerHTML = visible.map(([name, email, initials, userRole, userStatus, lastActive]) => `<tr><td><div class="user"><span class="avatar">${initials}</span><span><span class="name">${name}</span><span class="email">${email}</span></span></div></td><td>${userRole}</td><td><span class="status ${userStatus.toLowerCase()}">${userStatus}</span></td><td>${lastActive}</td><td><button class="menu" aria-label="Actions for ${name}"><img src="assets/icon-07.svg" alt="" /></button></td></tr>`).join('') || '<tr><td colspan="5" class="empty">No users match these filters.</td></tr>';
  document.querySelector('#summary').textContent = filtered.length ? `${start + 1}–${start + visible.length} of ${filtered.length} users` : '0 users';
  previous.disabled = page === 0;
  next.disabled = start + pageSize >= filtered.length;
}
[search, role, status].forEach(control => control.addEventListener('input', () => {
  page = 0;
  render();
}));
previous.addEventListener('click', () => {
  if (!previous.disabled) {
    page--;
    render();
  }
});
next.addEventListener('click', () => {
  if (!next.disabled) {
    page++;
    render();
  }
});
themeToggle.addEventListener('click', () => {
  const dark = themeToggle.getAttribute('aria-pressed') === 'false';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  themeToggle.setAttribute('aria-pressed', String(dark));
});
document.querySelector('#add-user').addEventListener('click', () => alert('Add User action'));
profileToggle.addEventListener('click', () => {
  const isOpen = profileToggle.getAttribute('aria-expanded') === 'true';
  profileToggle.setAttribute('aria-expanded', String(!isOpen));
  profileDropdown.hidden = isOpen;
});
document.addEventListener('click', event => {
  if (!profileMenu.contains(event.target)) {
    profileToggle.setAttribute('aria-expanded', 'false');
    profileDropdown.hidden = true;
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    profileToggle.setAttribute('aria-expanded', 'false');
    profileDropdown.hidden = true;
    profileToggle.focus();
  }
});
document.querySelector('#sign-out').addEventListener('click', () => alert('Sign out action'));
render();
