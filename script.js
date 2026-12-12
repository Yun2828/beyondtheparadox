const share = document.querySelector('#share');
const status = document.querySelector('#status');
share.addEventListener('click', async () => {
  const url = new URL(location.href);
  url.hash = '';
  try {
    await navigator.clipboard.writeText(url.href);
    status.textContent = 'Campaign link copied.';
  } catch {
    status.textContent = 'Copy this link: ' + url.href;
  }
});
